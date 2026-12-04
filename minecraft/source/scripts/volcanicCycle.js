// Stateful volcanic cycle layered on the deterministic calendar. Gas stress
// is a dimensionless gameplay coefficient, not extra liquid mass.
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const eruptionStages=['repose','pressure','eruption','cooling','blocked','extinct'];
export function volcanicStress(previous,{state,phase,fill,molten,temperature,elapsed,blocked}){
 const s=previous??{gas:0,stage:'repose',eruptions:0,fractures:0,cooldown:0};
 if(state==='extinct')return {...s,gas:0,stage:'extinct',cooldown:0};
 const dt=Math.max(0,elapsed),hot=molten>1e-8?clamp((temperature-700)/500):0;
 const rate=(state==='active'?.0018:.00045)*clamp(fill)*hot;
 const build=rate*(blocked?1:.4)*(phase.stage==='pressure'||phase.stage==='eruption'?1.5:1);
 const leak=blocked?.00008:.0012;
 const gas=clamp(s.gas*Math.exp(-dt*leak)+build*(-Math.expm1(-dt*leak))/leak);
 const cooldown=Math.max(0,s.cooldown-dt);
 const calendar=clamp(phase.pressure),pressure=clamp(Math.max(calendar,gas)*clamp(fill));
 let stage=phase.stage;
 if(!hot)stage='cooling';
 else if(blocked&&gas>=.88)stage='blocked';
 else if(pressure>=.54&&(phase.stage==='eruption'||gas>=.72||s.stage==='eruption'&&gas>=.35))stage='eruption';
 else if(gas>.45)stage='pressure';
 const erupting=stage==='eruption'||stage==='blocked';
 return {...s,gas,stage,cooldown,pressure,eruptions:s.eruptions+(erupting&&!['eruption','blocked'].includes(s.stage)?1:0)};
}
export function relieveVolcanicStress(s,volume,capacity){
 if(!(volume>0))return s;
 const gas=clamp(s.gas-volume/Math.max(1,capacity)*1.8);
 return {...s,gas};
}
export function validateVolcanicCycles(rows){
 if(!Array.isArray(rows)||rows.length>1024)return [];
 const seen=new Set();return rows.filter(r=>{
  if(!Array.isArray(r)||r.length!==7)return false;
  const [x,z,gas,stage,eruptions,fractures,cooldown]=r,k=x+','+z;
  if(![x,z].every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=100000)||seen.has(k)||!Number.isFinite(gas)||gas<0||gas>1||!eruptionStages.includes(stage)||![eruptions,fractures].every(v=>Number.isSafeInteger(v)&&v>=0&&v<=1000000)||!Number.isFinite(cooldown)||cooldown<0||cooldown>1200)return false;
  seen.add(k);return true;
 }).map(r=>[...r]);
}
