// Presentation-only temporal filter. Never feed these rates into the volume solver.
// Time is simulated seconds, not wall-clock or number of rendered frames.
export const FALL_HOLD_SECONDS=1.5;
export const FALL_EXPIRE_SECONDS=2.5;
export const FALL_MIN_RATE=.0005;
const id=f=>f.peer??(f.x+','+f.z+','+f.bottom+','+Number(f.vertical));
export function stabilizeFalls(previous,samples,dt,valid=()=>true){
 if(!previous?.length&&!samples?.length)return null;
 const old=new Map((previous??[]).map(f=>[id(f),f])),next=[];
 const alpha=1-Math.exp(-Math.max(0,dt)/.65);
 for(const sample of samples??[]){
  const k=id(sample),p=old.get(k);old.delete(k);
  if(!valid(sample))continue;
  const rate=p?p.rate+(sample.rate-p.rate)*alpha:sample.rate;
  next.push({...sample,rate:Math.max(FALL_MIN_RATE,rate),age:0});
 }
 for(const p of old.values()){
  if(!valid(p))continue;
  const age=(p.age||0)+Math.max(0,dt);
  if(age>=FALL_EXPIRE_SECONDS)continue;
  const rate=age<=FALL_HOLD_SECONDS?p.rate:p.rate*Math.exp(-dt*2);
  next.push({...p,age,rate:Math.max(FALL_MIN_RATE,rate)});
 }
 return next.length?next:null;
}
// Check current span topology and free air drop, not smoothed pressure.
export function freeFallRoute(source,target,sourceVolume,targetVolume,fall){
 if(!source||!target||!(sourceVolume>1e-5||source.sourceRate>0))return false;
 if(fall.vertical)return true;
 const sill=Math.max(source.bottom,target.bottom);
 return source.bottom-target.bottom>=.5&&
  Math.abs(source.x-target.x)+Math.abs(source.z-target.z)===1&&
  Math.min(source.roof??Infinity,target.roof)>sill+.001&&
  Math.min(fall.top??source.bottom+.025,target.roof)>target.bottom+targetVolume+.04;
}
export function visualFallSignature(falls){
 return falls?.map(f=>id(f)+','+Math.round(Math.sqrt(Math.max(0,f.rate)/.6)*22)+','+(f.vertical?Math.round(Math.log2(1+f.rate/.0005)*8):0)+','+Math.round(f.top*250)).sort().join(';')||'';
}
