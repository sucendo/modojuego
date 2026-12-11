import {hash3,smoothstep} from './cloudMath.js';
// Local cloud geometry only: no gas mass, world edits or new chunks.
export const STEAM_CLOUD_MAX=120;
export const steamCloudBudget=q=>q==='low'?36:q==='medium'?72:STEAM_CLOUD_MAX;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const d2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2;
const voxel=v=>Math.floor(v+.5);
export function steamSources(contact,thermal,geothermal,position,quality){
 const limit=quality==='low'?4:quality==='medium'?6:8,all=[];
 for(const [events,kind] of [[contact,'contact'],[thermal,'thermal'],[geothermal,'vent']]){
  for(const e of events??[]){
   if(![e.x,e.y,e.z,e.strength,e.life].every(Number.isFinite)||e.life<=0||e.strength<=0)continue;
   const d=d2(e,position);if(d>1600)continue;
   all.push({...e,kind,d,score:d/(kind==='contact'?1.5:1)});
  }
 }
 all.sort((a,b)=>a.score-b.score);
 const chosen=[];
 for(const e of all){
  if(chosen.some(p=>d2(e,p)<2.25))continue;
  chosen.push(e);if(chosen.length>=limit)break;
 }
 return chosen;
}
// Clip the ENTIRE cloud part, not just its center. Missing voxels are closed.
export function steamBoxOpen(b,isOpen){
 const eps=.0001;
 for(let x=voxel(b.x-b.sx/2+eps);x<=voxel(b.x+b.sx/2-eps);x++)
 for(let y=voxel(b.y-b.sy/2+eps);y<=voxel(b.y+b.sy/2-eps);y++)
 for(let z=voxel(b.z-b.sz/2+eps);z<=voxel(b.z+b.sz/2-eps);z++)
  if(!isOpen(x,y,z))return false;
 return true;
}
export function steamRiseLimit(e,isOpen,height=8){
 const x=voxel(e.x),z=voxel(e.z),base=voxel(e.y);
 if(!isOpen(x,base,z))return null;
 for(let y=base+1;y<=base+height;y++)if(!isOpen(x,y,z))return y-.5;
 return Infinity;
}
function sweptOpen(from,to,isOpen){
 const n=Math.max(1,Math.ceil(Math.sqrt(d2(from,to))*4));
 for(let i=0;i<=n;i++){
  const t=i/n;if(!isOpen(voxel(from.x+(to.x-from.x)*t),voxel(from.y+(to.y-from.y)*t),voxel(from.z+(to.z-from.z)*t)))return false;
 }
 return true;
}
export function steamCloudParts(e,index,time,isOpen,outdoor=false,weather={},ceiling=steamRiseLimit(e,isOpen)){
 if(ceiling===null)return [];
 const s=clamp(e.strength,0,1),contact=e.kind==='contact',vent=e.kind==='vent';
 const seed=hash3(71567,voxel(e.x),voxel(e.z),voxel(e.y));
 const age=((time*(contact?.36:.22)+index*.61803398875+seed)%1+1)%1;
 const angle=index*2.399963+seed*6.28,spread=(contact?.8+.7*s:.32+.4*s)*age;
 const width=(contact?.32+.62*s:.21+.33*s)*(1+age*1.6);
 const height=width*(contact?.68:.55);
 const desired=e.y+.12+age*(contact?1.8+2.6*s:1.0+1.6*s);
 const y=Math.min(desired,ceiling-height*.5-.035);
 if(y-height*.5<e.y-.18)return [];
 const flatten=Number.isFinite(ceiling)&&desired>y;
 const wx=outdoor&&Number.isFinite(weather.windX)?clamp(weather.windX,-2,2)*age*1.6:0;
 const wz=outdoor&&Number.isFinite(weather.windZ)?clamp(weather.windZ,-2,2)*age*1.6:0;
 const radius=spread+(flatten?.9*age:0),origin={x:e.x,y,z:e.z};
 const center={x:e.x+Math.cos(angle)*radius+wx,y,z:e.z+Math.sin(angle)*radius+wz};
 if(!sweptOpen({x:e.x,y:e.y,z:e.z},origin,isOpen)||!sweptOpen(origin,center,isOpen))return [];
 const life=contact?clamp(e.life/.8,0,1):vent?clamp(e.life/1.5,0,1):1;
 const alpha=(contact?.43+.13*s:vent?.30:.20+.15*s)*smoothstep(0,.15,age)*(1-smoothstep(.35,1,age))*life;
 if(alpha<.012)return [];
 // Three adjoining rectangular lobes echo the weather cloud shapes, but
 // avoid overlapping transparent volumes. The center is the densest.
 const w=width*(flatten?1.15:1),h=height*(flatten?.75:1),z=width*.78;
 const specs=[[0,0,0,w*.58,h,z],[w*.435,h*.05,z*.08,w*.29,h*.78,z*.8],[-w*.435,-h*.04,-z*.08,w*.29,h*.72,z*.76]];
 const result=[];
 for(let i=0;i<specs.length;i++){
  const [dx,dy,dz,sx,sy,sz]=specs[i],b={x:center.x+dx,y:center.y+dy,z:center.z+dz,sx,sy,sz,opacity:alpha*(i===0?1:.76)};
  if(steamBoxOpen(b,isOpen)&&sweptOpen(center,b,isOpen))result.push(b);
 }
 return result;
}
export function buildSteamClouds(sources,position,time,quality,isOpen,skyVisible,weather={}){
 const max=steamCloudBudget(quality),parts=[];
 for(const e of sources){
  const outdoor=skyVisible(e),ceiling=steamRiseLimit(e,isOpen);
  const quota=e.kind==='contact'?(quality==='low'?4:quality==='medium'?6:8):(quality==='low'?2:quality==='medium'?3:4);
  for(let i=0;i<quota&&parts.length<max;i++)
   for(const p of steamCloudParts(e,i,time,isOpen,outdoor,weather,ceiling)){
    if(parts.length>=max)break;
    // Near-camera fade keeps the player from being blinded by a box.
    const opacity=p.opacity*smoothstep(.35,1.35,Math.sqrt(d2(p,position)));
    if(opacity>.008)parts.push({...p,opacity});
   }
  if(parts.length>=max)break;
 }
 // Transparent instance ordering, approximated from player position.
 return parts.sort((a,b)=>d2(b,position)-d2(a,position));
}
