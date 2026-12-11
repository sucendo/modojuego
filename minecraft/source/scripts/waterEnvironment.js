import {WaterThermalMemory,waterAmbient,springTemperature,thermalWaterState,thermalEvaporation} from './waterThermal.js';
import {terrainThermalMaterial,lavaTemperature} from './lavaThermal.js';
import {geothermalAt,geothermalDischarge} from './regionalGeothermal.js';
import {naturalProfileAt,regionalProcessEnabled} from './worldRegions.js';
import {evolveSoil} from './soilEvolution.js';
import {aquiferRecharge,aquiferRelease} from './regionalHydrology.js';
import {moistureSupported,defaultMoisture,moistureTint,soilTransition} from './soilMoisture.js';
// Local cavity water and snow. No renderer dependency; all rates use game
// seconds. Solid geometry is authoritative, including player-built seals.
import { evolveSnow } from './snowEvolution.js';
import { voxelWaterColumn } from './waterVoxelsV1134.js';
import {recordCaveFall} from './caveFalls.js';
import {porousConductance,roofConductance,seepageRate} from './caveSeepage.js';
import {stabilizeFalls,freeFallRoute,visualFallSignature} from './fallContinuity.js';

export const ENVIRONMENT_LIMIT = 16384;
// Preserve drained-cavity markers and snow history on long-lived worlds.
export const WATER_HISTORY_LIMIT=65536,SNOW_HISTORY_LIMIT=65536;
export const CAVITY_STEP = .25;
const SIDES = [[1,0],[-1,0],[0,1],[0,-1]];
const OPEN = new Set([0,9,21]);
const SNOW_SUPPORT = new Set([1,2,3,4,5,6,7,8,10,11,12,14,15,16,17,18,19,20,26,27,28,...Array.from({length:34},(_,i)=>i+29)]);
const key = (x,z) => `${x},${z}`;
const nodeKey = c => `${c.x},${c.z},${c.bottom}`;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
export function permeability(id) { return porousConductance(id); }

export function surfaceWater(world,x,z) {
  const width=world.chunkSize?.width??32;
  const chunk=world.getChunk?.(Math.floor(x/width),Math.floor(z/width));
  if(!chunk?.loaded)return null;
  const lx=x-chunk.position.x,lz=z-chunk.position.z,i=lz*width+lx;
  const column=chunk.waterColumns?.[i];
  const water=voxelWaterColumn(column,chunk.hydrologyGround?.[i]);
  return water ? {...water,x,z,chunk,index:i,column}:null;
}

export function waterAtPoint(world,position) {
  const x=Math.floor(position.x+.5),z=Math.floor(position.z+.5);
  const y=Math.floor(position.y+.5);
  if(!OPEN.has(world.getBlockId(x,y,z)))return null;
  const surface=surfaceWater(world,x,z);
  if(surface&&position.y>=surface.bottom&&position.y<surface.top-.015)
    return {...surface,depth:surface.top-position.y};
  const model=world.hydrology?.environment;
  for(const c of model?.columns.get(key(x,z))?.cavities??[]){
    const volume=model.water.get(nodeKey(c))??0;
    const top=c.bottom+Math.min(c.roof-c.bottom,volume);
    if(position.y>=c.bottom&&position.y<top-.015)
      return {bottom:c.bottom,top,depth:top-position.y,kind:'underground'};
  }
  return null;
}

// Equal-sized 1x1 cavity columns, separated by their REAL floors and roofs.
// A full tunnel transmits head from connected higher water without creating
// extra volume or rendering water through its roof. No compressible springs.
export function stepCavities(nodes,volumes,dt=CAVITY_STEP,drainScale=1,inPlace=false,preserveIncoming=false) {
  dt=clamp(Number(dt)||0,0,CAVITY_STEP);
  const delta=new Map(),heads=new Map(),spent=new Map();
  const add=(k,v)=>delta.set(k,(delta.get(k)||0)+v);
  const columns=new Map();
  for(const [k,c] of nodes){
    if(!preserveIncoming)c.incomingFalls=null;
    const ck=key(c.x,c.z);
    if(!columns.has(ck))columns.set(ck,[]);
    columns.get(ck).push([k,c]);
    const volume=volumes.get(k)||0;
    heads.set(k,Math.max(c.bottom+volume,
      volume>=c.roof-c.bottom-.001?(c.boundaryHead??-Infinity):-Infinity));
  }
  const edges=[];
  for(const [k,c] of nodes)for(const [dx,dz] of [[1,0],[0,1]])
    for(const [nk,n] of columns.get(key(c.x+dx,c.z+dz))??[]){
      const sill=Math.max(c.bottom,n.bottom),roof=Math.min(c.roof,n.roof);
      if(roof>sill+.02)edges.push({k,nk,sill,roof});
    }
  // Highest head first, transmitted only through already flooded cells.
  // A dry air pocket cannot carry pressure to another chamber.
  const adjacency=new Map([...nodes.keys()].map(k=>[k,[]]));
  for(const e of edges){adjacency.get(e.k).push([e.nk,e]);adjacency.get(e.nk).push([e.k,e]);}
  const queue=[...nodes.keys()].sort((a,b)=>heads.get(b)-heads.get(a));
  for(let i=0;i<queue.length&&i<nodes.size*8;i++){
    const k=queue[i],head=heads.get(k);
    for(const [nk,e] of adjacency.get(k)){
      const n=nodes.get(nk);
      if((volumes.get(nk)||0)<n.roof-n.bottom-.001||head<=e.sill+.02)continue;
      if(head>heads.get(nk)+.001){heads.set(nk,head);queue.push(nk);}
    }
  }
  // Propose every edge from one snapshot, then scale all outgoing edges
  // together. Rotating iteration order cannot multiply a cell's water.
  const proposals=[],requested=new Map();
  for(const e of edges){
    let from=e.k,to=e.nk;
    if(heads.get(from)<heads.get(to))[from,to]=[to,from];
    const head=heads.get(from),diff=head-Math.max(heads.get(to),e.sill);
    if(diff<=.003||head<=e.sill+.003)continue;
    const amount=Math.min(.35*dt,diff*.55*dt);
    proposals.push({from,to,amount});requested.set(from,(requested.get(from)||0)+amount);
  }
  for(const {from,to,amount} of proposals){
    const donor=volumes.get(from)||0,n=nodes.get(to);
    const available=donor*.45;
    const scaled=amount*Math.min(1,available/(requested.get(from)||1));
    const room=Math.max(0,n.roof-n.bottom-(volumes.get(to)||0)-(delta.get(to)||0));
    const moved=Math.min(scaled,room,Math.max(0,donor-(spent.get(from)||0)));
    add(from,-moved);add(to,moved);spent.set(from,(spent.get(from)||0)+moved);
    const source=nodes.get(from),f=recordCaveFall(source,n,moved,dt,Math.min(source.roof,source.bottom+donor));if(f)f.peer=from;
  }
  let drained=0;
  // Proposals are complete; only each node's own original volume is read below.
  const result=inPlace?volumes:new Map(volumes);
  for(const [k,c] of nodes){
    let v=Math.max(0,(volumes.get(k)||0)+(delta.get(k)||0));
    // Explicit off-domain drainage represents deeper aquifers, not another
    // visible cave. A sealed construction floor has no such natural drain.
    const loss=Math.min(v,(c.drain??0)*v*dt*drainScale);
    v-=loss;drained+=loss;result.set(k,v);
  }
  return {volumes:result,drained,heads};
}

