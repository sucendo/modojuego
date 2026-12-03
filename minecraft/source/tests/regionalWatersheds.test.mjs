import test from 'node:test';
import assert from 'node:assert/strict';
import {RegionalDrainage,DRAINAGE_GRID} from '../scripts/regionalDrainage.js';
import {RegionalWaterBalance,validateRegionalWater} from '../scripts/regionalWaterBalance.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
import {stepBasinWater} from '../scripts/basinHydrology.js';
const profile=()=>validateRegionProfile({...makeRegionProfile('custom',42,[{id:'temperate',weight:100}]),hydrologyVersion:1,processVersion:3,watershedVersion:1});
function fixture(height=(x,z)=>30-x*.02+Math.abs(z-12)*.01){
 const world={type:'classic',regions:profile(),params:{seed:42,terrain:{waterOffset:4}},weatherEnabled:true};
 const runtime=new RegionalWaterBalance(world);const net=new RegionalDrainage(height,4,42);runtime.net=()=>net;return {world,runtime,net};
}
test('drainage strictly descends and tributaries share their outlet independently of query order',()=>{
 const height=(x,z)=>20-x*.05+Math.abs(z-12)*.03,net=new RegionalDrainage(height,4,42);
 let confluences=0;
 for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){
  const n=net.node(x,z),seen=new Set();let c=n;
  for(let i=0;i<100&&c;i++){assert.ok(!seen.has(c.id));seen.add(c.id);const d=net.outlet(c);if(d)assert.ok(d.height<=c.height);c=d;}
  if(net.incoming(n).length>1)confluences++;
 }
 assert.ok(confluences>0);
 const a=net.sample(144,12,height(144,12));net.nodes.clear();net.areas.clear();net.sample(-300,350,height(-300,350));assert.deepEqual(net.sample(144,12,height(144,12)),a);
});
test('closed lakes retain a coherent elevation and sea outlets are explicit',()=>{
 const net=new RegionalDrainage((x,z)=>10+Math.hypot(x-252,z-252)*.1,4,42),center=net.node(10,10);
 assert.equal(net.outlet(center),null);assert.ok(net.area(center)>=6);
 const lake=net.sample(252,252,10);assert.equal(lake.kind,'lake');assert.equal(lake.flowX,0);
 const sea=new RegionalDrainage(()=>3,4,42);assert.equal(sea.outlet(sea.node(0,0)),null);
});
test('rain, snow, melt, infiltration, evaporation and connected aquifers conserve admitted volume',()=>{
 const {runtime:r}=fixture(),a=r.ensure(12,12),b=r.ensure(36,12);assert.ok(a&&b);
 const initial=r.total();
 for(let i=0;i<100;i++){r.advance(a,.5,{rain:.6,snow:.2,temperature:i<40?-5:15});r.advance(b,.5,{rain:.2,temperature:18});r.route(a,.5);}
 assert.ok(r.ledger.rain>0&&r.ledger.snowfall>0&&r.ledger.evaporated>0);assert.ok(a.snow>=0&&a.soil>=0&&a.aquifer>=0);assert.ok(Math.abs(r.balanceError())<1e-8);
 assert.ok(r.total()>initial);assert.ok(b.aquifer>0);
});
test('finite local sources debit regional surface storage; infiltration credits the same budget',()=>{
 const {runtime:r}=fixture(),c=r.ensure(12,12);c.surface=1;r.ledger.returned+=1;
 const node={x:12,z:12,bottom:10.5,roof:20.5,volume:0,sourceRate:100,sourceHead:20,kind:'river',outdoor:true,permeability:.001};
 const result=stepBasinWater(new Map([['12,12,10.5',node]]),1,{sourceSupply:(n,q)=>r.withdraw(n.x,n.z,q),infiltrationSink:(n,q)=>r.returnGround(n.x,n.z,q),infiltration:1});
 assert.ok(result.supplied<=1);assert.ok(Math.abs(node.volume+result.infiltrated-result.supplied)<1e-9);assert.ok(Math.abs(r.balanceError())<1e-9);
 assert.equal(r.withdraw(12,12,100),0);
});
test('regional state and ledger roundtrip; tampered balances and duplicate districts are rejected',()=>{
 const {runtime:r}=fixture();const c=r.ensure(12,12);r.advance(c,8,{rain:1,temperature:12});
 const raw=JSON.parse(JSON.stringify(r.snapshot())),valid=validateRegionalWater(raw),copy=fixture().runtime;copy.restore(valid);
 assert.deepEqual(copy.snapshot(),raw);assert.ok(Math.abs(copy.balanceError())<1e-9);
 assert.throws(()=>validateRegionalWater({...raw,cells:[...raw.cells,raw.cells[0]]}));
 const bad=structuredClone(raw);bad.cells[0][2]+=1;assert.throws(()=>validateRegionalWater(bad));
});
test('dry intervals, ocean discharge and unknown capacity never create water',()=>{
 const {runtime:r}=fixture(()=>3),c=r.ensure(12,12);r.advance(c,1,{rain:1,temperature:10});assert.equal(r.total(),0);assert.ok(r.ledger.ocean>0);assert.ok(Math.abs(r.balanceError())<1e-9);
 const dry=fixture().runtime,d=dry.ensure(12,12),before=dry.total();for(let i=0;i<10;i++)dry.advance(d,1,{temperature:30});assert.ok(dry.total()<=before+1e-9);assert.ok(Math.abs(dry.balanceError())<1e-9);
});
test('porous cave roofs admit only debited groundwater; a construction seal stops the spring',async()=>{
 const {WaterEnvironment}=await import('../scripts/waterEnvironment.js');
 const {runtime:r,world}=fixture(),chunk={loaded:true,position:{x:0,z:0},waterColumns:Array(1024).fill(null),hydrologyGround:new Float32Array(1024).fill(10.5)};
 world.chunkSize={width:32,height:80};world.getChunk=()=>chunk;let sealed=false;world.getBlockId=(x,y,z)=>y>=5&&y<=10?(sealed?16:2):0;
 world.hydrology={regionalWater:r,basins:{ownsColumn:()=>false}};
 const env=new WaterEnvironment(world),c={x:12,z:12,bottom:.5,roof:4.5,natural:0,drain:0},column={x:12,z:12,chunk,top:10,cavities:[c]};
 env.columns.set('12,12',column);env.water.set('12,12,0.5',0);r.ensure(12,12);const before=r.total();
 env.step(1);assert.ok(r.ledger.groundOut>0);assert.ok(Math.abs(r.balanceError())<1e-9);assert.ok(env.water.get('12,12,0.5')>0);
 assert.ok(Math.abs(r.total()+env.water.get('12,12,0.5')+env.ledger.drainage-before)<1e-8);
 sealed=true;const out=r.ledger.groundOut;env.step(1);assert.equal(r.ledger.groundOut,out);
});
test('routing and climate work remain bounded as the active regional graph expands',()=>{
 const {runtime:r}=fixture();for(let x=0;x<8;x++)for(let z=0;z<8;z++)r.ensure(x*24+12,z*24+12);
 const count=r.cells.size;r.update(1,{x:200,z:200},{day:1,timeMs:400000});assert.ok(r.lastWork<=32);assert.ok(r.cells.size<=count+2);assert.ok(Math.abs(r.balanceError())<1e-8);
});
test('closed lakes spill only once storage exceeds the sill, retaining any blocked excess',()=>{
 const {runtime:r,net}=fixture((x,z)=>Math.abs(x-12)<1&&Math.abs(z-12)<1?10:12),lake=r.ensure(12,12);
 const receivers=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,z])=>{const n=net.node(x,z);return r.ensure(n.x,n.z);});lake.surface=100;r.ledger.returned+=100;const stored=()=>receivers.reduce((v,c)=>v+c.surface,0),old=stored();r.route(lake,1);assert.equal(stored(),old);
 lake.surface=576*4;r.ledger.returned+=576*4-100;r.route(lake,1);assert.ok(stored()>old);assert.ok(Math.abs(r.balanceError())<1e-8);
});
test('long wet and dry sequences preserve ledger and a loadable bounded snapshot',()=>{
 const {runtime:r}=fixture(),a=r.ensure(252,252),b=r.ensure(276,252);
 for(let i=0;i<1000;i++){const w=i<700?{rain:1,snow:.2,temperature:12}:{temperature:32};r.advance(a,8,w);r.advance(b,8,w);r.route(a,1);}
 assert.ok(a.pending>=0&&a.surface<=576*4);assert.ok(Math.abs(r.balanceError())<1e-6);
 assert.doesNotThrow(()=>validateRegionalWater(JSON.parse(JSON.stringify(r.snapshot()))));
});
