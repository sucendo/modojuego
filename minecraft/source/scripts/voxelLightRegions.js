import {propagateVoxelLight} from './voxelLightPropagation.js';
import {collectVoxelLightSources} from './voxelLightSources.js';
const SIZE=8, HALO=14;
const openBlock=id=>id===0||id===9||id===21;
export const voxelLightBlockAffectsField=(before,after)=>before!==after&&
 (openBlock(before)!==openBlock(after)||before===21||after===21);
const key=(x,y,z)=>[x,y,z].join(',');
const overlaps=(a,b)=>a.minX<=b.maxX&&a.maxX>=b.minX&&a.minY<=b.maxY&&a.maxY>=b.minY&&a.minZ<=b.maxZ&&a.maxZ>=b.minZ;
// Exact, compact representation of the discrete emitter snapshot. Changes
// in liquid height/flow within a cell need not trigger propagation.
function sourceSignature(sources,b){
 const w=b.maxX-b.minX+1,h=b.maxY-b.minY+1;
 const level=v=>Number.isFinite(v)?Math.max(0,Math.min(15,Math.floor(v))):0;
 const packed=[];
 for(const s of sources){
  if(![s.x,s.y,s.z].every(Number.isSafeInteger)||s.x<b.minX||s.x>b.maxX||s.y<b.minY||s.y>b.maxY||s.z<b.minZ||s.z>b.maxZ)continue;
  const i=((s.z-b.minZ)*h+s.y-b.minY)*w+s.x-b.minX;
  packed.push(i*4096+level(s.rgb?.[0])*256+level(s.rgb?.[1])*16+level(s.rgb?.[2]));
 }
 return Uint32Array.from(packed).sort();
}

export class VoxelLightRegions {
 constructor(world,{maxRegions=16,collect=collectVoxelLightSources}={}){
  if(!Number.isSafeInteger(maxRegions)||maxRegions<1||maxRegions>64)throw new RangeError('Invalid cache capacity');
  this.world=world;this.collect=collect;this.maxRegions=maxRegions;this.cache=new Map();
 }
 clear(){this.cache.clear();}
 invalidateChunk(cx,cz){
  if(this.cache.size)this.invalidate(this.chunkBounds(cx,cz));
 }
 chunkBounds(cx,cz){
  const {width,height}=this.world.chunkSize;
  return {minX:cx*width,maxX:(cx+1)*width-1,minY:0,maxY:height-1,minZ:cz*width,maxZ:(cz+1)*width-1};
 }
 // Terrain changes, chunk unload and terrain regeneration are hard
 // invalidations. Never display their old light or occupancy.
 invalidate(bounds){
  for(const [k,{bounds:b}] of this.cache)if(overlaps(b,bounds))this.cache.delete(k);
 }
 // Liquid publication may change emitters, not block traversability.
 // Keep the last valid field, coalesce notifications and refresh under budget.
 invalidateSources(bounds){
  for(const entry of this.cache.values())if(overlaps(entry.bounds,bounds))entry.sourceDirty=true;
 }
 invalidateSourceChunk(cx,cz){
  if(this.cache.size)this.invalidateSources(this.chunkBounds(cx,cz));
 }
 // Explicitly called by future terrain/fluid integration; no hidden frame work.
 region(rx,ry,rz){
  if(![rx,ry,rz].every(Number.isSafeInteger))throw new RangeError('Invalid region');
  const k=key(rx,ry,rz);
  const previous=this.cache.get(k);
  if(previous){
   this.cache.delete(k);this.cache.set(k,previous);
   if(!previous.sourceDirty)return previous.field;
  }
  const bounds=previous?.bounds??{minX:rx*SIZE-HALO,minY:ry*SIZE-HALO,minZ:rz*SIZE-HALO,maxX:rx*SIZE+SIZE-1+HALO,maxY:ry*SIZE+SIZE-1+HALO,maxZ:rz*SIZE+SIZE-1+HALO};
  const sources=this.collect(this.world,bounds),signature=sourceSignature(sources,bounds);
  if(previous&&signature.length===previous.signature.length&&signature.every((v,i)=>v===previous.signature[i])){
   previous.sourceDirty=false;return previous.field;
  }
  const {width,height}=this.world.chunkSize,chunks=new Map();
  const isOpen=(x,y,z)=>{
   if(y<0||y>=height)return false;
   const cx=Math.floor(x/width),cz=Math.floor(z/width),k=key(cx,0,cz);
   if(!chunks.has(k))chunks.set(k,this.world.getChunk(cx,cz));
   const chunk=chunks.get(k);if(!chunk?.loaded)return false;
   const id=chunk.getBlockId(x-cx*width,y,z-cz*width);return openBlock(id);
  };
  const full=propagateVoxelLight({bounds,sources,isOpen});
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
  // Preserve entry identity for source-only refreshes; a hard edit deletes
  // the entry, so the renderer can distinguish those two cases.
  const entry=previous??{bounds};
  Object.assign(entry,{field,signature,sourceDirty:false});
  this.cache.set(k,entry);
  if(this.cache.size>this.maxRegions)this.cache.delete(this.cache.keys().next().value);
  return field;
 }
 sample(x,y,z){if(![x,y,z].every(Number.isSafeInteger))return [0,0,0];return this.region(Math.floor(x/SIZE),Math.floor(y/SIZE),Math.floor(z/SIZE)).sample(x,y,z);}
}
