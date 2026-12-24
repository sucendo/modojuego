import {regionalLavaBoundarySignature} from './lavaSurfaceGeometry.js';
import {advanceMagmaTransit,admitMagmaTransit,exchangeMagmaHeat,transitVolume,validateMagmaTransit,MAX_TRANSIT_PATH,MAX_TRANSIT_SEGMENTS} from './magmaTransit.js';
import {volcanicStress,relieveVolcanicStress,validateVolcanicCycles} from './volcanicCycle.js';
import {RegionalLavaTerrain} from './regionalLavaTerrain.js';
import {LAVA_PROFILE} from './liquidProfiles.js';
// Bounded, separate surface lava domain. Water solver never receives lava.
// Remote volumes are parked, and are restored by chunk without reseeding.
import {legacyMagmaEnabled,regionalVolcanoAt,eruptionOutputBetween,magmaVoid,magmaIntrusion,eruptionPhase} from './regionalVolcanism.js';
import {volcanoSite} from './regionalRelief.js';
import {naturalProfileAt,regionalProcessEnabled} from './worldRegions.js';
import {surfaceWater} from './waterEnvironment.js';
import {MAGMA_T,SOLIDUS,SKIN_T,lavaTemperature,coolingIndex,mobility,mixTemperature,thermalStep,thermalBand,skinThickness,surfaceTemperature,skinThermalStep,extractable,basalThermalStep,terrainThermalMaterial,terrainFaceHeat,terrainThermalStep,rockHeatTint} from './lavaThermal.js';
import {DEEP_MAGMA_RESERVE,magmaPressure,magmaRecharge,magmaDischarge,deepMagmaRefill,craterFeedQuota,chamberState} from './magmaPressure.js';
export const REGIONAL_LAVA_LIMIT=4096, LAVA_DEPTH=5;
const SIDE=[[1,0],[-1,0],[0,1],[0,-1]],key=(x,z)=>x+','+z;
const coords=k=>k.split(',').map(Number);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function lavaTransfer(a,b,dt){
 // Match the hydraulic basin model: physical opening, head difference and
 // finite capacity. The temperature controls mobility, not the mesh.
 const head=a.bottom+a.volume,other=b.bottom+b.volume;
 const sill=Math.max(a.bottom,b.bottom);
 const difference=head-Math.max(other,sill);
 const opening=Math.min(head,b.openTop??(b.bottom+(b.cap??2.5)))-sill;
 const temperature=lavaTemperature(a);
 if(difference<=.001||opening<=.001||a.volume<=0||temperature<=SOLIDUS||!(dt>0))return 0;
 const visc=mobility(temperature);
 return Math.max(0,Math.min(a.volume*.25,(b.cap??2.5)-b.volume,difference*.5,
  difference*LAVA_PROFILE.flow*5*dt*visc,LAVA_PROFILE.opening*opening*Math.sqrt(difference)*dt*visc));
}
export function validateRegionalLava(rows,invalid=()=>{throw Error('invalidRegionalLava');}){
 if(rows===undefined)return [];
 if(!Array.isArray(rows)||rows.length>REGIONAL_LAVA_LIMIT)return invalid();
 const seen=new Set();
 return rows.map(r=>{
  if(!Array.isArray(r)||![5,6,7].includes(r.length)||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||
   !r.slice(2).every(Number.isFinite)||r[2]<.5||r[2]>75.5||r[2]%1!==.5||r[3]<=0||r[3]>LAVA_DEPTH||r[4]<0||r[4]>60||(r.length>=6&&(r[5]<r[2]||r[5]>80))||(r.length===7&&(r[6]<-1e-8||r[6]>1200+1e-8)))return invalid();
  const k=key(r[0],r[1])+','+r[2];if(seen.has(k))return invalid();seen.add(k);const row=[...r];if(row.length===7)row[6]=Math.max(0,Math.min(MAGMA_T,row[6]));return row;
 });
}
export class RegionalLavaRuntime{
 constructor(engine){this.engine=engine;this.clear();}
 clear(){this.terrain=new RegionalLavaTerrain();this.sourceCursor=0;this.skinCursor=0;this.rockCursor=0;this.rockHeat=new Map();this.convertingBlock=null;this.sourceNearCursor=0;this.remoteCursor=0;this.seededChunks=new Set();this.activation=new Set();this.urgent=new Set();this.sources=new Map();this.cycles=new Map();this.transit=new Map();this.transitIndex=new Map();this.legacyOutlets=new Map();this.steam=[];this.cells=new Map();this.skins=new Map();this.dirty=new Set();this.presented=new Map();this.simulationSeconds=0;this.elapsed=0;this.cursor=0;this.lastSupplied=0;this.ledger={initial:0,supplied:0,solidified:0,vaporized:0,deepGenerated:0};}
 total(){let volume=0;for(const c of this.cells.values())volume+=c.volume;for(const skin of this.skins.values())volume+=skin.volume;for(const s of this.sources.values())volume+=(s.pending||0)+(s.connected?s.remaining:0);for(const route of this.transit.values())volume+=transitVolume(route);return volume;}
 balanceError(){return this.total()-this.ledger.initial-this.ledger.supplied+this.ledger.solidified;}
 get world(){return this.engine.world;}
 enabled(){const w=this.world;return w?.type!=='lava'&&w?.regions?.volcanoVersion===1&&w.regions.regions.some(r=>r.id==='volcanic');}
 snapshot(){return [...this.cells.values()].map(c=>[c.x,c.z,c.bottom,c.volume,c.cool,...(Number.isFinite(c.temperature)?[Math.max(c.bottom,c.fallTop??c.bottom),Math.max(0,Math.min(MAGMA_T,c.temperature))]:Number.isFinite(c.fallTop)?[c.fallTop]:[])]);}
 restore(rows){for(const [x,z,bottom,volume,cool,fallTop,temperature] of rows??[]){this.cells.set(key(x,z)+','+bottom,{x,z,bottom,volume,cool,...(Number.isFinite(temperature)?{temperature}:{}),...(Number.isFinite(fallTop)&&fallTop>bottom?{fallTop,fallUntil:1.5}:{})});this.ledger.initial+=volume;this.mark(x,z);}}
 mark(x,z){const cx=Math.floor(x/32),cz=Math.floor(z/32);this.dirty.add(key(cx,cz));const dx=x-cx*32,dz=z-cz*32;for(const ox of dx===0?[-1,0]:dx===31?[0,1]:[0])for(const oz of dz===0?[-1,0]:dz===31?[0,1]:[0])if((ox||oz)&&this.world.getChunk?.(cx+ox,cz+oz)?.loaded)this.dirty.add(key(cx+ox,cz+oz));}
 isSolidifyingAt(x,y,z){return this.convertingBlock===x+','+y+','+z;}
 rockTemperatureAt(x,y,z){return this.rockHeat.get(x+','+y+','+z)?.temperature??0;}
 rockHeatSnapshot(){return [...this.rockHeat.values()].map(s=>[s.x,s.y,s.z,s.temperature,s.formed?1:0]);}
 basalSnapshot(){return [...this.cells.values()].filter(c=>Number.isFinite(c.baseT)).map(c=>[c.x,c.z,c.bottom,c.baseT]);}
 restoreThermal(rocks,bases){
  for(const [x,y,z,temperature,formed] of rocks??[])this.rockHeat.set(x+','+y+','+z,{x,y,z,temperature,formed:formed===1});
  for(const [x,z,bottom,t] of bases??[]){const c=this.cells.get(key(x,z)+','+bottom);if(c)c.baseT=t;}
 }
 warmRock(x,y,z,heat,dt){
  if(!this.loaded(x,z)||y<0||y>=this.world.chunkSize.height||Math.abs(x)>100000||Math.abs(z)>100000)return false;
  const material=terrainThermalMaterial(this.world.getBlockId(x,y,z));if(!material)return false;
  const k=x+','+y+','+z;let s=this.rockHeat.get(k);
  if(!s){if(this.rockHeat.size>=8192||heat<110)return false;s={x,y,z,temperature:15,formed:false};this.rockHeat.set(k,s);}
  const old=s.temperature;s.temperature=Math.max(old,terrainThermalStep(old,15,dt,heat,material));return s.temperature!==old;
 }
 // Visual work stays inside the existing 48-rock thermal budget.
 // Never paint on chunk generation or in the per-neighbour warmRock path.
 paintRock(s){
  const chunk=this.loaded(s.x,s.z);
  chunk?.setRockHeatTint?.(s.x-chunk.position.x,s.y,s.z-chunk.position.z,rockHeatTint(s.temperature));
 }
 // Read the old thermal field before applying any changes. Only known
 // solid voxels conduct; a new frontier cannot propagate again in this pass.
 updateRockHeat(step,weather={}){
  if(!Number.isFinite(step)||step<=0)return false;
  const rocks=[...this.rockHeat.values()],count=Math.min(48,rocks.length);
  const staged=[],frontier=new Map(),dirs=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];
  const solid=id=>terrainThermalMaterial(id)!==null;
  const fallback=terrainThermalMaterial(3);
  const validY=y=>y>=0&&y<this.world.chunkSize.height;
  const ambientAt=(x,y,z)=>{const a=(weather.localWeatherAt?.(x,z,y)??weather).temperature;return Number.isFinite(a)?a:15;};
  let changed=false;
  for(let i=0;i<count;i++){
   const s=rocks[(this.rockCursor+i)%rocks.length],k=s.x+','+s.y+','+s.z;
   if(this.rockHeat.get(k)!==s)continue;
   const loaded=this.loaded(s.x,s.z),id=loaded?this.world.getBlockId(s.x,s.y,s.z):null;
   if(loaded&&!solid(id)){staged.push({s,k,id,remove:true,loaded});continue;}
   const material=loaded?terrainThermalMaterial(id):fallback;
   let adjacent=0;
   for(const [dx,dy,dz] of dirs){
    const nx=s.x+dx,ny=s.y+dy,nz=s.z+dz,nk=nx+','+ny+','+nz;
    if(!validY(ny))continue;
    const nc=this.loaded(nx,nz),nid=nc?this.world.getBlockId(nx,ny,nz):null;
    // Unloaded thermal records retain memory but cannot start new heating.
    const neighbor=nc?terrainThermalMaterial(nid):(!loaded?fallback:null);
    if(neighbor)adjacent=Math.max(adjacent,terrainFaceHeat(this.rockTemperatureAt(nx,ny,nz),neighbor,material));
    if(loaded&&nc&&solid(nid)&&s.temperature>180&&!this.rockHeat.has(nk)&&Math.abs(nx)<=100000&&Math.abs(nz)<=100000){
     const heat=terrainFaceHeat(s.temperature,material,neighbor),prior=frontier.get(nk);
     if(!prior||heat>prior.heat)frontier.set(nk,{x:nx,y:ny,z:nz,heat});
    }
    // A solid face never acts as a liquid heat source. Account for the
    // full wetted height of a column, not only its bottom voxel.
    if(loaded&&nc&&nid===0){
     for(let n=0;n<LAVA_DEPTH;n++){
      const c=this.cells.get(key(nx,nz)+','+(ny-.5-n));
      if(c?.volume>0&&c.bottom+c.volume>ny-.5)adjacent=Math.max(adjacent,lavaTemperature(c)*.85);
     }
    }
    if(!nc||nid===0){
     const magma=this.transitIndex.get(nk);
     if(magma?.volume>0)adjacent=Math.max(adjacent,magma.temperature*.85);
    }
   }
   const ambient=loaded?ambientAt(s.x,s.y,s.z):15;
   const temperature=terrainThermalStep(s.temperature,ambient,step,adjacent,material);
   staged.push({s,k,id,loaded,temperature,adjacent});
  }
  for(const entry of staged){
   const {s,k,id,loaded,temperature,adjacent}=entry;
   if(entry.remove){this.paintRock({...s,temperature:0});this.rockHeat.delete(k);changed=true;continue;}
   changed||=temperature!==s.temperature;s.temperature=temperature;
   if(!loaded)continue;
   this.paintRock(s);
   if(extractable(s.temperature)&&s.formed&&id===61){
    if(this.world.replaceBlock?.(s.x,s.y,s.z,19,false)===true){this.rockHeat.delete(k);changed=true;this.mark(s.x,s.z);}
   }else if(!s.formed&&s.temperature<30&&adjacent<30){this.rockHeat.delete(k);changed=true;}
  }
  // At most 48 new records per pass, strongest frontier first; tie-break
  // coordinates so results do not depend on insertion order.
  let added=0;
  for(const f of [...frontier.values()].sort((a,b)=>b.heat-a.heat||a.x-b.x||a.y-b.y||a.z-b.z)){
   if(added>=48||this.rockHeat.size>=8192)break;
   const k=f.x+','+f.y+','+f.z;
   if(this.rockHeat.has(k)||!this.loaded(f.x,f.z)||!solid(this.world.getBlockId(f.x,f.y,f.z)))continue;
   const ambient=Math.max(0,Math.min(MAGMA_T,ambientAt(f.x,f.y,f.z)));
   const temperature=terrainThermalStep(ambient,ambient,step,f.heat,terrainThermalMaterial(this.world.getBlockId(f.x,f.y,f.z)));
   if(temperature<=ambient)continue;
   this.rockHeat.set(k,{x:f.x,y:f.y,z:f.z,temperature,formed:false});added++;changed=true;
  }
  this.rockCursor+=count;return changed;
 }
 transitSnapshot(){return [...this.transit].filter(([,route])=>transitVolume(route)>0||route.prefix?.length).map(([id,route])=>[...coords(id),[route.outlet.x,route.outlet.y,route.outlet.z],route.segments.map(s=>[s.x,s.y,s.z,s.volume,s.temperature]),...(route.prefix?.length?[[route.prefix,[...route.closed].map(k=>k.split(',').map(Number))]]:[])]);}
 restoreTransit(rows){
  for(const [x,z,o,segments,cache] of rows??[]){
   const route={outlet:{x:o[0],y:o[1],z:o[2],bottom:o[1]-.5},segments:segments.map(([x,y,z,volume,temperature])=>({x,y,z,volume,temperature})),prefix:cache?.[0]??null,closed:new Set((cache?.[1]??[]).map(p=>p.join(',')))};
   this.registerTransit(key(x,z),route);this.ledger.initial+=transitVolume(route);
   for(const s of route.segments)if(s.volume>0)this.mark(s.x,s.z);
  }
 }
 registerTransit(id,route){this.transit.set(id,route);for(const s of route.segments)this.transitIndex.set(s.x+','+s.y+','+s.z,s);}
 unregisterTransit(id,route){for(const s of route.segments)this.transitIndex.delete(s.x+','+s.y+','+s.z);this.transit.delete(id);}
 transitOpen(x,y,z){
  const w=this.world;if(!this.loaded(x,z)||!this.allowed(x,z)||y<1||y>=w.chunkSize.height||w.getBlockId(x,y,z)!==0)return false;
  const water=surfaceWater(w,x,z);return !water||water.top<=y-.5||water.bottom>=y+.5;
 }
 routeOpen(route,x,y,z){
  const k=x+','+y+','+z;
  if(this.loaded(x,z)){
   const open=this.transitOpen(x,y,z),before=route.closed.has(k);
   if(open)route.closed.delete(k);else route.closed.add(k);
   if(before!==!open)this.engine.onChange();
   return open;
  }
  // An unloaded chunk is traversable only along this exact previously
  // inspected route; any known obstruction remains closed.
  return !!route.prefix?.length&&this.allowed(x,z)&&!route.closed.has(k);
 }
 routeConnected(route){
  if(!route.prefix?.length)return false;
  const points=[...route.prefix,...route.segments.map(s=>[s.x,s.y,s.z]),[route.outlet.x,route.outlet.y,route.outlet.z]];
  let connected=true;
  for(const p of points)if(!this.routeOpen(route,...p))connected=false;
  return connected;
 }
 transitCapacity(s,route=null){
  if(!(route?this.routeOpen(route,s.x,s.y,s.z):this.transitOpen(s.x,s.y,s.z)))return 0;
  let occupied=0;
  for(let n=0;n<LAVA_DEPTH;n++){
   const c=this.cells.get(key(s.x,s.z)+','+(s.y-.5-n));
   if(c)occupied+=Math.max(0,Math.min(s.y+.5,c.bottom+c.volume)-Math.max(s.y-.5,c.bottom));
  }
  return Math.max(0,1-occupied);
 }
 routeFor(port,outlet,id){
  const start=[port.x,Math.floor(port.bottom+.5),port.z],end=[outlet.x,Math.floor(outlet.bottom+.5),outlet.z];
  let path=outlet.path;
  if(!path){
   path=[start];let [x,y,z]=start;
   const move=(tx,ty,tz)=>{
    while(x!==tx){x+=Math.sign(tx-x);path.push([x,y,z]);}
    while(z!==tz){z+=Math.sign(tz-z);path.push([x,y,z]);}
    while(y!==ty){y+=Math.sign(ty-y);path.push([x,y,z]);}
   };
   const shaftX=outlet.shaftX??port.x,shaftZ=outlet.shaftZ??port.z;
   move(x,Math.max(y,Math.floor((outlet.shaftBottom??port.bottom)+.5)),z);
   move(shaftX,y,shaftZ);move(x,end[1],z);move(end[0],end[1],end[2]);
  }
  if(path.length>MAX_TRANSIT_PATH+1||!path.every(p=>this.transitOpen(...p)))return null;
  // The chamber's existing bounded column owns the first five voxels.
  // Reserve only the rest of the verified path, excluding the outlet.
  let first=0;while(first<path.length-1&&path[first][0]===port.x&&path[first][2]===port.z&&path[first][1]-.5<port.bottom+port.cap)first++;
  const points=path.slice(first,-1);
  if(!points.length||first<1||path.slice(0,-1).length>MAX_TRANSIT_PATH)return null;
  let count=points.length;const occupied=new Set();
  for(const [k,route] of this.transit)if(k!==id){count+=route.segments.length;for(const s of route.segments)occupied.add(s.x+','+s.y+','+s.z);}
  if(count>MAX_TRANSIT_SEGMENTS||points.some(p=>occupied.has(p.join(','))))return null;
  return {outlet:{x:end[0],y:end[1],z:end[2],bottom:outlet.bottom},prefix:path.slice(0,first),closed:new Set(),segments:points.map(([x,y,z])=>({x,y,z,volume:0,temperature:MAGMA_T}))};
 }
 advanceTransit(id,route,dt,headY){
  const step=Math.min(2,Math.max(0,dt));
  const open=(x,y,z)=>this.routeOpen(route,x,y,z);
  const connected=this.routeConnected(route);
  const old=route.segments.map(s=>s.volume);
  const result=advanceMagmaTransit(route,{open,capacity:s=>this.transitCapacity(s,route),mix:mixTemperature,
   cool:(s,d)=>{
    let wall=15;for(const [dx,dz] of SIDE)wall=Math.max(wall,this.rockTemperatureAt(s.x+dx,s.y,s.z+dz));
    return thermalStep(s.temperature,d,{volume:s.volume,ambient:wall,covered:true,insulated:true});
   },
   mobility,dt:step,canMove:(a,b)=>connected&&(b.y<=a.y||b.y-.5<headY),
   deliver:(o,amount,t)=>{const col=this.column(o.x,o.z,false,o.bottom);return col?.floorId?this.add(o.x,o.z,o.bottom,amount,col.cap,t):0;}});
  for(let i=0;i<route.segments.length;i++){
   const s=route.segments[i];if(old[i]!==s.volume||s.volume>0){if(this.loaded(s.x,s.z))this.mark(s.x,s.z);
    if(s.volume>0&&open(s.x,s.y,s.z))for(const [dx,dz] of SIDE)this.warmRock(s.x+dx,s.y,s.z,s.temperature,step);
   }
  }
  return result;
 }
 cycleSnapshot(){return [...this.cycles].map(([id,s])=>[...coords(id),s.gas,s.stage,s.eruptions,s.fractures,s.cooldown]);}
 restoreCycles(rows){for(const [x,z,gas,stage,eruptions,fractures,cooldown] of rows??[])this.cycles.set(key(x,z),{gas,stage,eruptions,fractures,cooldown});}
 canFracture(site,x,y,z,position){
  const w=this.world,chunk=this.loaded(x,z);
  if(!chunk||!this.allowed(x,z)||!w.dataStore?.get||typeof w.removeBlock!=='function'||y<5||y>=w.chunkSize.height-1)return false;
  if(position&&Math.hypot(x-position.x,z-position.z)<3&&Math.abs(y-position.y)<4)return false;
  const i=(z-chunk.position.z)*32+x-chunk.position.x,surface=chunk.naturalWaterGround?.[i];
  if(!Number.isFinite(surface)||!magmaIntrusion(site,x,z,y,surface)||![19,61,3].includes(w.getBlockId(x,y,z)))return false;
  if(w.dataStore.get(chunk.position.x,chunk.position.z,x-chunk.position.x,y,z-chunk.position.z)!==undefined)return false;
  const water=surfaceWater(w,x,z);if(water&&water.top>y-.5&&water.bottom<y+.5)return false;
  // Do not open an underwater neighboring gallery or touch player edits.
  for(const [dx,dz] of [[0,0],...SIDE]){
   const nx=x+dx,nz=z+dz,c=this.loaded(nx,nz);
   if(!c||!this.allowed(nx,nz))return false;
   const wet=surfaceWater(w,nx,nz);if(wet&&wet.top>y-.5&&wet.bottom<y+.5)return false;
   for(const dy of [-1,0,1])if(w.dataStore.get(c.position.x,c.position.z,nx-c.position.x,y+dy,nz-c.position.z)!==undefined)return false;
  }
  return true;
 }
 fractureNaturalRoute(site,port,route,position,stress){
  // One natural obstruction per event. No uncontrolled terrain carving,
  // no player-built plugs, and no edits in unloaded territory.
  if(stress.gas<.88||stress.cooldown>0||stress.pressure<.65)return false;
  const candidates=[];
  if(route?.prefix?.length){
   const points=[...route.prefix,...route.segments.map(s=>[s.x,s.y,s.z]),[route.outlet.x,route.outlet.y,route.outlet.z]];
   for(let i=1;i<points.length-1;i++){
    const [x,y,z]=points[i],a=points[i-1],b=points[i+1];
    if(this.transitOpen(...a)&&this.transitOpen(...b))candidates.push([x,y,z]);
   }
  }
  // Existing magmatic intrusion: open a one-block bridge between two
  // inspected empty spaces, starting from the actual chamber/shaft.
  const start=Math.floor(port.bottom+.5),end=Math.min(start+18,this.world.chunkSize.height-2);
  for(let y=start;y<=end;y++)for(const [dx,dz] of SIDE){
   const x=port.x+dx,z=port.z+dz;
   if(this.transitOpen(port.x,y,port.z)&&this.transitOpen(x+dx,y,z+dz))candidates.push([x,y,z]);
  }
  for(const [x,y,z] of candidates){
   if(y-.5-port.bottom>=stress.pressure*96||!this.canFracture(site,x,y,z,position))continue;
   if(this.world.removeBlock(x,y,z)){
    this.terrain.invalidate(x,z);this.mark(x,z);
    if(route)this.routeConnected(route);
    this.engine.onChange();return true;
   }
  }
  return false;
 }
 skinSnapshot(){return [...this.skins.values()].map(s=>[s.x,s.z,s.bottom,s.volume]);}
 skinTemperatureSnapshot(){return [...this.skins.values()].map(s=>[s.x,s.z,s.temperature??SOLIDUS]);}
 restoreSkins(rows,temperatures){const byKey=new Map((temperatures??[]).map(([x,z,t])=>[key(x,z),t]));for(const [x,z,bottom,volume] of rows??[]){this.skins.set(key(x,z),{x,z,bottom,volume,temperature:byKey.get(key(x,z))??SOLIDUS});this.ledger.initial+=volume;this.mark(x,z);}}
 skinCap(x,z,bottom,cap){const s=this.skins.get(key(x,z));return s&&s.bottom+s.volume>bottom?Math.max(0,Math.min(cap,s.bottom-bottom)):cap;}
 skinSupported(s){
  const y=Math.ceil(s.bottom+s.volume-.5-1e-8);
  return SIDE.some(([dx,dz])=>this.loaded(s.x+dx,s.z+dz)&&this.world.getBlockId(s.x+dx,y,s.z+dz)!==0);
 }
 formSkin(c,col,weather={}){
  if(col.remote||this.skins.size>=4096||this.skins.has(key(c.x,c.z))||c.volume<1.25||c.volume>col.cap||surfaceTemperature(lavaTemperature(c),weather)>SOLIDUS||lavaTemperature(c)<=SOLIDUS)return false;
  const top=c.bottom+c.volume,volume=skinThickness(top,c.volume);
  if(volume<.05)return false;
  const skin={x:c.x,z:c.z,bottom:top-volume,volume,temperature:surfaceTemperature(lavaTemperature(c),weather)};
  if(!this.skinSupported(skin))return false;
  this.skins.set(key(c.x,c.z),skin);c.volume-=volume;this.mark(c.x,c.z);return true;
 }
 // Cold fractions are genuine solid surfaces for selection and collision,
 // but remain in the existing save rows to preserve their exact thickness.
 crustAt(x,y,z){
  const plug=this.transitIndex.get(x+','+y+','+z);
  if(plug&&plug.volume>.001&&plug.temperature<=SOLIDUS&&this.loaded(x,z)&&!this.world.getBlockId(x,y,z))return {id:19,transit:true,temperature:plug.temperature,volume:plug.volume,halfX:.5,halfY:plug.volume/2,halfZ:.5,offsetY:-.5+plug.volume/2,offsetX:0,offsetZ:0};
  const skin=this.skins.get(key(x,z));
  if(skin&&skin.bottom<y+.5&&skin.bottom+skin.volume>y-.5&&this.loaded(x,z)&&!this.world.getBlockId(x,y,z))return {id:19,skin:true,temperature:skin.temperature??SOLIDUS,volume:skin.volume,halfX:.5,halfY:skin.volume/2,halfZ:.5,offsetY:skin.bottom+skin.volume/2-y,offsetX:0,offsetZ:0};
  if(!this.loaded(x,z)||this.world.getBlockId(x,y,z)!==0)return null;
  for(let offset=0;offset<LAVA_DEPTH;offset++){
   const c=this.cells.get(key(x,z)+','+(y-.5-offset));
   if(!c||lavaTemperature(c)>SOLIDUS||c.volume<=offset||!this.world.getBlockId(x,Math.floor(c.bottom-.5),z))continue;
   const volume=Math.min(1,c.volume-offset);
   return {id:19,temperature:lavaTemperature(c),pendingBlock:c.volume>=1,volume,halfX:.5,halfY:volume/2,halfZ:.5,offsetY:-.5+volume/2,offsetX:0,offsetZ:0};
  }
  return null;
 }
 breakCrust(x,y,z){
  const crust=this.crustAt(x,y,z);if(!crust||!extractable(crust.temperature)||crust.pendingBlock)return false;
  if(crust.transit){const plug=this.transitIndex.get(x+','+y+','+z);if(!plug)return false;plug.volume=0;}else if(crust.skin)this.skins.delete(key(x,z));else this.cells.delete(key(x,z)+','+(y-.5));
  this.ledger.solidified+=crust.volume;this.mark(x,z);
  this.onBlockEdit(x,y,z);this.engine.onChange();
  return true;
 }
 surfaceHeatAt(x,y,z){
  // Exposed surface heat only; no heat transmitted through a solid wall.
  if(!this.enabled()||!this.loaded(x,z)||this.world.getBlockId(x,y+1,z)!==0)return 0;
  let heat=0;
  for(const [dx,dz] of [[0,0],...SIDE]){
   const nx=x+dx,nz=z+dz;if(!this.loaded(nx,nz)||this.world.getBlockId(nx,y+1,nz)!==0)continue;
   const c=this.cells.get(key(nx,nz)+','+(y+.5));
   if(c&&c.volume>.001&&lavaTemperature(c)>SOLIDUS)heat=Math.max(heat,(lavaTemperature(c)-SOLIDUS)*.12*((dx||dz)? .5 : 1));
  }return heat;
 }
 hotChamber(c,col){
  if(c.bottom>=17||!col||col.water)return false;
  const w=this.world,site=regionalVolcanoAt(w.regions,w.params.seed,c.x,c.z);
  if(!site||site.state==='extinct'||!(naturalProfileAt(w.regions,c.x,c.z)?.processVersion>=2||site.state==='active'&&legacyMagmaEnabled(w.regions,c.x,c.z)))return false;
  return magmaVoid(site,c.x,c.z,Math.floor(c.bottom+.5),col.ground);
 }
 // Height and solid geometry must agree before the two fluids react.
 contactWater(x,z,bottom,top){
  if(!this.loaded(x,z)||!(top>bottom))return null;
  const env=this.engine.environment;
  const s=typeof env?.lavaWaterAt==='function'?env.lavaWaterAt(x,z,bottom,top):surfaceWater(this.world,x,z);
  if(!s||s.kind==='lava')return null;
  const low=Math.max(bottom,s.bottom),high=Math.min(top,s.top);
  if(high-low<=.001)return null;
  for(let y=Math.floor(low+.5);y<=Math.ceil(high-.5);y++){
   if(Math.min(high,y+.5)-Math.max(low,y-.5)>.001&&this.world.getBlockId(x,y,z)===0)return s;
  }
  return null;
 }
 // Visual contact events have no persisted fields and no mass effect.
 emitContactSteam(x,y,z,strength){
  if(!(strength>0)||![x,y,z,strength].every(Number.isFinite))return;
  strength=Math.min(1,strength);
  const old=this.steam.find(e=>e.x===x&&e.z===z&&Math.abs(e.y-y)<.75);
  const life=2+strength*3;
  if(old){old.life=Math.max(old.life,life);old.strength=Math.max(old.strength,strength);return;}
  if(this.steam.length<128)this.steam.push({x,y,z,life,strength});
 }
 evaporateContact(source,requested){
  const env=this.engine.environment;
  if(!source||!(requested>0))return 0;
  const amount=env?.takeLavaWater?.(source,requested)??env?.takeSurface?.(source,requested)??0;
  if(amount>0){this.ledger.vaporized+=amount;this.engine.onChange();}
  return Math.max(0,amount);
 }
 column(x,z,allowWet=false,preferredBottom=null){
  const w=this.world,cx=Math.floor(x/32),cz=Math.floor(z/32);
  if(!this.allowed(x,z))return null;
  const chunk=w.getChunk?.(cx,cz);
  if(!chunk?.loaded){
   const cached=this.terrain.read(x,z,preferredBottom);
   return cached&&cached.cap>0&&!cached.wet?{...cached,cap:this.skinCap(x,z,cached.bottom,cached.cap),openTop:this.skinCap(x,z,cached.bottom,cached.openTop-cached.bottom)+cached.bottom}:null;
  }
  const i=(z-chunk.position.z)*32+x-chunk.position.x,bottom=preferredBottom??chunk.hydrologyGround?.[i];
  if(!Number.isFinite(bottom)||bottom<.5||bottom>75.5||bottom%1!==.5||(preferredBottom===null&&!chunk.regionalLavaRuntimeOwned&&chunk.regionalLavaColumns?.has(i)))return null;
  // Actual solid blocks determine free capacity, including roofs/dikes.
  let cap=0;for(let y=Math.floor(bottom+.5);y<w.chunkSize.height&&cap<LAVA_DEPTH;y++){
   if(w.getBlockId(x,y,z)!==0)break;cap++;
  }
  cap=Math.min(cap,LAVA_DEPTH);
  const water=this.contactWater(x,z,bottom,bottom+cap);
  const ground=chunk.hydrologyGround[i],naturalGround=chunk.naturalWaterGround?.[i]??ground,floorId=w.getBlockId(x,Math.floor(bottom-.5),z);
  if(this.terrain.observe(x,z,bottom,cap,ground,naturalGround,floorId,!!water))this.engine.onChange();
  cap=this.skinCap(x,z,bottom,cap);
  if(!cap||water&&!allowWet)return null;
  return {chunk,i,bottom,cap,water,ground,naturalGround,floorId,remote:false};
 }
 allowed(x,z){
  const w=this.world;
  return !w.hybridProtectedSet?.has(key(Math.floor(x/32),Math.floor(z/32)))&&
   (regionalProcessEnabled(w.regions,x,z)||naturalProfileAt(w.regions,x,z)?.volcanoVersion===1);
 }
 loaded(x,z){const chunk=this.world.getChunk?.(Math.floor(x/32),Math.floor(z/32));return chunk?.loaded?chunk:null;}
 onBlockEdit(x,y,z){
  this.terrain.invalidate(x,z);
  if(!this.enabled())return;
  // Record edits immediately, before the affected chunk can unload.
  for(const route of this.transit.values())if(route.prefix?.some(p=>p[0]===x&&p[2]===z)||route.segments.some(s=>s.x===x&&s.z===z)||route.outlet.x===x&&route.outlet.z===z){this.routeConnected(route);this.mark(x,z);}
  for(const [dx,dz] of [[0,0],...SIDE]){const k=key(x+dx,z+dz),skin=this.skins.get(k);if(skin&&this.loaded(skin.x,skin.z)&&SIDE.every(([a,b])=>this.loaded(skin.x+a,skin.z+b))&&!this.skinSupported(skin)){this.skins.delete(k);this.ledger.solidified+=skin.volume;this.mark(skin.x,skin.z);this.engine.onChange();}}
  for(const [dx,dz] of [[0,0],...SIDE]){
   const nx=x+dx,nz=z+dz;
   const urgentKey=key(nx,nz);
   if(!this.urgent.has(urgentKey)&&this.urgent.size>=64)this.urgent.delete(this.urgent.values().next().value);
   this.urgent.add(urgentKey);
   const chunk=this.loaded(nx,nz);if(!chunk||!this.allowed(nx,nz))continue;
   const i=(nz-chunk.position.z)*32+nx-chunk.position.x;
   const pool=chunk.regionalLavaColumns?.get(i)??chunk.magmaticInitialColumns?.get(i);
   if(pool&&!chunk.regionalLavaRuntimeOwned&&y+.5>=pool.bottom-1&&y-.5<=pool.top&&this.activation.size<64)
    this.activation.add(key(Math.floor(nx/32),Math.floor(nz/32)));
  }
 }
 // The actual open voxel at the liquid's height identifies the gallery,
 // even if the mountain's outer surface is many blocks higher.
 spanAt(x,z,y,allowWet=false){
  if(!this.allowed(x,z)||!this.loaded(x,z)||y<1||y>=this.world.chunkSize.height||this.world.getBlockId(x,y,z)!==0)return null;
  let floor=y-1;while(floor>=0&&this.world.getBlockId(x,floor,z)===0)floor--;
  if(floor<0)return null;
  const dest=this.column(x,z,allowWet,floor+.5);
  // Record the verified shaft above the bounded storage capacity, too.
  if(dest&&y-.5>=dest.bottom+dest.cap&&this.skins.has(key(x,z)))return null;
  if(dest&&this.terrain.extendOpening(x,z,dest.bottom,y+.5))this.engine.onChange();
  return dest;
 }
 sideDestination(c,col,x,z){
  if(this.loaded(x,z)){
   const low=Math.floor(c.bottom+.5),high=Math.ceil(c.bottom+Math.min(c.volume,col.cap)-.5);
   for(let y=low;y<=high;y++){
    if(Math.min(c.bottom+c.volume,c.bottom+col.cap,y+.5)<=Math.max(c.bottom,y-.5)+.001)continue;
    const dest=this.spanAt(x,z,y);
    if(dest&&dest.floorId!==0)return {...dest,openTop:Math.max(dest.bottom+dest.cap,y+.5)};
   }
   return null;
  }
  // Unknown terrain is not air. Require an observed opening at the same height.
  let dest=this.terrain.openingAt(x,z,c.bottom,c.bottom+Math.min(c.volume,col.cap));
  if(dest)dest={...dest,cap:this.skinCap(x,z,dest.bottom,dest.cap),openTop:dest.bottom+this.skinCap(x,z,dest.bottom,dest.openTop-dest.bottom)};
  if(!this.allowed(x,z))return null;
  if(!dest||!dest.floorId)return null;
  return Math.min(c.bottom+c.volume,c.bottom+col.cap,(dest.openTop??dest.bottom+dest.cap))>Math.max(c.bottom,dest.bottom)+.001?dest:null;
 }
 settleDown(c){
  if(!this.loaded(c.x,c.z)||this.world.getBlockId(c.x,Math.floor(c.bottom-.5),c.z)!==0)return false;
  const dest=this.spanAt(c.x,c.z,Math.floor(c.bottom+.5),true);
  if(!dest||dest.bottom>=c.bottom||!dest.floorId)return false;
  const accepted=this.add(c.x,c.z,dest.bottom,c.volume,dest.cap,lavaTemperature(c));
  if(!accepted)return false;
  const receiver=this.cells.get(key(c.x,c.z)+','+dest.bottom);
  receiver.fallTop=Math.max(receiver.fallTop??-Infinity,c.bottom+c.volume);
  receiver.fallUntil=this.simulationSeconds+1.5;
  c.volume-=accepted;this.mark(c.x,c.z);
  if(c.volume<=1e-10)this.cells.delete(key(c.x,c.z)+','+c.bottom);
  return true;
 }
 add(x,z,bottom,volume,cap=LAVA_DEPTH,temperature=MAGMA_T){
  cap=this.skinCap(x,z,bottom,cap);
  // Do not let ordinary lava occupy the same interval as conduit magma.
  for(let n=0;n<Math.ceil(cap);n++){const s=this.transitIndex.get(x+','+Math.floor(bottom+.5+n)+','+z);if(s?.volume>0){cap=Math.min(cap,n);break;}}
  if(volume<=0||cap<=0)return 0;
  const k=key(x,z)+','+bottom;let c=this.cells.get(k);
  if(!c){if(this.cells.size>=REGIONAL_LAVA_LIMIT)return 0;c={x,z,bottom,volume:0,cool:0};this.cells.set(k,c);}
  if(c.bottom!==bottom)return 0;
  const accepted=Math.max(0,Math.min(volume,cap-c.volume));
  if(accepted>0){if(Number.isFinite(c.baseT))c.baseT=mixTemperature(c.baseT,Math.min(1,c.volume),temperature,Math.min(1,accepted)*.25);const t=mixTemperature(lavaTemperature(c),c.volume,temperature,accepted);c.volume+=accepted;c.temperature=t;c.cool=coolingIndex(t);this.mark(x,z);}
  return accepted;
 }
  seedChambers(position){
    const w=this.world;
    let seeded=0;
    for(const id of this.activation){
      const [cx,cz]=coords(id),chunk=w.getChunk?.(cx,cz);
      if(!chunk?.loaded)continue;
      if(this.seedChunk(chunk,id)){this.activation.delete(id);seeded++;break;}
    }
    for(const chunk of w.chunkIndex?.values()??[]){
      if(!chunk.loaded)continue;
      const id=key(Math.floor(chunk.position.x/32),Math.floor(chunk.position.z/32));
      if(this.seededChunks.has(id)){
        if(!chunk.regionalLavaRuntimeOwned){chunk.regionalLavaRuntimeOwned=true;this.dirty.add(id);}
        continue;
      }
      if(seeded||!(naturalProfileAt(w.regions,chunk.position.x+16,chunk.position.z+16)?.processVersion>=2)||(!chunk.magmaticInitialColumns?.size&&!chunk.regionalLavaColumns?.size))continue;
      if(Math.hypot(chunk.position.x+16-position.x,chunk.position.z+16-position.z)>96)continue;
      if(this.seedChunk(chunk,id))seeded++;
    }
  }
  seedChunk(chunk,id){
    if(this.seededChunks.has(id)){chunk.regionalLavaRuntimeOwned=true;this.dirty.add(id);return true;}
    if(this.seededChunks.size>=4096)return false;
    // Legacy chambers are charged from finite reserves, not freshly seeded.
    const magma=[...(chunk.magmaticInitialColumns??[])].filter(([i])=>!legacyMagmaEnabled(this.world.regions,chunk.position.x+i%32,chunk.position.z+Math.floor(i/32)));
    const initial=[...magma,...(chunk.regionalLavaColumns??[])].filter(([,c])=>c.top>c.bottom);
    if((!initial.length&&!chunk.magmaticInitialColumns?.size)||this.cells.size+initial.length>REGIONAL_LAVA_LIMIT)return false;
    const amounts=new Map();
    for(const [i,c] of initial){
      const x=chunk.position.x+i%32,z=chunk.position.z+Math.floor(i/32);
      if(!this.allowed(x,z)||c.bottom<.5||c.bottom>75.5)return false;
      const k=key(x,z)+','+c.bottom,volume=Math.min(LAVA_DEPTH,c.top-c.bottom);
      amounts.set(k,{x,z,bottom:c.bottom,volume:volume+(amounts.get(k)?.volume??0)});
    }
    // Adopt all original volume once, even if a floor has already been dug.
    // Blocked volume is retained until an opening exists, never deleted.
    for(const [k,c] of amounts)if(c.volume+(this.cells.get(k)?.volume??0)>LAVA_DEPTH+1e-8)return false;
    for(const c of amounts.values()){
      const admitted=this.add(c.x,c.z,c.bottom,c.volume);this.ledger.initial+=admitted;
    }
    chunk.regionalLavaRuntimeOwned=true;this.seededChunks.add(id);this.dirty.add(id);this.engine.onChange();return true;
  }
  // Use only the natural central chamber port. It can be empty, in which
  // case recharge enters the same real cavity and may escape through a dig.
  chamberPort(site){
   const x=Math.round(site.x),z=Math.round(site.z),chunk=this.loaded(x,z);
   if(!chunk||!this.allowed(x,z)||!chunk.regionalLavaRuntimeOwned)return null;
   const i=(z-chunk.position.z)*32+x-chunk.position.x;
   const initial=chunk.magmaticInitialColumns?.get(i);
   if(!initial)return null;
   const port=this.spanAt(x,z,Math.floor(initial.bottom+.5),false);
   if(!port||port.bottom>initial.bottom||!port.floorId)return null;
   return {...port,x,z,initial};
  }
  // Legacy saves may have a connected port but an almost empty chamber.
  // Admit finite reserve across a verified, contiguous natural cavity, not
  // into arbitrary air, player-dug voids or unknown/unloaded terrain.
  chargeLegacyChamber(port,source,budget){
   if(port.remote||!(budget>0)||!(source.remaining+(source.pending||0)>0))return 0;
   if(port.bottom!==port.initial?.bottom)return 0; // a dug floor drains normally
   const queue=[port],seen=new Set([key(port.x,port.z)]);
   for(let i=0;i<queue.length&&queue.length<25;i++){
    const c=queue[i];
    for(const [dx,dz] of SIDE){
     if(queue.length>=25)break;
     const x=c.x+dx,z=c.z+dz,k=key(x,z);
     if(seen.has(k)||Math.abs(x-port.x)+Math.abs(z-port.z)>3)continue;
     seen.add(k);
     const chunk=this.loaded(x,z);if(!chunk||!this.allowed(x,z))continue;
     const initial=chunk.magmaticInitialColumns?.get((z-chunk.position.z)*32+x-chunk.position.x);
     if(!initial||initial.bottom>=17)continue;
     const col=this.spanAt(x,z,Math.floor(initial.bottom+.5),false);
     if(!col?.floorId||col.bottom!==initial.bottom||
        Math.min(c.bottom+c.cap,col.bottom+col.cap)<=Math.max(c.bottom,col.bottom)+.001)continue;
     queue.push({...col,x,z,initial});
    }
   }
   const level=port.bottom+3;
   // Prefer shallower filled spans so an empty chamber develops a broad
   // coherent pool instead of a tall isolated column. All mass is debited.
   const candidates=queue.map(c=>({c,volume:this.cells.get(key(c.x,c.z)+','+c.bottom)?.volume??0}))
    .sort((a,b)=>(a.c.bottom+a.volume)-(b.c.bottom+b.volume));
   let total=0;
   for(const {c,volume} of candidates){
    const target=Math.min(c.cap,Math.max(0,level-c.bottom));
    const requested=Math.max(0,Math.min(target-volume,budget-total,source.remaining+(source.pending||0)));
    if(requested<=0)continue;
    const added=this.add(c.x,c.z,c.bottom,requested,c.cap);
    const buffered=Math.min(source.pending||0,added);
    source.pending=(source.pending||0)-buffered;source.remaining-=added-buffered;total+=added;
    if(total>=budget-1e-8)break;
   }
   if(total>0)this.engine.onChange();
   return total;
  }
  chamberStateAt(port){
   // A bounded central cavity sample. Follow only open, overlapping spans
   // of the generated chamber; remote spans require a cached observation.
   const rows=[],queue=[port],seen=new Set([key(port.x,port.z)+','+port.bottom]);
   for(let i=0;i<queue.length&&i<25;i++){
    const c=queue[i],cell=this.cells.get(key(c.x,c.z)+','+c.bottom);
    rows.push({capacity:c.cap,volume:cell?.volume??0,temperature:cell?lavaTemperature(cell):0});
    for(const [dx,dz] of SIDE){
     if(queue.length>=25)break;
     const x=c.x+dx,z=c.z+dz;if(Math.abs(x-port.x)+Math.abs(z-port.z)>3)continue;
     let target=null;const chunk=this.loaded(x,z);
     if(chunk){
      const initial=chunk.magmaticInitialColumns?.get((z-chunk.position.z)*32+x-chunk.position.x);
      if(initial)target=this.column(x,z,false,initial.bottom);
     }else{
      // Check only cached chamber-height openings, never invent a void.
      const candidate=this.terrain.openingAt(x,z,c.bottom,c.bottom+c.cap);
      if(candidate&&candidate.bottom<=17&&candidate.floorId&&!candidate.wet)target=candidate;
     }
     if(!target?.floorId||target.cap<=0||Math.min(c.bottom+c.cap,target.bottom+target.cap)<=Math.max(c.bottom,target.bottom)+.001)continue;
     const k=key(x,z)+','+target.bottom;if(seen.has(k))continue;seen.add(k);queue.push({...target,x,z});
    }
   }
   return chamberState(rows);
  }
  // The shaft was generated up to the underside of the crater. Only the
  // original two natural cap voxels may be opened; an edited plug or a
  // structure is never removed. All other unknown/solid routes stay shut.
  pressureOutlet(site,port,position,mayOpen=false,maxLift=Infinity){
   const central=this.shaftOutlet(port,port.x,port.z,Math.floor(port.bottom+.5),position,mayOpen,maxLift);
   if(central)return central;
   // A narrow lateral fissure can also feed a vertical exit if the actual
   // horizontal and vertical gallery is open. Do not invent a conduit.
   const angle=site.activity*2*Math.PI,dx=Math.cos(angle),dz=Math.sin(angle);
   const from=Math.max(10,Math.floor(port.bottom+.5));
   for(const distance of [4,8,12,16]){
    const x=Math.round(port.x+dx*distance),z=Math.round(port.z+dz*distance);
    if(!this.fissureOpen(port,x,z,from))continue;
    const outlet=this.shaftOutlet(port,x,z,from,position,mayOpen,maxLift);
    if(outlet)return outlet;
   }
   return null;
  }
  pressureGalleryOutlet(port,maxLift){
   // Bounded aggregate conduit lookup, not a voxel-by-voxel momentum solver.
   // The existing chamber ledger funds the outlet; no mass is added in the
   // transit path. Unknown chunks, solid blocks and wet spans remain closed.
   const w=this.world,startY=Math.floor(port.bottom+.5),limit=192,radius=12;
   if(!(maxLift>1)||!Number.isFinite(maxLift))return null;
   const queue=[[port.x,startY,port.z]],seen=new Set([port.x+','+startY+','+port.z]),parents=new Map();
   const columns=new Map();
   const open=(x,y,z)=>{
    if(y<startY||y>=w.chunkSize.height||y-.5-port.bottom>=maxLift||
      Math.abs(x-port.x)+Math.abs(z-port.z)>radius)return false;
    const k=key(x,z);
    if(!columns.has(k))columns.set(k,this.loaded(x,z)&&this.allowed(x,z)?{water:surfaceWater(w,x,z)}:null);
    const col=columns.get(k);
    if(!col)return false;
    const water=col.water;
    return (!water||water.top<=y-.5||water.bottom>=y+.5)&&w.getBlockId(x,y,z)===0;
   };
   if(!open(port.x,startY,port.z))return null;
   for(let i=0;i<queue.length;i++){
    const [x,y,z]=queue[i];
    if(y>startY&&w.getBlockId(x,y-1,z)!==0){
     const target=this.spanAt(x,z,y);
     if(target&&target.floorId&&target.bottom>port.bottom&&target.bottom-port.bottom<maxLift){
      const existing=this.cells.get(key(x,z)+','+target.bottom);
      if((existing?.volume??0)<target.cap-.001){const path=[];let p=[x,y,z];while(p){path.push(p);p=parents.get(p.join(','));}return {...target,x,z,gallery:true,path:path.reverse()};}
     }
    }
    for(const [dx,dy,dz] of [[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,-1,0]]){
     if(queue.length>=limit)break;
     const nx=x+dx,ny=y+dy,nz=z+dz,k=nx+','+ny+','+nz;
     if(seen.has(k))continue;seen.add(k);
     if(open(nx,ny,nz)){parents.set(k,[x,y,z]);queue.push([nx,ny,nz]);}
    }
   }
   return null;
  }
  fissureOpen(port,x,z,y){
   const w=this.world;let px=port.x,pz=port.z;
   const steps=Math.max(Math.abs(x-px),Math.abs(z-pz));
   if(!steps||steps>20||y>=w.chunkSize.height)return false;
   const open=(a,b)=>this.allowed(a,b)&&!!this.loaded(a,b)&&w.getBlockId(a,y,b)===0;
   if(!open(px,pz))return false;
   for(let i=1;i<=steps;i++){
    const nx=Math.round(port.x+(x-port.x)*i/steps),nz=Math.round(port.z+(z-port.z)*i/steps);
    if(!open(nx,nz))return false;
    if(nx!==px&&nz!==pz&&!open(nx,pz)&&!open(px,nz))return false;
    px=nx;pz=nz;
   }
   return true;
  }
  shaftOutlet(port,x,z,from,position,mayOpen,maxLift){
   const w=this.world,chunk=this.loaded(x,z);
   if(!chunk||!w.dataStore?.get)return null;
   const idx=(z-chunk.position.z)*32+x-chunk.position.x;
   const original=chunk.naturalWaterGround?.[idx];
   if(!Number.isFinite(original)||original<=port.bottom+3)return null;
   const capTop=Math.floor(original-.5);
   const plugs=[];
   for(let y=from;y<=capTop;y++){
    const block=w.getBlockId(x,y,z);
    if(block===0)continue;
    if(y<capTop-1||![19,61,60,3].includes(block)||w.dataStore.get(chunk.position.x,chunk.position.z,x-chunk.position.x,y,z-chunk.position.z)!==undefined)return null;
    plugs.push(y);
   }
   if(plugs.length){
    if(!mayOpen||typeof w.removeBlock!=='function')return null;
    if(position&&Math.abs(position.x-x)<2&&Math.abs(position.z-z)<2&&Math.abs(position.y-capTop)<4)return null;
   }
   // Find a supported surface cell within the central crater, joined to
   // the top of the shaft by a real open horizontal passage. A bridge does
   // not prevent flow if its underside remains open at the transfer height.
   for(const [dx,dz] of SIDE)for(let distance=1;distance<=4;distance++){
    const nx=x+dx*distance,nz=z+dz*distance,target=this.column(nx,nz,false);
    if(!target||target.remote||!target.floorId||target.bottom<original-2||target.bottom>original+2||target.bottom-port.bottom>=maxLift)continue;
    const y=Math.floor(target.bottom+.5);let open=true;
    for(let n=1;n<distance;n++){const px=x+dx*n,pz=z+dz*n;if(!this.loaded(px,pz)||!this.allowed(px,pz)||w.getBlockId(px,y,pz)!==0){open=false;break;}}
    if(!open)continue;
    for(let yy=capTop+1;yy<=y;yy++)if(w.getBlockId(x,yy,z)!==0){open=false;break;}
    if(!open)continue;
    const existing=this.cells.get(key(nx,nz)+','+target.bottom);
    if((existing?.volume??0)>=target.cap-.001)continue;
    for(const yy of plugs){if(!w.removeBlock(x,yy,z))return null;}
    return {...target,x:nx,z:nz,shaftX:x,shaftZ:z,shaftTop:y+.5,shaftBottom:from-.5};
   }
   return null;
  }
  connectedSupply(id,site,source,position,clock,now,dt,legacy=false){
   const x=Math.round(site.x),z=Math.round(site.z);
   let port=this.chamberPort(site);
   if(port&&source)source.portBottom=port.bottom;
   if(!port&&source&&!this.loaded(x,z)&&Number.isFinite(source.portBottom)){
    const cached=this.column(x,z,false,source.portBottom);
    if(cached?.floorId&&cached.cap>0)port={...cached,x,z};
   }
   const migrating=legacy&&port&&!source?.connected;
   if(!source){
    if(!port||this.sources.size>=1024)return;
    source={remaining:DEEP_MAGMA_RESERVE,pending:0,lastTime:now===null?null:Math.max(0,now-dt),connected:true};
    source.portBottom=port.bottom;this.sources.set(id,source);this.ledger.initial+=source.remaining;
   }else if(!source.connected){
    // Migration: the old un-emitted reserve was not part of total(). Keep
    // both it and already buffered lava, without reinitializing any cell.
    source.connected=true;this.ledger.initial+=source.remaining;
   }
   if(migrating){
    // Initial charge comes from the existing reserve, with a bounded 25
    // column/64 volume budget. No new mass and no repeated initialization.
    this.chargeLegacyChamber(port,source,64);
    source.portBottom=port.bottom;this.engine.onChange();
   }
   if(now===null)return;
   const from=Number.isFinite(source.lastTime)?source.lastTime:Math.max(0,now-dt);
   const elapsed=Math.max(0,now-from);source.lastTime=Math.max(from,now);
   const generated=deepMagmaRefill(site,source.remaining,source.pending||0,elapsed);
   source.remaining+=generated;this.ledger.supplied+=generated;this.ledger.deepGenerated+=generated;
   if(!port){source.blocked=true;source.outflow=0;if(elapsed)this.engine.onChange();return;}
   // Also recover worlds already connected by 15.6.18. Advance only with
   // the game clock, and cap catch-up after unloading to avoid a sudden flood.
   if(legacy&&!migrating&&elapsed>0)this.chargeLegacyChamber(port,source,Math.min(4,elapsed*1.5));
   const k=key(port.x,port.z)+','+port.bottom;
   let cell=this.cells.get(k);
   const refill=magmaRecharge(source.remaining,source.pending||0,Math.max(0,port.cap-(cell?.volume??0)),elapsed);
   const admitted=this.add(port.x,port.z,port.bottom,refill.volume,port.cap);
   const buffered=Math.min(refill.buffered,admitted);
   source.pending-=buffered;source.remaining-=admitted-buffered;
   cell=this.cells.get(k);
   const activity=eruptionPhase(site,clock),volume=cell&&lavaTemperature(cell)>SOLIDUS?cell.volume:0;
   // Maximum pressure head is a gameplay coefficient. A drained port has
   // zero pressure; the reserve can only feed it at the slow recharge rate.
   const chamber=this.chamberStateAt(port);source.chamber=chamber;
   // The connected chamber supports the port, but an empty or frozen port
   // cannot admit new magma even if its neighbors are still hot.
   const pressureVolume=Math.max(volume,Math.min(port.cap,chamber.fill*port.cap));
   let stress=volcanicStress(this.cycles.get(id),{state:site.state,phase:activity,fill:pressureVolume/port.cap,molten:chamber.molten,temperature:chamber.temperature,elapsed,blocked:source.blocked??true});
   this.cycles.set(id,stress);
   source.pressure=Math.max(magmaPressure(pressureVolume,port.cap,activity.pressure),stress.pressure);
   const integral=Math.max(eruptionOutputBetween(site,from,now),stress.stage==='eruption'||stress.stage==='blocked'?Math.min(elapsed,2)*stress.gas*.5:0);
   source.blocked=true;source.outflow=0;source.admitted=0;
   let route=this.transit.get(id);
   // Existing parcels advance before new magma is admitted. Unknown chunks
   // and plugged passages park their exact mass; never teleport to an outlet.
   if(route){
    const first=route.segments[0];
    if(cell&&first.volume>0&&this.routeConnected(route)&&lavaTemperature(cell)>SOLIDUS){cell.temperature=lavaTemperature(cell);if(exchangeMagmaHeat(cell,first,Math.min(2,Math.max(dt,elapsed)))){cell.cool=coolingIndex(cell.temperature);this.mark(cell.x,cell.z);this.engine.onChange();}}
    const moved=this.advanceTransit(id,route,Math.min(2,Math.max(dt,elapsed)),port.bottom+source.pressure*96);
    source.outflow=moved.out;
    if(moved.out>0){stress=relieveVolcanicStress(stress,moved.out,chamber.capacity);this.cycles.set(id,stress);}
    if(moved.changed)this.engine.onChange();
    if(transitVolume(route)===0&&!route.prefix?.length){this.unregisterTransit(id,route);route=null;}
   }
   if(cell&&volume>.001&&source.pressure>.2&&integral>0){
    let outlet=null,verified=null;
    // Reuse a known route (including across unloaded chunks). Discover a
    // new path only in actual loaded terrain, never by guessing geology.
    if(route&&this.routeConnected(route)){
     const col=this.column(route.outlet.x,route.outlet.z,false,route.outlet.bottom);
     if(col?.floorId){outlet={...col,x:route.outlet.x,z:route.outlet.z};verified=route;}
    }
    if(!verified&&!port.remote&&(!route||transitVolume(route)===0)){
     outlet=this.pressureOutlet(site,port,position,true,source.pressure*96)??this.pressureGalleryOutlet(port,source.pressure*96);
     if(outlet){verified=this.routeFor(port,outlet,id);if(verified&&route){this.unregisterTransit(id,route);route=null;}}
    }
    if(outlet&&verified){
     if(!route&&verified){route=verified;this.registerTransit(id,route);}
     const same=route&&verified&&route.outlet.x===verified.outlet.x&&route.outlet.z===verified.outlet.z&&route.outlet.y===verified.outlet.y&&route.segments.length===verified.segments.length&&route.segments.every((s,i)=>s.x===verified.segments[i].x&&s.y===verified.segments[i].y&&s.z===verified.segments[i].z);
     if(same){
      const first=route.segments[0],free=Math.max(0,this.transitCapacity(first,route)-first.volume);
      const amount=magmaDischarge({volume,capacity:port.cap,activity:activity.pressure,head:96,requiredHead:Math.max(1,outlet.bottom-port.bottom),free,elapsed,eruptionIntegral:integral,pressureOverride:source.pressure});
      const sent=admitMagmaTransit(route,amount*mobility(lavaTemperature(cell)),lavaTemperature(cell),s=>this.transitCapacity(s,route),mixTemperature);
      if(sent>0){cell.volume-=sent;this.mark(cell.x,cell.z);this.mark(first.x,first.z);source.pressure=magmaPressure(Math.max(cell.volume,Math.max(0,chamber.volume-sent)/Math.max(1,chamber.capacity)*port.cap),port.cap,Math.max(activity.pressure,stress.gas));source.admitted=sent;if(cell.volume<=1e-10)this.cells.delete(k);this.engine.onChange();}
      source.blocked=route.segments.some(s=>s.volume>0&&s.temperature<=SOLIDUS);
     }
    }
   }
   if(source.blocked&&!port.remote&&this.fractureNaturalRoute(site,port,route,position,stress)){
    stress={...stress,fractures:Math.min(1000000,stress.fractures+1),cooldown:30,gas:Math.max(0,stress.gas-.12)};this.cycles.set(id,stress);
   }
   if(elapsed||admitted||source.outflow)this.engine.onChange();
  }
  // Legacy volcanoes keep their exact terrain. Reuse an existing generated
  // crater pool, never open new holes or remove a player voxel.
  legacyCraterOutlet(site){
   const w=this.world,id=key(Math.round(site.x),Math.round(site.z));
   const check=(x,z)=>{
    const chunk=this.loaded(x,z);if(!chunk||!this.allowed(x,z)||Math.hypot(x-site.x,z-site.z)>site.radius*.14)return null;
    const i=(z-chunk.position.z)*32+x-chunk.position.x;
    const original=chunk.regionalLavaColumns?.get(i);
    if(!original||!Number.isFinite(chunk.naturalWaterGround?.[i])||!w.dataStore?.get)return null;
    const bottom=chunk.hydrologyGround?.[i];if(!Number.isFinite(bottom)||bottom<original.bottom-.01||bottom>original.top+1)return null;
    const y=Math.floor(bottom+.5);
    if(![19,60,61,3].includes(w.getBlockId(x,y-1,z)))return null;
    for(let yy=y;yy<w.chunkSize.height;yy++){
     if(w.getBlockId(x,yy,z)!==0||w.dataStore.get(chunk.position.x,chunk.position.z,x-chunk.position.x,yy,z-chunk.position.z)>0)return null;
    }
    const floorEdit=w.dataStore.get(chunk.position.x,chunk.position.z,x-chunk.position.x,y-1,z-chunk.position.z);
    if(floorEdit!==undefined&&![19,60,61].includes(floorEdit))return null;
    if(!chunk.regionalLavaRuntimeOwned){
     const chunkId=key(Math.floor(x/32),Math.floor(z/32));
     if(!this.seedChunk(chunk,chunkId))return null;
    }
    const col=this.column(x,z,false,bottom);if(!col||col.remote||!col.floorId)return null;
    return {...col,x,z};
   };
   const saved=this.legacyOutlets.get(id);
   if(saved){const col=check(...saved);if(col)return col;this.legacyOutlets.delete(id);}
   const x0=Math.round(site.x),z0=Math.round(site.z),choices=[],radius=Math.min(16,Math.ceil(site.radius*.14));
   for(let cz=Math.floor((z0-radius)/32);cz<=Math.floor((z0+radius)/32);cz++)
   for(let cx=Math.floor((x0-radius)/32);cx<=Math.floor((x0+radius)/32);cx++){
    const chunk=w.getChunk?.(cx,cz);if(!chunk?.loaded)continue;
    for(const i of chunk.regionalLavaColumns?.keys()??[]){
     const x=chunk.position.x+i%32,z=chunk.position.z+Math.floor(i/32),d=Math.hypot(x-site.x,z-site.z);
     if(d<=radius)choices.push({x,z,d});
    }
   }
   choices.sort((a,b)=>a.d-b.d||a.x-b.x||a.z-b.z);
   for(const c of choices.slice(0,64)){const col=check(c.x,c.z);if(col){this.legacyOutlets.set(id,[c.x,c.z]);return col;}}
   return null;
  }
  legacyCraterSupply(id,site,source,position,now,dt){
   if(site.state==='extinct')return;
   const col=this.legacyCraterOutlet(site);
   if(!source){
    if(!col||this.sources.size>=1024||site.state!=='active')return;
    source={remaining:DEEP_MAGMA_RESERVE,pending:0,lastTime:now===null?null:Math.max(0,now-dt)};
    this.sources.set(id,source);
   }
   if(now===null)return;
   const from=Number.isFinite(source.lastTime)?source.lastTime:Math.max(0,now-dt);
   const elapsed=Math.max(0,now-from);source.lastTime=Math.max(from,now);
   const generated=deepMagmaRefill(site,source.remaining,source.pending||0,elapsed);
   source.remaining+=generated;this.ledger.deepGenerated+=generated;
   const produced=Math.min(source.remaining,craterFeedQuota(site,elapsed,eruptionOutputBetween(site,from,now)));
   source.remaining-=produced;source.pending=(source.pending||0)+produced;this.ledger.supplied+=produced;
   source.blocked=!col;source.outflow=0;
   if(col&&source.pending>0){
    const existing=this.cells.get(key(col.x,col.z)+','+col.bottom);
    const delivered=this.add(col.x,col.z,col.bottom,Math.min(source.pending,.35*Math.max(dt,Math.min(elapsed,2))),col.cap);
    source.pending-=delivered;source.outflow=delivered;
    const cell=this.cells.get(key(col.x,col.z)+','+col.bottom);
    if(cell&&existing&&delivered>0){cell.temperature=Math.min(MAGMA_T,Math.max(lavaTemperature(cell),SOLIDUS+30)+80*Math.min(2,elapsed));cell.cool=coolingIndex(cell.temperature);this.mark(cell.x,cell.z);}
   }
   if(elapsed||source.outflow)this.engine.onChange();
  }
  supply(position,clock,dt){
  const w=this.world,seed=w.params.seed,profile=w.regions,candidates=new Map();
  for(const id of this.sources.keys()){const [x,z]=coords(id);const raw=volcanoSite(x,z,seed);candidates.set(id,raw);}
  const gx=Math.floor(position.x/224),gz=Math.floor(position.z/224);
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   const raw=volcanoSite((gx+dx+.5)*224,(gz+dz+.5)*224,seed),id=key(Math.round(raw.x),Math.round(raw.z));
   if(Math.hypot(raw.x-position.x,raw.z-position.z)<=192)candidates.set(id,raw);
  }
  const near=[],far=[];
  for(const entry of candidates)(Math.hypot(entry[1].x-position.x,entry[1].z-position.z)<=192?near:far).push(entry);
  let nearCount=Math.min(far.length?6:8,near.length),farCount=Math.min(8-nearCount,far.length);
  nearCount=Math.min(8-farCount,near.length);
  const take=(rows,cursor,count)=>Array.from({length:count},(_,i)=>rows[(cursor+i)%rows.length]);
  const entries=[...take(near,this.sourceNearCursor,nearCount),...take(far,this.sourceCursor,farCount)];
  this.sourceNearCursor+=nearCount;this.sourceCursor+=farCount;
  const now=Number.isFinite(clock?.day)&&Number.isFinite(clock?.timeMs)?(clock.day-1)*1200+clock.timeMs/1000:null;
  for(const [id,raw] of entries){
   const site=regionalVolcanoAt(profile,seed,raw.x,raw.z);if(!site||site.state==='extinct')continue;
   const selected=naturalProfileAt(profile,site.x,site.z);
   if(regionalProcessEnabled(profile,site.x,site.z)&&(selected?.processVersion>=3||this.sources.get(id)?.connected)){
    this.connectedSupply(id,site,this.sources.get(id),position,clock,now,dt);continue;
   }
   if(!regionalProcessEnabled(profile,site.x,site.z)){
     const source=this.sources.get(id);
     if(site.state==='active'&&legacyMagmaEnabled(profile,site.x,site.z)){
      const x=Math.round(site.x),z=Math.round(site.z),chunk=this.loaded(x,z);
      if(chunk&&this.allowed(x,z)&&chunk.magmaticInitialColumns?.size&&!chunk.regionalLavaRuntimeOwned)
       this.seedChunk(chunk,key(Math.floor(x/32),Math.floor(z/32)));
      // Keep old crater supply until a real port exists; an already
      // connected source remains connected if the port unloads or blocks.
      if(source?.connected||this.chamberPort(site)){
       this.connectedSupply(id,site,source,position,clock,now,dt,true);continue;
      }
     }
     this.legacyCraterSupply(id,site,source,position,now,dt);continue;
    }
   const angle=site.activity*2*Math.PI,x=Math.round(site.x+Math.cos(angle)*site.radius*.36),z=Math.round(site.z+Math.sin(angle)*site.radius*.36);
   if(!regionalProcessEnabled(profile,x,z)||!regionalVolcanoAt(profile,seed,x,z))continue;
   const col=this.column(x,z);let source=this.sources.get(id);
   if(!source){
    if(!col||col.remote||col.naturalGround!==col.bottom||![19,61,60].includes(col.floorId)||this.sources.size>=1024)continue;
    source={remaining:256,pending:0,lastTime:now===null?null:Math.max(0,now-dt)};this.sources.set(id,source);
   }
   if(now!==null){
    const from=Number.isFinite(source.lastTime)?source.lastTime:Math.max(0,now-dt);
    const elapsed=Math.max(0,now-from),generated=deepMagmaRefill(site,source.remaining,source.pending||0,elapsed);
     source.remaining+=generated;this.ledger.deepGenerated+=generated;
     const produced=Math.min(source.remaining,.65*eruptionOutputBetween(site,from,now));
    source.remaining-=produced;source.pending=(source.pending||0)+produced;source.lastTime=Math.max(from,now);
    this.ledger.supplied+=produced;
    // Calendar advancement is persistent, even during repose or a blocked vent.
    this.engine.onChange();
   }
   if(col&&col.naturalGround===col.bottom&&[19,61,60].includes(col.floorId)&&(source.pending||0)>0){
    const delivered=this.add(x,z,col.bottom,source.pending,col.cap);source.pending-=delivered;
    if(delivered)this.engine.onChange();
   }
  }
 }

 update(dt,position,clock,weather={}){
  if(!this.enabled()||!position)return;
  this.elapsed=Math.min(1,this.elapsed+Math.max(0,dt));if(this.elapsed<.5)return;this.elapsed-=.5;
  const started=performance.now();
  const step=.5,w=this.world;this.simulationSeconds=(this.simulationSeconds||0)+step;this.steam=this.steam.filter(e=>(e.life-=step)>0);this.seedChambers(position);this.supply(position,clock,step);
  const near=[],remote=[];
  for(const c of this.cells.values())(Math.hypot(c.x-position.x,c.z-position.z)<=96&&w.getChunk?.(Math.floor(c.x/32),Math.floor(c.z/32))?.loaded?near:remote).push(c);
  const rotate=(rows,cursor,limit)=>Array.from({length:Math.min(limit,rows.length)},(_,i)=>rows[(cursor+i)%rows.length]);
  const nearWork=rotate(near,this.cursor,remote.length?64:96),remoteWork=rotate(remote,this.remoteCursor,near.length?32:96),local=[];
  for(let i=0;i<Math.max(nearWork.length,remoteWork.length);i++){const remoteFirst=Math.round(this.simulationSeconds*2)%2===0;if(remoteFirst&&i<remoteWork.length)local.push(remoteWork[i]);if(i<nearWork.length)local.push(nearWork[i]);if(!remoteFirst&&i<remoteWork.length)local.push(remoteWork[i]);}
  const order=new Map([...this.urgent].map((k,i)=>[k,i]));
  const urgent=near.filter(c=>order.has(key(c.x,c.z))).sort((a,b)=>order.get(key(a.x,a.z))-order.get(key(b.x,b.z))).slice(0,24);
  if(this.urgent.size){const nearColumns=new Set(near.map(c=>key(c.x,c.z)));for(const k of this.urgent)if(!nearColumns.has(k))this.urgent.delete(k);}
  const priority=new Set(urgent);local.splice(0,local.length,...urgent,...local.filter(c=>!priority.has(c)));
  const n=Math.min(96,local.length);
  let changed=false,conversions=0,visited=0,nearVisited=0,remoteVisited=0;
  for(let j=0;j<n;j++){
   if(j>0&&performance.now()-started>=2)break;visited++;
   const c=local[j];if(Math.hypot(c.x-position.x,c.z-position.z)<=96&&w.getChunk?.(Math.floor(c.x/32),Math.floor(c.z/32))?.loaded)nearVisited++;else remoteVisited++;
   this.urgent.delete(key(c.x,c.z));
   if(Number.isFinite(c.fallTop)&&c.fallUntil!==undefined&&c.fallUntil<this.simulationSeconds){delete c.fallTop;this.mark(c.x,c.z);changed=true;}
   if(Number.isFinite(c.riseTop)&&c.riseUntil<this.simulationSeconds){delete c.riseTop;this.mark(c.x,c.z);changed=true;}

   if(lavaTemperature(c)>SOLIDUS&&this.settleDown(c)){changed=true;continue;}
   const col=this.column(c.x,c.z,true,c.bottom);if(!col||col.bottom!==c.bottom||!col.floorId)continue;
   // A reduced capacity limits the actual wetted height. Excess volume stays
   // accounted for and may leave through the remaining open lateral route.
   let moved=0,water=col.remote?null:this.contactWater(c.x,c.z,c.bottom,c.bottom+Math.min(c.volume,col.cap));
   const proposals=[],available=Math.min(c.volume,col.cap);
   for(const [dx,dz] of SIDE){
    const x=c.x+dx,z=c.z+dz,neighbor=this.contactWater(x,z,c.bottom,c.bottom+available);
    if(neighbor){water??=neighbor;continue;}
    const neighborChunk=this.loaded(x,z);
    if(neighborChunk&&!neighborChunk.regionalLavaRuntimeOwned){
     const idx=(z-neighborChunk.position.z)*32+x-neighborChunk.position.x;
     const pool=neighborChunk.regionalLavaColumns?.get(idx);
     if(pool&&pool.top>c.bottom&&pool.bottom<c.bottom+c.volume){
      const id=key(Math.floor(x/32),Math.floor(z/32));
      if(this.activation.size<64)this.activation.add(id);
      continue;
     }
    }
    if(lavaTemperature(c)<=SOLIDUS)continue;
    const dest=this.sideDestination(c,col,x,z);if(!dest)continue;
    const target=this.cells.get(key(x,z)+','+dest.bottom)??{bottom:dest.bottom,volume:0};
    if(target.bottom!==dest.bottom)continue;
    if(Math.min(c.bottom+c.volume,dest.bottom+dest.cap)<=Math.max(c.bottom,dest.bottom)+.001&&dest.bottom>=c.bottom)continue;
    const amount=lavaTransfer({...c,volume:available},{...target,cap:dest.cap,openTop:dest.openTop},step);
    if(amount>0)proposals.push({x,z,dest,amount});
   }
   // All four sides use the same donor snapshot; prevent direction bias
   // and overdraw when several openings compete for the same liquid.
   const wanted=proposals.reduce((sum,p)=>sum+p.amount,0);
   const scale=wanted>0?Math.min(1,available*.25/wanted):0;
   for(const {x,z,dest,amount} of proposals){
    const accepted=this.add(x,z,dest.bottom,amount*scale,dest.cap,lavaTemperature(c));
    c.volume-=accepted;moved+=accepted;
    const receiver=this.cells.get(key(x,z)+','+dest.bottom);
    if(receiver&&c.bottom>dest.bottom+.6&&accepted>.0005){receiver.fallTop=c.bottom+c.volume;receiver.fallUntil=(this.simulationSeconds||0)+1.5;this.mark(x,z);}
   }
   if(moved>0){this.mark(c.x,c.z);changed=true;}
   if(c.volume>0){
    // The hot, naturally generated chamber is not an outdoor cooling pool.
    const before=c.cool,oldT=lavaTemperature(c);
    // Debit actual water before any block placement can rebuild the basin.
    // Water evaporates on contact even if a solid block cannot be placed.
    const request=water?Math.min(.12,step*.16*Math.max(0,oldT-100)/1100,water.top-water.bottom):0;
    const evaporated=this.evaporateContact(water,request);
    const wet=evaporated>0;
    const hot=!water&&this.hotChamber(c,col);
    // Old save rows and explicit legacy cooling values remain readable.
    const t0=Math.abs(coolingIndex(oldT)-c.cool)>1e-6?Math.max(0,MAGMA_T-c.cool*20):oldT;
    const local=weather.localWeatherAt?.(c.x,c.z,Math.floor(c.bottom))??weather;
    const snowContact=!col.remote&&col.ground<=c.bottom+.01&&[[0,0],...SIDE].some(([dx,dz])=>{const snow=this.engine.environment?.snow?.get(key(c.x+dx,c.z+dz));return snow?.depth>.01&&Math.abs(snow.y+.5-c.bottom)<1;});
    let melted=0;
    if(snowContact&&oldT>100){
     for(const [dx,dz] of [[0,0],...SIDE]){
      const x=c.x+dx,z=c.z+dz,snow=this.engine.environment?.snow?.get(key(x,z));
      if(snow?.depth>.01&&Math.abs(snow.y+.5-c.bottom)<1)
       melted+=this.engine.environment?.meltLavaSnow?.(x,z,Math.min(.04,step*.08*(oldT-100)/1100))??0;
     }
     this.ledger.vaporized+=melted;
    }
    // Emit where the real reaction happened, not above an unrelated column.
    if(!col.remote){
     const top=c.bottom+Math.min(c.volume,col.cap);
     if(wet)this.emitContactSteam(water.x,Math.min(top,water.top)+.02,water.z,Math.max(.12,evaporated*12));
     if(melted>0)this.emitContactSteam(c.x,top+.02,c.z,Math.max(.1,melted*10));
     if(oldT>900&&(local.rain||0)>.55&&col.ground<=c.bottom+.01)this.emitContactSteam(c.x,top+.02,c.z,.1);
    }
    c.temperature=thermalStep(t0,step,{volume:c.volume,ambient:Number.isFinite(local.temperature)?local.temperature:15,rain:local.rain||0,wet:wet||melted>0,covered:col.ground>c.bottom+1,hot,insulated:this.skins.has(key(c.x,c.z))});
    c.cool=coolingIndex(c.temperature);changed||=c.cool!==before;
    if(!col.remote){const floorY=Math.floor(c.bottom-.5),floorT=this.rockTemperatureAt(c.x,floorY,c.z)|| (Number.isFinite(local.temperature)?local.temperature:15);
     const oldBase=c.baseT??t0;c.baseT=hot?c.temperature:basalThermalStep(oldBase,c.temperature,floorT,step,c.volume,wet||melted>0);
     changed||=oldBase!==c.baseT;
     if(this.warmRock(c.x,floorY,c.z,Math.max(c.baseT,c.temperature*.7),step))changed=true;
     for(const [dx,dz] of SIDE)if(this.warmRock(c.x+dx,Math.floor(c.bottom+.5),c.z+dz,c.temperature*.8,step))changed=true;
    }
    if(thermalBand(oldT)!==thermalBand(c.temperature)||before<25&&c.cool>=25||extractable(oldT)!==extractable(c.temperature))this.mark(c.x,c.z);
    if(!hot&&!water&&this.formSkin(c,col,{covered:col.ground>c.bottom+1,rain:local.rain||0}))changed=true;
    const quenched=wet&&c.temperature<=SOLIDUS,cold=extractable(c.temperature),basalSolid=!hot&&!water&&c.volume>=1&&(c.baseT??c.temperature)<=SOLIDUS;
    if(!col.remote&&(cold||((quenched||basalSolid)&&this.rockHeat.size<8192))&&c.volume>=1&&c.bottom<=74.5&&conversions<2){
     const y=Math.floor(c.bottom+.5),near=Math.abs(c.x-position.x)<1.5&&Math.abs(c.z-position.z)<1.5&&Math.abs(y-position.y)<3;
     const nextKey=key(c.x,c.z)+','+(c.bottom+1),above=this.cells.get(nextKey);
     if(!near&&w.getBlockId(c.x,y,c.z)===0&&(!above||above.volume+c.volume-1<=LAVA_DEPTH)){
      // Gameplay rule: wet quench forms obsidian, gradual cooling basalt.
      // The heat ledger remains independent of physical block identity.
      const hotRock=!cold;
      this.convertingBlock=c.x+','+y+','+c.z;
      let placed=false;try{placed=w.addBlock(c.x,y,c.z,quenched?60:hotRock?61:19);}finally{this.convertingBlock=null;}
      if(placed){
       if(hotRock)this.rockHeat.set(c.x+','+y+','+c.z,{x:c.x,y,z:c.z,temperature:Math.max(100,Math.min(SOLIDUS,quenched?c.temperature:c.baseT??c.temperature)),formed:!quenched});
       // No second debit after the new solid has remapped the water.
       this.cells.delete(key(c.x,c.z)+','+c.bottom);c.volume-=1;this.ledger.solidified++;c.bottom+=1;delete c.baseT;
       if(above){above.temperature=mixTemperature(lavaTemperature(above),above.volume,lavaTemperature(c),c.volume);above.volume+=c.volume;above.cool=coolingIndex(above.temperature);}else if(c.volume>1e-10){this.cells.set(nextKey,c);}
       conversions++;this.mark(c.x,c.z);changed=true;
       continue;
      }
     }
    }
   }
   if(c.volume<=1e-10){this.cells.delete(key(c.x,c.z)+','+c.bottom);this.mark(c.x,c.z);}
  }
  // Independent skin cooling and heat exchange, bounded independently of
  // the liquid work list. Re-melting returns precisely the reserved volume.
  const skins=[...this.skins.values()];
  for(let i=0;i<Math.min(32,skins.length);i++){
   const s=skins[(this.skinCursor+i)%skins.length],k=key(s.x,s.z);
   if(this.skins.get(k)!==s)continue;
   let core=null;
   for(let y=Math.floor(s.bottom-.5);y>=Math.max(0,Math.floor(s.bottom-.5)-LAVA_DEPTH);y--){
    const c=this.cells.get(k+','+(y+.5));
    if(c&&Math.abs(c.bottom+c.volume-s.bottom)<.18){core=c;break;}
   }
   const local=weather.localWeatherAt?.(s.x,s.z,Math.floor(s.bottom))??weather;
   const old=s.temperature??SOLIDUS;
   s.temperature=skinThermalStep(old,core?lavaTemperature(core):null,step,{ambient:Number.isFinite(local.temperature)?local.temperature:15,rain:local.rain||0});
   if(s.temperature!==old){changed=true;if(extractable(old)!==extractable(s.temperature))this.mark(s.x,s.z);}
   if(core&&s.temperature>SOLIDUS&&core.volume+s.volume<=LAVA_DEPTH){
    this.skins.delete(k);core.temperature=mixTemperature(lavaTemperature(core),core.volume,s.temperature,s.volume);
    core.volume+=s.volume;core.cool=coolingIndex(core.temperature);this.mark(s.x,s.z);changed=true;
   }
  }
  this.skinCursor+=Math.min(32,skins.length);
  if(this.updateRockHeat(step,weather))changed=true;
  this.cursor+=nearVisited;this.remoteCursor+=remoteVisited;this.lastNearCells=nearVisited;this.lastRemoteCells=remoteVisited;
  // A reloaded chunk receives the saved dynamic cells, even if it is now cold.
  for(const c of this.cells.values()){
   const id=key(Math.floor(c.x/32),Math.floor(c.z/32)),[cx,cz]=coords(id),chunk=w.getChunk?.(cx,cz);
   if(chunk?.loaded&&this.presented.get(id)!==chunk)this.dirty.add(id);
  }
  for(const skin of this.skins.values()){const id=key(Math.floor(skin.x/32),Math.floor(skin.z/32)),[cx,cz]=coords(id),chunk=w.getChunk?.(cx,cz);if(chunk?.loaded&&this.presented.get(id)!==chunk)this.dirty.add(id);}
  for(const route of this.transit.values())for(const s of route.segments)if(s.volume>.001){const id=key(Math.floor(s.x/32),Math.floor(s.z/32)),[cx,cz]=coords(id),chunk=w.getChunk?.(cx,cz);if(chunk?.loaded&&this.presented.get(id)!==chunk)this.dirty.add(id);}
  for(const [id,chunk] of this.presented){const [cx,cz]=coords(id);if(w.getChunk?.(cx,cz)!==chunk)this.presented.delete(id);}
  let budget=2;const published=[];
  for(const id of this.dirty){
   const [cx,cz]=coords(id),chunk=w.getChunk?.(cx,cz);if(!chunk?.loaded){this.dirty.delete(id);continue;}
   if(budget--<=0)break;
   const layers=[new Map()];for(const c of this.cells.values())if(Math.floor(c.x/32)===cx&&Math.floor(c.z/32)===cz){
    const idx=(c.z-chunk.position.z)*32+c.x-chunk.position.x;
    const col=this.column(c.x,c.z,true,c.bottom);
    if(col&&col.floorId){
      let layer=layers.find(m=>!m.has(idx));if(!layer){layer=new Map();layers.push(layer);}
      layer.set(idx,{bottom:c.bottom,top:c.bottom+Math.min(c.volume,col.cap),kind:'lava',crust:lavaTemperature(c)<=SOLIDUS,hotSkin:!extractable(lavaTemperature(c)),thermalBand:thermalBand(lavaTemperature(c)),fallTop:c.fallTop,riseTop:c.riseTop});
    }
   }
   for(const skin of this.skins.values())if(Math.floor(skin.x/32)===cx&&Math.floor(skin.z/32)===cz){const idx=(skin.z-chunk.position.z)*32+skin.x-chunk.position.x;let layer=layers.find(m=>!m.has(idx));if(!layer){layer=new Map();layers.push(layer);}layer.set(idx,{bottom:skin.bottom,top:skin.bottom+skin.volume,kind:'lava',crust:true,hotSkin:!extractable(skin.temperature??SOLIDUS)});}
   for(const route of this.transit.values())for(const s of route.segments)if(s.volume>.001&&Math.floor(s.x/32)===cx&&Math.floor(s.z/32)===cz&&this.transitOpen(s.x,s.y,s.z)){
    const idx=(s.z-chunk.position.z)*32+s.x-chunk.position.x;let layer=layers.find(m=>!m.has(idx));if(!layer){layer=new Map();layers.push(layer);}
    layer.set(idx,{bottom:s.y-.5,top:s.y-.5+s.volume,kind:'lava',crust:s.temperature<=SOLIDUS,hotSkin:!extractable(s.temperature),thermalBand:thermalBand(s.temperature)});
   }
   const signature=regionalLavaBoundarySignature(layers,32);
   if(signature!==(chunk.regionalLavaBoundarySignature??'')){
    chunk.regionalLavaBoundarySignature=signature;w.queueRegionalLavaSeams?.(cx,cz);
   }
   chunk.dynamicRegionalLavaLayers=layers;chunk.dynamicRegionalLavaColumns=layers[0];w.voxelLightRegions?.invalidateSourceChunk(cx,cz);published.push(chunk);this.presented.set(id,chunk);this.dirty.delete(id);
  }
  // Publish the current batch before building any cross-chunk surface.
  for(const chunk of published){w.regionalLavaMeshQueue?.delete(chunk);chunk.refreshRegionalLava?.();}
  this.lastUpdateMs=performance.now()-started;this.maxUpdateMs=Math.max(this.maxUpdateMs||0,this.lastUpdateMs);
  if(changed||this.ledger.supplied!==this.lastSupplied){this.lastSupplied=this.ledger.supplied;this.engine.onChange();}
 }
}

