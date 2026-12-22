import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {StableLightPool,activationFade} from '../scripts/stableLightPool.js';
import {TorchLighting,TORCH_ACTIVATION,TORCH_RANGE} from '../scripts/torchLighting.js';
const target=(key,x)=>({key,x,y:4,z:0,color:0xffbd65,range:12,intensity:6});
test('light slots keep identities when ranking changes and fade to zero before moving',()=>{
 const lights=[new THREE.PointLight(),new THREE.PointLight()];
 const pool=new StableLightPool(lights),a=target('a',1),b=target('b',2),c=target('c',9);
 pool.select([a,b]);pool.tick(0);assert.ok(lights[0].intensity>0&&lights[0].intensity<6);
 for(let t=250;t<=1000;t+=250)pool.tick(t);
 assert.ok(Math.abs(lights[0].intensity-6)<1e-8);
 pool.select([b,a]);pool.tick(1020);
 assert.equal(lights[0].position.x,1);assert.equal(lights[1].position.x,2);
 pool.select([b,c]);pool.tick(1100);
 assert.equal(lights[0].position.x,1);assert.ok(lights[0].intensity<6);
 for(let t=1350;t<=1850;t+=250){pool.tick(t);assert.equal(lights[0].position.x,1);}
 pool.tick(2100);pool.tick(2350);assert.equal(lights[0].position.x,9);assert.ok(lights[0].intensity<6);
 for(let t=2600;t<=3350;t+=250)pool.tick(t);
 assert.ok(Math.abs(lights[0].intensity-6)<1e-8);
 pool.select([b],1);pool.tick(3400);assert.equal(lights[1].visible,false);
 pool.clear();assert.ok(lights.every(l=>!l.visible&&l.intensity===0));
});
test('activation weight is full inside the lighting radius and continuous near the discovery boundary',()=>{
 assert.equal(activationFade(12,28),1);
 assert.equal(activationFade(28,28),0);
 assert.ok(activationFade(24,28)>0&&activationFade(24,28)<1);
 assert.ok(activationFade(22,28)>activationFade(26,28));
});
test('torch is selected outside its light range and shuts off immediately on removal',()=>{
 const matrix=new THREE.Matrix4().makeTranslation(22,4,0);
 const mesh={name:'21',isInstancedMesh:true,count:1,getMatrixAt:(i,m)=>m.copy(matrix)};
 const chunk={loaded:true,position:new THREE.Vector3(),children:[mesh]};
 let exists=true,wall=false;
 const world={children:[chunk],chunkSize:{width:32,height:80},getChunk:()=>chunk,getBlockId:(x,y,z)=>exists&&x===22&&y===4&&z===0?21:wall&&x===10?3:0,hydrology:{regionalLava:{cells:new Map()}}};
 const lamps=new TorchLighting(new THREE.Scene(),world),p={x:0,y:4,z:0};
 assert.equal(TORCH_ACTIVATION,28);assert.equal(TORCH_RANGE,12);
 lamps.update(p,0);lamps.update(p,250);lamps.update(p,500);
 assert.ok(lamps.pool[0].visible&&lamps.pool[0].intensity>0);
 assert.equal(lamps.pool[0].distance,12);assert.equal(lamps.pool[0].position.x,22);
 // Still before the next selection and with a deliberately stale mesh.
 exists=false;lamps.update(p,510);
 assert.ok(lamps.pool.every(l=>!l.visible&&l.intensity===0));
 exists=true;lamps.update(p,520);lamps.update(p,770);
 assert.ok(lamps.pool[0].visible);
 wall=true;lamps.update(p,780);assert.ok(lamps.pool.every(l=>!l.visible&&l.intensity===0));
 wall=false;lamps.update(p,790);lamps.update(p,1040);
 assert.ok(lamps.pool[0].visible);
 chunk.loaded=false;lamps.update(p,1050);assert.ok(lamps.pool.every(l=>!l.visible&&l.intensity===0));
 chunk.loaded=true;lamps.update(p,1060);lamps.update(p,1310);
 world.hydrology.regionalLava.cells=new Map();mesh.count=0;exists=false;
 lamps.update(p,1320);assert.ok(lamps.pool.every(l=>!l.visible));
});

test('retained emitter intensity and range changes are smoothed, not stepped',()=>{
 const light=new THREE.PointLight(),pool=new StableLightPool([light]),a=target('a',1);
 pool.select([a]);for(let t=0;t<=1000;t+=250)pool.tick(t);
 pool.select([{...a,intensity:12,range:24}]);pool.tick(1016);
 assert.ok(light.intensity>6&&light.intensity<7);
 assert.ok(light.distance>12&&light.distance<13);
});

test('invalid current and wanted sources are dropped without fading; valid replacement starts from zero',()=>{
 const light=new THREE.PointLight(),pool=new StableLightPool([light]),a=target('a',1),b=target('b',2);
 pool.select([a]);for(let t=0;t<=1000;t+=250)pool.tick(t);
 pool.select([b]);assert.equal(pool.tick(1010,undefined,p=>p.key==='b'),true);
 assert.equal(pool.slots[0].current.key,'b');assert.equal(light.position.x,2);assert.ok(light.intensity<.01);
 assert.equal(pool.tick(1020,undefined,()=>false),true);
 assert.equal(light.visible,false);assert.equal(light.intensity,0);
 assert.deepEqual(pool.slots[0],{current:null,wanted:null,fade:0});
});
test('a moving emitter cannot interpolate into an obstructed location',()=>{
 const light=new THREE.PointLight(),pool=new StableLightPool([light]),a=target('a',1),b=target('a',4);
 pool.select([a]);for(let t=0;t<=1000;t+=250)pool.tick(t);
 pool.select([b]);pool.tick(1250,undefined,p=>p.x<1.5||p.x>3.5);
 assert.equal(light.position.x,4);assert.ok(pool.slots[0].fade<1);
});
