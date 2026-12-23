// Bounded, deterministic six-neighbour light propagation.
// Coordinates are integer voxel indices; bounds are inclusive.
// Each channel is independent, so overlapping sources do not sum unboundedly.
export function propagateVoxelLight({bounds,sources,isOpen,maxCells=65536}){
 const {minX,minY,minZ,maxX,maxY,maxZ}=bounds;
 const dims=[maxX-minX+1,maxY-minY+1,maxZ-minZ+1];
 if(![minX,minY,minZ,maxX,maxY,maxZ,maxCells].every(Number.isSafeInteger)||dims.some(n=>n<1)||dims.reduce((a,b)=>a*b,1)>maxCells)throw new RangeError('Invalid light bounds');
 const [w,h,d]=dims,n=w*h*d;
 const inside=(x,y,z)=>x>=minX&&x<=maxX&&y>=minY&&y<=maxY&&z>=minZ&&z<=maxZ;
 const index=(x,y,z)=>((z-minZ)*h+y-minY)*w+x-minX;
 const values=new Uint8Array(n*3),open=new Uint8Array(n);
 for(let z=minZ;z<=maxZ;z++)for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++)open[index(x,y,z)]=isOpen(x,y,z)?1:0;
 const directions=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 for(let c=0;c<3;c++){
  const buckets=Array.from({length:16},()=>[]);
  for(const s of sources){
   if(![s.x,s.y,s.z].every(Number.isSafeInteger)||!inside(s.x,s.y,s.z))continue;
   const i=index(s.x,s.y,s.z),raw=s.rgb?.[c];
   if(!open[i]||!Number.isFinite(raw))continue;
   const level=Math.max(0,Math.min(15,Math.floor(raw)));
   if(level>values[i*3+c]){values[i*3+c]=level;buckets[level].push(i);}
  }
  for(let level=15;level>1;level--){
   for(const i of buckets[level]){
    if(values[i*3+c]!==level)continue;
    const x=i%w+minX,y=Math.floor(i/w)%h+minY,z=Math.floor(i/(w*h))+minZ;
    for(const [dx,dy,dz] of directions){
     const a=x+dx,b=y+dy,e=z+dz;
     if(!inside(a,b,e))continue;
     const j=index(a,b,e);
     if(!open[j]||values[j*3+c]>=level-1)continue;
     values[j*3+c]=level-1;buckets[level-1].push(j);
    }
   }
  }
 }
 return {bounds:{...bounds},values,isOpen(x,y,z){
  return [x,y,z].every(Number.isSafeInteger)&&inside(x,y,z)&&open[index(x,y,z)]===1;
 },sample(x,y,z){
  if(![x,y,z].every(Number.isSafeInteger)||!inside(x,y,z))return [0,0,0];
  const i=index(x,y,z)*3;return [values[i],values[i+1],values[i+2]];
 }};
}
