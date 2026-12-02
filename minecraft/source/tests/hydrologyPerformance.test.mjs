import test from 'node:test';
import assert from 'node:assert/strict';
import {memoizePass,columnWaterRecords,shouldPlanSnow} from '../scripts/hydrologyPerformance.js';
test('per-pass cache includes missing chunks and does not retain previous pass',()=>{
 let calls=0,value=null;
 const make=()=>memoizePass(()=>{calls++;return value;});
 const lookup=make();assert.equal(lookup(1,2),null);assert.equal(lookup(1,2),null);assert.equal(calls,1);
 value={loaded:true};assert.equal(make()(1,2),value);assert.equal(calls,2);
});
test('indexed column reads preserve zero volumes and do not scan the map',()=>{
 const water=new Map([['1,2,3',0],['1,2,4',.5],['9,9,9',8]]);
 water.byColumn=new Map([['1,2',new Set(['1,2,3','1,2,4'])]]);
 water[Symbol.iterator]=()=>{throw Error('global scan');};
 assert.deepEqual(columnWaterRecords(water,'1,2'),[['1,2,3',0],['1,2,4',.5]]);
 water.set('1,2,4',.2);assert.equal(columnWaterRecords(water,'1,2')[1][1],.2);
 assert.deepEqual(columnWaterRecords(water,'0,0'),[]);
 assert.equal(columnWaterRecords(new Map(),'0,0'),null);
});
test('snow plans coalesce routine changes but edits bypass delay and no starvation',()=>{
 const options={position:{x:1,z:2},urgent:false,changed:true,waterPlanned:false};
 assert.equal(shouldPlanSnow({...options,elapsed:.15}),false);
 assert.equal(shouldPlanSnow({...options,elapsed:.45}),true);
 assert.equal(shouldPlanSnow({...options,elapsed:.45,waterPlanned:true}),false);
 assert.equal(shouldPlanSnow({...options,elapsed:.9,waterPlanned:true}),true);
 assert.equal(shouldPlanSnow({...options,elapsed:0,urgent:true,waterPlanned:true}),true);
 assert.equal(shouldPlanSnow({...options,elapsed:1,changed:false}),false);
});
