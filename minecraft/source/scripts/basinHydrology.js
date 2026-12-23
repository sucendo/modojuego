import {MapTerrain} from './mapTerrain.js';
import {recoverBasinContinuity} from './basinContinuityRecovery.js';
import { waterFlowVector, waterFlowChanged } from './waterFlow.js';
import {recordCaveFall} from './caveFalls.js';
import {stabilizeFalls,freeFallRoute,visualFallSignature,FALL_MIN_RATE} from './fallContinuity.js';
import {waterfallHalfWidth} from './waterVisuals.js';
import { liquidOccluder } from './liquidShell.js';
import { voxelWaterColumn } from './waterVoxelsV1134.js';
import {roofConductance,seepageRate,CAVE_EVAPORATION_SCALE} from './caveSeepage.js';
import {liquidProfile,WATER_PROFILE} from './liquidProfiles.js';
import {lavaOcclusionId} from './lavaContact.js';
import {coolLava,lavaCrustStage,solidificationY} from './lavaCooling.js';
import {regionalProcessEnabled} from './worldRegions.js';
import {regionalRunoff} from './regionalHydrology.js';
import {materialPermeability} from './terrainMaterials.js';
import {memoizePass,columnWaterRecords} from './hydrologyPerformance.js';

export const BASIN_COLUMNS = 4096;
export const BASIN_NODES = 16384;
export const BASIN_STEP = .1;
export const BASIN_SAVED_COLUMNS = 65536;
export const BASIN_SAVED_NODES = 262144;
const DISCOVERY_RADIUS=12,ACTIVE_RADIUS=20;
export const BASIN_PREWARM_RADIUS=96;
const PREWARM_QUEUE_LIMIT=4096,PREWARM_LOOKAHEAD=20,ACTIVATION_BUDGET=24;
export const RIVER_FRONTIER_LIMIT=4096;
const SIDES=[[1,0],[-1,0],[0,1],[0,-1]];
const ck=(x,z)=>`${x},${z}`;
const nk=c=>`${c.x},${c.z},${c.bottom}`;
const eps=1e-9;
const VISUAL_STEP=.35,LEVEL_DELTA=.004;
const fallWidths=c=>(c.visualFallEdges||c.fallEdges||[0,0,0,0]).map(rate=>rate>=FALL_MIN_RATE?2*waterfallHalfWidth(rate):0);
const fallChanged=c=>fallWidths(c).some((width,i)=>Math.abs(width-(c.renderedFallWidths?.[i]||0))>Math.max(.01,(c.renderedFallWidths?.[i]||0)*.12));
const capacity=c=>Math.max(0,c.roof-c.bottom);
// Same porous materials as the legacy cave solver; compact stone and
// construction blocks seal the roof. Conductance is derived, never saved.
export function connectGallerySeepage(spans,blockAt){
 for(let i=1;i<spans.length;i++){
  const lower=spans[i-1],upper=spans[i],conductance=roofConductance(lower.roof,upper.bottom,blockAt);
  if(conductance>0){upper.seepTo=lower.bottom;upper.seepRate=conductance;}
 }
}
export function fallWidth(rate){return Math.max(.08,Math.min(1,Math.sqrt(Math.max(0,rate)/.6)));}

/** Lake pressure settles across an already wetted, unobstructed free
 * surface. This conservative relaxation avoids minutes of lattice diffusion
 * in a short blind canal, without bypassing a roofed or restricted opening. */
function settleLakePools(nodes,edges,dt){
  const links=new Map(),eligible=c=>(c.kind==='lake'||c.kind==='oasis')&&c.volume>1e-8&&c.volume<capacity(c)-.001;
  for(const e of edges){
    const a=nodes.get(e.a),b=nodes.get(e.b),ha=a.bottom+a.volume,hb=b.bottom+b.volume;
    if(!eligible(a)||!eligible(b)||Math.min(ha,hb)<=e.sill+.001||Math.max(ha,hb)>=e.roof-.001)continue;
    if(!links.has(e.a))links.set(e.a,[]);if(!links.has(e.b))links.set(e.b,[]);
    links.get(e.a).push(e.b);links.get(e.b).push(e.a);
  }
  const seen=new Set(),alpha=1-Math.exp(-dt/1.2);
  for(const key of links.keys()){
    if(seen.has(key))continue;
    const pool=[key];seen.add(key);
    for(const k of pool)for(const other of links.get(k)||[])if(!seen.has(other)){seen.add(other);pool.push(other);}
    if(pool.length<2)continue;
    const cells=pool.map(k=>nodes.get(k)),volume=cells.reduce((s,c)=>s+c.volume,0);
    let low=Infinity,high=-Infinity,bottoms=0,minimumRoof=Infinity;
    for(const c of cells){low=Math.min(low,c.bottom);high=Math.max(high,c.bottom+c.volume);bottoms+=c.bottom;minimumRoof=Math.min(minimumRoof,c.roof);}
    // The usual fully wetted lake has an exact O(n) solution. Only pools
    // which expose a floor or meet a ceiling need the bounded search.
    const level=(volume+bottoms)/cells.length;
    const maximumBottom=Math.max(...cells.map(c=>c.bottom));
    if(level>=maximumBottom&&level<=minimumRoof)low=high=level;
    else for(let pass=0;pass<32;pass++){
      const level=(low+high)/2,total=cells.reduce((s,c)=>s+Math.max(0,Math.min(capacity(c),level-c.bottom)),0);
      if(total>volume)high=level;else low=level;
    }
    const target=cells.map(c=>Math.max(0,Math.min(capacity(c),(low+high)/2-c.bottom)));
    let remainder=volume-target.reduce((a,b)=>a+b,0);
    for(let i=0;i<cells.length&&Math.abs(remainder)>1e-14;i++){
      const change=Math.max(-target[i],Math.min(capacity(cells[i])-target[i],remainder));target[i]+=change;remainder-=change;
    }
    cells.forEach((c,i)=>{c.volume+=(target[i]-c.volume)*alpha;});
  }
}

// Geometry changes only when a column is added, edited, loaded or unloaded.
// Reuse this graph for the many volume-only steps between those changes.
function basinTopology(nodes){
  const byColumn=new Map(),edges=[],adjacency=new Map(),covered=[];
  for(const [k,c] of nodes){
    const group=ck(c.x,c.z);if(!byColumn.has(group))byColumn.set(group,[]);byColumn.get(group).push(k);
    adjacency.set(k,[]);if(!c.outdoor)covered.push([k,c]);
  }
  for(const [k,c] of nodes)for(const [dx,dz] of [[1,0],[0,1]])for(const other of byColumn.get(ck(c.x+dx,c.z+dz))||[]){
    const n=nodes.get(other),sill=Math.max(c.bottom,n.bottom),roof=Math.min(c.roof,n.roof);
    if(roof>sill+.001){const e={a:k,b:other,dx,dz,sill,roof};edges.push(e);adjacency.get(k).push([other,e]);adjacency.get(other).push([k,e]);}
  }
  // Directed gravity seepage through actual intervening porous voxels.
  // Never connect through a sealed roof or to an unloaded column.
  const seep=[];
  for(const [k,c] of nodes)if(Number.isFinite(c.seepTo)&&c.seepRate>0){
   const to=nk({x:c.x,z:c.z,bottom:c.seepTo});
   // Pure solver tests can use arbitrary keys, so resolve by the column.
   const target=nodes.has(to)?to:(byColumn.get(ck(c.x,c.z))||[]).find(id=>nodes.get(id).bottom===c.seepTo);
   if(target!==undefined&&target!==k&&nodes.get(target).roof<c.bottom)seep.push({from:k,to:target,rate:c.seepRate});
  }
  // Geometry-dependent integer indices are built once. Scratch arrays are
  // reused for every step, preserving the original edge and node order.
  const keys=[...nodes.keys()],cells=[...nodes.values()],index=new Map(keys.map((k,i)=>[k,i]));
  const n=cells.length,m=edges.length+seep.length;
  const indexedEdges=edges.map(e=>({...e,ai:index.get(e.a),bi:index.get(e.b)}));
  const indexedSeep=seep.map(e=>({...e,fi:index.get(e.from),ti:index.get(e.to)}));
  const indexedCovered=covered.map(([k])=>({i:index.get(k),links:adjacency.get(k).map(([other,e])=>({i:index.get(other),sill:e.sill,w:e.roof-e.sill}))}));
  const seepSources=new Uint8Array(n);for(const e of indexedSeep)seepSources[e.fi]=1;
  return {edges,adjacency,covered,seep,keys,cells,indexedEdges,indexedSeep,indexedCovered,seepSources,
    scratch:{volumes:new Float64Array(n),heads:new Float64Array(n),out:new Float64Array(n),incoming:new Float64Array(n),delta:new Float64Array(n),
      from:new Int32Array(m),to:new Int32Array(m),dx:new Int8Array(m),dz:new Int8Array(m),amount:new Float64Array(m),vertical:new Uint8Array(m),full:new Int32Array(n)}};
}

/** Finite volumes in real air spans. A lake is stored water, never a source.
 * All edge proposals debit one node and credit another. A filled opening can
 * transmit pressure above its roof; it never stores water inside the wall. */
