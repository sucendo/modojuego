import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {EnvironmentVisuals} from '../scripts/environmentVisuals.js';
import {WaterEnvironment} from '../scripts/waterEnvironment.js';
import {dirtyNeighbours,sectorKey} from '../scripts/environmentSectors.js';
function fixture(){
 const chunks=new Map(),solid=new Map();
 const world={type:'classic',chunkSize:{width:32},getChunk:(x,z)=>chunks.get(x+','+z),getBlockId:(x,y,z)=>solid.get(x+','+y+','+z)??(y===12?2:0)};
 const model=new WaterEnvironment(world);world.hydrology={environment:model};
 function chunk(x,z){const k=Math.floor(x/32)+','+Math.floor(z/32);if(!chunks.has(k))chunks.set(k,{loaded:true,position:{x:Math.floor(x/32)*32,z:Math.floor(z/32)*32}});return chunks.get(k);}
 function water(x,z,v=1){const c={x,z,bottom:2.5,roof:8.5};model.columns.set(x+','+z,{x,z,chunk:chunk(x,z),cavities:[c]});model.water.set(x+','+z+',2.5',v);}
 function snow(x,z,v=.1){chunk(x,z);model.snow.set(x+','+z,{x,z,y:12,depth:v});model.snowRevision++;}
 const vis=new EnvironmentVisuals(new THREE.Scene(),world);return {world,model,vis,water,snow,chunk,solid};
}
test('interior change retains unrelated water sectors, stable submillimetre volume does not rebuild',()=>{
 const f=fixture();f.water(5,5);f.water(37,5);f.vis.rebuild(f.model,1);
 const distant=f.vis.waterSectors.get('2,0').meshes[0],local=f.vis.waterSectors.get('0,0').meshes[0];
 f.model.water.set('5,5,2.5',1.001);f.vis.rebuild(f.model,2);assert.equal(f.vis.lastWaterRebuilt,0);
 f.model.water.set('5,5,2.5',1.2);f.vis.rebuild(f.model,3);assert.equal(f.vis.lastWaterRebuilt,1);
 assert.equal(f.vis.waterSectors.get('2,0').meshes[0],distant);assert.equal(f.vis.waterSectors.get('0,0').meshes[0],local,'same topology reuses mesh and position buffer');assert.ok(f.vis.reusedBuffers>0);
 assert.equal(f.model.water.get('5,5,2.5'),1.2);
});
test('water crossing a sector boundary shares exact heights and interpolation clocks, no internal walls',()=>{
 const f=fixture();f.water(15,4,1);f.water(16,4,1.3);f.vis.rebuild(f.model,1);
 f.model.water.set('15,4,2.5',1.2);f.vis.rebuild(f.model,2);assert.equal(f.vis.lastWaterRebuilt,2);
 const edges=id=>{const g=f.vis.waterSectors.get(id).meshes[0].geometry,p=g.attributes.position,h=g.attributes.waterHeightMotion;const top=[];
 for(let i=0;i<p.count;i++)if(p.getX(i)===15.5&&g.attributes.normal.getY(i)>.5){top.push([p.getY(i),h.getX(i),h.getY(i),h.getZ(i)]);}
 for(let i=0;i<p.count;i+=3)assert.ok(![i,i+1,i+2].every(j=>p.getX(j)===15.5),'internal wall');
 return [...new Set(top.map(JSON.stringify))].sort();};
 assert.deepEqual(edges('0,0'),edges('1,0'));assert.ok(edges('0,0').length);
});
test('snow sector retains unrelated meshes and suppresses seam sides; block edit invalidates cached support',()=>{
 const f=fixture();f.snow(15,4);f.snow(16,4);f.snow(40,4);f.vis.rebuildSnow(f.model);
 const distant=f.vis.snowSectors.get('2,0')[0];
 for(const id of ['0,0','1,0']){const p=f.vis.snowSectors.get(id)[0].geometry.attributes.position;for(let i=0;i<p.count;i+=3)assert.ok(![i,i+1,i+2].every(j=>p.getX(j)===15.5));}
 f.solid.set('15,13,4',3);f.vis.invalidate(15,4);f.vis.rebuildSnow(f.model);
 assert.equal(f.vis.snowSectors.has('0,0'),false);assert.equal(f.vis.snowSectors.get('2,0')[0],distant);
});
test('dry fade expires without revision; unload and world reset release mesh and transition owners',()=>{
 const f=fixture();f.water(-1,4);f.vis.rebuild(f.model,1);assert.equal(sectorKey(-1,4),'-1,0');
 f.model.water.set('-1,4,2.5',0);f.vis.rebuild(f.model,2);assert.equal(f.vis.meshes.length,1);
 f.vis.rebuild(f.model,2.4);assert.equal(f.vis.meshes.length,0);assert.equal(f.vis.transitions.records.size,0);
 f.water(-1,4);f.vis.rebuild(f.model,3);f.chunk(-1,4).loaded=false;f.vis.rebuild(f.model,4);assert.equal(f.vis.meshes.length,0);
 f.chunk(-1,4).loaded=true;f.vis.rebuild(f.model,5);f.model.clear();f.vis.update(1);assert.equal(f.vis.meshes.length,0);assert.equal(f.vis.transitions.owners.size,0);
 const d=new Set();dirtyNeighbours(d,-1,15);assert.deepEqual([...d].sort(),['-1,0','-1,1','0,0','0,1']);
});

