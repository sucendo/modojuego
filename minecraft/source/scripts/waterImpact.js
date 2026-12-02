// Presentation only. No particle can add or remove a physical water volume.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const DRIP_MAX_RATE=.075;
export const isCeilingDrip=f=>!!f.vertical&&f.rate<=DRIP_MAX_RATE;
export function fallImpact(rate,height){
 const q=Math.max(0,Number(rate)||0),h=Math.max(0,Number(height)||0);
 return clamp(Math.sqrt(q/.3)*Math.sqrt(h/3),0,1);
}
// A short horizontal launch that bends down into the receiver. Keep the
// endpoints fixed, and stay inside the free receiving voxel.
export function fallBow(rate,height){
 return rate<.06||height<.75?0:Math.min(.24,.09*Math.sqrt(rate/.1)*Math.sqrt(height));
}
export function curveCurtain(q,dx,dz,rate){
 const h=Math.max(q[0][1]-q[3][1],q[1][1]-q[2][1]),bow=fallBow(rate,h);
 if(!bow||!dx&&!dz)return [q];
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t+(i===0?dx:i===2?dz:0)*bow*4*t*(1-t));
 const left=mix(q[0],q[3],.38),right=mix(q[1],q[2],.38);
 return [[q[0],q[1],right,left],[left,right,q[2],q[3]]];
}
export function impactEmitter(x,z,low,high,rate,vertical=false,wet=true,sheet=null){
 if(!Number.isFinite(rate)||rate<=0||high-low<.04)return null;
 const e={x,z,low,high,rate,drip:vertical&&rate<=DRIP_MAX_RATE,wet,sheet,strength:fallImpact(rate,high-low)};
 if(e.drip)e.dripPattern=dripPattern(e);return e;
}
export function particleBudget(quality,level){
 return level>=3?20:level>=2||quality==='low'?36:level===1||quality==='medium'?64:120;
}
// Sample the rendered curtain's landing edge, including uneven receiving heights.
const mixPoint=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const lanes=[.5,.075,.925,.285,.715];
export function sheetPoint(sheet,lane,depth){
 const q=sheet.quad;
 const top=mixPoint(q[0],q[1],lane),bottom=mixPoint(q[3],q[2],lane);
 if(!sheet.bend)return mixPoint(top,bottom,depth);
 const mid=mixPoint(sheet.bend[0],sheet.bend[1],lane);
 return depth<=.38?mixPoint(top,mid,depth/.38):mixPoint(mid,bottom,(depth-.38)/.62);
}
// A single stream of occasional drops grows into overlapping droplets.
 // The interval is visual, not a discretization of the physical volume.
export function dripPattern(e){
 if(e.dripPattern)return e.dripPattern;
 const fallTime=Math.sqrt(2*Math.max(0,e.high-e.low)/9.81);
 const interval=clamp(.008/Math.max(.0005,e.rate),.14,16);
 const lanes=clamp(Math.ceil((fallTime+.18)/interval),1,5);
 return {fallTime,lanes,period:Math.max(fallTime+.18,interval*lanes)};
}
export function particleCount(e){return e.drip?2*dripPattern(e).lanes:e.sheet?8+Math.floor(e.strength*2):Math.min(9,2+Math.floor(e.strength*7));}
export function particlePosition(e,index,time){
 const f=(Math.sin(e.x*12.9898+e.z*78.233+index*17.71)*43758.5453);
 const seed=f-Math.floor(f),angle=seed*6.2831853;
 // Non-drip sheets retain impact-only particles.
 if(e.sheet&&!e.drip){
  // Waterfall particles are ONLY impact spray and foam. Separate ceiling
  // drips below still fall under gravity. Five lanes cover the landing edge.
  const lane=lanes[index%5],foot=sheetPoint(e.sheet,lane,1);
  const period=.65+seed*.4,t=(time+seed*period)%period;
  if(e.wet&&index>=5){
   if(t>period*.65)return null;
   const r=.035+.11*e.strength*(.4+.6*t/period);
   return [foot[0]+Math.cos(angle)*r,foot[1]+.018,foot[2]+Math.sin(angle)*r];
  }
  const flight=.16+.18*e.strength;if(t>flight)return null;
  const u=t/flight,r=(.025+.12*e.strength)*u;
  return [foot[0]+Math.cos(angle)*r,foot[1]+.015+(.045+.16*e.strength)*4*u*(1-u),foot[2]+Math.sin(angle)*r];
 }
 if(e.drip){
  const pattern=dripPattern(e),lane=Math.floor(index/2);
  if(lane>=pattern.lanes)return null;
  const phase=Math.sin(e.x*12.9898+e.z*78.233)*43758.5453;
  const t=(time+(phase-Math.floor(phase))*pattern.period+lane*pattern.period/pattern.lanes)%pattern.period;
  const theta=lane*2.39996323,r=lane===0?0:Math.min(.18,.055*Math.sqrt(lane));
  const x=e.x+Math.cos(theta)*r,z=e.z+Math.sin(theta)*r;
  if(index%2===0){
   if(t>pattern.fallTime)return null;
   return [x,Math.max(e.low,e.high-.5*9.81*t*t),z];
  }
  const elapsed=t-pattern.fallTime,flight=.14+.04*e.strength;
  if(elapsed<0||elapsed>flight)return null;
  const u=elapsed/flight,spray=(.025+.065*e.strength)*u;
  return [x+Math.cos(angle)*spray,e.low+.012+(.025+.065*e.strength)*4*u*(1-u),z+Math.sin(angle)*spray];
 }
 const period=.65+seed*.4,t=(time+seed*period)%period;
 // A few tiny surface-bound highlights suggest foam in wet, powerful impacts.
 if(!e.drip&&e.wet&&index>=4&&index%2===0){
  if(t>period*.65)return null;
  const r=.035+.11*e.strength*(.4+.6*t/period);
  return [e.x+Math.cos(angle)*r,e.low+.018,e.z+Math.sin(angle)*r];
 }
 const flight=.16+.18*e.strength;
 const splashTime=t;
 if(splashTime<0||splashTime>flight)return null;
 const u=splashTime/flight;
 const radius=(.025+.12*e.strength)*u;
 return [e.x+Math.cos(angle)*radius,e.low+.015+(.045+.16*e.strength)*4*u*(1-u),e.z+Math.sin(angle)*radius];
}
