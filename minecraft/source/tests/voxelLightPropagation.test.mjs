import test from 'node:test';
import assert from 'node:assert/strict';
import {propagateVoxelLight} from '../scripts/voxelLightPropagation.js';
const bounds={minX:-3,minY:0,minZ:0,maxX:3,maxY:4,maxZ:4};
const source={x:-2,y:2,z:2,rgb:[15,10,3]};
const run=(isOpen=()=>true,sources=[source])=>propagateVoxelLight({bounds,sources,isOpen});
test('light attenuates along six-neighbour paths',()=>{
 const f=run();assert.deepEqual(f.sample(-2,2,2),[15,10,3]);assert.deepEqual(f.sample(-1,3,2),[13,8,1]);assert.deepEqual(f.sample(4,2,2),[0,0,0]);
});
test('solid wall and ceiling block propagation',()=>{
 const f=run(x=>x!==0);assert.deepEqual(f.sample(1,2,2),[0,0,0]);assert.deepEqual(f.sample(0,2,2),[0,0,0]);
 const g=run((x,y)=>y!==3);assert.deepEqual(g.sample(-2,4,2),[0,0,0]);
});
test('light reaches around a wall through an opening with path attenuation',()=>{
 const f=run((x,y,z)=>x!==0||(y===2&&z===4));assert.deepEqual(f.sample(1,2,2),[8,3,0]);
});
test('overlap is bounded and source order independent',()=>{
 const s={x:2,y:2,z:2,rgb:[4,8,15]};const a=run(()=>true,[source,s]),b=run(()=>true,[s,source]);assert.deepEqual(a.values,b.values);assert.deepEqual(a.sample(0,2,2),[13,8,13]);
});
test('removed or blocked sources do not leave residual light',()=>{
 assert.ok(run().sample(-2,2,2)[0]);assert.deepEqual(run(()=>true,[]).sample(-2,2,2),[0,0,0]);assert.deepEqual(run(x=>x!==-2).sample(-1,2,2),[0,0,0]);
});
test('reject oversized bounds before reading world',()=>{
 assert.throws(()=>propagateVoxelLight({bounds,sources:[],isOpen:()=>{throw Error('unexpected read')},maxCells:10}),RangeError);
});
