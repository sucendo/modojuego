// Rendering-only shell. The simulation owns every bottom, top and fall;
// the mesh can join exposed connected surfaces but never creates liquid.
import {regionalLavaSpans,lavaOcclusionId} from './lavaContact.js';
import {exposedLiquidIntervals,exposedLiquidTop} from './liquidShell.js';
import {lavaVisualBand,lavaLookSettings} from './lavaVisuals.js';

export const LAVA_JOIN_DROP=.72;
const EPS=.001;
const sides=[[0,-1],[1,0],[0,1],[-1,0]];
const rowKey=(x,z)=>x+','+z;
const intersects=(a,b)=>Math.min(a.top,b.top)-Math.max(a.bottom,b.bottom)>EPS;
const contains=(spans,bottom,top)=>top-bottom<=EPS||spans.some(s=>s.bottom<=bottom+EPS&&s.top>=top-EPS);

// A boundary-only fingerprint avoids rebuilding neighbours for interior
// lava changes. Layer order is not part of the visual boundary state.
export function regionalLavaBoundarySignature(layers,width){
 const rows=[];
 for(const layer of layers??[])for(const [i,c] of layer??[]){
  const x=i%width,z=Math.floor(i/width);
  if(x===0||z===0||x===width-1||z===width-1)
   rows.push(JSON.stringify([i,c.bottom,c.top,!!c.crust,!!c.hotSkin,c.thermalBand??3,c.fallTop??null,c.riseTop??null]));
 }
 return rows.sort().join(';');
}

