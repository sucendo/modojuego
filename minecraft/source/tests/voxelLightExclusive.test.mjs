import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {TorchLighting} from '../scripts/torchLighting.js';
import {LavaLighting} from '../scripts/lavaLighting.js';
test('exclusive mode allocates no point lights but retains lava particles and torch animation',()=>{
 const scene=new THREE.Scene();
 const world={children:[],chunkSize:{width:32},getChunk:()=>null};
 const torch=new TorchLighting(scene,world,0);
 const lava=new LavaLighting(scene,world,{pointLights:false});
 assert.equal(torch.pool.length,0);
 assert.equal(lava.lights.length,0);
 assert.equal(scene.children.filter(c=>c.isPointLight).length,0);
 assert.ok(scene.children.includes(lava.sparks));
 assert.ok(scene.children.includes(lava.gases));
 torch.update({x:0,y:0,z:0},0);
});
test('legacy mode retains point light pools',()=>{
 const scene=new THREE.Scene();
 const torch=new TorchLighting(scene,{});
 const lava=new LavaLighting(scene,{});
 assert.equal(torch.pool.length,8);
 assert.ok(lava.lights.length>0);
});

test('exclusive lava update skips light queries but preserves waterfall sparks',()=>{
 const chunk={loaded:true,position:{x:0,z:0},regionalLavaColumns:new Map([[0,{bottom:0,top:2,fallTop:5,thermalBand:3}]]),getBlockId(){throw new Error('unnecessary light query');}};
 const world={chunkSize:{width:32},getChunk:(x,z)=>x===0&&z===0?chunk:null};
 const lava=new LavaLighting(new THREE.Scene(),world,{pointLights:false});
 lava.update({x:0,y:2,z:0},0,'high');
 assert.equal(lava.targets.length,0);assert.equal(lava.emitters.length,1);assert.equal(lava.sparks.visible,true);
 lava.update({x:0,y:2,z:0},1,'high');assert.equal(lava.sparks.visible,true);
 lava.update({x:0,y:2,z:0},350,'low');assert.equal(lava.sparks.visible,false);
});
