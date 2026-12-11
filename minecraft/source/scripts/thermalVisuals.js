import {terrainThermalMaterial} from './lavaThermal.js';
// Rendering/inspection only. No liquid or temperature mutations.
import {thermalWaterState} from './waterThermal.js';
export const THERMAL_PARTICLE_MAX=96;
export const thermalBudget=q=>q==='low'?20:q==='medium'?48:THERMAL_PARTICLE_MAX;
export function nearbyThermalSpans(model,position,quality){
 const limit=quality==='low'?4:quality==='medium'?8:12,radius=quality==='low'?14:24;
 const candidates=[];
 for(const column of model.waterHeat?.columns.values()??[])for(const r of column.values()){
  if(r.temperature<35)continue;
  const d=(r.x-position.x)**2+(r.z-position.z)**2+(r.bottom+r.volume-position.y)**2;
  if(d<=radius*radius)candidates.push({r,d});
 }
 candidates.sort((a,b)=>a.d-b.d);
 const result=[];
 for(const {r} of candidates.slice(0,limit*3)){
  const s=model.thermalSpans(r.x,r.z)?.find(s=>s.domain===r.domain&&s.bottom===r.bottom);
  if(!s)continue;
  const t=model.waterHeat.temperature(s);
  if(t<35)continue;
  result.push({...s,temperature:t,state:thermalWaterState(t)});
  if(result.length>=limit)break;
 }
 return result;
}
export function thermalSteamEvents(spans,isOpen){
 return spans.filter(s=>s.temperature>=35&&isOpen(s.x,Math.floor(s.top+.5),s.z)).map(s=>({
  x:s.x,y:s.top+.02,z:s.z,life:1,strength:Math.min(.85,.08+(s.temperature-35)/80)
 }));
}
export function thermalBubble(s,index,time,isOpen){
 const age=((time*(s.temperature>=75?.85:.35)+index*.61803398875)%1+1)%1;
 const angle=index*2.399963,rad=.08+(index%3)*.10;
 const x=s.x+Math.cos(angle)*rad,z=s.z+Math.sin(angle)*rad;
 const y=s.top-Math.min(s.top-s.bottom,.75)*(1-age)-.005;
 if(y<s.bottom||!isOpen(Math.round(x),Math.floor(y+.5),Math.round(z)))return null;
 return [x,y,z];
}
export function inspectThermalTarget(world,ray,selected,ambient=15){
 const model=world.hydrology?.environment,runtime=world.hydrology?.regionalLava;
 if(ray&&model?.waterTemperatureAt){
  const {origin,direction}=ray;
  for(let d=0;d<=7;d+=.25){
   const x=Math.round(origin.x+direction.x*d),y=origin.y+direction.y*d,z=Math.round(origin.z+direction.z*d);
   const iy=Math.floor(y+.5),width=world.chunkSize?.width??32;
   if(iy<0||iy>=world.chunkSize.height||!world.getChunk?.(Math.floor(x/width),Math.floor(z/width))?.loaded)break;
   const id=world.getBlockId(x,iy,z);if(![0,9,21].includes(id))break;
   const t=model.waterTemperatureAt(x,y,z,ambient);
   if(t!==null&&Number.isFinite(t))return {kind:'water',temperature:t};
  }
 }
 if(selected&&runtime?.rockHeat?.has([selected.x,selected.y,selected.z].join(','))&&terrainThermalMaterial(world.getBlockId(selected.x,selected.y,selected.z))&&world.getChunk?.(Math.floor(selected.x/(world.chunkSize?.width??32)),Math.floor(selected.z/(world.chunkSize?.width??32)))?.loaded){
  const t=runtime.rockTemperatureAt(selected.x,selected.y,selected.z);
  if(Number.isFinite(t))return {kind:'rock',temperature:t};
 }
 return null;
}

export function geyserDroplet(e,index,time,isOpen){
 if(!e.geyser||e.life<=0)return null;
 const age=((time*.65+index*.381966)%1+1)%1,angle=index*2.399963;
 const rise=4*age*(1-age)*Math.min(3,1+2*e.strength);
 const x=e.x+Math.cos(angle)*age*.4,y=e.y+rise,z=e.z+Math.sin(angle)*age*.4;
 for(let h=Math.floor(e.y+.5);h<=Math.floor(y+.5);h++)
  if(!isOpen(Math.round(e.x),h,Math.round(e.z)))return null;
 return [x,y,z];
}
