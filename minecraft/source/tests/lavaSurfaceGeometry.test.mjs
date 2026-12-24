import test from 'node:test';
import assert from 'node:assert/strict';
import {buildRegionalLavaSurface,LAVA_JOIN_DROP,regionalLavaBoundarySignature} from '../scripts/lavaSurfaceGeometry.js';
import {applyRegionalLavaLook,legacyLavaVisualState,updateLavaAnimation} from '../scripts/lavaVisuals.js';
import {applyWaterMotion} from '../scripts/waterVisuals.js';

const cell=(top,bottom=4.5,extra={})=>({bottom,top,kind:'lava',...extra});
const air=()=>0,noWater=()=>null;
const mesh=(layers,width=2,blockAt=air,waterAt=noWater,external)=>buildRegionalLavaSurface(layers,width,blockAt,waterAt,external);
const vertices=g=>Array.from({length:g.positions.length/3},(_,i)=>({p:g.positions.slice(i*3,i*3+3),s:g.states.slice(i*3,i*3+3),m:g.motions.slice(i*3,i*3+3)}));
const quads=g=>Array.from({length:g.positions.length/18},(_,i)=>vertices({positions:g.positions.slice(i*18,i*18+18),states:g.states.slice(i*18,i*18+18),motions:g.motions.slice(i*18,i*18+18)}));
const tops=g=>quads(g).filter(q=>new Set(q.map(v=>v.p[0])).size>1&&new Set(q.map(v=>v.p[2])).size>1);
test('regional viscous slopes share heights, state and motion across the chunk boundary',()=>{
 const a=cell(5.5,4.5,{thermalBand:3}),b=cell(5,4.5,{thermalBand:1});
 const left=mesh([new Map([[0,a]])],1,air,noWater,(x,z)=>x===1&&z===0?[b]:[]);
 const right=mesh([new Map([[0,b]])],1,air,noWater,(x,z)=>x===-1&&z===0?[a]:[]);
 for(const [g,x] of [[left,.5],[right,-.5]]){
  const edge=tops(g).flat().filter(v=>v.p[0]===x);
  assert.ok(edge.length);for(const v of edge){assert.equal(v.p[1],5.25);assert.equal(v.s[0],.70);assert.ok(v.m[0]>0);}
  assert.ok(!quads(g).some(q=>q.every(v=>v.p[0]===x)&&Math.max(...q.map(v=>v.p[1]))>5));
 }
});
test('diagonal droplets, cliffs, rock and water cannot form artificial bridges',()=>{
 const a=cell(5.5),b=cell(5);
 const diagonal=mesh([new Map([[0,a],[3,b]])]);
 assert.deepEqual(tops(diagonal).map(q=>new Set(q.map(v=>v.p[1])).size),[1,1]);
 assert.ok(6.5-5>LAVA_JOIN_DROP);
 const cliff=mesh([new Map([[0,cell(6.5)],[1,b]])]);
 assert.deepEqual(tops(cliff).map(q=>new Set(q.map(v=>v.p[1])).size),[1,1]);
 const shallow=mesh([new Map([[0,cell(5.7)],[1,b]])],2,(x,y)=>x===1&&y===6?3:0);
 assert.ok(tops(shallow).flat().every(v=>v.p[1]<=5.7));
 const wet=mesh([new Map([[0,a],[1,b]])],2,air,(x,z)=>x===1&&z===0?{kind:'lake',bed:4.5,y:5.25,depth:1,finite:true}:null);
 assert.ok(!tops(wet).flat().some(v=>v.p[0]>.5));
});
test('a crust masks molten overlap, while independent stacked cave layers remain visible',()=>{
 const hot=cell(5.5),skin=cell(5.5,5.25,{crust:true,hotSkin:true}),upper=cell(8.5,8,{thermalBand:0});
 const g=mesh([new Map([[0,hot]]),new Map([[0,skin]]),new Map([[0,upper]])]);
 const surfaces=tops(g);
 assert.equal(surfaces.length,2);
 assert.ok(surfaces.find(q=>q.every(v=>v.p[1]===5.5)).every(v=>v.s[1]===1&&v.s[2]===1));
 assert.ok(surfaces.find(q=>q.every(v=>v.p[1]===8.5)).every(v=>v.s[0]===.17));
});
test('connected falls omit the overlapping interior wall and rise/fall direction is explicit',()=>{
 const g=mesh([new Map([[0,cell(5,4.5,{fallTop:9})],[1,cell(5,4.5,{riseTop:8})]])]);
 const q=quads(g);assert.ok(q.some(q=>q.every(v=>v.m[2]===1)));assert.ok(q.some(q=>q.every(v=>v.m[2]===-1)));
 const shared=q.filter(q=>q.every(v=>v.p[0]===.5&&v.m[2]!==0));
 assert.ok(shared.length);assert.ok(shared.every(q=>q.every(v=>v.p[1]>=8)));
});
test('one batched stream is finite and equal-length, preserving physical data',()=>{
 const layer=new Map();
 for(let z=0;z<32;z++)for(let x=0;x<32;x++)layer.set(z*32+x,Object.freeze(cell(6+(x%5)*.11,4.5,{thermalBand:(x+z)%4})));
 const before=JSON.stringify([...layer]);const g=mesh([layer],32);
 assert.equal(JSON.stringify([...layer]),before);
 assert.equal(g.positions.length,g.states.length);assert.equal(g.positions.length,g.motions.length);
 assert.ok(g.positions.every(Number.isFinite));assert.ok(g.states.every(v=>v>=0&&v<=1));assert.ok(g.motions.every(Number.isFinite));
 assert.ok(g.positions.length/18<32*32+4*32+64,'internal faces are suppressed');
});
test('explicit legacy thermal states and animation use the same bounded material',()=>{
 assert.deepEqual(legacyLavaVisualState(0),[1,0,0]);assert.deepEqual(legacyLavaVisualState(3),[0,1,0]);
 assert.deepEqual(legacyLavaVisualState(2),[0,1,1]);
 const shader=()=>({uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <color_fragment>\n#include <emissivemap_fragment>\n#include <opaque_fragment>\n}'});
 const s=shader(),r=shader();
 applyWaterMotion({},'lava',true,true,true,true).onBeforeCompile(s);
 applyRegionalLavaLook({},3,{vertexState:true}).onBeforeCompile(r);
 assert.match(s.vertexShader,/attribute vec3 lavaState/);assert.match(s.vertexShader,/attribute vec2 waterFlow/);
 assert.doesNotMatch(s.fragmentShader,/float ripples=/);assert.match(r.fragmentShader,/lavaVertexState/);
 assert.equal(s.uniforms.lavaTime,r.uniforms.lavaTime);
 updateLavaAnimation(1000,'low');const before=r.uniforms.lavaTime.value;updateLavaAnimation(900000,'low');
 assert.equal(r.uniforms.lavaTime.value,before);
 updateLavaAnimation(1800000,'high');assert.ok(r.uniforms.lavaTime.value-before<=.1000001);
});

test('boundary signature detects thermal and geometry changes, not interior changes or layer order',()=>{
 const a=new Map([[0,cell(5)],[5,cell(5)]]),b=new Map([[15,cell(5.2,4.5,{crust:true})]]);
 const before=regionalLavaBoundarySignature([a,b],4);
 a.set(5,cell(6));
 assert.equal(regionalLavaBoundarySignature([b,a],4),before);
 a.set(0,cell(5,4.5,{thermalBand:1}));
 assert.notEqual(regionalLavaBoundarySignature([a,b],4),before);
});
