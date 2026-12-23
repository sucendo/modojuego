import test from 'node:test';
import assert from 'node:assert/strict';
import { collectVoxelLightSources, TORCH_VOXEL_RGB, LAVA_VOXEL_RGB } from '../scripts/voxelLightSources.js';
import { propagateVoxelLight } from '../scripts/voxelLightPropagation.js';

const bounds={minX:-1,maxX:2,minY:0,maxY:5,minZ:0,maxZ:0};
const chunk=(extra={})=>({loaded:true,getBlockId:()=>0,...extra});
const makeWorld=(chunks={})=>({chunkSize:{width:2,height:6},getChunk:(x,z)=>chunks[x+','+z]});
const molten=(bottom,top,extra={})=>({bottom,top,thermalBand:3,...extra});
const layer=(...entries)=>new Map(entries);

test('detects torches from voxel IDs without rendered meshes, including negative chunk coordinates',()=>{
 const world=makeWorld({'-1,0':chunk({getBlockId:(x,y)=>x===1&&y===2?21:0}),'0,0':chunk({getBlockId:(x,y)=>x===0&&y===1?21:0})});
 const sources=collectVoxelLightSources(world,bounds);
 assert.deepEqual(sources.map(s=>[s.key,s.kinds,s.rgb,s.intensity]),[
  ['-1,2,0',['torch'],TORCH_VOXEL_RGB,15],['0,1,0',['torch'],TORCH_VOXEL_RGB,15]]);
});

test('legacy lava uses actual liquid interval, excludes cooled and dry columns',()=>{
 const world=makeWorld({'0,0':chunk({waterColumns:[
  {kind:'lava',bed:.5,y:2.25,depth:2,finite:true},
  {kind:'lava',bed:.5,y:2.25,depth:2,finite:true,coolingStage:2}
 ]})});
 assert.deepEqual(collectVoxelLightSources(world,bounds).map(s=>[s.key,s.rgb]),[
  ['0,1,0',LAVA_VOXEL_RGB[3]],['0,2,0',LAVA_VOXEL_RGB[3]]]);
});

test('regional stacked and falling lava preserves actual cells, ignores crust and stale static data',()=>{
 const world=makeWorld({'0,0':chunk({
  regionalLavaRuntimeOwned:true,regionalLavaColumns:layer([1,molten(.5,2.5)]),
  dynamicRegionalLavaLayers:[
   layer([0,molten(.5,1.5,{thermalBand:1})],[1,molten(.5,1.5,{crust:true})]),
   layer([0,molten(3.5,4.5,{thermalBand:2,fallTop:5.5})])
  ]
 })});
 assert.deepEqual(collectVoxelLightSources(world,bounds).map(s=>[s.key,s.rgb]),[
  ['0,1,0',LAVA_VOXEL_RGB[1]],['0,4,0',LAVA_VOXEL_RGB[2]],['0,5,0',LAVA_VOXEL_RGB[2]]]);
});

test('duplicate layers and torch overlap blend per channel without duplicating coordinates',()=>{
 const a=layer([0,molten(.5,1.5,{thermalBand:1})]),b=layer([0,molten(.5,1.5)]);
 const c=chunk({getBlockId:(x,y)=>x===0&&y===1?21:0,regionalLavaColumns:a,dynamicRegionalLavaLayers:[a,b,b]});
 const world=makeWorld({'0,0':c});
 const first=collectVoxelLightSources(world,bounds);
 c.dynamicRegionalLavaLayers=[b,a];
 assert.deepEqual(collectVoxelLightSources(world,bounds),first);
 assert.deepEqual(first,[{key:'0,1,0',x:0,y:1,z:0,kinds:['lava','torch'],rgb:[15,11,6],intensity:15}]);
});