// A single shell for all layers/thermal bands of one chunk. The optional
// emitted layers parameter supports the older regionalLavaGeometry API.
export function buildRegionalLavaSurface(layers,width,blockAt,waterAt,external=()=>[],emitted=layers){
 const positions=[],states=[],motions=[],columns=new Map(),corners=new Map();
 const inside=(x,z)=>x>=0&&z>=0&&x<width&&z<width;
 const getColumn=(x,z)=>{
  const k=rowKey(x,z);if(columns.has(k))return columns.get(k);
  const externalCells=inside(x,z)?[]:external(x,z);
  const candidates=inside(x,z)?layers.map(m=>m?.get(z*width+x)):
   Array.isArray(externalCells)?externalCells:[externalCells];
  const water=waterAt(x,z),at=y=>lavaOcclusionId(blockAt(x,y,z));
  const records=[];
  for(const cell of new Set(candidates.filter(Boolean))){
   if(!Number.isFinite(cell.bottom)||!Number.isFinite(cell.top)||cell.top-cell.bottom<=EPS)continue;
   const spans=regionalLavaSpans(cell,water,y=>blockAt(x,y,z));
   const topSpan=spans.find(s=>Math.abs(s.top-cell.top)<=EPS);
   const settings=lavaLookSettings(lavaVisualBand(cell));
   const record={x,z,cell,spans,topSpan,at,water,state:[settings.heat,settings.crust,settings.underHeat]};
   const verticalTop=Math.max(cell.fallTop??-Infinity,cell.riseTop??-Infinity);
   record.vertical=cell.crust||!Number.isFinite(verticalTop)||verticalTop<=cell.top+.01?[]:
    regionalLavaSpans({bottom:cell.top,top:verticalTop},water,y=>blockAt(x,y,z));
   record.direction=(cell.riseTop??-Infinity)>(cell.fallTop??-Infinity)?-1:1;
   records.push(record);
  }
  records.sort((a,b)=>a.cell.bottom-b.cell.bottom||a.cell.top-b.cell.top);
  // Union overlapping representation layers in the same column. A crust
  // wins overlap over molten liquid; the upper span owns equal surfaces.
  const occupied=[];
  for(const r of [...records].sort((a,b)=>Number(!!b.cell.crust)-Number(!!a.cell.crust)||b.cell.bottom-a.cell.bottom||b.cell.top-a.cell.top)){
   r.spans=r.spans.flatMap(s=>exposedLiquidIntervals(s.bottom,s.top,occupied));
   r.topSpan=r.spans.find(s=>Math.abs(s.top-r.cell.top)<=EPS);
   occupied.push(...r.spans);
  }
  const verticalCovered=occupied.slice();
  for(const r of records){
   r.vertical=r.vertical.flatMap(s=>exposedLiquidIntervals(s.bottom,s.top,verticalCovered));
   verticalCovered.push(...r.vertical);
  }
  for(const r of records){
   // A crust or separate liquid span touching the top hides its interface.
   r.visible=!!r.topSpan&&exposedLiquidTop(r.cell.top,at)&&
    !records.some(n=>n!==r&&n.spans.some(s=>s.bottom<=r.cell.top+EPS&&s.top>r.cell.top+EPS));
   r.joinable=r.visible&&!r.cell.crust&&(!water||water.kind==='lava');
  }
  const column={records,spans:records.flatMap(r=>r.spans),vertical:records.flatMap(r=>r.vertical)};
  columns.set(k,column);return column;
 };
 const connected=(a,b)=>a.joinable&&b.joinable&&Math.abs(a.cell.top-b.cell.top)<=LAVA_JOIN_DROP&&intersects(a.topSpan,b.topSpan);
 const direction=r=>{
  if(r.flow)return r.flow;
  let fx=0,fz=0;
  if(r.joinable)for(const [dx,dz] of sides){
   const n=getColumn(r.x+dx,r.z+dz).records.filter(n=>connected(r,n)).sort((a,b)=>Math.abs(a.cell.top-r.cell.top)-Math.abs(b.cell.top-r.cell.top))[0];
   if(n){const h=r.cell.top-n.cell.top;fx+=dx*h;fz+=dz*h;}
  }
  const norm=Math.max(1,Math.hypot(fx,fz));
  return r.flow=[fx/norm,fz/norm,0];
 };
 const flat=r=>({y:r.cell.top,state:r.state,motion:direction(r)});
 const corner=(r,cx,cz)=>{
  if(!r.joinable)return flat(r);
  const key=cx+','+cz;let cache=corners.get(key);
  if(!cache){cache=new Map();corners.set(key,cache);}
  if(cache.has(r))return cache.get(r);
  // Face-connected component among the four touching columns. A diagonal
  // never bridges a dry gap; multi-layer ambiguity falls back to flat faces.
  const candidates=[];
  for(const z of [cz-1,cz])for(const x of [cx-1,cx])for(const n of getColumn(x,z).records)if(n.joinable)candidates.push(n);
  const reached=new Set([r]),queue=[r];
  for(let i=0;i<queue.length;i++)for(const n of candidates){
   const a=queue[i];
   if(!reached.has(n)&&Math.abs(a.x-n.x)+Math.abs(a.z-n.z)===1&&connected(a,n)){reached.add(n);queue.push(n);}
  }
  const group=candidates.filter(n=>reached.has(n)),tops=group.map(n=>n.cell.top);
  const y=tops.reduce((a,b)=>a+b,0)/group.length;
  // Limit smoothing to a common open, wetted height. In particular, do
  // not lift a surface into a roof/slab or lower it into its own floor.
  const safe=group.length>1&&new Set(group.map(n=>rowKey(n.x,n.z))).size===group.length&&
   Math.max(...tops)-Math.min(...tops)<=LAVA_JOIN_DROP&&group.every(n=>{
    if(y<=n.topSpan.bottom+EPS||!exposedLiquidTop(y,n.at))return false;
    const bottom=Math.min(y,n.cell.top),top=Math.max(y,n.cell.top);
    return contains(exposedLiquidIntervals(bottom,top,[],n.at),bottom,top)&&
     !getColumn(n.x,n.z).records.some(other=>other!==n&&other.spans.some(s=>s.bottom<top+EPS&&s.top>bottom+EPS));
   });
  if(safe){
   const state=[group.reduce((sum,n)=>sum+n.state[0],0)/group.length,0,0];
   const motion=[0,0,0];for(const n of group){const f=direction(n);motion[0]+=f[0]/group.length;motion[1]+=f[1]/group.length;}
   const value={y,state,motion};for(const n of group)cache.set(n,value);
  }else for(const n of group)cache.set(n,flat(n));
  return cache.get(r)??flat(r);
 };
 const vertex=(x,y,z,look)=>({p:[x,y,z],state:look.state,motion:look.motion});
 const quad=(a,b,c,d)=>{
  for(const v of [a,b,c,a,c,d]){positions.push(...v.p);states.push(...v.state);motions.push(...v.motion);}
 };
 const emitSet=new Set(emitted.flatMap(m=>[...(m?.values()??[])]));
 const indices=new Set(emitted.flatMap(m=>[...(m?.keys()??[])]));
 for(const index of indices){
  if(!Number.isInteger(index)||index<0||index>=width*width)continue;
  const x=index%width,z=Math.floor(index/width);
  const column=getColumn(x,z);
  if(!column.records.length)continue;
  for(const r of column.records){
   if(!emitSet.has(r.cell))continue;
   const {cell}=r,a=x-.5,b=x+.5,c=z-.5,d=z+.5;
   const appearance=flat(r);
   const atTop=(px,pz)=>corner(r,Math.round(px+.5),Math.round(pz+.5));
   if(r.visible){
    const A=atTop(a,c),B=atTop(a,d),C=atTop(b,d),D=atTop(b,c);
    quad(vertex(a,A.y,c,A),vertex(a,B.y,d,B),vertex(b,C.y,d,C),vertex(b,D.y,c,D));
   }
   for(const [dx,dz,p,q] of [[0,-1,[a,c],[b,c]],[1,0,[b,c],[b,d]],[0,1,[b,d],[a,d]],[-1,0,[a,d],[a,c]]]){
    const nx=x+dx,nz=z+dz,neighbor=getColumn(nx,nz);
    for(const s of r.spans){
     for(const v of exposedLiquidIntervals(s.bottom,s.top,[...neighbor.spans,...neighbor.vertical],y=>lavaOcclusionId(blockAt(nx,y,nz)))){
      const upper=pt=>r.visible&&Math.abs(v.top-cell.top)<EPS?atTop(...pt):{...appearance,y:v.top};
      const n=neighbor.records.find(n=>n.visible&&!n.cell.crust&&Math.abs(v.bottom-n.cell.top)<EPS);
      const lower=pt=>n?corner(n,Math.round(pt[0]+.5),Math.round(pt[1]+.5)):{...appearance,y:v.bottom};
      const lp=lower(p),lq=lower(q),up=upper(p),uq=upper(q);
      // The top from the lower side must not color the high side as
      // crust; only the connected shared corner supplies the heat.
      if(up.y-lp.y>EPS||uq.y-lq.y>EPS)
       quad(vertex(p[0],lp.y,p[1],appearance),vertex(p[0],Math.max(lp.y,up.y),p[1],up),
        vertex(q[0],Math.max(lq.y,uq.y),q[1],uq),vertex(q[0],lq.y,q[1],appearance));
     }
    }
   }
   // Vertical flow: remove every covered interval, including partial joins.
   // Isolated curtains retain a dense .9-wide core. Neighbouring curtains
   // use the shared voxel boundary (not independent visible square tubes).
   for(const span of r.vertical){
    const joins=(dx,dz)=>getColumn(x+dx,z+dz).vertical.some(v=>intersects(v,span));
    const aa=joins(-1,0)?a:x-.45,bb=joins(1,0)?b:x+.45,cc=joins(0,-1)?c:z-.45,dd=joins(0,1)?d:z+.45;
    const look={state:r.state,motion:[0,0,r.direction]};
    for(const [dx,dz,p,q] of [[0,-1,[aa,cc],[bb,cc]],[1,0,[bb,cc],[bb,dd]],[0,1,[bb,dd],[aa,dd]],[-1,0,[aa,dd],[aa,cc]]]){
     const n=getColumn(x+dx,z+dz);
     for(const v of exposedLiquidIntervals(span.bottom,span.top,[...n.spans,...n.vertical],y=>lavaOcclusionId(blockAt(x+dx,y,z+dz))))
      quad(vertex(p[0],v.bottom,p[1],look),vertex(p[0],v.top,p[1],look),vertex(q[0],v.top,q[1],look),vertex(q[0],v.bottom,q[1],look));
    }
   }
  }
 }
 return {positions,states,motions};
}
