import test from 'node:test';
import assert from 'node:assert/strict';
import {RegionalLavaTerrain,validateLavaTerrain,LAVA_TERRAIN_LIMIT} from '../scripts/regionalLavaTerrain.js';
import {RegionalLavaRuntime,validateLavaMemory} from '../scripts/regionalLavaRuntime.js';
import {regionalVolcanoAt,eruptionOutputBetween,eruptionPhase} from '../scripts/regionalVolcanism.js';
import {volcanoSite} from '../scripts/regionalRelief.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
const profile=validateRegionProfile({...makeRegionProfile('custom',2397,[{id:'volcanic',weight:100}]),hydrologyVersion:1,processVersion:2});
function activeSite(){for(let x=0;x<5;x++)for(let z=0;z<5;z++){const s=volcanoSite(x*224,z*224,2397),v=regionalVolcanoAt(profile,2397,s.x,s.z);if(v?.state==='active')return v;}throw Error('no active site');}
const clock=t=>({day:Math.floor(t/1200)+1,timeMs:(t%1200)*1000});
test('eruption volume integrates the saved calendar independently of scheduler step and cycle wraps',()=>{
 const site=activeSite(),a=100,b=26000,once=eruptionOutputBetween(site,a,b);let partitioned=0;
 for(let t=a;t<b;t+=7.3)partitioned+=eruptionOutputBetween(site,t,Math.min(b,t+7.3));
 assert.ok(once>100);let numerical=0;for(let t=a;t<b;t++)numerical+=eruptionPhase(site,clock(t+.5)).output;
 assert.ok(Math.abs(once-numerical)<.01);assert.ok(Math.abs(once-partitioned)<1e-7);assert.equal(eruptionOutputBetween({...site,state:'extinct'},a,b),0);
 assert.equal(eruptionOutputBetween(site,b,a),0);
});
test('a remembered unloaded fissure produces from a finite reserve and buffers blocked output',()=>{
 const site=activeSite(),id=Math.round(site.x)+','+Math.round(site.z),angle=site.activity*2*Math.PI,x=Math.round(site.x+Math.cos(angle)*site.radius*.36),z=Math.round(site.z+Math.sin(angle)*site.radius*.36);
 const world={type:'classic',regions:profile,params:{seed:2397},hybridProtectedSet:new Set(),getChunk:()=>null};
 const r=new RegionalLavaRuntime({world,onChange(){}});r.sources.set(id,{remaining:256,pending:0,lastTime:0});
 // Source geometry was observed earlier. No terrain objects are present.
 r.terrain.observe(x,z,10.5,5,10.5,10.5,19,false);
 r.supply({x:10000,z:10000},clock(26000),.5);
 const source=r.sources.get(id);assert.equal(source.remaining,0);assert.ok(source.pending>0);assert.ok(r.cells.size>0);
 assert.ok(Math.abs(r.total()-256)<1e-8);assert.ok(Math.abs(r.balanceError())<1e-8);
 const memory={regionalLavaSources:[[Math.round(site.x),Math.round(site.z),source.remaining,source.pending,source.lastTime]]};assert.deepEqual(validateLavaMemory(JSON.parse(JSON.stringify(memory))),memory);
 const supplied=r.ledger.supplied;r.supply({x:10000,z:10000},clock(26000),.5);assert.equal(r.ledger.supplied,supplied);assert.ok(Math.abs(r.total()-256)<1e-8);
});
test('unknown unloaded fissures are never invented; cached closed and wet columns stay sealed',()=>{
 const world={type:'classic',regions:profile,params:{seed:2397},getChunk:()=>null,hybridProtectedSet:new Set()};
 const r=new RegionalLavaRuntime({world,onChange(){}}),site=activeSite();r.supply({x:site.x,z:site.z},clock(26000),.5);assert.equal(r.sources.size,0);assert.equal(r.total(),0);
 const t=new RegionalLavaTerrain();t.observe(1,1,10.5,0,10.5,10.5,19,false);t.observe(2,1,10.5,5,10.5,10.5,19,true);r.terrain=t;
 assert.equal(r.column(1,1),null);assert.equal(r.column(2,1,true),null);
 assert.throws(()=>validateLavaTerrain([[1,1,10.5,6,10.5,10.5,19,false]]));assert.throws(()=>validateLavaTerrain([[1,1,10.5,5,10.5,10.5,19,'false']]));
 assert.throws(()=>validateLavaMemory({regionalLavaSources:[[0,0,200,100,0]]}));
});
test('geometry memory is bounded and invalidation removes every vertical layer at the edited column',()=>{
 const t=new RegionalLavaTerrain();for(let i=0;i<LAVA_TERRAIN_LIMIT;i++)t.observe(i,0,10.5,5,10.5,10.5,19,false);
 assert.equal(t.observe(-1,0,10.5,5,10.5,10.5,19,false),false);assert.equal(t.rows.size,LAVA_TERRAIN_LIMIT);assert.equal(t.limitHits,1);
 t.invalidate(0,0);assert.equal(t.read(0,0),null);assert.equal(t.rows.size,LAVA_TERRAIN_LIMIT-1);
 const rows=t.snapshot();assert.equal(validateLavaTerrain(rows).length,rows.length);
});
test('many unloaded water inlets warm fairly within the sampling budget',async()=>{
 const {BasinHydrology}=await import('../scripts/basinHydrology.js');
 const p=validateRegionProfile({...makeRegionProfile('custom',42,[{id:'temperate',weight:100}]),hydrologyVersion:1,processVersion:2});
 const world={type:'classic',regions:p,terrainVersion:6,params:{biomes:{}},chunkSize:{width:32,height:80},dataStore:{get:()=>undefined},getChunk:()=>null,getBlockId:()=>0};
 const b=new BasinHydrology({world,onChange(){}});let samples=0;
 b.boundaryTerrain={nearbyCache:new Map(),sample(){samples++;return {stableWater:true,waterKind:'river',height:10,waterY:11.25,flowX:6,flowZ:0};}};
 const nodes=Array.from({length:12},(_,i)=>({x:100+i*32,z:100,bottom:10.5,roof:79.5}));
 const verified=new Set();
 for(let tick=0;tick<5;tick++){
  const before=samples;b.updateSources();for(const n of nodes)if(b.remoteInlet(n,-1,0,11.5)>10.5)verified.add(n.x);
  assert.ok(samples-before<=4);
 }
 assert.equal(verified.size,12);assert.equal(b.remoteRequests.size,0);
 const n=nodes[0];b.restored.set((n.x-1)+','+n.z,[{bottom:10.5,volume:1}]);assert.equal(b.remoteInlet(n,-1,0,11.5),null);
});