test('solid voxels, water-covered lava, unloaded chunks and tiny spans do not emit',()=>{
 const world=makeWorld({'0,0':chunk({
   getBlockId:(x,y)=>x===0&&y===1?3:0,
   waterColumns:[null,{kind:'river',bed:.5,y:1.25,depth:1,finite:true}],
   regionalLavaColumns:layer([0,molten(.5,1.5)],[1,molten(.5,1.5)]),
   dynamicRegionalLavaColumns:layer([0,molten(2.5,2.51)])
 }), '1,0':chunk({loaded:false,getBlockId:()=>{throw Error('unloaded read');}})});
 assert.deepEqual(collectVoxelLightSources(world,bounds),[]);
});

test('queries only requested region and reflects current data without stale registrations',()=>{
 let active=true;
 const world=makeWorld({'0,0':chunk({getBlockId:(x,y)=>active&&x===0&&y===1?21:0})});
 const narrow={...bounds,minX:0,maxX:0,minY:1,maxY:1};
 assert.equal(collectVoxelLightSources(world,narrow).length,1);
 assert.deepEqual(collectVoxelLightSources(world,{...narrow,minY:2,maxY:2}),[]);
 active=false;
 assert.deepEqual(collectVoxelLightSources(world,narrow),[]);
 assert.deepEqual(collectVoxelLightSources(world,{...narrow,minY:-5,maxY:-2}),[]);
});

test('rejects invalid and oversized queries before visiting the world',()=>{
 const world={getChunk:()=>{throw Error('unexpected world read');}};
 assert.throws(()=>collectVoxelLightSources(world,{...bounds,maxX:100000}),RangeError);
 assert.throws(()=>collectVoxelLightSources(world,{...bounds,minX:.5}),RangeError);
 assert.throws(()=>collectVoxelLightSources(world,bounds,2),RangeError);
});

test('registry output can seed the isolated propagation core',()=>{
 const world=makeWorld({'0,0':chunk({getBlockId:(x,y)=>x===0&&y===1?21:0})});
 const sources=collectVoxelLightSources(world,bounds);
 const field=propagateVoxelLight({bounds,sources,isOpen:()=>true});
 assert.deepEqual(field.sample(0,1,0),TORCH_VOXEL_RGB);
 assert.deepEqual(field.sample(1,1,0),[14,10,5]);
});

test('reads actual underground lava volume without altering cavity data, ignores stale owners',()=>{
 const c=chunk(),world=makeWorld({'0,0':c});
 const cavities=[{kind:'lava',bottom:.5,roof:2.5},{kind:'water',bottom:3.5,roof:4.5}];
 const water=new Map([['0,0,0.5',1],['0,0,3.5',1],['1,0,0.5',1]]);
 world.hydrology={environment:{columns:new Map([
  ['0,0',{chunk:c,cavities}],['1,0',{chunk:chunk(),cavities}]]),water}};
 assert.deepEqual(collectVoxelLightSources(world,bounds).map(s=>s.key),['0,1,0']);
 assert.equal(water.get('0,0,0.5'),1);
});

test('legacy surface and cavity emission follows crust stage without volume changes',()=>{
 const surface={kind:'lava',bed:.5,y:1.25,depth:1,finite:true};
 const cavity={kind:'lava',bottom:3.5,roof:5.5};
 const c=chunk({waterColumns:[surface]}),world=makeWorld({'0,0':c});
 world.hydrology={environment:{columns:new Map([['0,0',{chunk:c,cavities:[cavity]}]]),water:new Map([['0,0,3.5',1]])}};
 for(const [stage,band] of [[0,3],[1,1],[2,null],[3,null],[0,3]]){
  surface.coolingStage=cavity.coolingStage=stage;
  const sources=collectVoxelLightSources(world,bounds);
  assert.deepEqual(sources.map(s=>[s.key,s.rgb]),band===null?[]:[
   ['0,1,0',LAVA_VOXEL_RGB[band]],['0,4,0',LAVA_VOXEL_RGB[band]]]);
 }
});
