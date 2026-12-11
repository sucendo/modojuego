// Bounded visual lighting, independent of stored terrain temperature.
// PointLight intensities use Three.js physical inverse-square attenuation.
// Source visibility is conservative; these lights do not cast voxel shadows.
export const LAVA_LIGHT_MAX=3;
export const lavaLightBudget=quality=>quality==='low'?1:quality==='medium'?2:LAVA_LIGHT_MAX;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const distance2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2;
export function lavaLightProfile(band,volume=1,rock=false){
 const b=clamp(Math.round(Number(band)||0),0,3),v=clamp(Number(volume)||0,.025,4);
 const strength=rock?.65:clamp(.65+.35*Math.sqrt(v),.7,1.35);
 return {color:[0xb94019,0xe85219,0xff7926,0xffa148][b],
  intensity:[5,16,30,46][b]*strength,range:[6,9,12,15][b]};
}
export function thermalLightPulse(now,phase){
 return 1+.035*Math.sin(now*.0018+phase)+.018*Math.sin(now*.0031+phase*.7);
}
export function lightPathOpen(from,to,isOpen){
 const d=Math.sqrt(distance2(from,to));if(!Number.isFinite(d)||d>24)return false;
 const steps=Math.max(1,Math.ceil(d*4));
 for(let i=1;i<=steps;i++){
  const t=i/steps,x=Math.floor(from.x+(to.x-from.x)*t+.5),y=Math.floor(from.y+(to.y-from.y)*t+.5),z=Math.floor(from.z+(to.z-from.z)*t+.5);
  if(!isOpen(x,y,z))return false;
 }
 return true;
}
export function exposedLavaLight(x,z,bottom,top,isOpen){
 if(![x,z,bottom,top].every(Number.isFinite)||top-bottom<=.025)return null;
 // Place the light just above the surface, or on an exposed side of a
 // full-height flow. Never place it inside a solid ceiling.
 const y=top+.16;
 if(isOpen(x,Math.floor(y+.5),z))return {x,y,z};
 const wetY=Math.floor(top-.001+.5),sy=Math.max(bottom+.01,Math.min(top-.01,wetY));
 if(!isOpen(x,wetY,z))return null;
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])
  if(isOpen(x+dx,wetY,z))return {x:x+dx*.62,y:sy,z:z+dz*.62};
 return null;
}
export function selectLavaLights(candidates,position,quality,isOpen){
 const limit=lavaLightBudget(quality),ranked=[];
 for(const p of candidates){
  if(![p.x,p.y,p.z,p.band,p.volume].every(Number.isFinite)||p.band<0)continue;
  const profile=lavaLightProfile(p.band,p.volume,p.rock),d=distance2(p,position);
  if(d>profile.range**2)continue;
  const score=d/(.6+profile.intensity/35);
  ranked.push({...p,...profile,score});
 }
 ranked.sort((a,b)=>a.score-b.score);
 const chosen=[];
 // Limit ray tests even when all emitters are behind a sealed wall.
 for(const p of ranked.slice(0,96)){
  if(chosen.some(q=>distance2(p,q)<12))continue;
  if(!lightPathOpen(position,p,isOpen))continue;
  chosen.push(p);if(chosen.length>=limit)break;
 }
 return chosen;
}
