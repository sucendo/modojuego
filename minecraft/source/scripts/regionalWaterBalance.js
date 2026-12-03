import {SimplexNoise} from 'three/addons/math/SimplexNoise.js';
import {RNG} from './rng.js';
import {drainageFor,DRAINAGE_GRID} from './regionalDrainage.js';
import {naturalProfileAt,regionalProcessEnabled,regionalClimateWeights} from './worldRegions.js';
import {createClimateSampler} from './regionalClimate.js';
export const REGIONAL_WATER_LIMIT=4096;
const AREA=DRAINAGE_GRID**2,SURFACE_CAP=AREA*4,SOIL_CAP=AREA*.2,AQUIFER_CAP=AREA*.6,SNOW_CAP=1e12;
const porosity={granite:.02,limestone:.45,sandstone:.35,sedimentary:.25,clay:.015,mixed:.18,volcanic:.05};
const key=(x,z)=>x+','+z;
const total=c=>c.surface+c.soil+c.aquifer+c.snow+c.pending;
export class RegionalWaterBalance{
 constructor(world,onChange=()=>{}){this.world=world;this.onChange=onChange;this.clear();}
 clear(){this.cells=new Map();this.seconds=0;this.elapsed=0;this.cursor=0;this.simplex=null;this.lastWork=0;this.limitHits=0;this.ledger={initial:0,rain:0,snowfall:0,evaporated:0,ocean:0,surfaceOut:0,groundOut:0,returned:0};}
 enabled(x,z){return this.world.type!=='lava'&&regionalProcessEnabled(this.world.regions,x,z)&&naturalProfileAt(this.world.regions,x,z)?.watershedVersion===1;}
 net(){this.simplex??=new SimplexNoise(new RNG(this.world.params.seed));return drainageFor(this.simplex,this.world.params,this.world.type,this.world.regions);}
 ensure(x,z){
  if(!this.enabled(x,z))return null;
  const n=this.net().at(x,z);if(!this.enabled(n.x,n.z))return null;
  if(this.cells.has(n.id))return this.cells.get(n.id);
  if(this.cells.size>=REGIONAL_WATER_LIMIT){this.limitHits++;return null;}
  let permeability=0;for(const {region,weight} of regionalClimateWeights(this.world.regions,this.world.params.seed,n.x,n.z))permeability+=(porosity[region?.geology]??.1)*weight;
  const initial=n.height>this.world.params.terrain.waterOffset+1?AQUIFER_CAP*.15*permeability:0;
  const c={gx:n.gx,gz:n.gz,surface:0,soil:0,aquifer:initial,snow:0,pending:0,last:this.seconds};
  this.cells.set(n.id,c);this.ledger.initial+=initial;this.onChange();return c;
 }
 total(){let v=0;for(const c of this.cells.values())v+=total(c);return v;}
 balanceError(){const l=this.ledger;return this.total()-(l.initial+l.rain+l.snowfall+l.returned-l.evaporated-l.ocean-l.surfaceOut-l.groundOut);}
 withdraw(x,z,wanted,ground=false){
  if(!this.enabled(x,z))return null;
  const c=this.ensure(x,z);if(!c)return 0;
  const field=ground?'aquifer':'surface',q=Math.max(0,Math.min(c[field],wanted));c[field]-=q;this.ledger[ground?'groundOut':'surfaceOut']+=q;if(q)this.onChange();return q;
 }
 returnGround(x,z,wanted){
  if(!this.enabled(x,z))return null;const c=this.ensure(x,z);if(!c)return 0;
  const q=Math.max(0,Math.min(wanted,AQUIFER_CAP-c.aquifer));c.aquifer+=q;this.ledger.returned+=q;if(q)this.onChange();return q;
 }
 groundwater(x,z){const c=this.ensure(x,z);return c?c.aquifer/AREA:0;}
 advance(c,dt,weather){
  const n=this.net().node(c.gx,c.gz);let permeability=0;
  for(const {region,weight} of regionalClimateWeights(this.world.regions,this.world.params.seed,n.x,n.z))permeability+=(porosity[region?.geology]??.1)*weight;
  const rain=Math.max(0,weather.rain||0)*AREA*.002*dt,snow=Math.max(0,weather.snow||0)*AREA*.002*dt;
  this.ledger.rain+=rain;this.ledger.snowfall+=snow;c.surface+=rain;c.snow+=snow;
  const melt=Math.min(c.snow,Math.max(0,weather.temperature||0)*AREA*.00004*dt);c.snow-=melt;c.surface+=melt;
  const soak=Math.min(c.surface,Math.max(0,SOIL_CAP-c.soil),permeability*AREA*.002*dt);c.surface-=soak;c.soil+=soak;
  const recharge=Math.min(c.soil,Math.max(0,AQUIFER_CAP-c.aquifer),permeability*c.soil*.002*dt);c.soil-=recharge;c.aquifer+=recharge;
  const baseflow=Math.min(c.aquifer,c.aquifer*.0008*dt);c.aquifer-=baseflow;c.surface+=baseflow;
  const evap=Math.min(c.surface+c.soil,Math.max(0,weather.temperature||0)*AREA*.000003*dt);
  const fromSurface=Math.min(c.surface,evap);c.surface-=fromSurface;c.soil=Math.max(0,c.soil-(evap-fromSurface));this.ledger.evaporated+=evap;
  // Excess is retained as a routing reserve, never painted as a global flood.
  const excess=Math.max(0,c.surface-SURFACE_CAP);c.surface=Math.min(c.surface,SURFACE_CAP);c.pending+=excess;
  const admit=Math.min(c.pending,SURFACE_CAP-c.surface);c.pending-=admit;c.surface+=admit;
  if(n.height<=this.world.params.terrain.waterOffset+1){const out=total(c);c.surface=0;c.pending=0;c.soil=0;c.aquifer=0;c.snow=0;this.ledger.ocean+=out;}
 }
 route(c,dt){
  const n=this.net().node(c.gx,c.gz),down=this.net().outlet(n);
  if(down){
   const d=this.ensure(down.x,down.z);if(d){const q=Math.min(c.surface,Math.max(0,SURFACE_CAP-d.surface),c.surface*.08*dt);c.surface-=q;d.surface+=q;}
  }else if(n.height>this.world.params.terrain.waterOffset+1){
   // A closed lake spills only after its stored head clears a real sill.
   const neighbors=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dz])=>this.net().node(n.gx+dx,n.gz+dz)).sort((a,b)=>a.height-b.height||a.rank-b.rank);
   const spill=neighbors[0],head=n.height-.5+(c.surface+c.pending)/AREA;
   if(head>spill.height+.5){
    const d=this.cells.get(spill.id);if(d){const q=Math.min(c.surface+c.pending,Math.max(0,SURFACE_CAP-d.surface),(head-spill.height-.5)*AREA*.02*dt),pending=Math.min(c.pending,q);c.pending-=pending;c.surface-=q-pending;d.surface+=q;}
   }
  }
  // Shared permeable aquifer edges connect neighboring catchments, including
  // unloaded territory. Receiving cave/spring geometry is checked separately.
  for(const [dx,dz] of [[1,0],[0,1]]){
   const other=this.net().node(c.gx+dx,c.gz+dz),d=this.cells.get(other.id);if(!d)continue;
   let conductance=1;
   for(const node of [n,other]){let p=0;for(const {region,weight} of regionalClimateWeights(this.world.regions,this.world.params.seed,node.x,node.z))p+=(porosity[region?.geology]??.1)*weight;conductance=Math.min(conductance,p);}
   const delta=(c.aquifer-d.aquifer)+(n.height-other.height)*AREA*.03;
   const q=delta>=0?Math.min(c.aquifer,AQUIFER_CAP-d.aquifer,delta*conductance*.002*dt):-Math.min(d.aquifer,AQUIFER_CAP-c.aquifer,-delta*conductance*.002*dt);
   c.aquifer-=q;d.aquifer+=q;
  }
 }
 update(dt,position,clock){
  if(!Number.isFinite(dt)||dt<=0)return;
  if(!position||!this.cells.size&&!this.enabled(position.x,position.z))return;
  this.seconds+=Math.max(0,dt);this.elapsed+=Math.max(0,dt);if(this.elapsed<1)return;this.elapsed%=1;
  const before=this.cells.size;this.ensure(position.x,position.z);const entries=[...this.cells.values()],count=Math.min(32,entries.length),start=this.cursor%Math.max(1,entries.length);
  const weather=createClimateSampler(this.world,clock);this.lastWork=0;let discoveries=this.cells.size-before;
  for(let i=0;i<count;i++){
   const c=entries[(start+i)%entries.length],n=this.net().node(c.gx,c.gz),elapsed=Math.max(0,this.seconds-c.last);c.last=this.seconds;
   this.advance(c,elapsed,weather(n.x,n.z,n.height));
   // At most two new downstream districts per update; unknown limits hold water.
   const target=this.net().outlet(n);if(!target||this.cells.has(target.id)||discoveries<2){const size=this.cells.size;this.route(c,Math.min(8,elapsed));discoveries+=this.cells.size-size;}
   if(discoveries<2)for(const up of this.net().incoming(n))if(!this.cells.has(up.id)){
    const size=this.cells.size;this.ensure(up.x,up.z);discoveries+=this.cells.size-size;if(discoveries>=2)break;
   }
   this.lastWork++;
  }
  this.cursor=start+count;this.onChange();
 }
 snapshot(){return {seconds:this.seconds,cells:[...this.cells.values()].map(c=>[c.gx,c.gz,c.surface,c.soil,c.aquifer,c.snow,c.pending,c.last]),ledger:{...this.ledger}};}
 restore(raw){if(!raw)return;this.seconds=raw.seconds;for(const [gx,gz,surface,soil,aquifer,snow,pending,last] of raw.cells)this.cells.set(key(gx,gz),{gx,gz,surface,soil,aquifer,snow,pending,last});this.ledger={...raw.ledger};}
}
export function validateRegionalWater(raw,invalid=()=>{throw Error('invalidRegionalWater');}){
 if(raw===undefined)return undefined;
 if(!raw||!Number.isFinite(raw.seconds)||raw.seconds<0||raw.seconds>1e12||!Array.isArray(raw.cells)||raw.cells.length>REGIONAL_WATER_LIMIT||!raw.ledger||Array.isArray(raw.ledger))return invalid();
 const seen=new Set(),cells=raw.cells.map(r=>{
  if(!Array.isArray(r)||r.length!==8||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>4167)||r.slice(2).some(v=>!Number.isFinite(v)||v<0)||r[2]>SURFACE_CAP||r[3]>SOIL_CAP||r[4]>AQUIFER_CAP||r[5]>SNOW_CAP||r[6]>1e12||r[7]>raw.seconds)return invalid();
  const k=key(...r);if(seen.has(k))return invalid();seen.add(k);return [...r];
 });
 const ledger={};for(const k of ['initial','rain','snowfall','evaporated','ocean','surfaceOut','groundOut','returned']){const v=raw.ledger[k];if(!Number.isFinite(v)||v<0||v>1e15)return invalid();ledger[k]=v;}
 const expected=ledger.initial+ledger.rain+ledger.snowfall+ledger.returned-ledger.evaporated-ledger.ocean-ledger.surfaceOut-ledger.groundOut;
 const volume=cells.reduce((sum,c)=>sum+c.slice(2,7).reduce((a,b)=>a+b,0),0);if(Math.abs(volume-expected)>Math.max(1e-6,Math.abs(expected)*1e-9))return invalid();
 return {seconds:raw.seconds,cells,ledger};
}
