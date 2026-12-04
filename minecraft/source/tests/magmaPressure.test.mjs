import {volcanicStress,relieveVolcanicStress,validateVolcanicCycles} from '../scripts/volcanicCycle.js';
import {advanceMagmaTransit,admitMagmaTransit,exchangeMagmaHeat,transitVolume} from '../scripts/magmaTransit.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {magmaPressure,magmaRecharge,magmaDischarge,chamberState} from '../scripts/magmaPressure.js';
import {RegionalLavaRuntime,validateLavaMemory} from '../scripts/regionalLavaRuntime.js';
const args={volume:4,capacity:5,activity:.9,head:96,requiredHead:25,free:2,elapsed:2,eruptionIntegral:2};
test('empty chambers cannot erupt; pressure falls as the chamber is drained',()=>{
 assert.equal(magmaPressure(0,5,1),0);
 assert.ok(magmaDischarge(args)>0);
 assert.equal(magmaDischarge({...args,volume:.1}),0);
 assert.equal(magmaDischarge({...args,free:0}),0);
 assert.equal(magmaDischarge({...args,eruptionIntegral:0}),0);
});
test('deep recharge is bounded by the reserve, free space and elapsed time',()=>{
 const r=magmaRecharge(1,.5,5,1000);assert.equal(r.volume,1.5);assert.equal(r.deep,1);
 assert.equal(magmaRecharge(100,0,0,1000).volume,0);
 assert.ok(magmaRecharge(100,0,5,1).volume<.04);
});
function fixture(){
 const blocks=new Map(),initial=new Map([[330,{bottom:7.5,top:10.5,kind:'lava'}]]);
 const chunk={loaded:true,position:{x:0,z:0},regionalLavaRuntimeOwned:true,magmaticInitialColumns:initial,hydrologyGround:new Float32Array(1024).fill(30.5),naturalWaterGround:new Float32Array(1024).fill(30.5),waterColumns:Array(1024).fill(null)};
 const world={type:'classic',regions:{volcanoVersion:1,regions:[{id:'volcanic',weight:100}]},params:{seed:42},chunkSize:{width:32,height:80},hybridProtectedSet:new Set(),getChunk:(x,z)=>x===0&&z===0?chunk:null,
 getBlockId(x,y,z){return blocks.get([x,y,z].join(','))??(x===10&&z===10?(y<=7||y===29||y===30?19:0):(y<=30?19:0));},
 dataStore:{get:()=>undefined},removeBlock(x,y,z){blocks.set([x,y,z].join(','),0);return true;}};
 const engine={world,onChange(){},environment:{takeSurface:()=>0}},r=new RegionalLavaRuntime(engine);
 return {r,world,chunk,blocks,site:{x:10,z:10,radius:80,state:'active',activity:0}};
}
test('real shaft opens only natural cap and finds a supported outlet',()=>{
 const {r,world,site,blocks}=fixture(),port=r.chamberPort(site);assert.ok(port);
 assert.equal(r.pressureOutlet(site,port,{x:20,y:40,z:20},false),null);
 const outlet=r.pressureOutlet(site,port,{x:20,y:40,z:20},true);assert.ok(outlet);
 assert.equal(world.getBlockId(10,30,10),0);assert.equal(outlet.bottom,30.5);
 blocks.set('10,18,10',19);assert.equal(r.pressureOutlet(site,port,{x:20,y:40,z:20},true),null);
});
test('player-built cap is never removed',()=>{
 const {r,world,site}=fixture();world.dataStore.get=(cx,cz,x,y,z)=>y===30?19:undefined;
 const port=r.chamberPort(site);assert.equal(r.pressureOutlet(site,port,{x:20,y:40,z:20},true),null);
 assert.equal(world.getBlockId(10,30,10),19);
});
test('connected reserve is debited through the real chamber; blocked outlet retains volume',()=>{
 const {r,site,blocks}=fixture();r.add(10,10,7.5,4);r.ledger.initial=4;
 const clock={day:7,timeMs:420000},now=(clock.day-1)*1200+clock.timeMs/1000,id='10,10';
 // active cycle t=.79375, pressure near its maximum
 r.connectedSupply(id,site,undefined,{x:20,y:40,z:20},clock,now,1);
 const s=r.sources.get(id);assert.ok(s.connected);assert.ok(s.admitted>0);assert.equal(s.outflow,0);assert.ok(r.transitSnapshot().length);assert.equal(r.cells.get('11,10,30.5')?.volume??0,0);assert.ok(r.cells.get('10,10,7.5').volume<4.035);
 assert.ok(Math.abs(r.balanceError())<1e-8);
 blocks.set('10,18,10',19);const prior=r.total(),generated=r.ledger.deepGenerated,out=r.cells.get('11,10,30.5')?.volume??0;
 r.connectedSupply(id,site,s,{x:20,y:40,z:20},{day:7,timeMs:421000},now+1,1);
 assert.equal(s.blocked,true);assert.equal(s.outflow,0);assert.equal(r.cells.get('11,10,30.5')?.volume??0,out);assert.ok(Math.abs(r.total()-prior-(r.ledger.deepGenerated-generated))<1e-8);assert.ok(Math.abs(r.balanceError())<1e-8);
});
test('connected source memory roundtrips and rejects unknown marker',()=>{
 const memory={regionalLavaSources:[[10,10,250,1,100,1]]};
 assert.deepEqual(validateLavaMemory(JSON.parse(JSON.stringify(memory))),memory);
 assert.throws(()=>validateLavaMemory({regionalLavaSources:[[10,10,250,1,100,2]]}));
 assert.deepEqual(validateLavaMemory({regionalLavaSources:[[10,10,200,5,100]]}),{regionalLavaSources:[[10,10,200,5,100]]});
});

