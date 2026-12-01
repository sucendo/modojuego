import * as THREE from 'three';
import {EnvironmentVisuals as Old} from './scripts/environmentVisualsBaseline.js';
import {EnvironmentVisuals as New} from './scripts/environmentVisuals.js';
import {WaterEnvironment} from './scripts/waterEnvironment.js';
import assert from 'node:assert/strict';
function fixture(Class){
 const chunks=new Map(),world={type:'classic',chunkSize:{width:32},getChunk:(x,z)=>chunks.get(x+','+z),getBlockId:(x,y,z)=>y===12?2:0};
 const model=new WaterEnvironment(world);world.hydrology={environment:model};
 for(let z=0;z<64;z++)for(let x=0;x<64;x++){
  const cx=Math.floor(x/32),cz=Math.floor(z/32),k=cx+','+cz;
  if(!chunks.has(k))chunks.set(k,{loaded:true,position:{x:cx*32,z:cz*32}});
  const col={x,z,bottom:2.5,roof:8.5};model.columns.set(x+','+z,{x,z,chunk:chunks.get(k),cavities:[col]});
  model.water.set(x+','+z+',2.5',1+((x+z)%11)*.02);model.snow.set(x+','+z,{x,z,y:12,depth:.08+((x+z)%3)*.008});
 }
 const v=new Class(new THREE.Scene(),world);v.rebuild(model);v.rebuildSnow(model);return {v,model};
}
const median=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)];
for(const [name,Class] of [['11.9.3',Old],['11.9.4',New]]){
 const {v,model}=fixture(Class),water=[],snow=[],stable=[];
 for(let i=0;i<12;i++){
  model.water.set('5,5,2.5',1+i*.02);model.snow.get('5,5').depth=.08+i*.01;
  let t=performance.now();v.rebuild(model);water.push(performance.now()-t);
  t=performance.now();v.rebuildSnow(model);snow.push(performance.now()-t);
  t=performance.now();v.rebuild(model);stable.push(performance.now()-t);
  if(name==='11.9.4')assert.equal(v.lastWaterRebuilt,0);
 }
 console.log('BENCH '+JSON.stringify({name,waterMs:median(water.slice(2)),snowMs:median(snow.slice(2)),stableMs:median(stable.slice(2)),waterMeshes:v.meshes.length,snowMeshes:v.snowMeshes.length}));
}
