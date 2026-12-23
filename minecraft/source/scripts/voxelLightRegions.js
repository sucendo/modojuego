import {propagateVoxelLight} from './voxelLightPropagation.js';
import {collectVoxelLightSources} from './voxelLightSources.js';
const SIZE=8, HALO=14;
const key=(x,y,z)=>[x,y,z].join(',');
export class VoxelLightRegions {
 constructor(world,{maxRegions=16,collect=collectVoxelLightSources}={}){
  if(!Number.isSafeInteger(maxRegions)||maxRegions<1||maxRegions>64)throw new RangeError('Invalid cache capacity');
  this.world=world;this.collect=collect;this.maxRegions=maxRegions;this.cache=new Map();
 }
 clear(){this.cache.clear();}
 invalidateChunk(cx,cz){
  if(!this.cache.size)return;
  const {width,height}=this.world.chunkSize;
  this.invalidate({minX:cx*width,maxX:(cx+1)*width-1,minY:0,maxY:height-1,minZ:cz*width,maxZ:(cz+1)*width-1});
 }
 invalidate(bounds){
  for(const [k,{bounds:b}] of this.cache){
   if(b.minX<=bounds.maxX&&b.maxX>=bounds.minX&&b.minY<=bounds.maxY&&b.maxY>=bounds.minY&&b.minZ<=bounds.maxZ&&b.maxZ>=bounds.minZ)this.cache.delete(k);
  }
 }
 // Explicitly called by future terrain/fluid integration; no hidden frame work.
 region(rx,ry,rz){
  if(![rx,ry,rz].every(Number.isSafeInteger))throw new RangeError('Invalid region');
  const k=key(rx,ry,rz);
  if(this.cache.has(k)){const v=this.cache.get(k);this.cache.delete(k);this.cache.set(k,v);return v.field;}
  const bounds={minX:rx*SIZE-HALO,minY:ry*SIZE-HALO,minZ:rz*SIZE-HALO,maxX:rx*SIZE+SIZE-1+HALO,maxY:ry*SIZE+SIZE-1+HALO,maxZ:rz*SIZE+SIZE-1+HALO};
  const {width,height}=this.world.chunkSize,chunks=new Map();
  const isOpen=(x,y,z)=>{
   if(y<0||y>=height)return false;
   const cx=Math.floor(x/width),cz=Math.floor(z/width),k=key(cx,0,cz);
   if(!chunks.has(k))chunks.set(k,this.world.getChunk(cx,cz));
   const chunk=chunks.get(k);if(!chunk?.loaded)return false;
   const id=chunk.getBlockId(x-cx*width,y,z-cz*width);return id===0||id===9||id===21;
  };
  const full=propagateVoxelLight({bounds,sources:this.collect(this.world,bounds),isOpen});
  // Keep only the interior RGB and occupancy, not the 36-cube work halo.
  const core=new Uint8Array(SIZE**3*4),ox=rx*SIZE,oy=ry*SIZE,oz=rz*SIZE;
  const localIndex=(x,y,z)=>{
   if(![x,y,z].every(Number.isSafeInteger)||x<ox||x>=ox+SIZE||y<oy||y>=oy+SIZE||z<oz||z>=oz+SIZE)return -1;
   return 4*(((z-oz)*SIZE+y-oy)*SIZE+x-ox);
  };
  for(let z=oz;z<oz+SIZE;z++)for(let y=oy;y<oy+SIZE;y++)for(let x=ox;x<ox+SIZE;x++){
   const i=localIndex(x,y,z);
   core.set(full.sample(x,y,z),i);core[i+3]=full.isOpen(x,y,z)?1:0;
  }
  const field={copyRGBA(target,offset,stride){
   let lit=false;
   for(let z=0;z<SIZE;z++)for(let y=0;y<SIZE;y++)for(let x=0;x<SIZE;x++){
    const i=4*((z*SIZE+y)*SIZE+x),j=offset+4*((z*stride+y)*stride+x);
    target[j]=core[i]*17;target[j+1]=core[i+1]*17;target[j+2]=core[i+2]*17;target[j+3]=core[i+3]*255;
    if(core[i]||core[i+1]||core[i+2])lit=true;
   }
   return lit;
  },sample(x,y,z){
   const i=localIndex(x,y,z);return i<0?[0,0,0]:[core[i],core[i+1],core[i+2]];
  },isOpen(x,y,z){
   const i=localIndex(x,y,z);return i>=0&&core[i+3]===1;
  }};
  this.cache.set(k,{bounds,field});
  if(this.cache.size>this.maxRegions)this.cache.delete(this.cache.keys().next().value);
  return field;
 }
 sample(x,y,z){if(![x,y,z].every(Number.isSafeInteger))return [0,0,0];return this.region(Math.floor(x/SIZE),Math.floor(y/SIZE),Math.floor(z/SIZE)).sample(x,y,z);}
}