test('insufficient pressure never removes natural cap',()=>{
 const {r,world,site}=fixture(),port=r.chamberPort(site);
 assert.equal(r.pressureOutlet(site,port,{x:20,y:40,z:20},true,10),null);
 assert.equal(world.getBlockId(10,30,10),19);
});
test('a physically opened lateral fissure can discharge when central shaft is blocked',()=>{
 const {r,world,site,blocks}=fixture(),port=r.chamberPort(site);
 blocks.set('10,18,10',19);
 for(let x=11;x<=14;x++)blocks.set(x+',10,10',0);
 for(let y=10;y<=31;y++)blocks.set('14,'+y+',10',0);
 const outlet=r.pressureOutlet(site,port,{x:20,y:40,z:20},true,96);
 assert.ok(outlet);assert.equal(outlet.shaftX,14);
 blocks.set('12,10,10',19);assert.equal(r.pressureOutlet(site,port,{x:20,y:40,z:20},true,96),null);
});
test('existing independent reserve migrates once without resetting the drained chamber',()=>{
 const {r,site}=fixture(),id='10,10',source={remaining:17,pending:3,lastTime:0};r.sources.set(id,source);r.ledger.initial=3;
 const clock={day:1,timeMs:1000};r.connectedSupply(id,site,source,{x:20,y:40,z:20},clock,1,1);
 assert.ok(source.connected);assert.ok(Math.abs(r.total()-20-r.ledger.deepGenerated)<1e-8);assert.ok(Math.abs(r.balanceError())<1e-8);
 const initial=r.ledger.initial;r.connectedSupply(id,site,source,{x:20,y:40,z:20},clock,1,1);
 assert.equal(r.ledger.initial,initial);assert.ok(Math.abs(r.balanceError())<1e-8);
});

test('empty connected reservoir renews its deep magma without inventing cell mass',()=>{
 const {r,site}=fixture(),source={remaining:0,pending:0,lastTime:0,connected:true};
 r.sources.set('10,10',source);
 r.connectedSupply('10,10',site,source,{x:20,y:40,z:20},{day:1,timeMs:100000},100,1);
 assert.ok(r.total()>0);assert.ok(r.ledger.deepGenerated>0);assert.ok(Math.abs(r.balanceError())<1e-8);
});

test('magma transit saves exact mass and cannot reach crater in its first step',()=>{
 const {r,site}=fixture(),clock={day:7,timeMs:420000},now=7620;
 r.add(10,10,7.5,4);r.ledger.initial=4;
 r.connectedSupply('10,10',site,undefined,{x:20,y:40,z:20},clock,now,1);
 const rows=r.transitSnapshot();assert.ok(rows.length===1);assert.ok(rows[0][3].length>5);
 const copy=fixture().r;copy.restoreTransit(validateLavaMemory({regionalMagmaTransit:rows}).regionalMagmaTransit);
 assert.deepEqual(copy.transitSnapshot(),rows);assert.ok(Math.abs(copy.balanceError())<1e-9);
 assert.throws(()=>validateLavaMemory({regionalMagmaTransit:[[10,10,[10,20,10],[[10,18,10,2,1000]]]]}));
});