// Keep the existing Map API, while locating saved cavity spans locally.
// Existing-value updates allocate no new index entries.
export class ColumnWaterMap extends Map {
  byColumn=new Map();
  constructor(entries){super();if(entries)for(const [k,v] of entries)this.set(k,v);}
  set(k,v){
    if(!this.has(k)){const column=k.slice(0,k.lastIndexOf(','));if(!this.byColumn.has(column))this.byColumn.set(column,new Set());this.byColumn.get(column).add(k);}
    return super.set(k,v);
  }
  delete(k){
    const removed=super.delete(k);if(removed){const column=k.slice(0,k.lastIndexOf(',')),keys=this.byColumn.get(column);keys?.delete(k);if(!keys?.size)this.byColumn.delete(column);}return removed;
  }
  clear(){super.clear();this.byColumn.clear();}
}

// Snow history remains complete in saves. The renderer only visits loaded
// chunks via this spatial index, not every explored column in the world.
export class EnvironmentalCoverMap extends Map {
 constructor(){super();this.byChunk=new Map();}
 chunkKey(x,z){return key(Math.floor(x/32),Math.floor(z/32));}
 set(k,v){
  if(!this.has(k)){const id=this.chunkKey(v.x,v.z);if(!this.byChunk.has(id))this.byChunk.set(id,new Set());this.byChunk.get(id).add(k);}
  return super.set(k,v);
 }
 delete(k){const v=this.get(k);if(!super.delete(k))return false;
  const id=this.chunkKey(v.x,v.z),keys=this.byChunk.get(id);keys?.delete(k);if(!keys?.size)this.byChunk.delete(id);return true;}
 clear(){super.clear();this.byChunk.clear();}
 *loadedEntries(world){
  if(!world.chunkIndex?.values||world.chunkSize?.width!==32){yield* this;return;}
  for(const chunk of world.chunkIndex.values()){
   if(!chunk.loaded)continue;
   for(const k of this.byChunk.get(this.chunkKey(chunk.position.x,chunk.position.z))??[]){
    const value=this.get(k);if(value)yield [k,value];
   }
  }
 }
}
export class WaterEnvironment {
  constructor(world,onChange=()=>{}){this.world=world;this.onChange=onChange;this.clear();}
  clear(){
    this.waterHeat=new WaterThermalMemory();
    this.aquiferIterator=null;this.geothermalEvents=[];this.regionalLedger={recharged:0,geothermal:0,vaporized:0};this.aquifer=new Map();this.ash=new EnvironmentalCoverMap();this.water=new ColumnWaterMap();this.snow=new EnvironmentalCoverMap();this.soil=new Map();this.columns=new Map();this.snowRevision=(this.snowRevision??0)+1;
    this.soilPhysicalBudget=1;this.elapsed=0;this.seconds=0;this.cursor=0;this.scanCenter='';this.scan=[];this.revision=(this.revision??0)+1;
    this.epoch=-1;this.ledger={initial:0,inflow:0,drainage:0,displaced:0};
  }
  invalidate(x,z){this.columns.delete(key(x,z));this.revision++;}
  balanceError(){
    const total=[...this.water].filter(([k])=>{const [x,z]=k.split(',').map(Number);return !this.world.hydrology?.basins?.ownsColumn(x,z);}).reduce((s,[,v])=>s+v,0),l=this.ledger;
    return total-(l.initial+l.inflow-l.drainage-l.displaced);
  }
  readColumn(x,z){
    const w=this.world,width=w.chunkSize?.width??32;
    const chunk=w.getChunk?.(Math.floor(x/width),Math.floor(z/width));
    if(!chunk?.loaded)return null;
    const old=this.columns.get(key(x,z));
    const managed=w.hydrology?.basins?.columns.get(key(x,z));
    if(managed?.chunk===chunk){
      const cavities=managed.nodes.filter(c=>!c.outdoor),outdoorFallReceiver=managed.nodes.find(c=>c.outdoor)??null;
      const incomingVisual=!!outdoorFallReceiver?.visualIncomingFalls?.length||cavities.some(c=>c.visualIncomingFalls?.length??c.incomingFalls?.length);
      const result={x,z,chunk,top:managed.top,snowTop:managed.snowTop??managed.top,cavities,outdoorFallReceiver,incomingVisual,basinOwned:true,snowTime:old?.chunk===chunk&&(old.snowTop??old.top)===(managed.snowTop??managed.top)?old.snowTime:undefined};
      this.columns.set(key(x,z),result);
      for(const c of result.cavities)this.water.set(nodeKey(c),c.volume);
      return result;
    }
    if(old?.chunk===chunk)return old;
    let cavities=[];const height=w.chunkSize.height;
    let start=null,top=-1;
    for(let y=1;y<height;y++){
      const id=w.getBlockId(x,y,z);
      if(!OPEN.has(id)){
        top=y;
        if(start!==null){
          const floorId=w.getBlockId(x,start-1,z);
          const bottom=(floorId===33||floorId===34)?start-1:start-.5,roof=(id===47||id===48)?y:y-.5;
          cavities.push({x,z,bottom,roof,drain:permeability(w.getBlockId(x,start-1,z))*.9+
            ([3,4,5,19,27].includes(w.getBlockId(x,start-1,z))?.004:0)});
          start=null;
        }
      }else if(start===null)start=y;
    }
    const surface=surfaceWater(w,x,z);
    // A roof over an existing river does not create a second water domain.
    // Underground water needs a separate physical floor below that river.
    if(surface)cavities=cavities.filter(c=>
      !(surface.bottom<=c.bottom+.001&&surface.top>c.bottom+.001));
    const result={x,z,chunk,cavities,top};
    // Transfer saved volume into the surviving free space after an edit.
    // Solid placement displaces water explicitly rather than burying it.
    const records=[...(this.water.byColumn.get(key(x,z))||[])].map(k=>[k,this.water.get(k)]);
    for(const [k,v] of records){
      if(cavities.some(c=>nodeKey(c)===k))continue;
      const bottom=Number(k.split(',')[2]);
      const recipient=cavities.find(c=>c.bottom<bottom+v+.001&&c.roof>bottom);
      if(recipient){const rk=nodeKey(recipient);this.water.set(rk,(this.water.get(rk)||0)+v);}
      else this.ledger.displaced+=v;
      this.water.delete(k);
    }
    for(const c of cavities){
      const k=nodeKey(c);
      let edited=false;
      for(let y=Math.ceil(c.bottom);y<c.roof;y++)
        if(w.dataStore?.get?.(chunk.position.x,chunk.position.z,x-chunk.position.x,y,z-chunk.position.z)===0){edited=true;break;}
      const table=Math.max(5,(w.params.terrain.waterOffset??4)+2)+
        1.7*Math.sin((x+(w.params.seed%157))/43)+1.2*Math.cos(z/51);
      c.natural=!w.hydrology?.regionalWater?.enabled(x,z)&&!chunk.magmaticInitialColumns?.has((z-chunk.position.z)*width+x-chunk.position.x)&&!edited&&c.bottom<20?Math.min(.65,Math.max(0,table-c.bottom)):0;
      if(!this.water.has(k)&&this.water.size<WATER_HISTORY_LIMIT){
        // Shallow, deterministic natural streams in EXISTING hollow caves.
        // They never carve away a player's blocks or flood whole caverns.
        const v=c.natural;
        this.water.set(k,v);this.ledger.initial+=v;
      }
      const current=this.water.get(k)||0;
      if(current>c.roof-c.bottom){this.ledger.displaced+=current-(c.roof-c.bottom);this.water.set(k,c.roof-c.bottom);}
    }
    this.columns.set(key(x,z),result);this.revision++;
    return result;
  }
  update(dt,position,weather={},active=true){
    if(!active||!position||this.world.type==='lava')return;
    this.seconds+=Math.max(0,dt);
    this.geothermalEvents=this.geothermalEvents.filter(e=>(e.life-=Math.max(0,dt))>0);
    if(this.epoch!==this.world.terrainEpoch){for(const [k,c] of this.columns)if(!this.world.hydrology?.basins?.ownsColumn(c.x,c.z))this.columns.delete(k);this.scanCenter='';this.epoch=this.world.terrainEpoch;this.revision++;}
    const cx=Math.round(position.x/8)*8,cz=Math.round(position.z/8)*8;
    if(this.scanCenter!==key(cx,cz)){
      this.scanCenter=key(cx,cz);this.scan=[];this.cursor=0;
      for(let dz=-20;dz<=20;dz++)for(let dx=-20;dx<=20;dx++)
        if(dx*dx+dz*dz<=400)this.scan.push([cx+dx,cz+dz]);
      this.scan.sort((a,b)=>(a[0]-cx)**2+(a[1]-cz)**2-((b[0]-cx)**2+(b[1]-cz)**2));
      // Only prune on movement, and only when approaching the save cap.
      if(this.soil.size>ENVIRONMENT_LIMIT-2048){
        let inspected=0,removed=0;
        for(const [k,r] of this.soil){
          if(++inspected>2048||removed>=512)break;
          if(Math.max(Math.abs(r.x-cx),Math.abs(r.z-cz))<=64)continue;
          const width=this.world.chunkSize?.width??32,chunk=this.world.getChunk?.(Math.floor(r.x/width),Math.floor(r.z/width));
          chunk?.setSoilTint?.(r.x-chunk.position.x,r.y,r.z-chunk.position.z,1);
          this.soil.delete(k);removed++;
        }
        if(removed)this.onChange();
      }
      for(const [k,c] of this.columns)if((Math.abs(c.x-cx)>32||Math.abs(c.z-cz)>32)&&!this.world.hydrology?.basins?.ownsColumn(c.x,c.z))this.columns.delete(k);
    }
    this.elapsed=Math.min(.5,this.elapsed+Math.max(0,dt));
    if(this.elapsed<CAVITY_STEP)return;
    this.elapsed-=CAVITY_STEP;
    const trace=this.diagnostics?.begin();
    // Fixed work budget: no flood fill of the entire world on a frame.
    this.soilPhysicalBudget=1;this.heatPhysicalBudget=1;
    for(let i=0;i<48&&this.scan.length;i++){
      const [x,z]=this.scan[this.cursor++%this.scan.length];
      const c=this.readColumn(x,z);
      if(c){
        const dtSnow=Math.max(0,this.seconds-(c.snowTime??this.seconds)),oldSnow=this.snow.get(key(x,z)),oldDepth=oldSnow?.depth||0;
        const snowHeight=c.snowTop??c.top,at=weather.localWeatherAt;
        const warm=(local,y)=>{const heat=this.world.hydrology?.regionalLava?.surfaceHeatAt?.(x,y,z)||0;return heat?{...local,temperature:(local.temperature??15)+heat,volcanicHeat:(local.volcanicHeat||0)+heat}:local;};
        const snowWeather=warm(at?at(x,z,snowHeight):weather,snowHeight);
        const soilWeather=at&&c.top!==snowHeight?warm(at(x,z,c.top),c.top):snowWeather;
        this.updateSnow(c,snowWeather,dtSnow);
        const melt=oldSnow?.y===(c.snowTop??c.top)&&SNOW_SUPPORT.has(this.world.getBlockId(x,c.snowTop??c.top,z))&&!surfaceWater(this.world,x,z)?Math.max(0,oldDepth-(this.snow.get(key(x,z))?.depth||0)):0;
        this.updateRegionalSurface(c,soilWeather,dtSnow,melt);
        this.updateSoil(c,soilWeather,dtSnow,this.regionalEnabled(x,z)?melt*.75:melt);
        // One physical span per scanned column: at most 48 thermal updates.
        this.updateWaterTemperature(c,weather,Math.min(8,dtSnow||CAVITY_STEP),Math.floor((this.cursor-1)/this.scan.length));
        c.snowTime=this.seconds;
      }
    }
    if(trace)this.diagnostics.end('environmentScan',trace);
    const stepTrace=this.diagnostics?.begin();this.step(CAVITY_STEP);this.stepAquifers(CAVITY_STEP,position);if(stepTrace)this.diagnostics.end('cavityStep',stepTrace);
  }
  stepAquifers(dt,position){
    const count=Math.min(64,this.aquifer.size);
    this.aquiferIterator??=this.aquifer.keys();
    for(let i=0;i<count;i++){
      let next=this.aquiferIterator.next();
      if(next.done){this.aquiferIterator=this.aquifer.keys();next=this.aquiferIterator.next();}
      if(next.done)break;
      const k=next.value,c=this.columns.get(k);
      if(!c||!c.chunk.loaded||!this.regionalEnabled(c.x,c.z)||!(naturalProfileAt(this.world.regions,c.x,c.z)?.processVersion>=2)||Math.hypot(c.x-position.x,c.z-position.z)>96)continue;
      for(const [dx,dz] of [[1,0],[0,1]]){
        const id=key(c.x+dx,c.z+dz),other=this.columns.get(id);
        if(!other?.chunk.loaded||!this.regionalEnabled(other.x,other.z))continue;
        const conductance=Math.min(permeability(this.world.getBlockId(c.x,c.top,c.z)),permeability(this.world.getBlockId(other.x,other.top,other.z)));
        if(conductance<=0)continue;
        const a=this.aquifer.get(k)||0,b=this.aquifer.get(id)||0;
        if(!this.aquifer.has(id)&&this.aquifer.size>=ENVIRONMENT_LIMIT)continue;
        const q=Math.max(-b,Math.min(a,(a-b)*Math.min(.25,conductance*dt*4)));
        if(Math.abs(q)<1e-10)continue;
        this.aquifer.set(k,a-q);this.aquifer.set(id,b+q);this.onChange();
      }
    }

  }
  step(dt){
    const nodes=new Map(),surfaceCache=new Map();
    // Published surface geometry stays fixed throughout this synchronous
    // step; physical withdrawals still go through takeSurface/exchange.
    const surfaceAt=(x,z)=>{const k=key(x,z);if(!surfaceCache.has(k))surfaceCache.set(k,surfaceWater(this.world,x,z));return surfaceCache.get(k);};
    for(const column of this.columns.values()){
      if(!column.chunk.loaded||this.world.getChunk(Math.floor(column.x/32),Math.floor(column.z/32))!==column.chunk)continue;
      if(this.world.hydrology?.basins?.ownsColumn(column.x,column.z))continue;
      for(const c of column.cavities)if(this.water.has(nodeKey(c)))nodes.set(nodeKey(c),c);
    }
    let inflow=0,inletBudget=.25*dt;
    for(const [k,c] of nodes){
      c.incomingFalls=null;
      let v=this.water.get(k)||0;
      const shared=surfaceAt(c.x,c.z);
      if(shared&&shared.bottom<=c.bottom+.001&&shared.top>c.bottom+.001){
        // Reconcile saves made before domains were separated. These are
        // duplicate volumes, not another spring beneath a covered channel.
        this.ledger.displaced+=v;this.water.set(k,0);nodes.delete(k);continue;
      }
      // Recharge stops at the shallow natural channel level. The matching
      // deep-aquifer drain balances it at rest; no unlimited cave sources.
      const target=c.natural||0;
      let recharge=Math.min(Math.max(0,target-v),(c.drain??0)*target*dt);
      if(this.regionalEnabled(c.x,c.z)){
        const id=key(c.x,c.z),regional=this.world.hydrology?.regionalWater,col=this.columns.get(id),macro=regional?.enabled(c.x,c.z);
        const stored=macro?regional.groundwater(c.x,c.z):this.aquifer.get(id)||0;
        const roof=stored>0&&col?.top>=0?roofConductance(c.roof,col.top+.5,y=>this.world.getBlockId(c.x,y,c.z)):0;
        recharge=aquiferRelease(stored,c.roof-c.bottom-v,roof,dt);
        if(macro)recharge=regional.withdraw(c.x,c.z,recharge,true)||0;
        else if(recharge){const rest=stored-recharge;if(rest>1e-9)this.aquifer.set(id,rest);else this.aquifer.delete(id);}
      }
      v+=recharge;inflow+=recharge;
      let incoming=0;
      const requests=[];
      c.boundaryHead=null;
      const own=surfaceAt(c.x,c.z);
      if(own&&own.bottom>=c.roof-.001){
        const conductance=roofConductance(c.roof,own.bottom,y=>this.world.getBlockId(c.x,y,c.z));
        const rate=seepageRate(conductance,own.top-own.bottom);
        if(rate>0)requests.push([own,rate*dt,true]);
      }
      // Open side entrances connect cave water to real surface water. Each
      // boundary inlet is capped; the natural surface is a declared reservoir.
      for(const [dx,dz] of SIDES){
        const s=surfaceAt(c.x+dx,c.z+dz);
        if(!s||s.top<=c.bottom+.01||s.bottom>=c.roof)continue;
        const sill=Math.max(c.bottom,s.bottom),head=c.bottom+v;
        const openingY=Math.floor(sill+.51);
        if(!OPEN.has(this.world.getBlockId(c.x,openingY,c.z))||
          !OPEN.has(this.world.getBlockId(c.x+dx,openingY,c.z+dz)))continue;
        if(s.top>head+.01){
          requests.push([s,Math.min(.12,(s.top-Math.max(head,sill))*.22)*dt]);
          c.boundaryHead=Math.max(c.boundaryHead??-Infinity,s.top);
        }else if(head>s.top+.01&&head>sill){
          const out=Math.min(v*.25,.12*dt,(head-Math.max(s.top,sill))*.22*dt);
          const returned=this.world.hydrology?.basins?.ownsColumn(s.x,s.z)
            ?this.world.hydrology.basins.exchange(s.x,s.z,s.bottom,out):out;
          v-=returned;this.ledger.drainage+=returned;
        }
      }
      for(const [source,wanted,vertical=false] of requests){
        const request=Math.min(wanted,Math.max(0,c.roof-c.bottom-v-incoming),inletBudget);
        const admitted=this.takeSurface(source,request);
        incoming+=admitted;inletBudget-=admitted;
        recordCaveFall(source,c,admitted,dt,source.top,vertical);
      }
      v+=incoming;inflow+=incoming;this.water.set(k,v);
    }
    const before=[...nodes.keys()].reduce((s,k)=>s+(this.water.get(k)||0),0);
    const result=stepCavities(nodes,this.water,dt,1,true,true);
    // Retain ColumnWaterMap and its column index across simulation ticks.
    this.ledger.inflow+=inflow;this.ledger.drainage+=result.drained;
    let visualChanged=false;
    for(const [k,c] of nodes){
      const volume=this.water.get(k)||0;
      if(c.incomingFalls?.length||c.visualIncomingFalls?.length){
        const before=visualFallSignature(c.visualIncomingFalls);
        c.visualIncomingFalls=stabilizeFalls(c.visualIncomingFalls,c.incomingFalls,dt,f=>{
          const donor=nodes.get(f.peer??(f.x+','+f.z+','+f.bottom));
          if(donor&&!f.vertical)return freeFallRoute(donor,c,this.water.get(nodeKey(donor))||0,volume,f);
          const s=surfaceAt(f.x,f.z);if(!s||Math.abs(s.bottom-f.bottom)>.001)return false;
          if(f.vertical){for(let y=Math.ceil(c.roof);y<s.bottom;y++)if(permeability(this.world.getBlockId(c.x,y,c.z))<=0)return false;return s.bottom>=c.roof-.001&&c.roof>c.bottom+volume+.04;}
          const y=Math.floor(Math.max(c.bottom,s.bottom)+.51);
          return OPEN.has(this.world.getBlockId(c.x,y,c.z))&&OPEN.has(this.world.getBlockId(s.x,y,s.z))&&freeFallRoute(s,c,s.top-s.bottom,volume,f);
        });
        visualChanged||=before!==visualFallSignature(c.visualIncomingFalls);
      }
      if(Math.abs(volume-(c.surfaceRenderVolume??-1))<.035)continue;
      c.surfaceRenderVolume=volume;
      for(const [dx,dz] of SIDES){
        const x=c.x+dx,z=c.z+dz;
        if(surfaceAt(x,z))
          this.world.hydrology?.pressureDirtyChunks?.add(key(Math.floor(x/32),Math.floor(z/32)));
      }
    }
    if(inflow||result.drained||before||visualChanged){this.revision++;if(inflow||result.drained||before)this.onChange();}
  }
  // Thermal identity includes domain and exact physical floor; a shallow
  // surface stream must never warm a separate flooded gallery below it.
  thermalSpans(x,z){
    const w=this.world,width=w.chunkSize?.width??32,chunk=w.getChunk?.(Math.floor(x/width),Math.floor(z/width));
    if(!chunk?.loaded)return null;
    const spans=[],add=(bottom,top,domain,kind)=>{
      if(kind!=='lava'&&Number.isFinite(bottom)&&Number.isFinite(top)&&top-bottom>.001)
        spans.push({x,z,bottom,top,domain});
    };
    const basins=w.hydrology?.basins;
    if(basins?.ownsColumn(x,z)){
      const column=basins.columns.get(key(x,z));
      // Parked basin water still exists; do not prune thermal memory until
      // its actual geometry is available for inspection.
      if(!column)return null;
      for(const c of column.nodes??[])
        add(c.bottom,c.bottom+Math.min(c.volume,c.roof-c.bottom),'basin',c.kind);
    }else{
      const surface=surfaceWater(w,x,z);
      if(surface)add(surface.bottom,surface.top,'surface',surface.kind);
      for(const c of this.columns.get(key(x,z))?.cavities??[])
        add(c.bottom,c.bottom+Math.min(c.roof-c.bottom,this.water.get(nodeKey(c))??0),'cave');
    }
    return spans;
  }
  waterHeatSource(s){
    const w=this.world,r=w.hydrology?.regionalLava;
    if(!r||!(r.rockHeat?.size||r.cells?.size||r.transitIndex?.size))return 0;
    const width=w.chunkSize?.width??32,height=w.chunkSize.height,loaded=(x,z)=>w.getChunk?.(Math.floor(x/width),Math.floor(z/width))?.loaded;
    const low=Math.max(0,Math.floor(s.bottom+.5)),high=Math.min(height-1,Math.ceil(s.top-.5));
    if(high<low)return 0;
    let heat=0;
    // At most six wet heights; use the actual free voxel and its faces.
    for(let i=0;i<Math.min(6,high-low+1);i++){
      const count=Math.min(6,high-low+1),y=low+Math.round((high-low)*i/Math.max(1,count-1));
      if(!OPEN.has(w.getBlockId(s.x,y,s.z)))continue;
      for(const [dx,dy,dz] of [[0,0,0],[0,-1,0],[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]]){
        const x=s.x+dx,yy=y+dy,z=s.z+dz;if(yy<0||yy>=height||!loaded(x,z))continue;
        const id=w.getBlockId(x,yy,z);
        if(terrainThermalMaterial(id)){
          if(dy===1&&s.top<y+.5-1e-8||dy===-1&&s.bottom>y-.5+1e-8)continue;
          heat=Math.max(heat,(r.rockTemperatureAt?.(x,yy,z)||0)*.15);continue;
        }
        // Direct liquid contact only at a genuinely wet height, never
        // through a solid wall or a distant floor above/below this span.
        if(dy||!OPEN.has(id))continue;
        for(let n=0;n<5;n++){
          const cell=r.cells?.get(key(x,z)+','+(yy-.5-n));
          if(cell?.volume>0&&Math.min(cell.bottom+cell.volume,s.top,yy+.5)>Math.max(cell.bottom,s.bottom,yy-.5)+.001)
            heat=Math.max(heat,lavaTemperature(cell)*.3);
        }
        const magma=r.transitIndex?.get(x+','+yy+','+z);
        if(magma?.volume>0&&Math.min(yy-.5+magma.volume,s.top)>Math.max(yy-.5,s.bottom)+.001)heat=Math.max(heat,magma.temperature*.3);
      }
    }
    return Math.min(100,heat);
  }
  updateWaterTemperature(c,weather={},dt=CAVITY_STEP,round=0){
    const spans=this.thermalSpans(c.x,c.z);if(!spans)return false;
    let changed=this.waterHeat.retain(c.x,c.z,spans);
    if(spans.length){
      const s=spans[round%spans.length],local=weather.localWeatherAt?.(s.x,s.z,Math.floor(s.bottom+.5))??weather;
      const ambient=waterAmbient(local.temperature),source=this.waterHeatSource(s);
      changed=this.waterHeat.update(s,ambient,source,dt)||changed;
      // Only debit finite, authoritative volumes. Legacy prescribed surface
      // reservoirs are not treated as infinite evaporated-water supplies.
      if(s.domain!=='surface'&&this.waterHeat.get(s)){
        const request=thermalEvaporation(this.waterHeat.temperature(s,ambient),source,s.top-s.bottom,dt);
        if(request>0){
          const removed=this.takeLavaWater({...s,lavaDomain:s.domain},request);
          if(removed>0){this.waterHeat.evaporated(s,removed,ambient);changed=true;}
        }
      }
    }
    if(changed)this.onChange();return changed;
  }
  // Returns null outside actual water, including solid or unloaded cells.
  waterTemperatureAt(x,y,z,ambient=15){
    const spans=this.thermalSpans(x,z);
    if(!spans||!OPEN.has(this.world.getBlockId(x,Math.floor(y+.5),z)))return null;
    const s=spans.find(s=>y>=s.bottom&&y<s.top);
    return s?this.waterHeat.temperature(s,ambient):null;
  }
  thermalWaterStateAt(x,y,z,ambient=15){
    const t=this.waterTemperatureAt(x,y,z,ambient);
    return t===null?null:thermalWaterState(t);
  }
  // Existing geothermal outlets supply stored aquifer water only. A
  // successful basin admission is the sole source of new spring heat.
  warmSpringAdmission(x,z,bottom,admitted,ambient,heat){
    if(!(admitted>0))return false;
    const span=this.thermalSpans(x,z)?.find(s=>s.domain==='basin'&&Math.abs(s.bottom-bottom)<.001);
    if(!span)return false;
    const changed=this.waterHeat.admit(span,ambient,admitted,springTemperature(ambient,heat));
    if(changed)this.onChange();return changed;
  }
  // Basin nodes are authoritative, even when their last rendered surface
  // has not yet been updated. Never seed or load a chunk to look for contact.
  lavaWaterAt(x,z,bottom,top){
    const chunk=this.world.getChunk?.(Math.floor(x/(this.world.chunkSize?.width??32)),Math.floor(z/(this.world.chunkSize?.width??32)));
    if(!chunk?.loaded||!(top>bottom))return null;
    const overlaps=s=>s&&s.kind!=='lava'&&Math.min(top,s.top)-Math.max(bottom,s.bottom)>.001;
    const basins=this.world.hydrology?.basins;
    if(basins?.ownsColumn(x,z)){
      for(const c of basins.columns.get(key(x,z))?.nodes??[]){
        const s={x,z,bottom:c.bottom,top:c.bottom+Math.min(c.volume,c.roof-c.bottom),kind:c.kind,lavaDomain:'basin'};
        if(overlaps(s))return s;
      }
      return null;
    }
    const surface=surfaceWater(this.world,x,z);
    if(overlaps(surface))return surface;
    for(const c of this.columns.get(key(x,z))?.cavities??[]){
      const s={x,z,bottom:c.bottom,top:c.bottom+Math.min(c.roof-c.bottom,this.water.get(nodeKey(c))??0),lavaDomain:'cave'};
      if(overlaps(s))return s;
    }
    return null;
  }
  takeLavaWater(source,requested){
    if(!(requested>0))return 0;
    let amount=0;
    if(source.lavaDomain==='basin'){
      amount=Math.max(0,-this.world.hydrology.basins.exchange(source.x,source.z,source.bottom,-requested));
    }else if(source.lavaDomain==='cave'){
      const k=nodeKey(source),v=this.water.get(k)??0;
      amount=Math.min(v,requested);
      if(amount){this.water.set(k,v-amount);this.ledger.drainage+=amount;this.revision++;}
    }else amount=Math.max(0,this.takeSurface(source,requested));
    if(amount){this.regionalLedger.vaporized+=amount;this.onChange();}
    return amount;
  }
  meltLavaSnow(x,z,requested){
    const k=key(x,z),s=this.snow.get(k);
    if(!s||!(requested>0))return 0;
    const amount=Math.min(s.depth,requested),depth=s.depth-amount;
    if(depth<=1e-9)this.snow.delete(k);
    else this.snow.set(k,{...s,depth,ice:Math.min(s.ice||0,depth)});
    if(amount){this.snowRevision++;this.regionalLedger.vaporized+=amount;this.onChange();}
    return amount;
  }
  takeSurface(source,requested){
    const engine=this.world.hydrology;
    if(!requested)return 0;
    if(engine?.basins?.ownsColumn(source.x,source.z))return -engine.basins.exchange(source.x,source.z,source.bottom,-requested);
    if(this.regionalEnabled(source.x,source.z)&&engine?.basins?.seedColumn){
      engine.basins.seedColumn(source.x,source.z);
      return engine.basins.ownsColumn(source.x,source.z)?-engine.basins.exchange(source.x,source.z,source.bottom,-requested):0;
    }
    // Legacy/synthetic worlds have only a prescribed surface reservoir.
    if(!(engine?.pressureVolumes instanceof Map))return requested;
    const k=key(source.x,source.z),extra=engine.pressureVolumes.get(k)||0;
    const baseline=source.chunk.naturalWaterColumns?.[source.index]||engine.flowCells.get(k);
    const admitted=baseline?requested:Math.min(requested,extra);
    const debit=Math.min(extra,admitted);
    if(debit){
      if(extra>debit)engine.pressureVolumes.set(k,extra-debit);else engine.pressureVolumes.delete(k);
      engine.pressureDirtyChunks.add(key(Math.floor(source.x/32),Math.floor(source.z/32)));
    }
    return admitted;
  }
  updateSnow(c,weather,dt){
    const y=c.snowTop??c.top;if(y<0)return;
    const {x,z}=c,w=this.world,k=key(x,z),id=w.getBlockId(x,y,z);
    const surfaceOffset=[33,34,49,50].includes(id)?0:.5;
    const water=surfaceWater(w,x,z),wet=water&&water.top>y+surfaceOffset+.005&&water.bottom<=y+surfaceOffset+.01;
    let record=this.snow.get(k);
    if(record&&record.y!==y){this.snow.delete(k);record=null;this.snowRevision++;this.onChange();}
    if(wet){
      if(record){this.snow.delete(k);this.snowRevision++;this.onChange();}
      if(id===10){w.washSnowBlock?.(x,y,z);this.onChange();}
      return;
    }
    if(!SNOW_SUPPORT.has(id)){if(record){this.snow.delete(k);this.snowRevision++;this.onChange();}return;}
    const next=evolveSnow(record,weather,dt,w.type,y);
    if(next.depth<=1e-9){
      if(record){this.snow.delete(k);this.snowRevision++;this.onChange();}return;
    }
    // Do not silently erase remote snow/ice just because the player explores.
    if(!record&&this.snow.size>=SNOW_HISTORY_LIMIT)return;
    this.snow.set(k,{x,z,y,...next});
    if(!record||Math.floor(next.depth/.004)!==Math.floor(record.depth/.004)||Math.floor(next.ice/.004)!==Math.floor((record.ice||0)/.004))this.snowRevision++;
    if(!record||next.depth!==record.depth||next.ice!==(record.ice||0)||next.cold!==(record.cold||0))this.onChange();
  }
  regionalEnabled(x,z){return regionalProcessEnabled(this.world.regions,x,z)&&!this.world.hybridProtectedSet?.has(key(Math.floor(x/32),Math.floor(z/32)));}
  updateRegionalSurface(c,weather,dt,melt){
    if(!this.regionalEnabled(c.x,c.z)||dt<=0||c.top<0)return;
    const w=this.world,k=key(c.x,c.z),id=w.getBlockId(c.x,c.top,c.z);
    const exposed=w.getBlockId(c.x,c.top+1,c.z)===0;
    if(!exposed)return;
    if(naturalProfileAt(w.regions,c.x,c.z)?.processVersion>=2&&[6,7,11,12].includes(id)){
      const cx=c.chunk.position.x,cz=c.chunk.position.z;
      const playerEdit=w.dataStore?.contains?.(cx,cz,c.x-cx,c.top,c.z-cz);
      c.heatExposure=!playerEdit&&(weather.volcanicHeat||0)>20&&(weather.ash||0)>.3?(c.heatExposure||0)+Math.min(8,dt):0;
      if(c.heatExposure>=12&&this.heatPhysicalBudget>0){
        if(w.removeBlock?.(c.x,c.top,c.z)){this.heatPhysicalBudget--;c.heatExposure=0;this.onChange();}
      }
    }
    const old=this.aquifer.get(k)||0;
    if(!w.hydrology?.regionalWater?.enabled(c.x,c.z)&&(old||this.aquifer.size<ENVIRONMENT_LIMIT)&&!surfaceWater(w,c.x,c.z)){
      const next=aquiferRecharge(old,{rain:weather.rain||0,melt,conductance:permeability(id),dt});
      if(next.admitted){this.aquifer.set(k,next.volume);this.regionalLedger.recharged+=next.admitted;this.onChange();}
    }
    const geothermal=geothermalAt(w,c.x,c.z,w.hydrology?.regionalClock);
    if(geothermal&&this.geothermalEvents.length<64){
      const regional=w.hydrology?.regionalWater,macro=regional?.enabled(c.x,c.z),stored=macro?regional.groundwater(c.x,c.z):this.aquifer.get(k)||0,request=geothermalDischarge(stored,{...geothermal,dt:Math.min(8,dt),capacity:.3});
      let admitted=0;
      if(request>0&&w.hydrology?.basins?.seedColumn){
        w.hydrology.basins.seedColumn(c.x,c.z);
        admitted=Math.max(0,w.hydrology.basins.exchange(c.x,c.z,c.top+.5,request));
      }
      if(admitted){
        if(macro)regional.withdraw(c.x,c.z,admitted,true);else this.aquifer.set(k,stored-admitted);
        this.regionalLedger.geothermal+=admitted;
        this.warmSpringAdmission(c.x,c.z,c.top+.5,admitted,weather.temperature,geothermal.heat);
        this.onChange();
      }
      // Fumaroles are volcanic gas; water jets require actual admitted water.
      const event={x:c.x,y:c.top+.6,z:c.z,life:8,strength:geothermal.heat,geyser:geothermal.geyser&&admitted>0},oldEvent=this.geothermalEvents.findIndex(e=>e.x===c.x&&e.z===c.z);
      if(oldEvent>=0)this.geothermalEvents[oldEvent]=event;else this.geothermalEvents.push(event);
    }
    const prior=this.ash.get(k),depth=prior?.y===c.top?prior.depth:0;
    const supported=SNOW_SUPPORT.has(id)&&!surfaceWater(w,c.x,c.z);
    const next=supported?clamp(depth+Math.min(8,dt)*((weather.ash||0)*.0015-(weather.rain||0)*.003),0,.18):0;
    if(next>1e-8&&(prior||this.ash.size<ENVIRONMENT_LIMIT)){
      this.ash.set(k,{x:c.x,z:c.z,y:c.top,depth:next});if(next!==depth||prior?.y!==c.top){this.snowRevision++;this.onChange();}
    }else if(prior){this.ash.delete(k);this.snowRevision++;this.onChange();}
  }
  updateSoil(c,weather,dt,melt=0){
    const {x,z,chunk}=c,y=c.top,k=key(x,z),w=this.world,id=w.getBlockId(x,y,z),old=this.soil.get(k);
    const tint=(level,value)=>chunk?.setSoilTint?.(x-chunk.position.x,level,z-chunk.position.z,value);
    if(old&&old.y!==y)tint(old.y,1);
    if(!moistureSupported(id)||w.getBlockId(x,y+1,z)!==0){
      if(old){tint(old.y,1);this.soil.delete(k);this.onChange();}return;
    }
    if(!old&&this.soil.size>=ENVIRONMENT_LIMIT)return;
    const source=old?.y===y&&(old.id===undefined||old.id===id)?old:{moisture:defaultMoisture(id),growth:0,dry:0};
    const covered=(this.snow.get(k)?.depth||0)>.004,water=surfaceWater(w,x,z),wet=!!water&&water.top>y+.51;
    let neighbor=false;
    if(id===2)for(const [dx,dz] of SIDES)for(const dy of [-1,0,1])if([1,14].includes(w.getBlockId(x+dx,y+dy,z+dz)))neighbor=true;
    const next=evolveSoil({...source,moisture:Math.min(1,source.moisture+melt)},weather,dt,{type:w.type,height:y,covered,wet,neighbor,id});
    let finalId=id;
    const target=soilTransition(id,next,{covered,wet,rain:weather.rain||0,scorching:(weather.volcanicHeat||0)>15&&(weather.ash||0)>.3,jungle:weather.biome?weather.biome==='Jungle':w.type==='jungle'});
    // Mud and dirt differ in permeability: use real physical invalidation,
    // but admit at most one such conversion per existing .25 s scan.
    const physical=id===54||target===54;
    if(target!==id&&(!physical||this.soilPhysicalBudget>0)&&w.replaceBlock?.(x,y,z,target,physical)){
      if(physical)this.soilPhysicalBudget--;
      finalId=target;next.growth=0;next.dry=0;
    }
    if(finalId!==2)next.growth=0;
    this.soil.set(k,{x,z,y,id:finalId,...next});
    // The chunk helper compares the actual instance value before uploading.
    // Also reapply on rebuilt/reloaded meshes and freshly revealed surfaces.
    const ash=this.ash.get(k);tint(y,covered?1:moistureTint(finalId,next.moisture)*(ash?.y===y?1-.45*Math.min(1,ash.depth/.08):1));
    if(!old||old.y!==y||old.id!==finalId||next.moisture!==old.moisture||next.growth!==old.growth||next.dry!==old.dry)this.onChange();
  }
  clearSurface(x,y,z,tool='broom'){
    const k=key(x,z),record=this.snow.get(k),ash=this.ash.get(k);
    if(tool==='broom'&&ash?.y===y&&this.world.getBlockId(x,y,z)&&this.world.getBlockId(x,y+1,z)===0){
      ash.depth=Math.max(0,ash.depth-.06);if(ash.depth<=.001)this.ash.delete(k);
      this.snowRevision++;this.onChange();return true;
    }
    if(!record||record.y!==y||!this.world.getBlockId(x,y,z)||this.world.getBlockId(x,y+1,z)!==0)return false;
    if(tool==='broom'){
      const loose=record.depth-(record.ice||0);if(loose<=.001)return false;
      record.depth=Math.max(record.ice||0,record.depth-.06);
      if(record.depth<=.001)this.snow.delete(k);
    }else if(tool==='pickaxe'&&(record.ice||0)>.001)this.snow.delete(k);
    else return false;
    this.snowRevision++;this.onChange();return true;
  }
  snapshot(){return {water:[...this.water].filter(([k])=>{const [x,z]=k.split(',').map(Number);return !this.world.hydrology?.basins?.ownsColumn(x,z);}).map(([k,v])=>[...k.split(',').map(Number),v]),
    ...(this.waterHeat.size?{waterHeat:this.waterHeat.snapshot()}:{}),
    ...(this.aquifer.size?{aquifer:[...this.aquifer].map(([k,v])=>[...k.split(',').map(Number),v])}:{}),
    ...(this.ash.size?{ash:[...this.ash.values()].map(c=>[c.x,c.z,c.y,c.depth])}:{}),
    ...(this.soil.size?{soil:[...this.soil.values()].map(c=>[c.x,c.z,c.y,c.moisture,c.growth,c.dry])}:{}),
    snow:[...this.snow.values()].map(c=>[c.x,c.z,c.y,c.depth,...(c.ice||c.cold?[c.ice||0,c.cold||0]:[])])};}
  restore(raw){
    if(!raw)return;
    this.waterHeat.restore(raw.waterHeat);
    for(const [x,z,v] of raw.aquifer??[])this.aquifer.set(key(x,z),v);
    for(const [x,z,y,depth] of raw.ash??[])this.ash.set(key(x,z),{x,z,y,depth});
    for(const [x,z,bottom,v] of raw.water??[])this.water.set(`${x},${z},${bottom}`,v);
    for(const [x,z,y,depth,ice=0,cold=0] of raw.snow??[])this.snow.set(key(x,z),{x,z,y,depth,ice,cold});
    for(const [x,z,y,moisture,growth,dry] of raw.soil??[])this.soil.set(key(x,z),{x,z,y,moisture,growth,dry});
    this.snowRevision++;
    this.ledger.initial=[...this.water.values()].reduce((s,v)=>s+v,0);this.revision++;
  }
}
