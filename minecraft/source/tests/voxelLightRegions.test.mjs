import test from 'node:test';
import assert from 'node:assert/strict';
import {VoxelLightRegions} from '../scripts/voxelLightRegions.js';
const setup=()=>{
 let sources=[{x:7,y:8,z:0,rgb:[15,10,5]}],wall=false,calls=0;
 const world={chunkSize:{width:8,height:32},getChunk(cx){return {loaded:true,getBlockId(x){return wall&&cx*8+x===8?1:0;}};}};
 const cache=new VoxelLightRegions(world,{maxRegions:2,collect:()=>{calls++;return sources;}});
 return {cache,calls:()=>calls,remove:()=>{sources=[];},wall:()=>{wall=true;}};
};
test('halo carries light across region and chunk boundaries',()=>{
 const {cache}=setup();assert.deepEqual(cache.sample(7,8,0),[15,10,5]);assert.deepEqual(cache.sample(8,8,0),[14,9,4]);assert.deepEqual(cache.sample(-1,8,0),[7,2,0]);
});
test('cache reuse and bounded LRU',()=>{
 const {cache,calls}=setup();cache.sample(0,8,0);cache.sample(1,8,0);assert.equal(calls(),1);cache.sample(8,8,0);cache.sample(16,8,0);assert.equal(cache.cache.size,2);cache.sample(0,8,0);assert.equal(calls(),4);
});
test('invalidation covers neighbouring region halos',()=>{
 const {cache,remove}=setup();cache.sample(7,8,0);cache.sample(8,8,0);remove();cache.invalidate({minX:7,maxX:7,minY:8,maxY:8,minZ:0,maxZ:0});assert.deepEqual(cache.sample(8,8,0),[0,0,0]);assert.deepEqual(cache.sample(7,8,0),[0,0,0]);
});
test('solid wall blocks light after explicit invalidation',()=>{
 const {cache,wall}=setup();cache.sample(9,8,0);wall();cache.invalidate({minX:8,maxX:8,minY:0,maxY:31,minZ:-20,maxZ:20});assert.deepEqual(cache.sample(9,8,0),[0,0,0]);
});

test('lava chunk publication invalidates neighbouring halos but retains distant fields',()=>{
 const {cache,remove,calls}=setup();
 cache.sample(8,8,0);cache.sample(80,8,0);
 remove();cache.invalidateChunk(0,0);
 assert.deepEqual(cache.sample(80,8,0),[0,0,0]);assert.equal(calls(),2);
 assert.deepEqual(cache.sample(8,8,0),[0,0,0]);assert.equal(calls(),3);
});

test('occupancy is a bounded region snapshot across chunks, including dark air',()=>{
 const {cache,wall}=setup();
 const left=cache.region(0,1,0),right=cache.region(1,1,0);
 assert.equal(left.isOpen(7,8,0),true);
 assert.equal(left.isOpen(8,8,0),false,'outside core is not sampled');
 assert.equal(right.isOpen(8,8,0),true);
 assert.equal(right.isOpen(8.5,8,0),false);
 wall();cache.invalidateChunk(1,0);
 const fresh=cache.region(1,1,0);
 assert.equal(fresh.isOpen(8,8,0),false);
 assert.equal(fresh.isOpen(9,8,0),true);
 assert.deepEqual(fresh.sample(9,8,0),[0,0,0]);
 assert.equal(right.isOpen(8,8,0),true,'old snapshot stays immutable until replaced');
});
