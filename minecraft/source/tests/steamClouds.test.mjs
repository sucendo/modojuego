import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {steamCloudBudget,steamSources,steamCloudParts,steamBoxOpen,steamRiseLimit,buildSteamClouds} from '../scripts/steamClouds.js';
import {SteamCloudRenderer,steamCloudShader} from '../scripts/steamCloudRenderer.js';
const origin={x:4,y:3,z:4,strength:1,life:5,kind:'contact'};
const player={x:0,y:4,z:0};
test('steam clouds have a bounded budget and combine nearby sources without duplicate emitters',()=>{
 const events=Array.from({length:30},(_,i)=>({...origin,x:i*2}));
 const selected=steamSources(events,[origin],[origin],player,'low');
 assert.ok(selected.length<=4);
 assert.ok(selected.every(e=>e.kind==='contact'));
 for(const quality of ['low','medium','high']){
  const parts=buildSteamClouds(steamSources(events,[],[],player,quality),player,1,quality,()=>true,()=>true,{});
  assert.ok(parts.length>0&&parts.length<=steamCloudBudget(quality));
  assert.ok(parts.every(b=>b.opacity>0&&b.opacity<=1&&b.sx>0&&b.sy>0&&b.sz>0));
 }
});
test('whole steam boxes remain below ceilings and outside walls',()=>{
 const open=(x,y,z)=>y<6&&x<6&&z>=0;
 assert.equal(steamRiseLimit(origin,open),5.5);
 assert.equal(steamBoxOpen({x:5.4,y:4,z:4,sx:1,sy:1,sz:1},open),false);
 let n=0;
 for(let t=0;t<8;t+=.1)for(let i=0;i<8;i++){
  const parts=steamCloudParts(origin,i,t,open,false,{});
  n+=parts.length;
  assert.ok(parts.every(b=>b.y+b.sy/2<=5.5&&steamBoxOpen(b,open)));
 }
 assert.ok(n>0);
 assert.deepEqual(steamCloudParts(origin,0,1,()=>false),[]);
});
test('outside wind displaces clouds; underground wind does not',()=>{
 const open=()=>true;
 let changed=false;
 for(let t=0;t<4;t+=.1){
  const a=steamCloudParts(origin,0,t,open,false,{windX:2});
  const b=steamCloudParts(origin,0,t,open,false,{windX:0});
  assert.deepEqual(a,b);
  const c=steamCloudParts(origin,0,t,open,true,{windX:2});
  if(c.length&&a.length&&c[0].x>a[0].x)changed=true;
 }
 assert.equal(changed,true);
});
test('steam mesh uses lit material with per-instance opacity and clears expired sources',()=>{
 const world={chunkSize:{width:32,height:80},getChunk:()=>({loaded:true}),getBlockId:()=>0,
 hydrology:{regionalLava:{cells:new Map(),steam:[origin]}}};
 const group=new THREE.Group(),renderer=new SteamCloudRenderer(group,world),model={water:new Map(),geothermalEvents:[]};
 for(let t=0;t<4;t+=.15)renderer.update(model,[],player,t,'low');
 assert.ok(renderer.mesh?.isInstancedMesh);
 assert.equal(renderer.mesh.material.isMeshLambertMaterial,true);
 assert.equal(renderer.mesh.material.depthWrite,false);
 assert.equal(group.children.length,1);
 assert.ok(renderer.mesh.count<=36);
 world.hydrology.regionalLava.steam=[];
 renderer.update(model,[],player,5,'low');
 assert.equal(renderer.mesh.count,0);
 assert.equal(renderer.mesh.visible,false);
 const mat=steamCloudShader({});
 const shader={vertexShader:'void main() {\n}',fragmentShader:'void main() {\n#include <color_fragment>\n}'};
 mat.onBeforeCompile(shader);
 assert.match(shader.vertexShader,/attribute float steamOpacity/);
 assert.match(shader.fragmentShader,/diffuseColor.a \*= vSteamOpacity/);
});
