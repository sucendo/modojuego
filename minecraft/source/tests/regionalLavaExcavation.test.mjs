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

test('pending legacy adoption survives saving immediately after excavation',async()=>{
 const {HydrologyEngine}=await import('../scripts/hydrologyEngine.js');
 const {world,chunk,edits}=fixture(true),engine=new HydrologyEngine(world),r=engine.regionalLava;
 isolate(edits);chunk.regionalLavaColumns=new Map([[330,{bottom:10.5,top:12.5,kind:'lava'}]]);
 edits.set('11,11,10',0);r.onBlockEdit(11,11,10);
 const saved=JSON.parse(JSON.stringify(engine.snapshot()));
 assert.deepEqual(validateLavaMemory(saved).regionalLavaActivation,['0,0']);
 engine.restore(saved);r.supply=()=>{};r.update(.5,{x:10,y:15,z:10},{day:1,timeMs:0});
 assert.ok(volume(r,11,10,10.5)>0);assert.ok(Math.abs(r.balanceError())<1e-9);
 assert.throws(()=>validateLavaMemory({regionalLavaActivation:['invalid']}));
 assert.throws(()=>validateLavaMemory({regionalLavaActivation:Array(65).fill('0,0')}));
});
test('a verified deep shaft keeps receiving lava after unload and JSON reload',async()=>{
 const {RegionalLavaTerrain,validateLavaTerrain}=await import('../scripts/regionalLavaTerrain.js');
 const {chunk,edits,r}=fixture();
 // The destination is a deep gallery, below the outer terrain and a roof.
 for(let y=2;y<=13;y++)edits.set([11,y,10].join(','),0);
 chunk.hydrologyGround[331]=18.5;
 const source={x:10,z:10,bottom:10.5,volume:2},col={cap:5};
 const loaded=r.sideDestination(source,col,11,10);assert.equal(loaded.bottom,1.5);
 const rows=validateLavaTerrain(JSON.parse(JSON.stringify(r.terrain.snapshot())));
 r.terrain=new RegionalLavaTerrain();r.terrain.restore(rows);chunk.loaded=false;
 const remote=r.sideDestination(source,col,11,10);assert.equal(remote.bottom,1.5);
 assert.ok(remote.openTop>source.bottom);assert.equal(remote.cap,5);
 r.terrain.invalidate(11,10);assert.equal(r.sideDestination(source,col,11,10),null);
 assert.throws(()=>validateLavaTerrain([[11,10,1.5,5,18.5,10.5,19,false,81]]));
});

test('solidification debits finite water despite the changed floor, and failed placement consumes nothing',async()=>{
 const {HydrologyEngine}=await import('../scripts/hydrologyEngine.js');
 const {world,chunk,edits}=fixture();isolate(edits);
 const engine=new HydrologyEngine(world);world.hydrology=engine;
 const r=engine.regionalLava;r.supply=()=>{};
 chunk.waterColumns[330]={y:12.25,depth:2,kind:'river',dynamic:true,finite:true,bed:10.5};
 // Actual water debiting and ledger; emulate the synchronous floor rebuild
 // performed by World.addBlock/onBlockEdit after successful placement.
 const basins=engine.basins;
 basins.columns.set('10,10',{nodes:[{x:10,z:10,bottom:10.5,volume:2,roof:20.5}]});
 basins.nodes.set('10,10,10.5',basins.columns.get('10,10').nodes[0]);
 basins.ledger.initial=2;
 r.add(10,10,10.5,1,5,720);r.ledger.initial=1;
 let success=false,material;
 world.addBlock=(x,y,z,id)=>{
  if(!success)return false;
  edits.set([x,y,z].join(','),id);
  basins.columns.get('10,10').nodes=[{x:10,z:10,bottom:11.5,volume:2,roof:20.5}];
  basins.nodes.clear();basins.nodes.set('10,10,11.5',basins.columns.get('10,10').nodes[0]);
  chunk.waterColumns[330]={y:13.25,depth:2,kind:'river',dynamic:true,finite:true,bed:11.5};return true;
 };
 world.replaceBlock=(x,y,z,id)=>{material=id;};
 r.update(.5,{x:20,y:25,z:20},{day:1,timeMs:0});
 assert.equal(basins.total(),2);assert.equal(r.ledger.solidified,0);
 // Hot solid rock must not be harvested or consume water while waiting to cool.
 assert.ok(r.crustAt(10,11,10));assert.equal(r.breakCrust(10,11,10),false);
 success=true;r.update(.5,{x:20,y:25,z:20},{day:1,timeMs:0});
 assert.equal(material,undefined);assert.equal(basins.total(),2);
 success=false;
 for(let i=0;i<20&&r.cells.get('10,10,10.5').temperature>=100;i++)r.update(.5,{x:20,y:25,z:20},{day:1,timeMs:0});
 assert.ok(r.cells.get('10,10,10.5').temperature<100);
 r.update(.5,{x:20,y:25,z:20},{day:1,timeMs:0});
 assert.equal(basins.total(),2);assert.equal(r.ledger.solidified,0);assert.ok(Math.abs(r.balanceError())<1e-9);
 success=true;r.update(.5,{x:20,y:25,z:20},{day:1,timeMs:0});
 assert.equal(material,60);assert.ok(Math.abs(basins.total()-1.85)<1e-9);
 assert.equal(r.ledger.solidified,1);assert.ok(Math.abs(r.balanceError())<1e-9);
 assert.ok(Math.abs(basins.total()-basins.ledger.initial+basins.ledger.exchangeOut)<1e-9);
});

