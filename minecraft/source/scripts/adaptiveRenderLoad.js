// Runtime-only graphical load control; no effect on simulation, saves or inputs.
export const RENDER_SCALES=Object.freeze([1,.85,.7,.55]);
export class AdaptiveRenderLoad{
 constructor(){this.reset();}
 reset(){this.level=0;this.elapsed=0;this.frames=0;this.slow=0;this.fast=0;this.cooldown=0;}
 sample(dt,active){
  if(!active||!Number.isFinite(dt)||dt<=0){
   this.elapsed=0;this.frames=0;this.slow=0;this.fast=0;return null;
  }
  // An active hitch is evidence of load, not a reason to reset all history.
  // Cap its contribution so a single long frame cannot trigger a reduction.
  this.elapsed+=Math.min(dt,.25);this.frames++;
  if(this.elapsed<2)return null;
  const seconds=this.elapsed,fps=this.frames/seconds;
  this.elapsed=0;this.frames=0;this.cooldown=Math.max(0,this.cooldown-seconds);
  if(fps<29){this.slow+=seconds;this.fast=0;}
  else if(fps>55){this.fast+=seconds;this.slow=0;}
  else{this.slow=0;this.fast=0;}
  if(this.cooldown>0)return null;
  if(this.slow>=4&&this.level<3){this.level++;this.slow=0;this.cooldown=4;return this.level;}
  if(this.fast>=20&&this.level>0){this.level--;this.fast=0;this.cooldown=8;return this.level;}
  return null;
 }
}
export function effectiveRenderProfile(profile,level=0){
 const n=Math.max(0,Math.min(3,Math.floor(level)||0));
 if(!n)return {...profile};
 const radius=n>=2?1:2;
 return {...profile,pixelRatio:Math.max(.4,profile.pixelRatio*RENDER_SCALES[n]),
  shadowMapSize:Math.min(profile.shadowMapSize,n>=2?512:768),
  shadowRadius:profile.shadowRadius===null?radius:Math.min(radius,profile.shadowRadius),
  precipitation:Math.min(profile.precipitation,n>=2?.35:.7)};
}