export function validateLavaMemory(raw,invalid=()=>{throw Error('invalidRegionalLava');}){
 const result={};
 if(raw.regionalVolcanicCycles!==undefined)result.regionalVolcanicCycles=validateVolcanicCycles(raw.regionalVolcanicCycles);
 if(raw.regionalMagmaTransit!==undefined)result.regionalMagmaTransit=validateMagmaTransit(raw.regionalMagmaTransit,invalid);
 if(Array.isArray(raw.regionalMagmaPorts)&&raw.regionalMagmaPorts.length<=1024){const seen=new Set();result.regionalMagmaPorts=raw.regionalMagmaPorts.filter(p=>{if(!Array.isArray(p)||p.length!==3||p.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||!Number.isFinite(p[2])||p[2]<.5||p[2]>75.5||p[2]%1!==.5)return false;const k=key(p[0],p[1]);if(seen.has(k))return false;seen.add(k);return true;}).map(p=>[...p]);}
 if(raw.regionalLavaSkins!==undefined){
  const rows=raw.regionalLavaSkins,seen=new Set();if(!Array.isArray(rows)||rows.length>4096)return invalid();
  result.regionalLavaSkins=rows.map(r=>{if(!Array.isArray(r)||r.length!==4||!r.every(Number.isFinite)||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||r[2]<.5||r[3]<=0||r[3]>.16+1e-8||r[2]+r[3]>79.5||Math.ceil(r[2]+r[3]-.5-1e-8)-.5>r[2]+1e-8||seen.has(key(r[0],r[1])))return invalid();seen.add(key(r[0],r[1]));return [...r];});
 }
 if(Array.isArray(raw.regionalLavaSkinTemperatures)&&raw.regionalLavaSkinTemperatures.length<=4096){
  const valid=new Set((result.regionalLavaSkins??[]).map(r=>key(r[0],r[1]))),seen=new Set();
  result.regionalLavaSkinTemperatures=raw.regionalLavaSkinTemperatures.filter(r=>{
   if(!Array.isArray(r)||r.length!==3||!r.every(Number.isFinite)||r[2]<0||r[2]>MAGMA_T)return false;
   const id=key(r[0],r[1]);if(!valid.has(id)||seen.has(id))return false;seen.add(id);return true;
  }).map(r=>[...r]);
 }
 // New thermal fields are optional metadata; malformed entries are dropped,
 // never reject an otherwise valid old save or discard its liquid volume.
 for(const [name,max,length] of [['regionalLavaRockHeat',8192,5],['regionalLavaBasalHeat',4096,4]]){
  const rows=raw[name];if(!Array.isArray(rows)||rows.length>max)continue;
  const seen=new Set();result[name]=rows.filter(row=>{
   if(!Array.isArray(row)||row.length!==length||!row.every(Number.isFinite))return false;
   const [x,a,b,t,formed]=row;
   if(!Number.isSafeInteger(x)||Math.abs(x)>100000||t<0||t>MAGMA_T)return false;
   if(length===5?(!Number.isSafeInteger(a)||a<0||a>=80||!Number.isSafeInteger(b)||Math.abs(b)>100000||![0,1].includes(formed)):(!Number.isSafeInteger(a)||Math.abs(a)>100000||b<.5||b>75.5||b%1!==.5))return false;
   const id=row.slice(0,3).join(',');if(seen.has(id))return false;seen.add(id);return true;
  }).map(row=>[...row]);
 }
 if(raw.regionalLavaSeeds!==undefined){
  const rows=raw.regionalLavaSeeds;
  if(!Array.isArray(rows)||rows.length>4096||new Set(rows).size!==rows.length||rows.some(k=>typeof k!=='string'||! /^-?\d+,-?\d+$/.test(k)||k.split(',').some(v=>!Number.isSafeInteger(Number(v))||Math.abs(Number(v))>100000)))return invalid();
  result.regionalLavaSeeds=[...rows];
 }
 if(raw.regionalLavaActivation!==undefined){
  const rows=raw.regionalLavaActivation;
  if(!Array.isArray(rows)||rows.length>64||new Set(rows).size!==rows.length||rows.some(k=>typeof k!=='string'||! /^-?\d+,-?\d+$/.test(k)||k.split(',').some(v=>!Number.isSafeInteger(Number(v))||Math.abs(Number(v))>100000)))return invalid();
  result.regionalLavaActivation=[...rows];
 }
 if(raw.regionalLavaSources!==undefined){
  const rows=raw.regionalLavaSources,seen=new Set();if(!Array.isArray(rows)||rows.length>1024)return invalid();
  result.regionalLavaSources=rows.map(r=>{
   if(!Array.isArray(r)||![3,5,6].includes(r.length)||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||!Number.isFinite(r[2])||r[2]<0||r[2]>256||(r.length>=5&&(!Number.isFinite(r[3])||r[3]<0||r[3]+r[2]>256+1e-8||!(r[4]===null||Number.isFinite(r[4])&&r[4]>=0&&r[4]<=1200000000)))||(r.length===6&&r[5]!==1)||seen.has(r.slice(0,2).join(',')))return invalid();
   seen.add(r.slice(0,2).join(','));return [...r];
  });
 }
 return result;
}