export function stepBasinWater(nodes,dt=BASIN_STEP,{evaporation=0,infiltration=0,topology=null,profile=WATER_PROFILE,sourceSupply=null,infiltrationSink=null}={}){
  evaporation*=profile.evaporation;infiltration*=profile.infiltration;
  const lava=profile.id==='lava';
  dt=Math.min(BASIN_STEP,Math.max(0,Number(dt)||0));
  // A completely dry domain with no source or fall history needs no graph
  // solve. Recheck on every tick so edits, rain and new inlets wake it.
  let dormant=true;
  for(const c of nodes.values()){
    if(c.volume!==0||c.sourceRate>0||c.visualIncomingFalls?.length||
       c.visualOutgoingFalls?.length||c.visualFallEdges?.some(rate=>rate!==0)){dormant=false;break;}
  }
  if(dormant){
    for(const c of nodes.values()){
      c.flowX=0;c.flowZ=0;c.fallRate=0;c.fallEdges=[0,0,0,0];c.incomingFalls=null;c.outgoingFalls=null;
    }
    return {supplied:0,evaporated:0,infiltrated:0,discharged:0,transferred:0};
  }
  const graph=topology||basinTopology(nodes);
  const {keys,cells,indexedEdges,indexedSeep,indexedCovered,seepSources,scratch,edges}=graph;
  const {volumes,heads,out,incoming,delta,from,to,dx,dz,amount,vertical,full}=scratch;
  const n=cells.length;
  out.fill(0);delta.fill(0);
  let supplied=0,evaporated=0,infiltrated=0,discharged=0,count=0,fullCount=0,hasLake=false;
  for(let i=0;i<n;i++){
    const c=cells[i];let v=Math.max(0,c.volume);
    let supply=Math.min(Math.max(0,(c.sourceHead??c.bottom)-c.bottom-v),Math.max(0,c.sourceRate||0)*dt,Math.max(0,capacity(c)-v));
    if(supply>0&&sourceSupply){const funded=sourceSupply(c,supply);if(funded!==null&&funded!==undefined)supply=Number.isFinite(funded)?Math.max(0,Math.min(supply,funded)):0;}
    v+=supply;supplied+=supply;volumes[i]=v;heads[i]=c.bottom+v;
    c.flowX=0;c.flowZ=0;c.fallRate=0;c.fallEdges=[0,0,0,0];c.incomingFalls=null;c.outgoingFalls=null;
    if(lava)c.thermalThroughput=0;
    if(c.kind==='lake'||c.kind==='oasis')hasLake=true;
  }
  // The set of full covered spans is fixed for this proposal snapshot.
  // Avoid eight scans over all the air-filled passages.
  for(let i=0;i<indexedCovered.length;i++){
    const k=indexedCovered[i].i,c=cells[k];
    if(!c.outdoor&&volumes[k]>=capacity(c)-1e-6)full[fullCount++]=i;
  }
  for(let pass=0;pass<8;pass++)for(let j=0;j<fullCount;j++){
    const item=indexedCovered[full[j]],k=item.i,c=cells[k];
    let sum=0,weights=0;
    for(const e of item.links){sum+=Math.max(e.sill,heads[e.i])*e.w;weights+=e.w;}
    if(weights)heads[k]=Math.max(c.roof,sum/weights);
  }
  // Every proposal uses the same snapshot. No skipped nonzero transfer,
  // no different timestep and no new source at a remote boundary.
  for(const e of indexedEdges){
    if(volumes[e.ai]<=eps&&volumes[e.bi]<=eps)continue;
    let f=e.ai,t=e.bi,sx=e.dx,sz=e.dz;
    if(heads[f]<heads[t]){[f,t]=[t,f];sx=-sx;sz=-sz;}
    const head=heads[f],difference=head-Math.max(heads[t],e.sill);
    const opening=Math.max(0,Math.min(e.roof,head)-e.sill);
    if(difference<1e-7||opening<1e-7||volumes[f]<=eps)continue;
    const wanted=Math.min(difference*profile.flow*dt/BASIN_STEP,profile.opening*opening*Math.sqrt(difference)*dt);
    from[count]=f;to[count]=t;dx[count]=sx;dz[count]=sz;amount[count]=wanted;vertical[count]=0;count++;
    out[f]+=wanted;
  }
  for(const e of indexedSeep){
    const f=e.fi,t=e.ti,v=volumes[f],target=cells[t];
    if(v<=eps||infiltration<=0||volumes[t]>=capacity(target)-eps)continue;
    const wanted=Math.min(v,seepageRate(e.rate,v)*dt*infiltration);
    if(wanted<=eps)continue;
    from[count]=f;to[count]=t;dx[count]=0;dz[count]=0;amount[count]=wanted;vertical[count]=1;count++;
    out[f]+=wanted;
  }
  for(let i=0;i<count;i++)amount[i]*=Math.min(1,volumes[from[i]]*.55/(out[from[i]]||1));
  for(let pass=0;pass<12&&count;pass++){
    out.fill(0);incoming.fill(0);
    for(let i=0;i<count;i++){out[from[i]]+=amount[i];incoming[to[i]]+=amount[i];}
    let adjusted=false;
    for(let i=0;i<count;i++){
      const t=to[i],room=Math.max(0,capacity(cells[t])-volumes[t]+out[t]),demand=incoming[t];
      if(demand>room+1e-10){amount[i]*=room/demand;adjusted=true;}
    }
    if(!adjusted)break;
  }
  let transferred=0;
  for(let i=0;i<count;i++){
    const f=from[i],t=to[i],v=amount[i],sx=dx[i],sz=dz[i],isVertical=!!vertical[i];
    delta[f]-=v;delta[t]+=v;transferred+=v;
    const c=cells[f],r=cells[t],rate=dt?v/dt:0;
    c.flowX+=sx*rate;c.flowZ+=sz*rate;r.flowX+=sx*rate;r.flowZ+=sz*rate;
    if(lava){c.thermalThroughput+=rate;r.thermalThroughput+=rate;}
    if(!isVertical&&c.bottom>r.bottom+.5){c.fallRate+=rate;c.fallEdges[sx>0?0:sx<0?1:sz>0?2:3]+=rate;}
    if((!c.outdoor||!r.outdoor)&&c.bottom>r.bottom+.49){
      const fall=recordCaveFall(c,r,v,dt,Math.min(c.roof,c.bottom+volumes[f]),isVertical);if(fall)fall.peer=keys[f];
    }
    if(c.outdoor&&r.outdoor&&c.bottom>r.bottom+.5&&rate>=FALL_MIN_RATE)
      (c.outgoingFalls??=[]).push({peer:keys[t],edge:sx>0?0:sx<0?1:sz>0?2:3,rate,top:c.bottom+.025});
    if(v>0&&volumes[t]<1e-7){r.kind=c.kind;if(r.kind==='lake'||r.kind==='oasis')hasLake=true;}
  }
  for(let i=0;i<n;i++){
    const c=cells[i];let v=Math.max(0,volumes[i]+delta[i]);
    const dry=Math.min(v,(c.outdoor?1:CAVE_EVAPORATION_SCALE)*evaporation*dt*(c.outdoor||v<capacity(c)-.001?1:0));v-=dry;evaporated+=dry;
    let soak=seepSources[i]?0:Math.min(v,(c.permeability||0)*infiltration*dt);
    if(soak>0&&infiltrationSink){const admitted=infiltrationSink(c,soak);if(admitted!==null&&admitted!==undefined)soak=Number.isFinite(admitted)?Math.max(0,Math.min(soak,admitted)):0;}
    v-=soak;infiltrated+=soak;
    c.volume=v;c.flowX*=.5;c.flowZ*=.5;
    if(lava)c.thermalPeak=Math.max(c.thermalPeak||0,c.thermalThroughput);
  }
  // Rivers cannot participate in lake relaxation. Avoid scanning every
  // edge a second time when the graph contains only running water.
  if(hasLake)settleLakePools(nodes,edges,dt);
  // Procedural sea-level water is an open downstream boundary, as in the
  // older pressure solver. Named stable lakes remain finite reservoirs.
  for(const c of nodes.values())if(Number.isFinite(c.oceanHead)){
    const excess=Math.max(0,c.bottom+c.volume-c.oceanHead);
    const out=Math.min(c.volume,excess*(1-Math.exp(-dt/.5)));
    c.volume-=out;discharged+=out;
  }
  // Stabilize only presentation after every physical debit and credit.
  for(const c of nodes.values()){
    if(c.incomingFalls?.length||c.visualIncomingFalls?.length)c.visualIncomingFalls=stabilizeFalls(c.visualIncomingFalls,c.incomingFalls,dt,f=>{const s=nodes.get(f.peer);if(f.vertical)return !!s&&s.seepTo===c.bottom&&s.seepRate>0&&s.volume>eps&&c.roof-c.bottom-c.volume>.04;return freeFallRoute(s,c,s?.volume||0,c.volume,f);});
    if(c.outgoingFalls?.length||c.visualOutgoingFalls?.length||c.visualFallEdges||(c.outdoor&&c.fallRate>0)){
      c.visualOutgoingFalls=stabilizeFalls(c.visualOutgoingFalls,c.outgoingFalls,dt,f=>{const t=nodes.get(f.peer);return !!t&&t.outdoor&&freeFallRoute(c,t,c.volume,t.volume,f);});
      const rates=[0,0,0,0];for(const f of c.visualOutgoingFalls??[])rates[f.edge]+=f.rate;
      c.visualFallEdges=rates;c.visualFallRate=rates.reduce((a,b)=>a+b,0);
    }
  }
  return {supplied,evaporated,infiltrated,discharged,transferred};
}

