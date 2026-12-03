import test from 'node:test';
import assert from 'node:assert/strict';
import {snowSurfaces} from '../scripts/snowSurfaces.js';
const cover=(x=0,y=5,id=16,depth=.12,ice=0,z=0)=>({x,y,z,id,depth,ice});
const sides=(positions,axis,at)=>{
 const out=[];for(let i=0;i<positions.length;i+=9){
  const p=positions.slice(i,i+9);if([0,3,6].every(j=>Math.abs(p[j+axis]-at)<1e-8)){
   const a=[p[3]-p[0],p[4]-p[1],p[5]-p[2]],b=[p[6]-p[0],p[7]-p[1],p[8]-p[2]];
   const n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
   if(Math.abs(n[axis])>1e-10)out.push({normal:n[axis],min:Math.min(p[1],p[4],p[7]),max:Math.max(p[1],p[4],p[7])});
  }
 }return out;
};
test('snow and frozen crust close all four exposed edges with outward normals',()=>{
 const {ice,powder}=snowSurfaces([cover(0,5,16,.12,.06)]);
 for(const data of [ice,powder])for(const axis of [0,2])for(const sign of [-1,1]){
  const edge=sides(data,axis,sign*.5);assert.equal(edge.length,2);assert.ok(edge.every(t=>Math.sign(t.normal)===sign));
 }
});
test('a higher suspended cover does not hide the low wall side',()=>{
 const a=cover(),b=cover(1,7);
 const {powder}=snowSurfaces([a],new Map([['0,0',a],['1,0',b]]));
 assert.equal(sides(powder,0,.5).length,2);
});
test('adjacent equal covers hide their internal side, lower covers expose only the height difference',()=>{
 const a=cover(),same=cover(1),low=cover(1,5,16,.06);
 const render=b=>snowSurfaces([a],new Map([['0,0',a],['1,0',b]])).powder;
 assert.equal(sides(render(same),0,.5).length,0);
 const edge=sides(render(low),0,.5);assert.equal(edge.length,2);assert.ok(edge.every(t=>Math.abs(t.min-5.562)<1e-8&&Math.abs(t.max-5.622)<1e-8));
});
test('snow on displaced ice follows its real support, rather than floating at voxel top',()=>{
 const c={...cover(0,5,28),surfaceOffset:.23};
 const {powder}=snowSurfaces([c]);const edge=sides(powder,0,.5);
 assert.equal(edge.length,2);assert.ok(edge.every(t=>Math.abs(t.min-5.232)<1e-8&&Math.abs(t.max-5.352)<1e-8));
});
test('a stair at the neighbouring edge does not hide the raised cover over its lower tread',()=>{
 const a=cover(),b=cover(1,5,35);
 const {powder}=snowSurfaces([a],new Map([['0,0',a],['1,0',b]]));
 const edge=sides(powder,0,.5);assert.equal(edge.length,2);
});