test('finite transport advances only one segment and parks at obstructions or insufficient lift',()=>{
 const route={outlet:{x:1,y:4,z:0},segments:[{x:0,y:2,z:0,volume:1,temperature:1200},{x:0,y:3,z:0,volume:0,temperature:1200},{x:0,y:4,z:0,volume:0,temperature:1200}]};
 let delivered=0;const options={open:()=>true,capacity:()=>1,deliver:(_,a)=>{delivered+=a;return a;},mix:(a,av,b,bv)=>(a*av+b*bv)/(av+bv),cool:s=>s.temperature,mobility:()=>1,dt:1};
 advanceMagmaTransit(route,options);assert.equal(route.segments[2].volume,0);assert.equal(delivered,0);assert.ok(route.segments[1].volume>0);
 const before=transitVolume(route);advanceMagmaTransit(route,{...options,open:(_,y)=>y!==3});assert.equal(transitVolume(route),before);assert.equal(delivered,0);
 advanceMagmaTransit(route,{...options,canMove:()=>false});assert.equal(route.segments[2].volume,0);
 route.segments[1].temperature=650;advanceMagmaTransit(route,options);assert.equal(route.segments[2].volume,0);assert.ok(Math.abs(transitVolume(route)+delivered-1)<1e-9);
});
test('frozen conduit plug is not extractable until cold; extraction debits only its own mass',()=>{
 const {r}=fixture();const rows=[[10,10,[10,20,10],[[10,19,10,.5,650]]]];
 r.restoreTransit(validateLavaMemory({regionalMagmaTransit:rows}).regionalMagmaTransit);assert.ok(r.crustAt(10,19,10)?.transit);assert.equal(r.breakCrust(10,19,10),false);
 r.transitIndex.get('10,19,10').temperature=80;assert.ok(r.breakCrust(10,19,10));assert.equal(r.total(),0);assert.ok(Math.abs(r.balanceError())<1e-9);
});

test('verified conduit keeps evolving across unloaded chunks; cached obstruction is respected',()=>{
 const {r,site,chunk,blocks}=fixture(),id='10,10',clock={day:7,timeMs:420000},now=7620;
 r.add(10,10,7.5,4);r.ledger.initial=4;
 r.connectedSupply(id,site,undefined,{x:20,y:40,z:20},clock,now,1);
 const source=r.sources.get(id),route=r.transit.get(id);assert.ok(route.prefix.length);const first=route.segments[0],second=route.segments[1];assert.ok(first.volume>0);assert.equal(second.volume,0);
 chunk.loaded=false;r.connectedSupply(id,site,source,{x:500,y:40,z:500},{day:7,timeMs:421000},now+1,1);
 assert.ok(second.volume>0);assert.ok(Math.abs(r.balanceError())<1e-8);
 chunk.loaded=true;blocks.set('10,18,10',19);r.onBlockEdit(10,18,10);assert.ok(route.closed.has('10,18,10'));
 const saved=validateLavaMemory({regionalMagmaTransit:r.transitSnapshot(),regionalMagmaPorts:[[10,10,source.portBottom]]});
 const copy=fixture().r;copy.restoreTransit(saved.regionalMagmaTransit);assert.ok(copy.transit.get(id).closed.has('10,18,10'));
 const before=route.segments.map(s=>s.volume);chunk.loaded=false;r.connectedSupply(id,site,source,{x:500,y:40,z:500},{day:7,timeMs:422000},now+2,1);
 assert.deepEqual(route.segments.map(s=>s.volume),before);assert.equal(source.outflow,0);assert.equal(source.blocked,true);assert.ok(Math.abs(r.balanceError())<1e-8);
});

test('chamber volume, capacity and heat derive from actual connected liquid spans',()=>{
 const s=chamberState([{capacity:5,volume:4,temperature:1200},{capacity:3,volume:2,temperature:600}]);
 assert.equal(s.capacity,8);assert.equal(s.volume,6);assert.equal(s.molten,4);assert.equal(s.temperature,1000);assert.equal(s.fill,.75);
 const {r,site,chunk,blocks}=fixture();const port=r.chamberPort(site);
 chunk.magmaticInitialColumns.set(331,{bottom:7.5,top:9.5,kind:'lava'});
 for(let y=8;y<=12;y++)blocks.set('11,'+y+',10',0);
 r.add(10,10,7.5,4);r.add(11,10,7.5,2,5,900);
 const actual=r.chamberStateAt(port);assert.equal(actual.volume,6);assert.equal(actual.capacity,10);assert.equal(actual.temperature,1100);
});
test('a cold or obstructed verified path never invents remote magma after reload',()=>{
 const {r,site}=fixture(),clock={day:7,timeMs:420000};r.add(10,10,7.5,4);r.ledger.initial=4;
 r.connectedSupply('10,10',site,undefined,{x:20,y:40,z:20},clock,7620,1);
 const rows=r.transitSnapshot();const copy=fixture();copy.r.restoreTransit(validateLavaMemory({regionalMagmaTransit:rows}).regionalMagmaTransit);copy.chunk.loaded=false;
 const route=copy.r.transit.get('10,10'),before=copy.r.total();copy.r.advanceTransit('10,10',route,1,0);
 assert.equal(copy.r.total(),before);assert.equal(copy.r.balanceError(),0);
});

