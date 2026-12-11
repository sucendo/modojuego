import test from 'node:test';
import assert from 'node:assert/strict';
import {WaterThermalMemory} from '../scripts/waterThermal.js';
import {thermalBudget,nearbyThermalSpans,thermalSteamEvents,thermalBubble,inspectThermalTarget,geyserDroplet} from '../scripts/thermalVisuals.js';
test('thermal visual sources are bounded, nearby and correspond to real liquid spans',()=>{
 const waterHeat=new WaterThermalMemory(),spans=new Map();
 for(let i=0;i<20;i++){const s={x:i,z:0,bottom:3.5,top:4.5,domain:'cave'};waterHeat.restore([...waterHeat.snapshot(),[i,0,3.5,'cave',90,1]]);spans.set(i,[s]);}
 spans.delete(0);spans.set(1,[{x:1,z:0,bottom:8.5,top:9.5,domain:'cave'}]);
 const m={waterHeat,thermalSpans:x=>spans.get(x)??null};
 const old=waterHeat.snapshot(),near=nearbyThermalSpans(m,{x:0,y:4,z:0},'low');
 assert.equal(near.length,4);assert.deepEqual(near.map(s=>s.x),[2,3,4,5]);
 assert.deepEqual(waterHeat.snapshot(),old);
 assert.ok(thermalBudget('low')<thermalBudget('medium')&&thermalBudget('medium')<thermalBudget('high'));
 assert.equal(thermalSteamEvents(near,()=>false).length,0);
 assert.equal(thermalSteamEvents(near,()=>true).length,4);
});
test('bubbles remain inside the water span and cannot occupy solid voxels',()=>{
 const s={x:1,z:2,bottom:3.5,top:3.7,temperature:99};
 for(let i=0;i<96;i++){
  const p=thermalBubble(s,i,123,()=>true);
  if(p){assert.ok(p[1]>=s.bottom&&p[1]<s.top);assert.ok(Math.abs(p[0]-s.x)<.5&&Math.abs(p[2]-s.z)<.5);}
  assert.equal(thermalBubble(s,i,123,()=>false),null);
 }
});
test('thermal inspection detects water before rocks but never through an opaque wall',()=>{
 const selected={x:4,y:3,z:0},ray={origin:{x:0,y:3,z:0},direction:{x:1,y:0,z:0}};
 let wall=false;
 const world={chunkSize:{width:32,height:80},getChunk:()=>({loaded:true}),getBlockId:x=>x===4||wall&&x===1?3:0,
 hydrology:{environment:{waterTemperatureAt:(x,y,z)=>x===2?65:null},regionalLava:{rockHeat:new Map([['4,3,0',550]]),rockTemperatureAt:()=>550}}};
 assert.deepEqual(inspectThermalTarget(world,ray,selected),{kind:'water',temperature:65});
 wall=true;assert.equal(inspectThermalTarget(world,ray,null),null);
 assert.deepEqual(inspectThermalTarget(world,null,selected),{kind:'rock',temperature:550});
});

test('geyser droplets require real active discharge and stay below solid roofs',()=>{
 const e={x:1,y:3.6,z:2,life:8,strength:1,geyser:true};
 assert.equal(geyserDroplet({...e,geyser:false},0,.5,()=>true),null);
 assert.equal(geyserDroplet({...e,life:0},0,.5,()=>true),null);
 const point=geyserDroplet(e,0,.5,()=>true);
 assert.ok(point&&point[1]>e.y&&point[1]<=e.y+3);
 assert.equal(geyserDroplet(e,0,.5,(x,y,z)=>y<5),null);
});
