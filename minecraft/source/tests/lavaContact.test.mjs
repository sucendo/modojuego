import test from 'node:test';
import assert from 'node:assert/strict';
import {initializeLavaColumns,playerTouchesLava,staticLavaColumn} from '../scripts/lavaContact.js';
import {voxelWaterColumn} from '../scripts/waterVoxelsV1134.js';
import {HydrologyEngine} from '../scripts/hydrologyEngine.js';
function fixture(){
 const width=4,height=16,blocks=new Map(),chunks=new Map();
 const make=(cx,cz)=>{const c={type:'lava',loaded:true,size:{width,height},params:{terrain:{waterOffset:5}},position:{x:cx*width,z:cz*width},maxFilledY:8,
  waterColumns:Array(width*width).fill(null),hydrologyGround:new Float32Array(width*width).fill(2.5),getBlockId(x,y,z){return blocks.get([cx*width+x,y,cz*width+z].join(','))||0;},refreshWater(){this.refreshed=(this.refreshed||0)+1;}};chunks.set([cx,cz].join(','),c);return c;};
 const chunk=make(0,0);
 const world={type:'lava',chunkSize:{width,height},params:{terrain:{waterOffset:5}},getChunk:(cx,cz)=>chunks.get([cx,cz].join(',')),getBlockId:(x,y,z)=>blocks.get([x,y,z].join(','))||0};
 const player=(x,y,z)=>({position:{x,y,z},radius:.5,height:1.75});
 return {world,chunk,make,blocks,player};
}
test('dry cave, dry lowland, and unloaded chunk are safe at any nominal lava altitude',()=>{
 const f=fixture();f.chunk.waterColumns[5]=staticLavaColumn(6.5,8.5);
 assert.equal(playerTouchesLava(f.world,f.player(1,4,1)),false);
 assert.equal(playerTouchesLava(f.world,f.player(2,2,2)),false);
 assert.equal(playerTouchesLava(f.world,f.player(-4,3,-4)),false);
});
test('body and feet contact with actual lava is lethal even above nominal sea level',()=>{
 const f=fixture();f.chunk.waterColumns[5]=staticLavaColumn(6.5,8.5);
 assert.equal(playerTouchesLava(f.world,f.player(1,9.9,1)),true);
 assert.equal(playerTouchesLava(f.world,f.player(1,10.251,1)),false);
 assert.equal(playerTouchesLava(f.world,f.player(1.7,9,1)),true,'cylinder reaches the adjacent liquid');
 assert.equal(playerTouchesLava(f.world,f.player(2.01,9,1)),false);
});
test('a solid platform, glass wall and lower slab protect the body from lava inside the original volume',()=>{
 const f=fixture();f.chunk.waterColumns[5]=staticLavaColumn(2.5,5.5);
 f.blocks.set('1,5,1',3);
 assert.equal(playerTouchesLava(f.world,f.player(1,7.251,1)),false);
 // Completely solid voxels cannot be lethal even when the original lava
 // metadata still occupies that column.
 for(const id of [3,17]){for(let y=3;y<=5;y++)f.blocks.set('1,'+y+',1',id);
 assert.equal(playerTouchesLava(f.world,f.player(1,5.1,1)),false);}
 f.blocks.clear();f.chunk.waterColumns[5]=staticLavaColumn(4.5,5);
 f.blocks.set('1,5,1',33);assert.equal(playerTouchesLava(f.world,f.player(1,6.751,1)),false);
 f.blocks.delete('1,5,1');assert.equal(playerTouchesLava(f.world,f.player(1,6.5,1)),true);
});
test('lava geometry uses immutable physical bed and exact fractional surface after building a roof',()=>{
 const f=fixture();f.chunk.waterColumns[5]={kind:'lava',y:6.25,depth:3};
 initializeLavaColumns(f.chunk,false);
 const lava=f.chunk.waterColumns[5],span=voxelWaterColumn(lava,2.5);
 assert.equal(span.bottom,2.5);assert.equal(span.top,5.5);
 f.chunk.hydrologyGround[5]=12.5;
 assert.deepEqual(voxelWaterColumn(lava,12.5),span);
 assert.equal(f.chunk.waterColumns[0],null,'modern lowlands are not automatically filled');
});
test('legacy sea plane becomes explicit surface columns without filling underground cavities',()=>{
 const f=fixture();f.chunk.waterColumns=null;f.chunk.hydrologyGround=null;
 for(let z=0;z<4;z++)for(let x=0;x<4;x++)f.blocks.set([x,x===1&&z===1?2:7,z].join(','),19);
 initializeLavaColumns(f.chunk,true);
 const lava=f.chunk.waterColumns[5];assert.ok(lava);
 assert.equal(voxelWaterColumn(lava,100).top,5.4);
 assert.equal(f.chunk.waterColumns.filter(Boolean).length,1);
 assert.equal(playerTouchesLava(f.world,f.player(1,1.9,1)),false);
 assert.equal(playerTouchesLava(f.world,f.player(1,5.7,1)),true);
});
test('cross-chunk and negative coordinates use the actual adjacent lava volume',()=>{
 const f=fixture(),left=f.make(-1,0);left.waterColumns[3]=staticLavaColumn(2.5,5.5);
 assert.equal(playerTouchesLava(f.world,f.player(-.2,5,0)),true);
 left.loaded=false;assert.equal(playerTouchesLava(f.world,f.player(-.2,5,0)),false);
});
test('lava edits activate finite lava using the shared solver',()=>{
 const f=fixture();f.world.hydrology=new HydrologyEngine(f.world);const e=f.world.hydrology;
 f.chunk.waterColumns[5]=staticLavaColumn(2.5,5.5);
 e.onBlockEdit(1,5,1);assert.ok(e.basins.meshQueue.has(f.chunk));
 e.update(.1,{x:1,z:1});assert.ok(f.chunk.refreshed>=1);assert.ok(e.basins.nodes.size>0);assert.ok(Math.abs(e.basins.balanceError())<1e-8);
});
