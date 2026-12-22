import {activationFade} from './stableLightPool.js';
// Bounded visual lighting, independent of stored terrain temperature.
// PointLight intensities use Three.js physical inverse-square attenuation.
// Exact camera-to-source voxel visibility; not per-surface shadow casting.
export const LAVA_LIGHT_MAX=3;
export const lavaLightBudget=quality=>quality==='low'?1:quality==='medium'?2:LAVA_LIGHT_MAX;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const distance2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2;
// Aggregate only adjacent molten columns sharing a liquid interval and
// approximately the same exposed surface. Never combine unrelated pools.
export function lavaClusterSize(source,lookup,isOpen=()=>true){
 if(source.rock||source.fall||source.band<2||!Number.isFinite(source.bottom)||!Number.isFinite(source.top)||source.top-source.bottom<.15)return 1;
 const queue=[source],seen=new Set([source.key]);let count=0;
 for(let i=0;i<queue.length&&count<16;i++){
  const p=queue[i];count++;
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const x=p.columnX+dx,z=p.columnZ+dz;
   if(Math.abs(x-source.columnX)>3||Math.abs(z-source.columnZ)>3)continue;
   for(const q of lookup(x,z)??[]){
    if(seen.has(q.key)||q.rock||q.fall||q.band<2||q.top-q.bottom<.15||Math.abs(p.top-q.top)>.75||Math.min(p.top,q.top)-Math.max(p.bottom,q.bottom)<.025)continue;
    const wetY=Math.floor(Math.min(p.top,q.top)-.001+.5);
    if(!isOpen(p.columnX,wetY,p.columnZ)||!isOpen(q.columnX,wetY,q.columnZ))continue;
    seen.add(q.key);queue.push(q);
    if(queue.length>=16)return 16;
   }
  }
 }
 return Math.max(1,count);
}
export function lavaLightProfile(band,volume=1,rock=false,cluster=1){
 const b=clamp(Math.round(Number(band)||0),0,3),v=clamp(Number(volume)||0,.025,4);
 const strength=rock?0:clamp(.65+.35*Math.sqrt(v),.7,1.35);
 const lake=rock?0:clamp((cluster-4)/12,0,1),hot=b===3;
 const range=rock?[6,7,8,10][b]:[8,12,18,24][b]+(hot?8*lake:0);
 const activation=rock?24:[28,28,36,44][b]+(hot?12*lake:0);
 return {color:[0xb94019,0xe85219,0xff7926,0xffa148][b],
  intensity:(rock?[5,9,16,24][b]:[5,12,24,36][b]*(1+(hot?.45:.2)*lake))*strength,range,activation};
}
export function thermalLightPulse(now,phase){
 return 1+.035*Math.sin(now*.0018+phase)+.018*Math.sin(now*.0031+phase*.7);
}
// The voxel centers are integer coordinates. Traverse every crossed cell
// (including grazed edges/corners) instead of sampling at fixed intervals.
export function lightPathOpen(from,to,isOpen){
 const d=Math.sqrt(distance2(from,to));if(!Number.isFinite(d)||d>56)return false;
 const a=[from.x+.5,from.y+.5,from.z+.5],b=[to.x+.5,to.y+.5,to.z+.5];
 const cell=a.map(Math.floor),end=b.map(Math.floor),delta=b.map((v,i)=>v-a[i]);
 const step=delta.map(Math.sign),stride=delta.map(v=>v===0?Infinity:Math.abs(1/v));
 const next=delta.map((v,i)=>v===0?Infinity:((step[i]>0?cell[i]+1:cell[i])-a[i])/v);
 if(!isOpen(...cell))return false;
 while(cell.some((v,i)=>v!==end[i])){
  // Ignore axes already in the endpoint voxel (including boundary endpoints).
  const t=Math.min(...next.map((v,i)=>cell[i]===end[i]?Infinity:v));
  if(!Number.isFinite(t)||t>1+1e-10)return false;
  let axes=0;
  for(let i=0;i<3;i++)if(cell[i]!==end[i]&&Math.abs(next[i]-t)<1e-10)axes|=1<<i;
  // Conservative supercover: diagonal touch cannot leak through a corner.
  for(let mask=1;mask<8;mask++)if((mask&axes)===mask){
   if(!isOpen(cell[0]+(mask&1?step[0]:0),cell[1]+(mask&2?step[1]:0),cell[2]+(mask&4?step[2]:0)))return false;
  }
  for(let i=0;i<3;i++)if(axes&(1<<i)){cell[i]+=step[i];next[i]+=stride[i];}
 }
 return true;
}
// Cache only loaded-chunk lookups within this update, never block state
// across frames: placing a wall or unloading a chunk takes effect at once.
export function lightVoxelQuery(world){
 const width=world.chunkSize?.width??32,height=world.chunkSize?.height??80,loaded=new Map();
 return (x,y,z)=>{
  if(y<0||y>=height)return false;
  const cx=Math.floor(x/width),cz=Math.floor(z/width),key=cx+','+cz;
  if(!loaded.has(key))loaded.set(key,!!world.getChunk(cx,cz)?.loaded);
  return loaded.get(key)&&[0,9,21].includes(world.getBlockId(x,y,z));
 };
}
export function exposedLavaLight(x,z,bottom,top,isOpen){
 if(![x,z,bottom,top].every(Number.isFinite)||top-bottom<=.025)return null;
 // Place the light just above the surface, or on an exposed side of a
 // full-height flow. Never place it inside a solid ceiling.
 // A raised source illuminates a broader area without a white point on
 // the molten surface. In cramped caves lower it conservatively.
 let free=0;
 for(const offset of [.16,.40,.65,.90,1.15,1.40,1.60]){
  if(!isOpen(x,Math.floor(top+offset+.5),z))break;
  free=offset;
 }
 if(free>0)return {x,y:top+Math.min(1.15,free===.16?.16:free*.72),z};
 const wetY=Math.floor(top-.001+.5),sy=Math.max(bottom+.01,Math.min(top-.01,wetY));
 if(!isOpen(x,wetY,z))return null;
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])
  if(isOpen(x+dx,wetY,z))return {x:x+dx*.62,y:sy,z:z+dz*.62};
 return null;
}
export function selectLavaLights(candidates,position,quality,isOpen,retained=new Set()){
 const limit=lavaLightBudget(quality),ranked=[];
 for(const p of candidates){
  if(![p.x,p.y,p.z,p.band,p.volume].every(Number.isFinite)||p.band<0||p.rock)continue;
  const key=p.key??[p.x,p.y,p.z].join(',');
  const profile=lavaLightProfile(p.band,p.volume,p.rock,p.cluster),d=distance2(p,position);
  if(Number.isFinite(p.clearance))profile.intensity*=clamp(.3+Math.max(0,p.clearance)*.7,.3,1);
  if(d>=profile.activation**2)continue;
  const activationWeight=activationFade(Math.sqrt(d),profile.activation);
  const score=d/(.6+profile.intensity/35)*(retained.has(key)?.55:1);
  ranked.push({...p,...profile,key,activationWeight,score});
 }
 ranked.sort((a,b)=>a.score-b.score);
 const chosen=[];
 // Keep bounded ray work and prevent redundant lights in the same large pool.
 for(const p of ranked.slice(0,128)){
  if(chosen.some(q=>distance2(p,q)<(p.cluster>=8&&q.cluster>=8?64:12)))continue;
  if(!lightPathOpen(position,p,isOpen))continue;
  chosen.push(p);if(chosen.length>=limit)break;
 }
 return chosen;
}
