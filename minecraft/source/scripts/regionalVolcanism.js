import {volcanoSite,reliefTarget} from './regionalRelief.js';
import {regionAt} from './worldRegions.js';
import {regionalLavaSpans,lavaOcclusionId} from './lavaContact.js';
import {exposedLiquidIntervals,exposedLiquidTop} from './liquidShell.js';
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const distance=(b,x,z)=>b?Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]):Infinity;
const protectedDistance=(p,x,z)=>Math.min(...[p.protectedBounds,p.reliefProtectedBounds,p.geologyProtectedBounds,p.cavesProtectedBounds,p.volcanoProtectedBounds].map(b=>distance(b,x,z)));
export const volcanoState=activity=>activity<.4?'active':activity<.75?'dormant':'extinct';
export function regionalVolcanoAt(profile,seed,x,z){
 if(profile?.volcanoVersion!==1||!profile.regions.some(r=>r.id==='volcanic'))return null;
 const site=volcanoSite(x,z,seed),d=Math.hypot(x-site.x,z-site.z);
 if(d>=site.radius||protectedDistance(profile,site.x,site.z)<site.radius+96||protectedDistance(profile,x,z)<=0)return null;
 if(regionAt(profile,seed,site.x,site.z)?.id!=='volcanic'||regionAt(profile,seed,x,z)?.id!=='volcanic')return null;
 return {...site,distance:d,state:volcanoState(site.activity)};
}
// Flat, bounded crater reservoirs, separate from the freshwater solver.
export function regionalLavaPool(simplex,params,x,z,surface,profile,{water=false,bank=false,mix=1,type='classic',supported=true}={}){
 if(water||bank||mix<1||type==='lava'||!supported||surface<=params.terrain.waterOffset+2)return null;
 const site=regionalVolcanoAt(profile,params.seed,x,z);
 if(!site||site.state!=='active'||site.distance>site.radius*.14)return null;
 const center=reliefTarget(simplex,params,'volcanic',site.x,site.z),top=Math.min(70.25,Math.round(center)+2.25),bottom=surface+.5;
 if(top-bottom<.2||top-bottom>5)return null;
 return {bottom,top,kind:'lava'};
}
export function volcanicWeather(profile,seed,x,z,height,clock){
 const site=regionalVolcanoAt(profile,seed,x,z);
 if(!site)return null;
 if(site.state==='extinct')return {heat:0,ash:0,state:'extinct'};
 const weight=1-smooth(site.distance/site.radius);
 const heat=(site.state==='active'?30:12)*weight+Math.max(0,12-height)*.6*weight;
 const phase=(clock.day??1)+(clock.timeMs??0)/1200000+site.activity*7;
 const ash=site.state==='active'?weight*smooth((Math.sin(phase*Math.PI*.7)-.05)/.7)*.8:0;
 return {heat,ash,state:site.state};
}
export function regionalLavaGeometry(cells,width,blockAt,waterAt){
 const positions=[];
 const quad=(a,b,c,d)=>positions.push(...a,...b,...c,...a,...c,...d);
 const spans=(x,z)=>{const c=x>=0&&z>=0&&x<width&&z<width?cells.get(z*width+x):null;return regionalLavaSpans(c,waterAt(x,z),y=>blockAt(x,y,z));};
 for(const [index,cell] of cells){
  const x=index%width,z=Math.floor(index/width),at=y=>lavaOcclusionId(blockAt(x,y,z));
  for(const s of spans(x,z)){
   const a=x-.5,b=x+.5,c=z-.5,d=z+.5,h=s.top;
   if(Math.abs(h-cell.top)<.001&&exposedLiquidTop(h,at))quad([a,h,c],[a,h,d],[b,h,d],[b,h,c]);
   for(const [dx,dz,p,q] of [[0,-1,[a,c],[b,c]],[1,0,[b,c],[b,d]],[0,1,[b,d],[a,d]],[-1,0,[a,d],[a,c]]]){
    for(const v of exposedLiquidIntervals(s.bottom,s.top,spans(x+dx,z+dz),y=>lavaOcclusionId(blockAt(x+dx,y,z+dz))))
     quad([p[0],v.bottom,p[1]],[p[0],v.top,p[1]],[q[0],v.top,q[1]],[q[0],v.bottom,q[1]]);
   }
  }
 }
 return positions;
}
