import {SHAPES,surfaceHeight,surfacePatches} from './constructionShapes.js';
import {mergeLiquidTiles} from './liquidShell.js';
import {frozenTerrainSurface} from './snowEvolution.js';
const quad=(out,a,b,c,d)=>out.push(...a,...b,...c,...a,...c,...d);
const EPS=.001;
const lerp=(a,b,t)=>a+(b-a)*t;
const frostOffset=c=>frozenTerrainSurface(c.id,c)?Math.min(c.depth,c.ice||0)-.001:0;
const supportHeight=(c,x=0,z=0)=>c.surfaceOffset??surfaceHeight(c.id,x,z);
const supportBottom=c=>c.y+(c.surfaceOffset!==undefined?c.surfaceOffset-1:SHAPES.get(c.id)?.upper?0:-.5);
// A side is a vertical interval, not a column extending down to bedrock.
// Clip only actual overlapping support/cover. A high suspended neighbour
// cannot hide a low wall's exposed snow. Keep outward triangle winding.
function exposedSide(out,a,b,lowA,lowB,highA,highB,n){
 const emit=(t0,t1,l0,l1,h0,h1)=>{
  if(Math.max(h0-l0,h1-l1)<=EPS)return;
  // Split a crossing rather than emitting an inverted/zero-area triangle.
  if(h0<l0){const t=(l0-h0)/(h1-l1+l0-h0);t0=lerp(t0,t1,t);l0=h0=lerp(l0,l1,t);}
  if(h1<l1){const t=(h0-l0)/(h0-l0+l1-h1);t1=lerp(t0,t1,t);l1=h1=lerp(l0,l1,t);}
  const x0=lerp(a[0],b[0],t0),z0=lerp(a[2],b[2],t0),x1=lerp(a[0],b[0],t1),z1=lerp(a[2],b[2],t1);
  quad(out,[x0,l0,z0],[x0,h0,z0],[x1,h1,z1],[x1,l1,z1]);
 };
 if(!n){emit(0,1,lowA,lowB,highA,highB);return;}
 const bottom=supportBottom(n),offset=frostOffset(n);
 const shape=SHAPES.get(n.id);
 // A stair may change height halfway along a shared edge; sample each half
 // separately, on its own side of the discontinuity.
 const steps=shape?.kind==='stairs'||shape?.kind==='ridge'?[0,.5,1]:[0,1];
 for(let i=1;i<steps.length;i++){
  const t0=steps[i-1],t1=steps[i],l0=lerp(lowA,lowB,t0),l1=lerp(lowA,lowB,t1),h0=lerp(highA,highB,t0),h1=lerp(highA,highB,t1);
  const ceiling=t=>n.y+supportHeight(n,lerp(a[0],b[0],t)-n.x,lerp(a[2],b[2],t)-n.z)+.002+Math.max(0,n.depth-offset);
  const n0=ceiling(shape?.kind==='stairs'?lerp(t0,t1,1e-6):t0),n1=ceiling(shape?.kind==='stairs'?lerp(t1,t0,1e-6):t1);
  if(bottom<=Math.min(l0,l1)+EPS&&n0>=h0-EPS&&n1>=h1-EPS)continue;
  if(bottom>=Math.max(h0,h1)||n0<=l0&&n1<=l1){emit(t0,t1,l0,l1,h0,h1);continue;}
  // Separate portions below the neighbour and above it. Intersections
  // with the sloped top split the edge into linear pieces.
  const cuts=[0,1];
  for(const [d0,d1] of [[bottom-l0,bottom-l1],[bottom-h0,bottom-h1],[n0-l0,n1-l1],[n0-h0,n1-h1]])if(d0*d1<0)cuts.push(d0/(d0-d1));
  cuts.sort((x,y)=>x-y);
  for(let j=1;j<cuts.length;j++){
   const u=cuts[j-1],v=cuts[j];if(v-u<1e-8)continue;
   const lo0=lerp(l0,l1,u),lo1=lerp(l0,l1,v),hi0=lerp(h0,h1,u),hi1=lerp(h0,h1,v),s0=lerp(t0,t1,u),s1=lerp(t0,t1,v);
   emit(s0,s1,lo0,lo1,Math.min(hi0,bottom),Math.min(hi1,bottom));
   emit(s0,s1,Math.max(lo0,lerp(n0,n1,u)),Math.max(lo1,lerp(n0,n1,v)),hi0,hi1);
  }
 }
}
/** Merge flat tops and suppress only physically covered sides. */
export function snowSurfaces(covers,neighbors=null){
 const ice=[],powder=[],flat=[],byCell=neighbors??new Map(covers.map(c=>[`${c.x},${c.z}`,c]));
 for(const c of covers){
  const frozen=Math.min(c.depth,c.ice||0),integrated=frozenTerrainSurface(c.id,c),offset=frostOffset(c);
  if(integrated&&c.depth-frozen<=EPS)flat.push({x:c.x,z:c.z,top:c.y+supportHeight(c)+.003,kind:'ice'});
  for(const [kind,bottom,top] of [['ice',0,frozen],['powder',frozen,c.depth]]){
   if(top-bottom<=EPS||integrated&&kind==='ice')continue;
   const out=kind==='ice'?ice:powder,hiddenTop=kind==='ice'&&c.depth-frozen>EPS;
   const shape=SHAPES.get(c.id);
   if(!shape||shape.kind==='slab'){
    const base=c.y+supportHeight(c)+.002-offset,high=base+top,low=base+bottom;
    if(!hiddenTop)flat.push({x:c.x,z:c.z,top:high,kind});
    const p=[[c.x-.5,base,c.z-.5],[c.x+.5,base,c.z-.5],[c.x+.5,base,c.z+.5],[c.x-.5,base,c.z+.5]];
    const sides=[[0,-1],[1,0],[0,1],[-1,0]];
    for(let i=0;i<4;i++){const [dx,dz]=sides[i];exposedSide(out,p[i],p[(i+1)%4],low,low,high,high,byCell.get(`${c.x+dx},${c.z+dz}`));}
    continue;
   }
   const patches=surfacePatches(c.id);
   for(const patch of patches){
    const ps=patch.corners.map(([x,z,h])=>[c.x+x,c.y+h+.002-offset,c.z+z]);
    if(!hiddenTop){
     if(patches.length===1&&patch.corners.every(p=>Math.abs(p[2]-patch.corners[0][2])<1e-8))flat.push({x:c.x,z:c.z,top:ps[0][1]+top,kind});
     else quad(out,...[0,3,2,1].map(i=>[ps[i][0],ps[i][1]+top,ps[i][2]]));
    }
    for(let i=0;i<4;i++){
     const a=ps[i],b=ps[(i+1)%4],mx=(a[0]+b[0])/2-c.x,mz=(a[2]+b[2])/2-c.z;
     let dx=0,dz=0;if(Math.abs(mx-.5)<1e-7)dx=1;else if(Math.abs(mx+.5)<1e-7)dx=-1;else if(Math.abs(mz-.5)<1e-7)dz=1;else if(Math.abs(mz+.5)<1e-7)dz=-1;
     if(!dx&&!dz){
      const centerX=patch.corners.reduce((v,p)=>v+p[0],0)/4,centerZ=patch.corners.reduce((v,p)=>v+p[1],0)/4;
      const center=surfaceHeight(c.id,mx+(mx-centerX)*.0001,mz+(mz-centerZ)*.0001);
      if(center>=(a[1]+b[1])/2-c.y-.002+offset-.0001)continue;
     }
     exposedSide(out,a,b,a[1]+bottom,b[1]+bottom,a[1]+top,b[1]+top,(dx||dz)?byCell.get(`${c.x+dx},${c.z+dz}`):null);
    }
   }
  }
 }
 for(const r of mergeLiquidTiles(flat)){
  const out=r.kind==='ice'?ice:powder,x=r.x-.5,z=r.z-.5,y=r.top;
  quad(out,[x,y,z],[x,y,z+r.depth],[x+r.width,y,z+r.depth],[x+r.width,y,z]);
 }
 return {ice,powder};
}
