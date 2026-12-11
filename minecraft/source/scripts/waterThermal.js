// Sparse temperature of water in physical spans; not a new liquid domain.
// Temperature is local to the occupied span. Flow advection remains deferred;
// thermal evaporation and spring inflow exchange with existing finite volumes.
export const WATER_HEAT_LIMIT=4096,WATER_HEAT_MAX=100;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const waterAmbient=t=>clamp(Number.isFinite(t)?t:15,0,WATER_HEAT_MAX);
const domains=new Set(['surface','basin','cave']);
const columnKey=(x,z)=>x+','+z;
const spanKey=s=>s.domain+':'+s.bottom;
export function validateWaterHeat(rows){
 if(!Array.isArray(rows)||rows.length>WATER_HEAT_LIMIT)return [];
 const seen=new Set(),out=[];
 for(const r of rows){
  if(!Array.isArray(r)||r.length!==6)continue;
  const [x,z,bottom,domain,t,volume]=r;
  if(![x,z].every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=100000)||!Number.isFinite(bottom)||bottom<0||bottom>255||!Number.isInteger(bottom*2)||!domains.has(domain)||!Number.isFinite(t)||t<0||t>WATER_HEAT_MAX||!Number.isFinite(volume)||volume<=0||volume>256)continue;
  const k=columnKey(x,z)+','+domain+':'+bottom;
  if(seen.has(k))continue;seen.add(k);out.push([...r]);
 }
 return out;
}
export function waterThermalStep(temperature,ambient,source,volume,dt){
 ambient=waterAmbient(ambient);
 const target=Math.max(ambient,waterAmbient(source));
 const rate=target>temperature?.045:.018;
 return clamp(temperature+(target-temperature)*Math.min(.4,Math.max(0,dt)*rate/Math.max(.5,Math.sqrt(volume))),0,WATER_HEAT_MAX);
}
export class WaterThermalMemory{
 constructor(){this.columns=new Map();this.size=0;}
 snapshot(){return [...this.columns.values()].flatMap(m=>[...m.values()].map(s=>[s.x,s.z,s.bottom,s.domain,s.temperature,s.volume]));}
 restore(rows){
  this.columns.clear();this.size=0;
  for(const [x,z,bottom,domain,temperature,volume] of validateWaterHeat(rows)){
   this.set({x,z,bottom,domain,temperature,volume});
  }
 }
 set(s){
  const k=columnKey(s.x,s.z),id=spanKey(s);
  let m=this.columns.get(k);
  if(!m?.has(id)&&this.size>=WATER_HEAT_LIMIT)return false;
  if(!m){m=new Map();this.columns.set(k,m);}
  if(!m.has(id))this.size++;
  m.set(id,s);return true;
 }
 get(s){return this.columns.get(columnKey(s.x,s.z))?.get(spanKey(s));}
 temperature(s,ambient=15){
  const a=waterAmbient(ambient),r=this.get(s),v=s.top-s.bottom;
  if(!r||!(v>0))return a;
  return v>r.volume?(r.temperature*r.volume+a*(v-r.volume))/v:r.temperature;
 }
 remove(x,z,id){
  const k=columnKey(x,z),m=this.columns.get(k);
  if(!m?.delete(id))return false;
  this.size--;if(!m.size)this.columns.delete(k);return true;
 }
 retain(x,z,spans){
  const m=this.columns.get(columnKey(x,z));if(!m)return false;
  const live=new Set(spans.map(spanKey));let changed=false;
  for(const id of m.keys())if(!live.has(id))changed=this.remove(x,z,id)||changed;
  return changed;
 }
 // New groundwater mixes with the actual prior volume, not rendered depth.
 admit(s,ambient,admitted,incoming){
  const total=s.top-s.bottom,a=waterAmbient(ambient);
  if(![total,admitted,incoming].every(Number.isFinite)||total<=0||admitted<=0||admitted>total+1e-8||total>256)return false;
  const before=Math.max(0,total-admitted);
  const old=before>0?this.temperature({...s,top:s.bottom+before},a):a;
  const temperature=waterAmbient((old*before+waterAmbient(incoming)*admitted)/total);
  // Preserve even a small real spring contribution until it can accumulate.
  if(Math.abs(temperature-a)<.0001)return this.remove(s.x,s.z,spanKey(s));
  return this.set({x:s.x,z:s.z,bottom:s.bottom,domain:s.domain,temperature,volume:total});
 }
 evaporated(s,removed,ambient){
  const volume=s.top-s.bottom;
  if(!Number.isFinite(removed)||removed<=0)return false;
  const remaining=Math.max(0,volume-removed);
  if(remaining<=.001)return this.remove(s.x,s.z,spanKey(s));
  const temperature=Math.max(waterAmbient(ambient),this.temperature(s,ambient)-35*removed/remaining);
  return this.set({x:s.x,z:s.z,bottom:s.bottom,domain:s.domain,temperature:waterAmbient(temperature),volume:remaining});
 }
 update(s,ambient,source,dt){
  const volume=s.top-s.bottom,a=waterAmbient(ambient),old=this.get(s);
  if(!(volume>.001)||volume>256||!Number.isFinite(dt)||dt<=0||Math.abs(s.x)>100000||Math.abs(s.z)>100000||!Number.isInteger(s.bottom*2)||s.bottom<0||s.bottom>255)return false;
  const t=waterThermalStep(this.temperature(s,a),a,source,volume,dt);
  if(Math.abs(t-a)<.0001&&Math.max(a,waterAmbient(source))-a<.0001){
   return this.remove(s.x,s.z,spanKey(s));
  }
  if(old&&old.temperature===t&&old.volume===volume)return false;
  return this.set({x:s.x,z:s.z,bottom:s.bottom,domain:s.domain,temperature:t,volume});
 }
}

// Gameplay rates in volume units per simulated second, not laboratory constants.
export function springTemperature(ambient,heat){
 const a=waterAmbient(ambient);return a+(100-a)*clamp(Number(heat)||0,0,1)*.9;
}
export function thermalWaterState(t){
 return t>=98?'boiling':t>=75?'steaming':t>=35?'thermal':'normal';
}
export function thermalEvaporation(t,source,volume,dt){
 if(![t,source,volume,dt].every(Number.isFinite)||t<=85||source<85||volume<=0||dt<=0)return 0;
 const rate=.018*clamp((t-85)/15,0,1)*clamp((source-80)/20,0,1);
 return Math.min(volume*.15,volume,rate*Math.min(8,dt));
}
