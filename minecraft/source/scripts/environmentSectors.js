// Render-only spatial partition; never writes physical volumes or save data.
import {surfaceWater} from './waterEnvironment.js';
import {waterFlowVector} from './waterFlow.js';
import {caveFallShape} from './caveFalls.js';
import {liquidOccluder} from './liquidShell.js';
import {lavaOcclusionId} from './lavaContact.js';
const liquidBlock=(w,x,y,z)=>w.type==='lava'?lavaOcclusionId(w.getBlockId(x,y,z)):w.getBlockId(x,y,z);
import {frozenTerrainSurface} from './snowEvolution.js';
import {fallBow,isCeilingDrip} from './waterImpact.js';
import {memoizePass} from './hydrologyPerformance.js';
export const ENV_VISUAL_SECTOR=16;
export const VISUAL_LEVEL_EPS=.004;
const key=(x,z)=>x+','+z;
export const sectorKey=(x,z)=>key(Math.floor(x/ENV_VISUAL_SECTOR),Math.floor(z/ENV_VISUAL_SECTOR));
export function dirtyNeighbours(set,x,z){
 for(let sz=Math.floor((z-1)/16);sz<=Math.floor((z+1)/16);sz++)
 for(let sx=Math.floor((x-1)/16);sx<=Math.floor((x+1)/16);sx++)set.add(key(sx,sz));
}
const add=(m,k,v)=>{let a=m.get(k);if(!a)m.set(k,a=[]);a.push(v);};
const chunkLookup=w=>{const size=w.chunkSize?.width??32,read=memoizePass((cx,cz)=>w.getChunk(cx,cz));return (x,z)=>{const c=read(Math.floor(x/size),Math.floor(z/size));return c?.loaded?c:null;};};
const close=(a,b)=>Math.abs(a-b)<Math.min(VISUAL_LEVEL_EPS,Math.max(.00005,Math.abs(a)*.1));
const fallOpening=(w,c,f)=>{if(f.vertical)return true;const y=Math.floor(Math.max(c.bottom,f.bottom)+.51);return !liquidOccluder(liquidBlock(w,c.x,y,c.z))&&!liquidOccluder(liquidBlock(w,f.x,y,f.z));};
// A mixed waterfall landing in open air uses the already published surface
// height, not a second copy of the outdoor water in the cavity map.
const receiverVolume=(w,m,c)=>{if(!c.outdoor)return m.water.get(key(c.x,c.z)+','+c.bottom)||0;const s=surfaceWater(w,c.x,c.z);return s&&Math.abs(s.bottom-c.bottom)<.001?s.top-s.bottom:Math.max(0,c.volume||0);};
const sameSurface=(a,b)=>a?.chunk===b?.chunk&&a?.water?.bottom===b?.water?.bottom&&a?.water?.top===b?.water?.top&&a?.water?.kind===b?.water?.kind;
export class EnvironmentSectors{
 constructor(world){this.world=world;this.clear();}
 clear(){this.caves=new Map();this.falls=new Map();this.surfaces=new Map();this.snow=new Map();this.ash=new Map();this.snowSupports=new Map();this.dirtyWater=new Set();this.dirtySnow=new Set();this.edited=new Set();this.nextExpiry=Infinity;}
 invalidate(x,z){dirtyNeighbours(this.dirtyWater,x,z);dirtyNeighbours(this.dirtySnow,x,z);this.edited.add(key(x,z));}
 waterPlan(model,now){
  const loaded=chunkLookup(this.world);
  const next=new Map(),falls=new Map(),groups=new Map(),columns=new Map(),needed=new Map(),dirty=this.dirtyWater;
  this.dirtyWater=new Set();this.nextExpiry=Infinity;
  for(const column of model.columns.values()){
   const {x,z,chunk}=column;if(!chunk.loaded||loaded(x,z)!==chunk)continue;
   let relevant=false;
   const collectFalls=(c,raw)=>{
    const id=key(x,z)+','+c.bottom;
    for(const fall of (c.visualIncomingFalls===undefined?c.incomingFalls:c.visualIncomingFalls)??[]){
     if(!loaded(fall.x,fall.z)||!fallOpening(this.world,c,fall))continue;
     const fid=id+':'+fall.x+','+fall.z+','+fall.bottom+','+Number(fall.vertical);
     const shape=caveFallShape(c,fall,raw,y=>liquidBlock(this.world,x,y,z));if(!shape)continue;
     const prev=this.falls.get(fid);
     const stable=prev&&prev.chunk===chunk&&!prev.drying&&Math.abs(prev.shape.low-shape.low)<.004&&Math.abs(prev.shape.high-shape.high)<.004&&Math.abs(prev.shape.half-shape.half)<.008&&!!prev.shape.foam===!!shape.foam&&isCeilingDrip(prev.fall)===isCeilingDrip(fall)&&Math.abs(fallBow(prev.fall.rate,prev.shape.high-prev.shape.low)-fallBow(fall.rate,shape.high-shape.low))<.015;
     const entry={fallOnly:true,id:fid,x,z,chunk,shape:stable?prev.shape:shape,fall:{...fall},target:{x,z,bottom:c.bottom,roof:c.roof,outdoor:!!c.outdoor},drying:false};
     falls.set(fid,entry);add(groups,sectorKey(x,z),entry);if(!stable)dirtyNeighbours(dirty,x,z);
    }
   };
   if(column.outdoorFallReceiver)collectFalls(column.outdoorFallReceiver,receiverVolume(this.world,model,column.outdoorFallReceiver));
   for(const c of column.cavities){
    const id=key(x,z)+','+c.bottom,old=this.caves.get(id),raw=model.water.get(id)||0,wet=raw>=(c.finite?.001:.025);
    collectFalls(c,raw);
    if(!wet&&!old)continue;
    const dryStart=wet?undefined:old.dryStart??now;
    if(!wet&&now-dryStart>.32)continue;
    if(!wet)this.nextExpiry=Math.min(this.nextExpiry,dryStart+.321);
    const same=old&&old.chunk===chunk&&old.roof===c.roof&&old.finite===!!c.finite&&old.wet===wet;
    const capped=Math.min(c.roof-c.bottom,wet?raw:c.finite?.0011:.026);
    const volume=same&&close(old.volume,capped)&&(old.volume>=c.roof-c.bottom-.001)===(capped>=c.roof-c.bottom-.001)?old.volume:capped;
    const v={c:{...c},x,z,id,chunk,roof:c.roof,finite:!!c.finite,wet,dryStart,volume};
    next.set(id,v);add(groups,sectorKey(x,z),v);add(columns,key(x,z),v);relevant=true;
    if(!same||old.volume!==volume||(old.c.coolingStage||0)!==(c.coolingStage||0))dirtyNeighbours(dirty,x,z);
   }
   if(relevant)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
    const nx=x+dx,nz=z+dz,k=key(nx,nz);if(!needed.has(k))needed.set(k,[nx,nz]);
   }
  }
  for(const [id,v] of this.caves)if(!next.has(id))dirtyNeighbours(dirty,v.x,v.z);
  const surfaces=new Map();
  for(const [id,[x,z]] of needed){
   const water=surfaceWater(this.world,x,z);
   const value={chunk:loaded(x,z),water:water?{...water,column:{...water.column}}:null};
   surfaces.set(id,value);if(!sameSurface(this.surfaces.get(id),value))dirtyNeighbours(dirty,x,z);
  }
  for(const [id] of this.surfaces)if(!surfaces.has(id)){const [x,z]=id.split(',').map(Number);dirtyNeighbours(dirty,x,z);}
  for(const [id,old] of this.falls)if(!falls.has(id)){
   const chunk=loaded(old.x,old.z),column=model.columns.get(key(old.x,old.z));
   const outdoor=column?.outdoorFallReceiver;
   const target=old.target.outdoor?(outdoor?.bottom===old.target.bottom&&outdoor.roof===old.target.roof?outdoor:null):column?.cavities.find(c=>c.bottom===old.target.bottom&&c.roof===old.target.roof);
   // If the roof was removed, the exterior chunk now owns this curtain.
   const sourceColumn=model.columns.get(key(old.fall.x,old.fall.z));
   const replacedByExterior=!!target?.outdoor&&sourceColumn?.outdoorFallReceiver?.bottom===old.fall.bottom;
   const until=old.until??now+.45;
   if(chunk===old.chunk&&target&&!replacedByExterior&&loaded(old.fall.x,old.fall.z)&&fallOpening(this.world,target,old.fall)&&now<until){
    const shape=caveFallShape(target,old.fall,receiverVolume(this.world,model,target),y=>liquidBlock(this.world,old.x,y,old.z));
    if(shape){const entry={...old,shape,drying:true,until};falls.set(id,entry);add(groups,sectorKey(old.x,old.z),entry);this.nextExpiry=Math.min(this.nextExpiry,until+.001);if(!old.drying)dirtyNeighbours(dirty,old.x,old.z);continue;}
   }
   dirtyNeighbours(dirty,old.x,old.z);
  }
  this.caves=next;this.falls=falls;this.surfaces=surfaces;
  const volumeCache=new Map(),surfaceAt=(x,z)=>surfaces.get(key(x,z))?.water??null;
  const volumesAt=(x,z)=>{
   const k=key(x,z);if(volumeCache.has(k))return volumeCache.get(k);
   const values=[];
   for(const v of columns.get(k)??[]){
    if(!v.wet||v.volume<=(v.finite?.001:.025))continue;
    const c=v.c,top=Math.min(c.roof,c.bottom+v.volume);
    values.push({bottom:c.bottom,top,kind:c.kind==='lava'?'lava':'river',flow:waterFlowVector({...c,volume:v.volume}),open:top<c.roof-.001});
   }
   const surface=surfaceAt(x,z);if(surface)values.push({...surface,kind:surface.kind==='lava'?'lava':'river',flow:waterFlowVector(surface.column)});
   volumeCache.set(k,values);return values;
  };
  return {groups,dirty,surfaceAt,volumesAt};
 }
 snowPlan(model){
  const loaded=chunkLookup(this.world);
  const next=new Map(),supports=new Map(),groups=new Map(),dirty=this.dirtySnow;this.dirtySnow=new Set();
  for(const [k,c] of model.snow.loadedEntries?.(this.world)??model.snow){
   const chunk=loaded(c.x,c.z);if(!chunk)continue;
   const oldSupport=this.snowSupports.get(k);
   const support=oldSupport?.chunk===chunk&&oldSupport.y===c.y&&!this.edited.has(k)?oldSupport:
    {chunk,y:c.y,id:this.world.getBlockId(c.x,c.y,c.z),above:this.world.getBlockId(c.x,c.y+1,c.z)};
   supports.set(k,support);if(!support.id||![0,9,21].includes(support.above))continue;
   // Natural water ice may be translated inside its logical voxel.
   const iceTop=support.id===28?chunk.iceSurfaceAt?.(c.x-chunk.position.x,c.y,c.z-chunk.position.z):null;
   const surfaceOffset=Number.isFinite(iceTop)?iceTop+.003-c.y:undefined;
   const old=this.snow.get(k),ice=c.ice||0,same=old&&old.chunk===chunk&&old.y===c.y&&old.id===support.id&&old.surfaceOffset===surfaceOffset;
   const depth=same&&close(old.depth,c.depth)&&(old.depth>.001)===(c.depth>.001)?old.depth:c.depth;
   const frozen=same&&close(old.ice,ice)&&(old.ice>.001)===(ice>.001)?Math.min(depth,old.ice):Math.min(depth,ice);
   const phaseChanged=same&&(((old.depth-old.ice>.001)!==(c.depth-ice>.001))||frozenTerrainSurface(old.id,old)!==frozenTerrainSurface(support.id,{depth:c.depth,ice}));
   const v={x:c.x,z:c.z,y:c.y,depth:phaseChanged?c.depth:depth,ice:phaseChanged?Math.min(c.depth,ice):frozen,id:support.id,chunk,surfaceOffset};
   if(!same||old.depth!==v.depth||old.ice!==v.ice)dirtyNeighbours(dirty,c.x,c.z);
   next.set(k,v);add(groups,sectorKey(c.x,c.z),v);
  }
  for(const [k,c] of this.snow)if(!next.has(k))dirtyNeighbours(dirty,c.x,c.z);
  // Ash uses the same bounded sector queue as snow, but has its own mesh
  // and saved depth. A snow cover hides the ash beneath it.
  const ashGroups=new Map(),ashNext=new Map();
  for(const [k,c] of model.ash?.loadedEntries?.(this.world)??model.ash??[]){
   if(c.depth<=.001||next.get(k)?.depth>.001&&next.get(k).y===c.y)continue;
   const chunk=loaded(c.x,c.z);if(!chunk)continue;
   const id=this.world.getBlockId(c.x,c.y,c.z),above=this.world.getBlockId(c.x,c.y+1,c.z);
   if(!id||above!==0)continue;
   const old=this.ash.get(k),same=old?.chunk===chunk&&old.y===c.y&&old.id===id;
   const depth=same&&close(old.depth,c.depth)?old.depth:c.depth;
   const v={...c,id,chunk,depth,ice:0};ashNext.set(k,v);add(ashGroups,sectorKey(c.x,c.z),v);
   if(!same||old.depth!==depth)dirtyNeighbours(dirty,c.x,c.z);
  }
  for(const [k,c] of this.ash)if(!ashNext.has(k))dirtyNeighbours(dirty,c.x,c.z);
  this.ash=ashNext;this.snow=next;this.snowSupports=supports;this.edited.clear();
  return {groups,dirty,neighbors:next,ashGroups,ashNeighbors:ashNext};
 }
}
