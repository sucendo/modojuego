import test from 'node:test';
import assert from 'node:assert/strict';
import {RegionalLavaRuntime,validateRegionalLava,validateLavaMemory} from '../scripts/regionalLavaRuntime.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
function fixture(legacy=false){
 const edits=new Map(),chunk={loaded:true,position:{x:0,z:0},hydrologyGround:new Float32Array(1024).fill(10.5),naturalWaterGround:new Float32Array(1024).fill(10.5),waterColumns:Array(1024).fill(null),refreshRegionalLava(){}};
 const p=makeRegionProfile('custom',42,[{id:'volcanic',weight:100}]);
 const profile=validateRegionProfile(legacy?p:{...p,hydrologyVersion:1,processVersion:2});
 const world={type:'classic',regions:profile,params:{seed:42},chunkSize:{width:32,height:80},hybridProtectedSet:new Set(),chunkIndex:new Map([['0,0',chunk]]),
 getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>edits.get([x,y,z].join(','))??(y<=10?19:0),addBlock(){return false;}};
 const engine={world,onChange(){},environment:{takeSurface:()=>0}},r=new RegionalLavaRuntime(engine);r.supply=()=>{};
 const tick=(runtime=r)=>runtime.update(.5,{x:10,y:15,z:10},{day:1,timeMs:0});
 return {world,chunk,edits,r,engine,tick};
}
function volume(r,x,z,bottom){return r.cells.get([x,z,bottom].join(','))?.volume||0;}
function wall(edits,x,z){for(let y=11;y<20;y++)edits.set([x,y,z].join(','),19);}
function isolate(edits){for(const [x,z] of [[9,10],[11,10],[10,9],[10,11]])wall(edits,x,z);}
test('opening a lateral gallery below a roof drains a legacy static reservoir',()=>{
 const {chunk,edits,r,tick}=fixture(true);isolate(edits);
 chunk.regionalLavaColumns=new Map([[10*32+10,{bottom:10.5,top:12.5,kind:'lava'}]]);
 tick();assert.equal(r.cells.size,0); // untouched legacy pool remains static
 edits.set('11,11,10',0);r.onBlockEdit(11,11,10);tick();
 assert.ok(volume(r,11,10,10.5)>0);assert.ok(volume(r,10,10,10.5)<2);
 assert.equal(chunk.regionalLavaRuntimeOwned,true);assert.ok(Math.abs(r.balanceError())<1e-9);
 const saved=JSON.parse(JSON.stringify(r.snapshot())),memory=validateLavaMemory({regionalLavaSeeds:[...r.seededChunks]});
 const copy=new RegionalLavaRuntime(r.engine);copy.supply=()=>{};copy.restore(validateRegionalLava(saved));copy.seededChunks=new Set(memory.regionalLavaSeeds);
 chunk.regionalLavaRuntimeOwned=false;tick(copy);
 assert.equal(chunk.regionalLavaRuntimeOwned,true);assert.ok(Math.abs(copy.total()-2)<1e-9);
});
test('removing the floor drains into the same column and renders a fall',()=>{
 const {chunk,edits,r,tick}=fixture();isolate(edits);
 r.add(10,10,10.5,2);r.ledger.initial=2;
 edits.set('10,10,10',0);edits.set('10,9,10',0);chunk.hydrologyGround[330]=8.5;r.onBlockEdit(10,10,10);tick();
 assert.equal(volume(r,10,10,10.5),0);assert.equal(volume(r,10,10,8.5),2);
 assert.ok(r.cells.get('10,10,8.5').fallTop>10.5);assert.ok(Math.abs(r.balanceError())<1e-9);
});
test('an intact lateral wall does not leak, opening beneath the bridge does',()=>{
 const {chunk,edits,r,tick}=fixture();isolate(edits);
 r.add(10,10,10.5,2);r.ledger.initial=2;
 tick();assert.equal(volume(r,11,10,10.5),0);
 edits.set('11,11,10',0);edits.set('11,10,10',0);edits.set('11,9,10',0);
 // Outer terrain height deliberately higher than the opening.
 chunk.hydrologyGround[331]=18.5;r.onBlockEdit(11,11,10);tick();
 assert.ok(volume(r,11,10,8.5)>0);assert.ok(Math.abs(r.balanceError())<1e-9);
});
test('an old pool outside the edited neighbourhood is never activated',()=>{
 const {chunk,r,tick}=fixture(true);chunk.regionalLavaColumns=new Map([[330,{bottom:10.5,top:12.5,kind:'lava'}]]);
 r.onBlockEdit(20,11,20);tick();assert.equal(r.cells.size,0);assert.equal(r.seededChunks.size,0);
});

test('excavating the floor before a legacy reservoir is adopted preserves the entire initial volume',()=>{
 const {chunk,edits,r,tick}=fixture(true);isolate(edits);
 chunk.regionalLavaColumns=new Map([[330,{bottom:10.5,top:12.5,kind:'lava'}]]);
 edits.set('10,10,10',0);edits.set('10,9,10',0);chunk.hydrologyGround[330]=8.5;
 r.onBlockEdit(10,10,10);tick();
 assert.equal(volume(r,10,10,10.5),0);assert.equal(volume(r,10,10,8.5),2);
 assert.equal(r.ledger.initial,2);assert.ok(Math.abs(r.balanceError())<1e-9);
});
test('placed wall closes a formerly open gallery while retaining lava mass',()=>{
 const {edits,r,tick}=fixture();isolate(edits);
 r.add(10,10,10.5,2);r.ledger.initial=2;
 edits.set('11,11,10',0);r.onBlockEdit(11,11,10);tick();
 const before=volume(r,10,10,10.5);assert.ok(before<2);
 edits.set('11,11,10',19);r.onBlockEdit(11,11,10);tick();
 assert.equal(volume(r,10,10,10.5),before);
 assert.ok(Math.abs(r.balanceError())<1e-9);
});