/** Activated by edits. Known spans remain hydraulic data even after their
 * chunk unloads; unknown and parked boundaries stay closed. */
export class BasinHydrology {
  constructor(engine){this.engine=engine;this.world=engine.world;this.clear();}
  clear(){this.springActive=null;this.springIterator=null;this.boundaryTerrain=null;this.remoteNatural=new Map();this.remoteRequests=new Map();this.remoteSamples=null;this.remoteSampleBudget=4;this.regionalRunoffPeriod=null;this.regionalRunoffCache=new Map();this.cooling=new Map();this.coolingElapsed=0;this.coolingCursor=0;this.reattachSources=new Map();this.columns=new Map();this.nodes=new Map();this.restored=new Map();this.displaced=new Map();this.dirty=new Set();this.flowDirty=new Set();this.accumulator=0;this.visualElapsed=0;this.meshQueue=new Set();this.active=null;this.topology=null;this.activeChunks=new Set();this.activation=[];this.riverFrontier=new Map();this.riverReady=new Set();this.riverTraced=new Set();this.riverAdopted=0;this.prewarm=[];this.prewarmIds=new Set();this.heading=null;this.frameSeconds=1/60;this.prewarmLast=0;this.prewarmTotal=0;this.focus=null;this.savedNodes=0;this.environmentIndex=null;this.ledger={initial:0,supplied:0,evaporated:0,infiltrated:0,discharged:0,exchangeIn:0,exchangeOut:0,solidified:0};}
  supported(){return typeof this.world?.getBlockId==='function'&&Number.isInteger(this.world.chunkSize?.height);}
  ownsColumn(x,z){return this.columns.has(ck(x,z))||this.restored.has(ck(x,z));}
  total(){let v=0;for(const c of this.nodes.values())v+=c.volume;for(const c of this.restored.values())for(const n of c)v+=n.volume;for(const n of this.displaced.values())v+=n;return v;}
  balanceError(){const l=this.ledger;return this.total()-(l.initial+l.supplied+l.exchangeIn-l.exchangeOut-l.evaporated-l.infiltrated-l.discharged-(l.solidified||0));}
  chunkAt(x,z){const w=this.world.chunkSize.width,cx=Math.floor(x/w),cz=Math.floor(z/w);const c=this.sourceChunkLookup?this.sourceChunkLookup(cx,cz):this.world.getChunk(cx,cz);return c?.loaded?c:null;}
  get isLava(){return this.world?.type==='lava';}
  readSpans(x,z){
    const w=this.world,height=w.chunkSize.height,spans=[];let start=null,top=0,snowTop=-1;
    for(let y=1;y<height;y++){
      const id=w.getBlockId(x,y,z);
      if(id!==0&&id!==9&&id!==21)snowTop=y;
      if(liquidOccluder(this.isLava?lavaOcclusionId(id):id)){
        top=y;if(start!==null){spans.push({x,z,bottom:start-.5,roof:y-.5,outdoor:false});start=null;}
      }else if(start===null)start=y;
    }
    if(start!==null)spans.push({x,z,bottom:start-.5,roof:height-.5,outdoor:true});
    for(const c of spans){
      const floorY=Math.round(c.bottom-.5),floorId=w.getBlockId(x,floorY,z);
      if(floorId===33||floorId===34)c.bottom=floorY;
      const roofY=Math.round(c.roof+.5),roofId=w.getBlockId(x,roofY,z);
      if(roofId===47||roofId===48)c.roof=roofY;
    }
    for(const c of spans){const id=w.getBlockId(x,Math.round(c.bottom-.5),z);c.permeability=materialPermeability(id);}
    if(!this.isLava)connectGallerySeepage(spans,y=>w.getBlockId(x,y,z));
    if(snowTop<0&&w.getBlockId(x,0,z)!==0)snowTop=0;
    return {spans,top,snowTop};
  }
  nearFocus(x,z,radius=DISCOVERY_RADIUS){return !this.focus||Math.max(Math.abs(x-this.focus.x),Math.abs(z-this.focus.z))<=radius;}
  // Release references to terrain/GPU objects, not the water or its known
  // openings. The existing column/node caps bound the detached graph too.
  syncLoadedColumns(){
    if(!this.supported())return;
    const env=this.engine.environment;let changed=false;
    for(const [id,column] of this.columns){
      const loaded=this.chunkAt(column.x,column.z);
      if(column.chunk===loaded)continue;
      if(column.chunk){
        const old=env.columns.get(id);
        if(old?.chunk===column.chunk&&old.basinOwned){
          for(const c of old.cavities||[])env.water.delete(nk(c));
          env.columns.delete(id);changed=true;
        }
        this.meshQueue.delete(column.chunk);
        column.chunk=null;this.dirty.delete(id);this.flowDirty.delete(id);this.active=null;
      }
    }
    if(changed)env.revision++;
  }
  prewarmScore(x,z){
    if(!this.focus)return 0;
    const dx=x-this.focus.x,dz=z-this.focus.z,d=Math.hypot(dx,dz);
    // Immediate surroundings always win. Further away, favor the movement
    // corridor and known neighboring spans rather than isolated puddles.
    if(d<=DISCOVERY_RADIUS)return d-100;
    const ahead=this.heading?Math.max(-1,Math.min(1,(dx*this.heading.x+dz*this.heading.z)/Math.max(1,d))):0;
    const connected=SIDES.some(([ox,oz])=>this.columns.has(ck(x+ox,z+oz)));
    return d-ahead*PREWARM_LOOKAHEAD-(connected?6:0);
  }
  refreshPrewarm(){
    const candidates=[];
    for(const id of this.restored.keys()){
      const [x,z]=id.split(',').map(Number);
      if(this.nearFocus(x,z,BASIN_PREWARM_RADIUS)&&this.chunkAt(x,z))candidates.push({id,x,z,score:this.prewarmScore(x,z)});
    }
    candidates.sort((a,b)=>a.score-b.score||a.x-b.x||a.z-b.z);
    this.prewarm=candidates.slice(0,PREWARM_QUEUE_LIMIT);
    this.prewarmIds=new Set(this.prewarm.map(c=>c.id));
  }
  queuePrewarm(x,z){
    const id=ck(x,z);
    if(!this.restored.has(id)||this.prewarmIds.has(id)||!this.nearFocus(x,z,BASIN_PREWARM_RADIUS)||!this.chunkAt(x,z))return;
    if(this.prewarm.length>=PREWARM_QUEUE_LIMIT)return;
    this.prewarm.push({id,x,z,score:this.prewarmScore(x,z)});this.prewarmIds.add(id);
    this.prewarmNeedsSort=true;
  }
  prewarmBudget(){
    // Frame time is smoothed: a single hitch cannot shut down discovery.
    return this.frameSeconds>.07?4:this.frameSeconds>.04?8:this.frameSeconds>.025?12:20;
  }
  warmParked(limit){
    this.prewarmLast=0;
    if(this.prewarmNeedsSort){this.prewarm.sort((a,b)=>a.score-b.score||a.x-b.x||a.z-b.z);this.prewarmNeedsSort=false;}
    let processed=0;
    while(this.prewarm.length&&this.prewarmLast<limit&&processed++<64){
      // Leave slots for physical frontier expansion and immediate edits.
      const next=this.prewarm[0],local=this.nearFocus(next.x,next.z,DISCOVERY_RADIUS);
      if(this.columns.size>=(local?BASIN_COLUMNS:BASIN_COLUMNS-64)||this.nodes.size>=BASIN_NODES-16)break;
      this.prewarm.shift();this.prewarmIds.delete(next.id);
      if(!this.restored.has(next.id)||!this.nearFocus(next.x,next.z,BASIN_PREWARM_RADIUS)||!this.chunkAt(next.x,next.z))continue;
      if(this.seedColumn(next.x,next.z)){this.prewarmLast++;this.prewarmTotal++;}
    }
    return this.prewarmLast;
  }
  setFocus(x,z){
    this.syncLoadedColumns();
    const previous=this.focus;
    this.focus={x:Math.floor(x),z:Math.floor(z)};
    if(previous){const dx=this.focus.x-previous.x,dz=this.focus.z-previous.z,len=Math.hypot(dx,dz);if(len>=2)this.heading={x:dx/len,z:dz/len};}
    // Retire distant simulation, not its water. Parked records still own
    // their columns, render their last levels and survive saving/reloading.
    this.publish();
    // Reserve room for new edits only near the actual graph limits. Do not
    // retire a long known river merely because 2048 columns are present.
    const crowded=()=>this.columns.size>BASIN_COLUMNS-256||this.nodes.size>BASIN_NODES-512;
    const retirement=crowded()?[...this.columns].sort((a,b)=>Math.max(Math.abs(b[1].x-x),Math.abs(b[1].z-z))-Math.max(Math.abs(a[1].x-x),Math.abs(a[1].z-z))):this.columns;
    for(const [id,column] of retirement)if(!this.nearFocus(column.x,column.z,ACTIVE_RADIUS)&&(crowded()||(!this.supported()&&this.chunkAt(column.x,column.z)!==column.chunk))){
      // Retain only verified inlet descriptors, not terrain references or a
      // second copy of the physical reservoir. This cache is bounded.
      if(column.nodes.some(n=>n.backgroundInlets?.length)&&this.reattachSources.size<PREWARM_QUEUE_LIMIT)
        this.reattachSources.set(id,column.nodes.map(n=>({bottom:n.bottom,roof:n.roof,backgroundInlets:n.backgroundInlets})));
      this.restored.set(id,column.nodes.map(c=>({bottom:c.bottom,volume:c.volume,kind:c.kind})));
      for(const c of column.nodes)this.nodes.delete(nk(c));
      this.columns.delete(id);this.dirty.delete(id);this.active=null;
    }
    const pending=new Map();
    for(const point of this.activation)if(this.nearFocus(...point))pending.set(ck(...point),point);
    this.activation=[...pending.values()].sort((a,b)=>Math.hypot(a[0]-x,a[1]-z)-Math.hypot(b[0]-x,b[1]-z));
    this.refreshPrewarm();this.refreshRiverFrontier();
    if(this.isLava){
      const queued=new Set(this.activation.map(p=>ck(...p)));
      for(let dz=-DISCOVERY_RADIUS;dz<=DISCOVERY_RADIUS;dz++)for(let dx=-DISCOVERY_RADIUS;dx<=DISCOVERY_RADIUS;dx++){
        const wx=this.focus.x+dx,wz=this.focus.z+dz,id=ck(wx,wz);
        if(this.ownsColumn(wx,wz)||queued.has(id)||!this.naturalRiver(wx,wz))continue;
        this.activation.push([wx,wz]);queued.add(id);
      }
      this.activation.sort((a,b)=>Math.hypot(a[0]-x,a[1]-z)-Math.hypot(b[0]-x,b[1]-z));
    }
  }
  environmentRecords(id){
    // ColumnWaterMap already maintains this index as records change.
    const indexed=columnWaterRecords(this.engine.environment.water,id);
    if(indexed!==null)return indexed;
    if(!this.environmentIndex){
      this.environmentIndex=new Map();
      for(const [key,v] of this.engine.environment.water){
        const column=key.slice(0,key.lastIndexOf(','));
        if(!this.environmentIndex.has(column))this.environmentIndex.set(column,[]);
        this.environmentIndex.get(column).push([key,v]);
      }
    }
    return this.environmentIndex.get(id)||[];
  }
  // Frozen pre-hydrology terrain has no procedural water array. A restored
  // finite basin still needs a writable surface buffer, without inventing
  // natural springs, changing its generator or touching solid voxels.
  ensureColumnStorage(chunk){
    if(!chunk.waterColumns){
      const count=this.world.chunkSize.width**2;
      chunk.waterColumns=new Array(count).fill(null);
      if(!chunk.naturalWaterColumns)chunk.naturalWaterColumns=new Array(count).fill(null);
    }
  }
  seedColumn(x,z){
    const id=ck(x,z);if(this.columns.has(id))return this.columns.get(id);
    const chunk=this.chunkAt(x,z);if(!chunk||this.columns.size>=BASIN_COLUMNS)return null;
    const {spans,top,snowTop}=this.readSpans(x,z);if(this.nodes.size+spans.length>BASIN_NODES)return null;
    const prior=this.restored.get(id);
    const savedNodes=this.savedNodes-(prior?.length||0)+spans.length;
    if((!prior&&this.columns.size+this.restored.size>=BASIN_SAVED_COLUMNS)||savedNodes>BASIN_SAVED_NODES)return null;
    this.ensureColumnStorage(chunk);
    const width=this.world.chunkSize.width,ix=x-chunk.position.x,iz=z-chunk.position.z,index=iz*width+ix;
    const wasRestored=this.restored.has(id),saved=this.restored.get(id);
    if(!chunk.naturalWaterColumns&&chunk.waterColumns)chunk.naturalWaterColumns=chunk.waterColumns.map(c=>c?{...c}:null);
    const current=chunk.waterColumns?.[index];
    const bed=current?.dynamic?current.bed:chunk.naturalWaterGround?.[index]??chunk.hydrologyGround?.[index];
    const water=!wasRestored?voxelWaterColumn(current,bed):null;
    const env=this.engine.environment,existing=[];
    if(water){
      let ice=0;
      for(let y=Math.floor(water.bottom+.5);y<water.top+.5;y++)if(this.world.getBlockId(x,y,z)===28)
        ice+=Math.max(0,Math.min(water.top,y+.5)-Math.max(water.bottom,y-.5));
      const volume=Math.max(0,water.top-water.bottom-ice);
      if(volume>0)existing.push({bottom:water.bottom,volume,kind:current.kind});
    }
    for(const [key] of this.environmentRecords(id))if(env.water.has(key)){
      const v=env.water.get(key);
      if(!this.isLava&&!wasRestored&&v>0)existing.push({bottom:Number(key.split(',')[2]),volume:v,kind:'river'});
      if(!env.columns.get(id)?.basinOwned)env.ledger.displaced+=v;env.water.delete(key);
    }
    const original=chunk.naturalWaterColumns?.[index]??current;
    const natural=chunk.naturalWaterColumns?.[index];
    const originalWater=voxelWaterColumn(natural,chunk.naturalWaterGround?.[index]??bed);
    const oceanHead=natural?.kind==='lake'&&!natural.stable&&!natural.source?originalWater?.top:null;
    const column={x,z,chunk,index,top,snowTop,nodes:[]};this.columns.set(id,column);this.savedNodes=savedNodes;
    for(const span of spans){
      const c={...span,finite:true,kind:this.isLava?'lava':current?.kind||original?.kind||'river',volume:0,sourceRate:0,sourceHead:0};
      if(c.outdoor&&Number.isFinite(oceanHead)&&c.bottom<oceanHead&&c.roof>oceanHead)c.oceanHead=oceanHead;
      if(this.isLava)c.coolingStage=lavaCrustStage(this.cooling.get(nk(c))||0);
      this.nodes.set(nk(c),c);column.nodes.push(c);this.active=null;
    }
    for(const record of saved||existing){
      const remaining=this.assignVolume(column,record.bottom,record.volume,record.kind);
      if(remaining)this.displaced.set(id,(this.displaced.get(id)||0)+remaining);
      if(!wasRestored)this.ledger.initial+=record.volume;
    }
    this.restored.delete(id);
    const cached=this.reattachSources?.get(id);if(cached){for(const c of column.nodes){const old=cached.find(n=>n.bottom===c.bottom&&n.roof===c.roof);if(old)c.backgroundInlets=old.backgroundInlets||[];}this.reattachSources.delete(id);}
    this.updateColumnSource(column);
    this.engine.flowCells.delete(id);this.engine.pressureVolumes.delete(id);
    this.engine.pressureInlets.delete(id);this.engine.pressureDrains.delete(id);
    this.dirty.add(id);return column;
  }
  naturalRiver(x,z){
    return this.sourceRiverLookup?this.sourceRiverLookup(x,z):this.readNaturalRiver(x,z);
  }
  readNaturalRiver(x,z){
    const chunk=this.chunkAt(x,z);if(!chunk)return null;
    const width=this.world.chunkSize.width,index=(z-chunk.position.z)*width+x-chunk.position.x;
    const original=chunk.naturalWaterColumns?chunk.naturalWaterColumns[index]:chunk.waterColumns?.[index];
    if(original?.kind!==(this.isLava?'lava':'river'))return null;
    const bed=chunk.naturalWaterGround?.[index]??original.bed??chunk.hydrologyGround?.[index];
    const water=voxelWaterColumn(original,bed);
    return water?{chunk,index,original,water}:null;
  }
  // Follow the ORIGINAL directed river, even when its simulated water is
  // now dry. Each new column adopts its real initial finite volume once.
  // Never create a spring or erase water just because a dam was built.
  traceRiverFrom(x,z){
    const id=ck(x,z);if(this.riverTraced.has(id)||this.riverTraced.size>=BASIN_SAVED_COLUMNS)return;
    const river=this.naturalRiver(x,z);if(!river)return;
    const fx=river.original.flowX||0,fz=river.original.flowZ||0,length=Math.hypot(fx,fz);
    if(!length&&!this.isLava)return;
    for(const [dx,dz] of SIDES){
      if(length&&fx*dx+fz*dz<=.2*length)continue;
      const nx=x+dx,nz=z+dz,k=ck(nx,nz);
      if(this.riverTraced.has(k)||this.riverFrontier.has(k))continue;
      if(this.riverFrontier.size>=RIVER_FRONTIER_LIMIT)return;
      // Do not sample missing chunks as air, or treat a terrain boundary
      // as a new inlet. Preserve the request for when that chunk loads.
      this.riverFrontier.set(k,[nx,nz,river.water.top]);
      if(this.chunkAt(nx,nz))this.riverReady.add(k);
    }
    this.riverTraced.add(id);
  }
  advanceRiver(limit){
    let added=0,processed=0;
    for(const id of this.riverReady){
      if(added>=limit||processed++>=Math.max(8,limit*4)||this.columns.size>=BASIN_COLUMNS-64||this.nodes.size>=BASIN_NODES-16)break;
      this.riverReady.delete(id);
      const item=this.riverFrontier.get(id);if(!item)continue;
      const [x,z,upstreamHead]=item;
      if(!this.chunkAt(x,z))continue;
      const river=this.naturalRiver(x,z);
      if(!river||river.water.top>upstreamHead+.05){
        this.riverFrontier.delete(id);continue;
      }
      // A parked finite column may be reactivated only near the player.
      // Keep requests waiting if there is not enough budget or geometry.
      if(this.restored.has(id)&&!this.nearFocus(x,z,BASIN_PREWARM_RADIUS))continue;
      const before=this.columns.size,column=this.seedColumn(x,z);
      if(!column){this.riverReady.add(id);break;}
      this.riverFrontier.delete(id);
      added+=this.columns.size-before;
      this.riverAdopted+=this.columns.size-before;
      this.traceRiverFrom(x,z);
    }
    return added;
  }
  refreshRiverFrontier(chunk=null){
    if(!this.riverFrontier.size||!this.supported())return;
    const width=this.world.chunkSize.width;
    for(const [id,[x,z]] of this.riverFrontier){
      if(chunk&&(Math.floor(x/width)!==chunk.position.x/width||Math.floor(z/width)!==chunk.position.z/width))continue;
      if(this.chunkAt(x,z)&&(!this.restored.has(id)||this.nearFocus(x,z,BASIN_PREWARM_RADIUS)))this.riverReady.add(id);
    }
  }
  openInlet(water,node,x,z){
    for(let y=Math.floor(water.bottom+.5);y<water.top+.5;y++){
      if(liquidOccluder(this.world.getBlockId(x,y,z)))continue;
      if(Math.min(water.top,node.roof,y+.5)>Math.max(water.bottom,node.bottom,y-.5)+.001)return true;
    }
    return false;
  }
  // A background inlet is a previously verified open connection to
  // unmodified procedural river water, never a finite saved reservoir.
  observedInlet(c,dx,dz,head){
    const x=c.x+dx,z=c.z+dz,upstream=this.naturalRiver(x,z);
    if(!upstream||this.riverFrontier.has(ck(x,z)))return null;
    const ux=upstream.original.flowX||0,uz=upstream.original.flowZ||0;
    if(ux*(-dx)+uz*(-dz)<=.2*Math.hypot(ux,uz))return null;
    const current=upstream.chunk.waterColumns?.[upstream.index];
    const incoming=voxelWaterColumn(current,current?.bed??upstream.water.bottom);
    if(current?.kind!=='river'||current.finite||current.dynamic||!incoming||!this.openInlet(incoming,c,x,z))return null;
    const top=Math.min(head,incoming.top);
    return top>c.bottom+.001?top:null;
  }
  sampleRemoteTerrain(x,z){
    const id=ck(x,z);this.remoteSamples??=new Map();
    if(this.remoteSamples.has(id))return this.remoteSamples.get(id);
    if(this.remoteNatural.has(id)){const sample=this.remoteNatural.get(id);this.remoteSamples.set(id,sample);this.remoteRequests.delete(id);return sample;}
    if((this.remoteSampleBudget??4)<=0){if(this.remoteRequests.size<4096)this.remoteRequests.set(id,[x,z]);return undefined;}
    this.remoteSampleBudget=(this.remoteSampleBudget??4)-1;
    this.boundaryTerrain??=new MapTerrain(this.world);
    if(this.boundaryTerrain.nearbyCache.size>128)this.boundaryTerrain.nearbyCache.clear();
    const sample=this.boundaryTerrain.sample(x,z);this.remoteSamples.set(id,sample);
    if(this.remoteNatural.size>=512)this.remoteNatural.delete(this.remoteNatural.keys().next().value);
    this.remoteNatural.set(id,sample);this.remoteRequests.delete(id);return sample;
  }
  remoteInlet(c,dx,dz,head){
    const w=this.world,x=c.x+dx,z=c.z+dz;
    if(this.isLava||!regionalProcessEnabled(w?.regions,x,z)||w.terrainVersion!==6||!w.params?.biomes||!w.dataStore?.get)return undefined;
    if(this.ownsColumn(x,z)||this.riverFrontier.has(ck(x,z)))return null;
    const sample=this.sampleRemoteTerrain(x,z);
    if(sample===undefined)return undefined;
    if(!sample?.stableWater||sample.waterKind!=='river'||!Number.isFinite(sample.waterY))return null;
    const fx=sample.flowX||0,fz=sample.flowZ||0;
    if(fx*(-dx)+fz*(-dz)<=.2*Math.hypot(fx,fz))return null;
    const bottom=sample.height+.5,top=Math.min(head,sample.waterY+.25),width=w.chunkSize.width;
    const cx=Math.floor(x/width)*width,cz=Math.floor(z/width)*width,lx=x-cx,lz=z-cz;
    // The true saved floor is authoritative. A dug channel/reservoir must be
    // simulated as finite water rather than reintroduced as a natural inlet.
    if(w.dataStore.get(cx,cz,lx,Math.floor(bottom-.5),lz)!==undefined)return null;
    for(let y=Math.floor(bottom+.5);y<top+.5;y++){
      const edited=w.dataStore.get(cx,cz,lx,y,lz);
      if(edited!==undefined&&liquidOccluder(edited))continue;
      const lo=Math.max(bottom,c.bottom,y-.5),hi=Math.min(top,c.roof,y+.5);
      if(hi>lo+.001)return top;
    }
    return null;
  }
  applyKnownSource(c){
    c.sourceRate=0;c.sourceHead=0;
    const sourceRate=liquidProfile(this.world?.type).sourceRate*(this.isLava?1:this.regionalSourceMultiplier(c.x,c.z));
    if(Number.isFinite(c.springHead)&&c.springHead>c.bottom+.001){
      c.sourceRate=sourceRate;c.sourceHead=c.springHead;return;
    }
    if(this.isLava)return;
    for(const [dx,dz,head] of c.backgroundInlets||[]){
      const x=c.x+dx,z=c.z+dz;
      // Owned includes detached and parked finite water. Never turn its
      // stored volume into an inexhaustible boundary source.
      if(this.ownsColumn(x,z)||this.riverFrontier.has(ck(x,z)))continue;
      if(head>c.bottom+.001){c.sourceRate=sourceRate;c.sourceHead=Math.max(c.sourceHead,head);}
    }
  }
  updateColumnSource(column){
    const loaded=!!column.chunk&&this.chunkAt(column.x,column.z)===column.chunk;
    const river=loaded?this.naturalRiver(column.x,column.z):null;
    for(const c of column.nodes){
      if(!loaded){
        // Recheck any visible boundary neighbor. A newly placed dam or
        // managed reservoir must disable the old inlet immediately.
        // Detached spans without any known inlet need no terrain lookup.
        if(!c.backgroundInlets?.length&&!Number.isFinite(c.springHead)&&!c.sourceRate)continue;
        if(c.backgroundInlets?.length)c.backgroundInlets=c.backgroundInlets.flatMap(([dx,dz,head])=>{
          if(this.ownsColumn(c.x+dx,c.z+dz))return [];
          if(!this.chunkAt(c.x+dx,c.z+dz)){
            const verified=this.remoteInlet(c,dx,dz,head);
            return verified===undefined?[[dx,dz,head]]:verified===null?[]:[[dx,dz,verified]];
          }
          const next=this.observedInlet(c,dx,dz,head);
          return next===null?[]:[[dx,dz,next]];
        });
        this.applyKnownSource(c);continue;
      }
      const cached=c.backgroundInlets||[];
      c.springHead=null;c.backgroundInlets=[];
      if(this.engine.regionalWater?.enabled(column.x,column.z)){
        const original=column.chunk?.naturalWaterColumns?.[column.index],lake=original?.kind==='lake'&&original.stable?voxelWaterColumn(original,column.chunk.naturalWaterGround?.[column.index]):null;
        if(lake&&c.bottom<=lake.bottom+.001&&c.roof>lake.bottom+.001)c.springHead=lake.top+2;
      }
      if(river&&c.bottom<=river.water.bottom+.001&&c.roof>river.water.bottom+.001){
        const {original,water}=river;
        if(original.source)c.springHead=water.top+1;
        else if(!this.isLava){
          const fx=original.flowX||0,fz=original.flowZ||0,length=Math.hypot(fx,fz);
          if(length)for(const [dx,dz] of SIDES){
            if(fx*dx+fz*dz>=-.2*length||this.ownsColumn(c.x+dx,c.z+dz))continue;
            const old=cached.find(v=>v[0]===dx&&v[1]===dz);
            const remote=this.chunkAt(c.x+dx,c.z+dz)?undefined:this.remoteInlet(c,dx,dz,water.top);
            const head=this.chunkAt(c.x+dx,c.z+dz)?this.observedInlet(c,dx,dz,water.top):remote!==undefined?remote:old?Math.min(water.top,old[2]):null;
            if(head!==null&&head>c.bottom+.001)c.backgroundInlets.push([dx,dz,head]);
          }
        }
      }
      this.applyKnownSource(c);
    }
  }
  regionalSourceMultiplier(x,z){
    const w=this.world,clock=this.engine.regionalClock;
    if(this.engine.regionalWater?.enabled(x,z))return 1;
    if(!regionalProcessEnabled(w?.regions,x,z)||!clock||w.hybridProtectedSet?.has(ck(Math.floor(x/32),Math.floor(z/32))))return 1;
    const key=ck(Math.floor(x/32),Math.floor(z/32));
    const period=clock.day*144+Math.floor(clock.timeMs/8333.333);
    if(this.regionalRunoffPeriod!==period){this.regionalRunoffPeriod=period;this.regionalRunoffCache=new Map();}
    if(!this.regionalRunoffCache.has(key))this.regionalRunoffCache.set(key,regionalRunoff(w.regions,w.params.seed,Math.floor(x/32)*32+16,Math.floor(z/32)*32+16,clock));
    return this.regionalRunoffCache.get(key);
  }
  updateSources(){
    this.remoteSamples=new Map();this.remoteSampleBudget=4;
    let inspected=0;for(const [id,[x,z]] of this.remoteRequests){
      if(this.remoteSampleBudget<=0||inspected++>=16)break;
      this.sampleRemoteTerrain(x,z);this.remoteRequests.delete(id);
    }
    const supported=this.supported();
    // This pass only reads procedural water and current geometry. Reuse
    // lookups within it, never across simulation steps or block edits.
    this.sourceChunkLookup=memoizePass((cx,cz)=>this.world.getChunk(cx,cz));
    this.sourceRiverLookup=memoizePass((x,z)=>this.readNaturalRiver(x,z));
    try{
      for(const column of this.columns.values())if(supported||this.chunkAt(column.x,column.z)===column.chunk)this.updateColumnSource(column);
    }finally{this.sourceChunkLookup=null;this.sourceRiverLookup=null;}
  }
  assignVolume(column,bottom,volume,kind=null){
    let remaining=volume;
    const eligible=this.isLava?column.nodes.filter(c=>Number.isFinite(bottom)?c.roof>bottom+.001:c.outdoor):column.nodes;
    const spans=[...eligible].sort((a,b)=>Math.abs(a.bottom-bottom)-Math.abs(b.bottom-bottom));
    for(const c of spans){const add=Math.min(remaining,Math.max(0,capacity(c)-c.volume));c.volume+=add;if(add>0&&kind)c.kind=this.isLava?'lava':kind;remaining-=add;if(remaining<eps)break;}
    return remaining;
  }
  edit(x,y,z){
    if(!this.supported())return false;
    this.environmentIndex=null;this.setFocus(x,z);
    const id=ck(x,z),old=this.columns.get(id);
    if(old){
      this.reattachSources.set(id,old.nodes);
      const records=old.nodes.map(c=>({bottom:c.bottom,volume:c.volume,kind:c.kind}));
      for(const c of old.nodes)this.nodes.delete(nk(c));this.columns.delete(id);this.active=null;
      this.restored.set(id,records);this.seedColumn(x,z);
      if(this.isLava)for(const n of old.nodes)if(!this.nodes.has(nk(n)))this.cooling.delete(nk(n));
    }
    // The edited destination gets its slot before lake discovery does.
    if(!old)this.seedColumn(x,z);
    this.traceRiverFrom(x,z);
    const queue=[],seen=new Set();
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
      const wx=x+dx,wz=z+dz,chunk=this.chunkAt(wx,wz);if(!chunk)continue;
      const width=this.world.chunkSize.width,index=(wz-chunk.position.z)*width+wx-chunk.position.x;
      if(this.ownsColumn(wx,wz)||chunk.waterColumns?.[index])queue.push([wx,wz]);
    }
    let i=0;const initialSize=this.columns.size;
    for(;i<queue.length&&this.columns.size<BASIN_COLUMNS;i++){
      if(this.columns.size-initialSize>=64)break;
      const [wx,wz]=queue[i],k=ck(wx,wz);if(!this.nearFocus(wx,wz)||seen.has(k))continue;seen.add(k);
      const c=this.seedColumn(wx,wz);if(!c)continue;
      this.traceRiverFrom(wx,wz);
      if(!c.nodes.some(n=>n.volume>.00001))continue;
      for(const [dx,dz] of SIDES){
        if(!this.nearFocus(wx+dx,wz+dz))continue;
        const next=this.seedColumn(wx+dx,wz+dz);
        if(next?.nodes.some(n=>n.volume>.00001))queue.push([wx+dx,wz+dz]);
      }
    }
    this.activation.push(...queue.slice(i));
    // The edited dry cell becomes a candidate as soon as its bank opens.
    if(queue.length)this.seedColumn(x,z);
    this.environmentIndex=null;this.publish();return true;
  }
  expand(){
    this.environmentIndex=null;
    if(this.columns.size>=BASIN_COLUMNS){this.activation.length=0;return;}
    const budget=this.prewarmBudget();
    let added=this.advanceRiver(Math.min(8,Math.max(2,Math.floor(budget/2))));
    added+=this.warmParked(Math.min(budget,ACTIVATION_BUDGET-added));let processed=0;
    while(this.activation.length&&added<ACTIVATION_BUDGET&&processed++<64){
      const [x,z]=this.activation.shift(),before=this.columns.size;
      if(!this.nearFocus(x,z))continue;
      const column=this.seedColumn(x,z);added+=this.columns.size-before;
      if(this.isLava&&column)this.traceRiverFrom(x,z);
      if(column?.nodes.some(c=>c.volume>.00001))for(const [dx,dz] of SIDES){
        if(this.nearFocus(x+dx,z+dz)&&!this.ownsColumn(x+dx,z+dz))this.activation.push([x+dx,z+dz]);
      }
    }

    for(const c of [...this.nodes.values()]){
      if(c.volume<.002||!this.columns.get(ck(c.x,c.z))?.chunk||this.chunkAt(c.x,c.z)!==this.columns.get(ck(c.x,c.z))?.chunk)continue;
      const head=c.bottom+c.volume;
      for(const [dx,dz] of SIDES){
        const x=c.x+dx,z=c.z+dz;if(!this.nearFocus(x,z,ACTIVE_RADIUS)||this.ownsColumn(x,z))continue;
        if(added>=ACTIVATION_BUDGET)return;
        const chunk=this.chunkAt(x,z);if(!chunk)continue;
        const index=(z-chunk.position.z)*this.world.chunkSize.width+x-chunk.position.x;
        if(chunk.waterColumns?.[index]&&!this.nearFocus(x,z))continue;
        const bed=chunk.hydrologyGround?.[(z-chunk.position.z)*this.world.chunkSize.width+x-chunk.position.x];
        if(Number.isFinite(bed)&&bed>=head&&c.outdoor)continue;
        if(this.seedColumn(x,z)){added++;if(this.isLava)this.traceRiverFrom(x,z);}
      }
    }
  }
  update(dt,position=null){
    if(Number.isFinite(dt)&&dt>0)this.frameSeconds=this.frameSeconds*.94+Math.min(.2,dt)*.06;
    if(position&&Number.isFinite(position.x)&&Number.isFinite(position.z)&&(!this.focus||Math.max(Math.abs(position.x-this.focus.x),Math.abs(position.z-this.focus.z))>8))this.setFocus(position.x,position.z);
    this.flushMeshes();
    if(!this.columns.size&&!this.activation.length&&!this.prewarm.length&&!this.riverReady.size)return;
    this.accumulator=Math.min(.3,this.accumulator+Math.max(0,dt));
    if(this.accumulator>=BASIN_STEP){
      const trace=this.diagnostics?.begin();
      let part=this.diagnostics?.begin();
      this.syncLoadedColumns();this.expand();this.environmentIndex=null;this.releaseDisplaced();
      if(part)this.diagnostics.end('basinDiscovery',part);part=this.diagnostics?.begin();
      const chunks=new Set();
      let detached=0;
      for(const column of this.columns.values())if(column.chunk&&this.chunkAt(column.x,column.z)===column.chunk)chunks.add(column.chunk);else if(!column.chunk)detached++;
      if(!this.active||chunks.size!==this.activeChunks.size||[...chunks].some(c=>!this.activeChunks.has(c))){
        this.activeChunks=chunks;
        this.active=this.supported()?new Map(this.nodes):new Map([...this.nodes].filter(([,c])=>chunks.has(this.columns.get(ck(c.x,c.z))?.chunk)));
        this.topology=basinTopology(this.active);
      }
      const active=this.active;
      this.updateSources();
      if(part)this.diagnostics.end('basinTopologySources',part);part=this.diagnostics?.begin();
      const result=stepBasinWater(active,BASIN_STEP,{evaporation:.00008,infiltration:1,topology:this.topology,profile:liquidProfile(this.world?.type),sourceSupply:(c,q)=>this.engine.regionalWater?.withdraw(c.x,c.z,q),infiltrationSink:(c,q)=>this.engine.regionalWater?.returnGround(c.x,c.z,q)});
      const regional=this.engine.regionalWater;
      if(regional&&this.world.regions?.watershedVersion===1){
        if(this.springActive!==active){this.springActive=active;this.springIterator=active.values();}
        let inspected=0,work=0;
        while(inspected++<Math.min(128,active.size)&&work<16){
          let entry=this.springIterator.next();if(entry.done){this.springIterator=active.values();entry=this.springIterator.next();}if(entry.done)break;
          const c=entry.value;if(c.outdoor||c.volume>=capacity(c)||!regional.enabled(c.x,c.z))continue;
          const column=this.columns.get(ck(c.x,c.z));if(!column?.chunk)continue;work++;
          const conductance=roofConductance(c.roof,column.top+.5,y=>this.world.getBlockId(c.x,y,c.z));
          if(conductance<=0)continue;
          const wanted=Math.min(capacity(c)-c.volume,conductance*Math.sqrt(regional.groundwater(c.x,c.z))*BASIN_STEP);
          const q=regional.withdraw(c.x,c.z,wanted,true)||0;c.volume+=q;this.ledger.exchangeIn+=q;
        }
        regional.lastSpringWork=work;
      }
      if(part)this.diagnostics.end('basinSolve',part);part=this.diagnostics?.begin();
      for(const k of ['supplied','evaporated','infiltrated','discharged'])this.ledger[k]+=result[k];
      for(const c of active.values()){
        const id=ck(c.x,c.z);
        if(!this.columns.get(id)?.chunk)continue; // remote physics has no visual work
        if(waterFlowChanged(c))this.flowDirty.add(id);
        const incoming=visualFallSignature(c.visualIncomingFalls);
        if(incoming!==(c.renderedIncomingFalls||'')){this.dirty.add(id);c.renderedIncomingFalls=incoming;}
        if((c.volume>.001)!==((c.renderedVolume||0)>.001)||(!c.outdoor&&(c.volume>=capacity(c)-.001)!==((c.renderedVolume||0)>=capacity(c)-.001))||Math.abs(c.volume-(c.renderedVolume??-1))>LEVEL_DELTA||fallChanged(c))this.dirty.add(id);
      }
      // Detached changes are included in autosave even without a mesh update.
      if(detached>0&&(result.supplied||result.transferred||result.infiltrated||result.evaporated||result.discharged))this.engine.onChange();
      if(this.isLava){this.coolingElapsed+=BASIN_STEP;if(this.coolingElapsed>=1-1e-8){const elapsed=this.coolingElapsed;this.coolingElapsed=0;this.updateLavaCooling(elapsed,position);}}
      if(part)this.diagnostics.end('basinPresentation',part);
      this.accumulator-=BASIN_STEP;
      if(trace)this.diagnostics.end('basinStep',trace);
    }
    this.visualElapsed+=dt;if(this.visualElapsed>=VISUAL_STEP){this.publish();this.visualElapsed=0;}
  }
  // A bounded solid-block conversion happens AFTER the fluid solve.
  // Never crystallize inside an unloaded chunk or the player's body.
  updateLavaCooling(dt,position=null){
    if(!this.isLava)return;
    const candidates=[];let changed=false;
    for(const [key,c] of this.nodes){
      const column=this.columns.get(ck(c.x,c.z));
      if(!column?.chunk||this.chunkAt(c.x,c.z)!==column.chunk){c.thermalPeak=0;continue;}
      const before=this.cooling.get(key)||0;
      const peak=c.thermalPeak||0;c.thermalPeak=0;
      const next=coolLava(before,dt,{volume:c.volume,outdoor:c.outdoor,sourceRate:c.sourceRate,throughput:peak,full:c.volume>=capacity(c)-.001});
      if(next!==before){if(next>0)this.cooling.set(key,next);else this.cooling.delete(key);changed=true;}
      const stage=lavaCrustStage(next);
      if(stage!==(c.coolingStage||0)){c.coolingStage=stage;this.dirty.add(ck(c.x,c.z));}
      const y=solidificationY(c,next);
      if(y===null||peak>=.005||this.world.getBlockId(c.x,y,c.z)!==0)continue;
      if(position&&Math.abs(c.x-position.x)<1.5&&Math.abs(c.z-position.z)<1.5&&y>position.y-3&&y<position.y+1)continue;
      candidates.push({c,key,y});
    }
    // Rotate candidates instead of repeatedly selecting the same reservoir.
    if(candidates.length){
      const start=this.coolingCursor%candidates.length;let done=0,attempted=new Set();
      for(let i=0;i<candidates.length&&done<2&&i<16;i++){
        const {c,key,y}=candidates[(start+i)%candidates.length],id=ck(c.x,c.z);
        if(attempted.has(id)||this.nodes.get(key)!==c)continue;attempted.add(id);
        const column=this.columns.get(id);
        if(!column?.chunk||typeof this.world.addBlock!=='function')continue;
        if(!this.world.addBlock(c.x,y,c.z,19,false))continue;
        c.volume-=1;this.ledger.solidified=(this.ledger.solidified||0)+1;
        this.cooling.delete(key);this.reattachSources.set(id,column.nodes);
        const records=column.nodes.map(n=>({bottom:n.bottom,volume:n.volume,kind:n.kind}));
        for(const n of column.nodes)this.nodes.delete(nk(n));
        this.columns.delete(id);this.active=null;this.restored.set(id,records);
        this.environmentIndex=null;this.seedColumn(c.x,c.z);this.dirty.add(id);
        done++;changed=true;
      }
      this.coolingCursor=(start+Math.max(1,done))%candidates.length;
    }
    if(changed)this.engine.onChange();
  }
  coolingRecords(){
    // Drop old floor keys after edits; parked spans retain their clock.
    return [...this.cooling].flatMap(([key,value])=>{
      const [x,z,bottom]=key.split(',').map(Number),id=ck(x,z);
      if(!this.nodes.has(key)&&!this.restored.get(id)?.some(r=>r.bottom===bottom))return [];
      return [[x,z,bottom,value]];
    });
  }
  releaseDisplaced(){
    for(const [id,v] of this.displaced){
      const [x,z]=id.split(',').map(Number);let remaining=v;
      for(const [dx,dz] of [[0,0],...SIDES]){
        if(remaining<=0)break;
        const c=this.columns.get(ck(x+dx,z+dz));
        if(c&&(this.supported()||this.chunkAt(c.x,c.z)===c.chunk)){
          const before=remaining;
          remaining=this.assignVolume(c,-Infinity,remaining);
          // A sealed, full span must not request identical water meshes
          // every tick while its displaced water waits for free capacity.
          if(remaining<before)this.dirty.add(ck(c.x,c.z));
        }
      }
      if(remaining>0)this.displaced.set(id,remaining);else this.displaced.delete(id);
    }
  }
  publish(){
    if(!this.dirty.size&&!this.flowDirty.size)return;
    const physicalChanged=this.dirty.size>0;
    const env=this.engine.environment,refresh=new Set(),flowRefresh=new Set();let caveChanged=false;
    for(const id of this.dirty){
      const column=this.columns.get(id);if(!column?.chunk||this.chunkAt(column.x,column.z)!==column.chunk)continue;
      caveChanged=this.writeColumn(id,column,refresh)||caveChanged;
    }
    for(const id of this.flowDirty){
      const column=this.columns.get(id);if(!column?.chunk||this.chunkAt(column.x,column.z)!==column.chunk)continue;
      if(!this.dirty.has(id)){
        const outdoor=column.nodes.find(c=>c.outdoor),cell=column.chunk.waterColumns?.[column.index];
        if(outdoor&&cell?.finite&&Math.abs(cell.bed-outdoor.bottom)<.001){cell.flowX=outdoor.flowX||0;cell.flowZ=outdoor.flowZ||0;}
        for(const c of column.nodes)c.renderedFlow=waterFlowVector(c);
      }
      this.columnNeighbours(column,flowRefresh);
    }
    this.dirty.clear();this.flowDirty.clear();if(caveChanged)env.revision++;
    if(flowRefresh.size)env.flowRevision=(env.flowRevision||0)+1;
    for(const chunk of refresh)this.meshQueue.add(chunk);
    for(const chunk of flowRefresh)if(!this.meshQueue.has(chunk))chunk.refreshWaterFlow?.();
    if(physicalChanged)this.engine.onChange();
  }
  writeColumn(id,column,refresh=this.meshQueue){
    const env=this.engine.environment;let caveChanged=false;
    const {chunk,index,x,z}=column;
    this.ensureColumnStorage(chunk);
    // Delete only this column's old spans, never scan the whole water map.
    const oldColumn=env.columns.get(id),oldCavities=oldColumn?.cavities||[];
    for(const c of oldCavities)env.water.delete(nk(c));
    const outdoor=column.nodes.find(c=>c.outdoor),wet=outdoor?.volume>.00001?outdoor:null;
    chunk.waterColumns[index]=wet?{kind:wet.kind,bed:wet.bottom,y:wet.bottom+wet.volume-.25,depth:wet.volume,
      dynamic:true,finite:true,stable:false,source:wet.sourceRate>0,flowing:true,...(this.isLava?{coolingStage:wet.coolingStage||0}:{}),
      flowX:wet.flowX||0,flowZ:wet.flowZ||0,fallRate:wet.visualFallRate??wet.fallRate??0,fallEdges:wet.visualFallEdges??wet.fallEdges,fallWidth:fallWidth(wet.visualFallRate??wet.fallRate??0)}:null;
    const cavities=column.nodes.filter(c=>!c.outdoor);
    // Outdoor receiving spans participate only in waterfall geometry: their
    // water volume and top surface remain exclusively in chunk.waterColumns.
    const outdoorFallReceiver=outdoor??null;
    const incomingVisual=!!outdoorFallReceiver?.visualIncomingFalls?.length||cavities.some(c=>c.visualIncomingFalls?.length??c.incomingFalls?.length);
    const snowTop=column.snowTop??column.top;
    // Publishing water must not reset the independent weather clock.
    const snowTime=oldColumn?.chunk===chunk&&(oldColumn.snowTop??oldColumn.top)===snowTop?oldColumn.snowTime:undefined;
    env.columns.set(id,{x,z,chunk,top:column.top,snowTop,snowTime,cavities,basinOwned:true,incomingVisual,outdoorFallReceiver});
    if(oldColumn?.incomingVisual||incomingVisual||oldCavities.some(c=>(c.renderedVolume||0)>.001)||cavities.some(c=>c.volume>.001||(c.visualIncomingFalls?.length??c.incomingFalls?.length)))caveChanged=true;
    for(const c of cavities)env.water.set(nk(c),c.volume);
    const light=this.world.voxelLightRegions;
    if(light?.cache.size)light.invalidateSources({minX:x,maxX:x,minY:0,maxY:this.world.chunkSize.height-1,minZ:z,maxZ:z});
    for(const c of column.nodes){c.renderedVolume=c.volume;c.renderedFallRate=c.fallRate||0;c.renderedFallWidths=fallWidths(c);c.renderedFlow=waterFlowVector(c);}
    this.columnNeighbours(column,refresh);
    return caveChanged;
  }
  columnNeighbours(column,refresh){
    const {x,z,chunk}=column;
    const width=this.world.chunkSize.width;
    // Only vertices on a shared border can affect a neighbouring mesh.
    const lx=x-chunk.position.x,lz=z-chunk.position.z;
    const xs=[0],zs=[0];if(lx===0)xs.push(-1);if(lx===width-1)xs.push(1);
    if(lz===0)zs.push(-1);if(lz===width-1)zs.push(1);
    for(const dz of zs)for(const dx of xs){
      const n=this.world.getChunk(Math.floor(x/width)+dx,Math.floor(z/width)+dz);if(n?.loaded)refresh.add(n);
    }
  }
  presentRestored(x,z,chunk){
    const id=ck(x,z),records=this.restored.get(id);if(!records)return;
    const {spans,top,snowTop}=this.readSpans(x,z),width=this.world.chunkSize.width;
    const column={x,z,chunk,index:(z-chunk.position.z)*width+x-chunk.position.x,top,snowTop,
      nodes:spans.map(c=>({...c,finite:true,kind:this.isLava?'lava':'river',volume:0,...(this.isLava?{coolingStage:lavaCrustStage(this.cooling.get(nk(c))||0)}:{})}))};
    for(const r of records)this.assignVolume(column,r.bottom,r.volume,r.kind);
    if(this.writeColumn(id,column))this.engine.environment.revision++;
  }
  flushMeshes(){
    // A slow frame must not trigger a burst of whole-chunk allocations, nor
    // multiple catch-up simulation steps. Heights still interpolate on GPU.
    for(const chunk of this.meshQueue){
      this.meshQueue.delete(chunk);
      if(chunk.loaded){const trace=this.diagnostics?.begin();chunk.refreshWater();if(trace)this.diagnostics.end('waterChunkMesh',trace);break;}
    }
  }
  // A solidified block has already rebuilt this column's topology. Withdraw
  // from its remapped finite volume, including water displaced by the block.
  takeAfterSolidification(x,z,requested){
    const id=ck(x,z),column=this.columns.get(id);if(!column)return 0;
    let remaining=requested;
    for(const node of column.nodes){
      const taken=Math.min(remaining,node.volume);node.volume-=taken;remaining-=taken;
      if(remaining<=0)break;
    }
    const parked=this.displaced.get(id)||0,taken=Math.min(remaining,parked);
    if(taken){remaining-=taken;if(parked>taken)this.displaced.set(id,parked-taken);else this.displaced.delete(id);}
    const total=requested-remaining;
    if(total){this.ledger.exchangeOut+=total;this.dirty.add(id);}
    return total;
  }
  exchange(x,z,bottom,amount){
    const column=this.columns.get(ck(x,z));if(!column)return 0;
    const node=column.nodes.find(c=>Math.abs(c.bottom-bottom)<.001);if(!node)return 0;
    const moved=amount>0?Math.min(amount,Math.max(0,capacity(node)-node.volume)):-Math.min(-amount,node.volume);
    node.volume+=moved;if(moved>0)this.ledger.exchangeIn+=moved;else this.ledger.exchangeOut-=moved;
    this.dirty.add(ck(x,z));return moved;
  }
  detachedColumns(){let count=0;for(const c of this.columns.values())if(!c.chunk)count++;return count;}
  snapshot(){const cooling=this.isLava?this.coolingRecords():[];const snapshot={...(cooling.length?{cooling}:{}),...(this.focus?{focus:[this.focus.x,this.focus.z]}:{}),columns:[...this.columns.values()].map(c=>[c.x,c.z,c.nodes.map(n=>[n.bottom,n.volume,n.kind])]).concat([...this.restored].map(([id,nodes])=>[...id.split(',').map(Number),nodes.map(n=>[n.bottom,n.volume,n.kind||'river'])])),displaced:[...this.displaced].map(([id,v])=>[...id.split(',').map(Number),v]),...(this.riverFrontier.size?{riverFrontier:[...this.riverFrontier.values()]}:{}),...(this.supported()?{continuity:[...this.columns.values()].map(c=>[c.x,c.z,c.nodes.map(n=>[n.bottom,n.roof,!!n.outdoor,n.permeability||0,n.seepTo??null,n.seepRate||0,n.oceanHead??null,n.springHead??null,n.backgroundInlets||[]])])}:{})};if(snapshot.continuity)snapshot.continuity=recoverBasinContinuity(snapshot.columns,snapshot.continuity,BASIN_COLUMNS,BASIN_NODES);return snapshot;}
  restore(raw){
    if(this.isLava)for(const [x,z,bottom,value] of raw?.cooling||[])this.cooling.set([x,z,bottom].join(','),value);
    for(const [x,z,nodes] of raw?.columns||[])this.restored.set(ck(x,z),nodes.map(([bottom,volume,kind])=>({bottom,volume,kind})));
    for(const [x,z,v] of raw?.displaced||[])this.displaced.set(ck(x,z),v);
    this.savedNodes=[...this.restored.values()].reduce((n,rows)=>n+rows.length,0);
    // Old saves have only volumes; their topology is still rebuilt on load.
    // New saves can resume already-known unloaded passages without loading
    // chunks. Loaded terrain always supersedes the cached span geometry.
    for(const [x,z,geometry] of raw?.continuity||[]){
      const id=ck(x,z),records=this.restored.get(id);
      if(!records||geometry.length!==records.length||this.columns.size>=BASIN_COLUMNS||this.nodes.size+records.length>BASIN_NODES)continue;
      const byBottom=new Map(geometry.map(g=>[g[0],g]));
      if(records.some(r=>!byBottom.has(r.bottom)))continue;
      const column={x,z,chunk:null,nodes:[]};
      for(const r of records){
        const [,roof,outdoor,permeability,seepTo,seepRate,oceanHead,springHead,backgroundInlets]=byBottom.get(r.bottom);
        if(roof<r.bottom+r.volume-1e-8||roof<=r.bottom){column.nodes.length=0;break;}
        column.nodes.push({x,z,bottom:r.bottom,roof,outdoor,permeability,seepTo,seepRate,oceanHead:oceanHead??undefined,springHead,backgroundInlets,finite:true,kind:this.isLava?'lava':r.kind,volume:r.volume,...(this.isLava?{coolingStage:lavaCrustStage(this.cooling.get([x,z,r.bottom].join(','))||0)}:{})});
      }
      if(column.nodes.length!==records.length)continue;
      this.columns.set(id,column);this.restored.delete(id);
      for(const n of column.nodes)this.nodes.set(nk(n),n);
    }
    const origin=raw?.focus||raw?.columns?.[0];
    if(origin)this.focus={x:origin[0],z:origin[1]};
    this.ledger.initial=this.total();
    for(const item of raw?.riverFrontier||[])this.riverFrontier.set(ck(item[0],item[1]),item);
    this.refreshPrewarm();this.refreshRiverFrontier();
  }
  reconcileChunk(chunk){
    this.environmentIndex=null;
    for(const id of [...this.restored.keys()]){
      const [x,z]=id.split(',').map(Number),width=this.world.chunkSize.width;
      if(Math.floor(x/width)===chunk.position.x/width&&Math.floor(z/width)===chunk.position.z/width){
        // Keep small existing saves' immediate restoration behavior. For
        // large saves, publish the stored surface immediately, then warm
        // the physics in bounded batches before the player reaches it.
        if(this.columns.size+this.restored.size<2048){if(this.seedColumn(x,z))continue;}
        this.presentRestored(x,z,chunk);this.queuePrewarm(x,z);
      }
    }
    for(const [id,c] of [...this.columns])if(c.chunk!==this.chunkAt(c.x,c.z)&&this.chunkAt(c.x,c.z)===chunk){
      (this.reattachSources??=new Map()).set(id,c.nodes);
      this.restored.set(id,c.nodes.map(n=>({bottom:n.bottom,volume:n.volume,kind:n.kind})));
      for(const n of c.nodes)this.nodes.delete(nk(n));this.columns.delete(id);this.active=null;this.seedColumn(c.x,c.z);
    }
    this.refreshRiverFrontier(chunk);
    // Chunks may finish loading after the player's first focus scan. Queue
    // their nearby natural lava without waiting for another movement.
    if(this.isLava&&this.focus){
      const width=this.world.chunkSize.width,queued=new Set(this.activation.map(p=>ck(...p)));
      for(let z=0;z<width;z++)for(let x=0;x<width;x++){
        const wx=chunk.position.x+x,wz=chunk.position.z+z,id=ck(wx,wz);
        if(this.nearFocus(wx,wz)&&!this.ownsColumn(wx,wz)&&!queued.has(id)&&this.naturalRiver(wx,wz)){
          this.activation.push([wx,wz]);queued.add(id);
        }
      }
    }
    this.environmentIndex=null;this.publish();
  }
}
