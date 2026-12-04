import {volcanoSite,reliefTarget} from './regionalRelief.js';
import {naturalProfileAt,evolutionDistance} from './worldRegions.js';
import {regionAt} from './worldRegions.js';
import {regionalLavaSpans,lavaOcclusionId} from './lavaContact.js';
import {exposedLiquidIntervals,exposedLiquidTop} from './liquidShell.js';
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const distance=(b,x,z)=>b?Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]):Infinity;
const protectedDistance=(p,x,z)=>Math.min(...[p.protectedBounds,p.reliefProtectedBounds,p.geologyProtectedBounds,p.cavesProtectedBounds,p.volcanoProtectedBounds].map(b=>distance(b,x,z)));
// Volcanic-only compatibility: leave river and relief generation unchanged.
export function legacyMagmaEnabled(profile,x,z){
 const p=naturalProfileAt(profile,x,z);
 return p?.volcanoVersion===1&&p.hydrologyVersion!==1;
}
export const volcanoState=activity=>activity<.4?'active':activity<.75?'dormant':'extinct';
export function regionalVolcanoAt(profile,seed,x,z){
 profile=naturalProfileAt(profile,x,z);
 if(profile?.evolutionBounds&&evolutionDistance(profile,x,z)<96)return null;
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
// Deterministic cycle keyed to the saved game clock, not the wall clock.
// A dormant volcano has a longer repose; extinct volcanoes never erupt.
export function eruptionPhase(site,clock){
 if(site.state==='extinct')return {stage:'extinct',pressure:0,output:0};
 const period=site.state==='active'?8:28;
 const day=Math.max(1,clock?.day??1)-1+(clock?.timeMs??0)/1200000;
 const t=((day/period+site.activity*3)%1+1)%1;
 if(t<.56)return {stage:'repose',pressure:t/.56*.55,output:0};
 if(t<.79)return {stage:'pressure',pressure:.55+(t-.56)/.23*.45,output:0};
 if(t<.91)return {stage:'eruption',pressure:1-(t-.79)/.12,output:Math.sin(Math.PI*(t-.79)/.12)};
 return {stage:'cooling',pressure:0,output:0};
}
export function volcanicWeather(profile,seed,x,z,height,clock){
 const site=regionalVolcanoAt(profile,seed,x,z);
 if(!site)return null;
 if(site.state==='extinct')return {heat:0,ash:0,state:'extinct'};
 const weight=1-smooth(site.distance/site.radius);
 const heat=(site.state==='active'?30:12)*weight+Math.max(0,12-height)*.6*weight;
 const phase=(clock.day??1)+(clock.timeMs??0)/1200000+site.activity*7;
 const ash=site.state==='active'?weight*smooth((Math.sin(phase*Math.PI*.7)-.05)/.7)*.8:0;
 if(profile.hydrologyVersion!==1)return {heat,ash,state:site.state};
 const cycle=eruptionPhase(site,clock);
 return {heat:heat+weight*(cycle.output*25+cycle.pressure*5),ash:Math.max(ash*.35,weight*cycle.output),state:site.state,stage:cycle.stage,pressure:cycle.pressure};
}
// Coherent solidified magma intrusion beneath a new vent; no void is opened
// through protected territory, water, or the crater's existing floor.
export function magmaIntrusion(site,x,z,y,surface){
 if(!site||site.state==='extinct'||y<4||y>surface-3)return false;
 const d=Math.hypot(x-site.x,z-site.z),r=site.radius*.17;
 const chamber=((d/r)**2+((y-12)/6)**2)<1;
 const chimney=d<2.8+1.6*Math.sin(y*.19)&&y>=12;
 return chamber||chimney;
}
export function regionalLavaGeometry(cells,width,blockAt,waterAt,neighbors=cells,external=()=>null){
 const positions=[];
 const quad=(a,b,c,d)=>positions.push(...a,...b,...c,...a,...c,...d);
 const lookup=(x,z)=>x>=0&&z>=0&&x<width&&z<width?neighbors.get(z*width+x):external(x,z);
 const spans=(x,z)=>regionalLavaSpans(lookup(x,z),waterAt(x,z),y=>blockAt(x,y,z));
 // Shared corner heights only for connected molten columns in the same
 // voxel layer. No smoothing across rock, dry gaps or cold crust.
 const corners=(x,z,cx,cz,cell)=>{
  if(cell.crust)return cell.top;
  const group=[];for(const dx of [-1,0])for(const dz of [-1,0]){
   const nx=cx+dx,nz=cz+dz;
   const n=lookup(nx,nz);if(n)group.push({nx,nz,n});
  }
  if(group.length<2||!group.some(g=>Math.abs(g.nx-x)+Math.abs(g.nz-z)===1))return cell.top;
  if(group.some(({nx,nz,n})=>n.crust||Math.abs(n.bottom-cell.bottom)>.001||Math.floor(n.top+.5)!==Math.floor(cell.top+.5)||Math.abs(n.top-cell.top)>.22||waterAt(nx,nz)||!exposedLiquidTop(n.top,y=>lavaOcclusionId(blockAt(nx,y,nz)))))return cell.top;
  const tops=group.map(g=>g.n.top);if(Math.max(...tops)-Math.min(...tops)>.22)return cell.top;
  // A diagonal by itself must not bridge two disconnected pools.
  if(group.length===2&&Math.abs(group[0].nx-group[1].nx)+Math.abs(group[0].nz-group[1].nz)!==1)return cell.top;
  return tops.reduce((a,b)=>a+b,0)/tops.length;
 };
 for(const [index,cell] of cells){
  const x=index%width,z=Math.floor(index/width),at=y=>lavaOcclusionId(blockAt(x,y,z));
  const verticalTop=Math.max(cell.fallTop??-Infinity,cell.riseTop??-Infinity);
  if(Number.isFinite(verticalTop)&&verticalTop>cell.top+.01){
   for(const v of exposedLiquidIntervals(cell.top,verticalTop,[],at)){
    const half=.45,a=x-half,b=x+half,c=z-half,d=z+half;
    // Adjacent falls share a full-width sheet at the inner edge. Skip
    // their internal faces while respecting each column's actual clipping.
    const join=(dx,dz)=>{const n=lookup(x+dx,z+dz);return n&&!n.crust&&Number.isFinite(n.fallTop)&&n.fallTop>=v.top-.001&&n.top<=v.bottom+.001&&!Array.from({length:Math.max(1,Math.ceil(v.top-.5)-Math.floor(v.bottom+.5)+1)},(_,i)=>Math.floor(v.bottom+.5)+i).some(y=>lavaOcclusionId(blockAt(x+dx,y,z+dz)));};
    const aa=join(-1,0)?x-.5:a,bb=join(1,0)?x+.5:b,cc=join(0,-1)?z-.5:c,dd=join(0,1)?z+.5:d;
    if(!join(0,-1))quad([aa,v.bottom,cc],[aa,v.top,cc],[bb,v.top,cc],[bb,v.bottom,cc]);
    if(!join(1,0))quad([bb,v.bottom,cc],[bb,v.top,cc],[bb,v.top,dd],[bb,v.bottom,dd]);
    if(!join(0,1))quad([bb,v.bottom,dd],[bb,v.top,dd],[aa,v.top,dd],[aa,v.bottom,dd]);
    if(!join(-1,0))quad([aa,v.bottom,dd],[aa,v.top,dd],[aa,v.top,cc],[aa,v.bottom,cc]);
   }
  }
  for(const s of spans(x,z)){
   const a=x-.5,b=x+.5,c=z-.5,d=z+.5,h=s.top;
   const top=(px,pz)=>Math.abs(h-cell.top)<.001?corners(x,z,Math.round(px+.5),Math.round(pz+.5),cell):h;
   if(Math.abs(h-cell.top)<.001&&exposedLiquidTop(h,at))quad([a,top(a,c),c],[a,top(a,d),d],[b,top(b,d),d],[b,top(b,c),c]);
   for(const [dx,dz,p,q] of [[0,-1,[a,c],[b,c]],[1,0,[b,c],[b,d]],[0,1,[b,d],[a,d]],[-1,0,[a,d],[a,c]]]){
    for(const v of exposedLiquidIntervals(s.bottom,s.top,spans(x+dx,z+dz),y=>lavaOcclusionId(blockAt(x+dx,y,z+dz))))
     {const n=lookup(x+dx,z+dz);
      const upper=(pt)=>Math.abs(v.top-h)<.001?top(pt[0],pt[1]):v.top;
      const lower=(pt)=>n&&!n.crust&&Math.abs(v.bottom-n.top)<.001?corners(x+dx,z+dz,Math.round(pt[0]+.5),Math.round(pt[1]+.5),n):v.bottom;
      const lp=lower(p),lq=lower(q),up=Math.max(lp,upper(p)),uq=Math.max(lq,upper(q));if(up-lp>.0001||uq-lq>.0001)quad([p[0],lp,p[1]],[p[0],up,p[1]],[q[0],uq,q[1]],[q[0],lq,q[1]]);}
   }
  }
 }
 return positions;
}

// Liquid chamber with a walkable rim, a chimney and a narrow radial fissure.
// This is an INITIAL geological reservoir; runtime seeding is persisted once.
export function magmaVoid(site,x,z,y,surface){
 if(!site||site.state==='extinct'||y<5||y>surface-2)return false;
 const dx=x-site.x,dz=z-site.z,d=Math.hypot(dx,dz),radius=site.radius*.14;
 const chamber=(d/radius)**2+((y-12)/5)**2<1;
 const chimney=d<2&&y>=12;
 const angle=site.activity*2*Math.PI,along=dx*Math.cos(angle)+dz*Math.sin(angle),across=-dx*Math.sin(angle)+dz*Math.cos(angle);
 const fissure=along>0&&along<radius*1.5&&Math.abs(across)<.7&&y>9&&y<17;
 return chamber||chimney||fissure;
}

// Exact integral of eruption output on the saved game calendar. Scheduling
// and rendering distance cannot change production; the geological reserve caps it.
export function eruptionOutputBetween(site,startSeconds,endSeconds){
 if(site.state==='extinct'||!Number.isFinite(startSeconds)||!Number.isFinite(endSeconds)||endSeconds<=startSeconds)return 0;
 const period=(site.state==='active'?8:28)*1200,area=.24/Math.PI;
 const primitive=seconds=>{
  const cycles=seconds/period+site.activity*3,whole=Math.floor(cycles),t=cycles-whole;
  const partial=t<=.79?0:t>=.91?area:.12/Math.PI*(1-Math.cos(Math.PI*(t-.79)/.12));
  return period*(whole*area+partial);
 };
 return Math.max(0,primitive(endSeconds)-primitive(startSeconds));
}