test('runtime queue publishes shared borders together, preserves old mesh during preparation and clears on reset',()=>{
 const f=fixture();f.water(15,4,1);f.water(16,4,1.3);f.vis.rebuild(f.model,1);
 const a=f.vis.waterSectors.get('0,0').meshes[0].geometry.getAttribute('position'),before=Array.from(a.array);
 f.model.water.set('15,4,2.5',1.2);f.vis.enqueueWater(f.model,2,{x:15,z:4});assert.ok(f.vis.work.pending>=2);
 let tick=0;f.vis.work.pump(1,()=>++tick);assert.deepEqual(Array.from(a.array),before);
 while(f.vis.work.pending)f.vis.work.pump(Infinity);
 assert.notDeepEqual(Array.from(a.array),before);assert.equal(f.vis.lastWaterRebuilt,2);
 f.model.water.set('15,4,2.5',1.4);f.vis.enqueueWater(f.model,3,{x:15,z:4});f.model.clear();f.vis.resetIfNeeded(f.model);assert.equal(f.vis.work.pending,0);assert.equal(f.vis.meshes.length,0);
});

test('cave waterfall vertices use animated shader attribute and disappear after a stopped transfer',()=>{
 const f=fixture();f.water(5,5,.3);const target=f.model.columns.get('5,5').cavities[0];
 target.incomingFalls=[{x:4,z:5,bottom:5.5,top:5.525,rate:.03,vertical:false}];
 // Fixture's solid floor is above this cave; the fall occupies free space.
 f.vis.rebuild(f.model,1);assert.equal(f.vis.sectors.falls.size,1);
 let g=f.vis.waterSectors.get('0,0').meshes[0].geometry;
 assert.ok(g.getAttribute('waterFall').array.some(v=>v>0));
 target.incomingFalls=null;f.vis.rebuild(f.model,2);
 assert.equal([...f.vis.sectors.falls.values()][0].drying,true);
 g=f.vis.waterSectors.get('0,0').meshes[0].geometry;
 const attr=g.getAttribute('waterFall'),alpha=g.getAttribute('waterAlphaMotion');
 for(let i=0;i<attr.count;i++)if(attr.getX(i)>0)assert.equal(alpha.getY(i),0);
 f.vis.rebuild(f.model,2.5);assert.equal(f.vis.sectors.falls.size,0);
 assert.ok(f.vis.waterSectors.get('0,0').meshes[0].geometry.getAttribute('waterFall').array.every(v=>v===0));
});

test('a covered-to-outdoor fall creates animated vertices without duplicating outdoor water; obstructed mouth removes it',()=>{
 const f=fixture();f.water(15,4,.3);
 const a=f.model.columns.get('15,4').cavities[0];a.bottom=5.5;a.roof=9.5;f.model.water.delete('15,4,2.5');f.model.water.set('15,4,5.5',.3);
 const chunk=f.chunk(16,4),b={x:16,z:4,bottom:2.5,roof:20.5,outdoor:true,finite:true,volume:.3,visualIncomingFalls:[{x:15,z:4,bottom:5.5,top:5.525,rate:.03,vertical:false}]};
 f.model.columns.set('16,4',{x:16,z:4,chunk,cavities:[],outdoorFallReceiver:b});
 f.vis.rebuild(f.model,1);assert.equal(f.vis.sectors.falls.size,1);assert.equal(f.vis.sectors.caves.has('16,4,2.5'),false);
 const g=f.vis.waterSectors.get('1,0').meshes[0].geometry;assert.ok(g.getAttribute('waterFall').array.every(v=>v>0));assert.equal(g.getAttribute('position').count,6);
 f.solid.set('16,6,4',3);f.vis.invalidate(16,4);f.vis.rebuild(f.model,2);assert.equal(f.vis.sectors.falls.size,0);assert.equal(f.vis.waterSectors.has('1,0'),false);
});

test('fully sealed underground water has no geometry or corner sampling',()=>{
 const f=fixture();f.water(5,5,6);
 f.world.getBlockId=()=>3;
 const plan=f.vis.sectors.waterPlan(f.model,1),entries=plan.groups.get('0,0');
 let calls=0;const sample=plan.volumesAt;plan.volumesAt=(x,z)=>{calls++;assert.ok(Math.abs(x-5)+Math.abs(z-5)===1,'sealed span does not sample corner neighbours');return sample(x,z);};
 const task=f.vis.prepareWaterSector('0,0',entries,plan,1,null);let result;
 do{result=task.next();}while(!result.done);
 assert.equal(result.value.water.length,0);assert.equal(calls,4);
 assert.equal(f.model.water.get('5,5,2.5'),6);
});
