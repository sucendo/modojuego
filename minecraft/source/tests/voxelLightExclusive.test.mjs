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
