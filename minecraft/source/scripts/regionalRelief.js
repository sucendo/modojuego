import {regionalClimateWeights} from './worldRegions.js';
// The legacy vertical limit is intentional: no larger voxel arrays or
// memory increase, and no new height beyond the established build range.
export const RELIEF_LABELS=Object.freeze({plain:'Llanuras',hills:'Colinas y valles',plateau:'Mesetas',mountain:'Montañas',alpine:'Alta montaña',canyon:'Cañones',lowland:'Depresiones húmedas',islands:'Islas',volcanic:'Conos y cráteres'});
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const hash=(x,z,seed,salt)=>{let h=Math.imul(x,73856093)^Math.imul(z,19349663)^Math.imul(seed,83492791)^salt;h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967296;};
export function volcanoSite(x,z,seed){
 const size=224,cx=Math.floor(x/size),cz=Math.floor(z/size);
 const vx=(cx+.5)*size+(hash(cx,cz,seed,23)-.5)*36;
 const vz=(cz+.5)*size+(hash(cx,cz,seed,81)-.5)*36;
 const radius=73+hash(cx,cz,seed,103)*17;
 return {x:vx,z:vz,radius,activity:hash(cx,cz,seed,173),cx,cz};
}
function volcano(x,z,seed){
 const site=volcanoSite(x,z,seed),d=Math.hypot(x-site.x,z-site.z)/site.radius;
 const cone=52*Math.pow(1-smooth(d),.95);
 const crater=20*(1-smooth(d/.22));
 return cone-crater;
}
export function reliefTarget(simplex,params,relief,x,z){
 const sea=params.terrain.waterOffset,seed=params.seed;
 const broad=simplex.noise((x+247)/230,(z-91)/230);
 const hills=simplex.noise((x-73)/72,(z+149)/72);
 const fine=simplex.noise((x+33)/28,(z-53)/28);
 const high=smooth((broad+.45)/1.15);
 const ridge=1-Math.abs(hills);
 switch(relief){
  case 'plain':return sea+5+3*broad+1.6*hills+.8*fine;
  case 'hills':return sea+6+13*high+5*hills+1.6*fine;
  case 'plateau':return sea+8+20*smooth((broad+.22)/.42)+2.5*hills+fine;
  case 'mountain':return sea+8+29*high+17*Math.pow(ridge,1.8)*high+4*fine;
  case 'alpine':return sea+12+38*high+17*Math.pow(ridge,1.5)*high+4*fine;
  case 'canyon':{const valley=1-smooth(Math.abs(hills)/.32);return sea+23+10*high-21*valley+2*fine;}
  case 'lowland':return sea+1.5+3*broad+1.4*hills+.5*fine;
  case 'islands':return sea-5+24*smooth((broad-.12)/.65)+3*hills+fine;
  case 'volcanic':return sea+7+4*broad+2*hills+volcano(x,z,seed);
  default:return sea+5;
 }
}
// Versioned and deterministic. The extra rectangle freezes every column
// already explored by v15/15.1 before enabling new relief.
export function regionalReliefHeight(simplex,params,type,x,z,base,profile,ceiling=80){
 if(!profile||profile.reliefVersion!==1||type==='lava')return base;
 const b=profile.reliefProtectedBounds;
 const distance=b?Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]):128;
 if(distance<=0)return base;
 const mask=smooth(distance/128);
 const weights=regionalClimateWeights(profile,params.seed,x,z);
 let delta=0;
 for(const {region,weight} of weights)if(region)delta+=weight*(reliefTarget(simplex,params,region.relief,x,z)-base);
 return clamp(Math.round(base+delta*mask),1,ceiling-9);
}