test('deep falls cross a chunk boundary and keep their finite supply while the receiving chunk is unloaded',()=>{
 const {world,chunk,edits,r}=fixture();
 const receiver={...chunk,position:{x:32,z:0},hydrologyGround:new Float32Array(1024).fill(1.5),naturalWaterGround:new Float32Array(1024).fill(1.5)};
 world.getChunk=(cx,cz)=>cz===0?(cx===0?chunk:cx===1?receiver:null):null;
 world.chunkIndex.set('1,0',receiver);
 const original=world.getBlockId;world.getBlockId=(x,y,z)=>x===32&&z===10?(y<=1?19:y<14?0:19):original(x,y,z);
 for(const [x,z] of [[30,10],[31,9],[31,11]])wall(edits,x,z);
 r.add(31,10,10.5,2);r.ledger.initial=2;
 r.update(.5,{x:31,y:25,z:10},{day:1,timeMs:0});
 const first=volume(r,32,10,1.5);assert.ok(first>0);
 receiver.loaded=false;
 r.update(.5,{x:31,y:25,z:10},{day:1,timeMs:0});
 assert.ok(volume(r,32,10,1.5)>first);assert.ok(Math.abs(r.balanceError())<1e-9);
 assert.ok(r.cells.get('32,10,1.5').fallTop>10.5);
});

test('hot basal layer becomes one standard rock voxel while liquid remains above, without creating mass',()=>{
 const {world,r,edits}=fixture();isolate(edits);r.hotChamber=()=>false;
 world.addBlock=(x,y,z,id)=>{if(r.crustAt(x,y,z)&&!r.isSolidifyingAt(x,y,z))return false;if(world.getBlockId(x,y,z)!==0)return false;edits.set([x,y,z].join(','),id);return true;};
 world.replaceBlock=(x,y,z,id)=>{edits.set([x,y,z].join(','),id);return true;};
 r.add(10,10,10.5,2,5,1100);r.ledger.initial=2;r.cells.get('10,10,10.5').baseT=650;
 r.update(.5,{x:20,y:25,z:20},{day:1,timeMs:0});
 assert.equal(world.getBlockId(10,11,10),61);assert.ok(r.rockTemperatureAt(10,11,10)>=100);
 assert.equal(volume(r,10,10,11.5),1);assert.ok(r.cells.get('10,10,11.5').temperature>700);assert.ok(Math.abs(r.balanceError())<1e-9);
 r.cells.clear();r.rockHeat.clear();r.rockHeat.set('10,11,10',{x:10,y:11,z:10,temperature:99,formed:true});
 r.updateRockHeat(.5,{});assert.equal(world.getBlockId(10,11,10),19);assert.equal(r.rockTemperatureAt(10,11,10),0);
});