test('verified route delivers finite magma into the crater even when the chunk is unloaded',()=>{
 const {r,site,chunk}=fixture(),clock={day:7,timeMs:420000};r.add(10,10,7.5,4);r.ledger.initial=4;
 r.connectedSupply('10,10',site,undefined,{x:20,y:40,z:20},clock,7620,1);
 const route=r.transit.get('10,10'),initial=transitVolume(route),total=r.total();assert.ok(initial>0);
 chunk.loaded=false;
 for(let i=0;i<route.segments.length+20&&transitVolume(route)>0;i++)r.advanceTransit('10,10',route,1,100);
 assert.ok(transitVolume(route)<1e-8);const outlet=r.cells.get('11,10,30.5');assert.ok(outlet);assert.ok(Math.abs(outlet.volume-initial)<1e-8);
 assert.ok(Math.abs(r.total()-total)<1e-8);assert.ok(Math.abs(r.balanceError())<1e-8);
});

test('blocked hot chamber builds persistent gas pressure, actual discharge relieves it',()=>{
 const args={state:'active',phase:{stage:'pressure',pressure:.9},fill:1,molten:5,temperature:1200,elapsed:900,blocked:true};
 const s=volcanicStress(null,args);assert.ok(s.gas>=.88);assert.equal(s.stage,'blocked');assert.equal(s.eruptions,1);
 const drained=relieveVolcanicStress(s,4,5);assert.ok(drained.gas<s.gas);
 assert.equal(volcanicStress(s,{...args,state:'extinct'}).gas,0);
 const cold=volcanicStress(null,{...args,molten:0,temperature:600});assert.equal(cold.gas,0);assert.equal(cold.stage,'cooling');
 const {r}=fixture();r.cycles.set('10,10',s);const rows=r.cycleSnapshot();const copy=fixture().r;copy.restoreCycles(validateLavaMemory({regionalVolcanicCycles:rows}).regionalVolcanicCycles);assert.deepEqual(copy.cycleSnapshot(),rows);
 assert.deepEqual(validateVolcanicCycles([[10,10,2,'blocked',1,0,0]]),[]);
});
test('natural fracture opens only verified intrusion and never a player edit or unknown chunk',()=>{
 const {r,world,site,blocks,chunk}=fixture(),port=r.chamberPort(site);const stress={gas:1,pressure:1,cooldown:0};
 // The wall between the shaft and an already open lateral gallery.
 blocks.set('12,12,10',0);world.dataStore.get=(cx,cz,x,y,z)=>x===11&&y===12&&z===10?19:undefined;
 assert.equal(r.fractureNaturalRoute(site,port,null,{x:20,y:40,z:20},stress),false);assert.equal(world.getBlockId(11,12,10),19);
 world.dataStore.get=()=>undefined;
 assert.equal(r.fractureNaturalRoute(site,port,null,{x:20,y:40,z:20},stress),true);assert.equal(world.getBlockId(11,12,10),0);
 chunk.loaded=false;assert.equal(r.fractureNaturalRoute(site,port,null,{x:20,y:40,z:20},stress),false);
});

test('hot magma transfers heat to a frozen plug without increasing total energy or mass',()=>{
 const hot={volume:1,temperature:1200},plug={volume:.5,temperature:680};const energy=hot.volume*hot.temperature+plug.volume*plug.temperature;
 for(let i=0;i<10;i++)exchangeMagmaHeat(hot,plug,1);
 assert.ok(plug.temperature>700);assert.ok(hot.temperature<1200);assert.ok(Math.abs(hot.volume*hot.temperature+plug.volume*plug.temperature-energy)<1e-8);assert.equal(hot.volume+plug.volume,1.5);
});
