import test from 'node:test';
import assert from 'node:assert/strict';
import {HydrologyEngine} from '../scripts/hydrologyEngine.js';

function setup(){
 const events=[],cache=new Map([['active',{}]]);
 const world={chunkSize:{width:32,height:80},getChunk:()=>null,
  voxelLightRegions:{cache,invalidateSources:bounds=>events.push(bounds),invalidate:()=>assert.fail('fluid publication must not hard-invalidate terrain lighting')}};
 const engine=new HydrologyEngine(world);
 engine.basins.ownsColumn=()=>false;
 const chunk={loaded:true,position:{x:-32,z:64},waterColumns:Array(1024).fill(null),
  naturalWaterColumns:Array(1024).fill(null),hydrologyGround:Array(1024).fill(5.5)};
 return {events,engine,chunk};
}
test('source hydrology marks emitter snapshots dirty in world coordinates',()=>{
 const {events,engine,chunk}=setup();
 chunk.waterColumns[3*32+2]={kind:'lava',bed:5.5,depth:2,y:7.25};
 engine.applySourceChunk(chunk);
 assert.deepEqual(events,[{minX:-30,maxX:-30,minY:0,maxY:79,minZ:67,maxZ:67}]);
 engine.applySourceChunk(chunk);
 assert.equal(events.length,1,'unchanged publication must not invalidate again');
});
test('local solver publication marks emitter snapshots dirty only on physical changes',()=>{
 const {events,engine,chunk}=setup();
 engine.insert(-30,67,{bed:5.5,water:2});
 engine.applyChunk(chunk,true);
 assert.deepEqual(events,[{minX:-30,maxX:-30,minY:0,maxY:79,minZ:67,maxZ:67}]);
 engine.applyChunk(chunk,true);
 assert.equal(events.length,1);
});
