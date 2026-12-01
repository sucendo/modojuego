// Transient visual evidence of actual transfers, never saved or counted as water.
import {exposedLiquidIntervals,exposedLiquidTop} from './liquidShell.js';
export const CAVE_FALL_MIN=.0005;
export function recordCaveFall(source,target,amount,dt,top,vertical=false){
 if(!target||target.outdoor||!(dt>0)||!(amount/dt>=CAVE_FALL_MIN))return;
 if(!vertical&&(source.bottom-target.bottom<.5||Math.abs(source.x-target.x)+Math.abs(source.z-target.z)!==1))return;
 const y=vertical?target.roof:Math.min(source.bottom+.025,top,target.roof);
 if(!Number.isFinite(y)||y<=target.bottom+.04)return;
 (target.incomingFalls??=[]).push({x:source.x,z:source.z,bottom:source.bottom,top:y,rate:amount/dt,vertical});
}
export function caveFallShape(target,fall,volume,blockAt){
 const low=Math.min(target.roof,target.bottom+Math.max(0,volume)),high=Math.min(target.roof,fall.top);
 if(high-low<.04||fall.rate<CAVE_FALL_MIN)return null;
 // Only a continuous unobstructed path from the opening downwards.
 const spans=exposedLiquidIntervals(low,high,[],blockAt);
 const span=spans.find(s=>Math.abs(s.top-high)<.002);
 if(!span||span.top-span.bottom<.04)return null;
 const dx=fall.x-target.x,dz=fall.z-target.z;
 if(!fall.vertical&&Math.abs(dx)+Math.abs(dz)!==1)return null;
 const half=Math.max(.025,Math.min(fall.vertical?.075:.46,Math.sqrt(fall.rate/.6)*.5));
 const x=target.x+(fall.vertical?0:dx*.485),z=target.z+(fall.vertical?0:dz*.485);
 const points=(w,axis)=>axis==='x'?[[x-w,span.top,z],[x+w,span.top,z],[x+w,span.bottom,z],[x-w,span.bottom,z]]:
 [[x,span.top,z-w],[x,span.top,z+w],[x,span.bottom,z+w],[x,span.bottom,z-w]];
 const curtains=fall.vertical?[points(half,'x'),points(half,'z')]:[points(half,dx?'z':'x')];
 let foam=null;
 if(volume>.025&&Math.abs(span.bottom-low)<.002&&exposedLiquidTop(low,blockAt)){
  const fx=target.x+dx*.32*(fall.vertical?0:1),fz=target.z+dz*.32*(fall.vertical?0:1),w=Math.min(.13,half*.8),y=low+.006;
  foam=[[fx-w,y,fz-w],[fx-w,y,fz+w],[fx+w,y,fz+w],[fx+w,y,fz-w]];
 }
 return {curtains,foam,low:span.bottom,high:span.top,half};
}
