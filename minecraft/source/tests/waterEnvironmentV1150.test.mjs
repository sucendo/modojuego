import test from 'node:test';
import assert from 'node:assert/strict';
import {WaterEnvironment,stepCavities,permeability,waterAtPoint,ColumnWaterMap} from '../scripts/waterEnvironment.js';
import {stepPressureV1147} from '../scripts/pressureHydrologyV1147.js';
const sum=m=>[...m.values()].reduce((s,v)=>s+v,0);

test('connected cavities conserve water for 2000 steps, including a full tunnel and rising outlet',()=>{
  const nodes=new Map([
    ['0',{x:0,z:0,bottom:4.5,roof:10.5,drain:0}],
    ['1',{x:1,z:0,bottom:1.5,roof:5.5,drain:0}],
    ['2',{x:2,z:0,bottom:4.5,roof:10.5,drain:0}]
  ]);
  let volumes=new Map([['0',4],['1',4],['2',0]]);
  for(let i=0;i<2000;i++){
    const r=stepCavities(nodes,volumes);volumes=r.volumes;
    assert.ok(Math.abs(sum(volumes)-8)<1e-9);
    for(const [k,v] of volumes)assert.ok(v>=0&&v<=nodes.get(k).roof-nodes.get(k).bottom+1e-9);
  }
  assert.ok(volumes.get('2')>.5,'water rises on the far side of the flooded lower tunnel');
  assert.ok(Math.abs(volumes.get('0')-volumes.get('2'))<.02,'connected free surfaces reach equilibrium');
});

test('a rock layer between two water levels is a sealed boundary',()=>{
  const nodes=new Map([['a',{x:0,z:0,bottom:1.5,roof:3.5}],['b',{x:1,z:0,bottom:4.5,roof:8.5}]]);
  const before=new Map([['a',0],['b',2]]);
  assert.deepEqual(stepCavities(nodes,before).volumes,before);
  assert.equal(permeability(3),0);assert.equal(permeability(16),0);assert.equal(permeability(17),0);
  assert.ok(permeability(8)>permeability(2));
});

test('inactive and unloaded water does not disappear; deep drainage is accounted exactly',()=>{
  const nodes=new Map([['a',{x:0,z:0,bottom:1.5,roof:3.5,drain:.02}]]);
  const before=new Map([['a',1],['unloaded',7]]);
  const result=stepCavities(nodes,before);
  assert.equal(result.volumes.get('unloaded'),7);
  assert.ok(Math.abs(sum(result.volumes)+result.drained-8)<1e-12);
});

function worldFixture(){
  const solid=new Map();
  for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)for(let y=0;y<=12;y++)
    if(y<3||y>6)solid.set(`${x},${y},${z}`,y===12?10:2);
  const chunk={loaded:true,position:{x:0,z:0},waterColumns:Array(1024).fill(null),hydrologyGround:new Float32Array(1024).fill(12.5)};
  const world={params:{seed:7,terrain:{waterOffset:4}},type:'classic',terrainEpoch:1,
    chunkSize:{width:32,height:24},getChunk:(x,z)=>x===0&&z===0?chunk:null,
    getBlockId:(x,y,z)=>solid.get(`${x},${y},${z}`)||0,
    washSnowBlock(x,y,z){solid.set(`${x},${y},${z}`,1);}};
  return {world,chunk,solid};
}

test('real geometry admits several levels per column, restores volumes and does not reseed drained caves',()=>{
  const {world}=worldFixture(),m=new WaterEnvironment(world);
  const c=m.readColumn(0,0);assert.equal(c.cavities.length,1);
  assert.equal(c.cavities[0].bottom,2.5);assert.equal(c.cavities[0].roof,6.5);
  const k='0,0,2.5';m.water.set(k,0);m.invalidate(0,0);m.readColumn(0,0);
  assert.equal(m.water.get(k),0);
  const restored=new WaterEnvironment(world);restored.restore(m.snapshot());restored.readColumn(0,0);
  assert.equal(restored.water.get(k),0);
});

test('snow builds on exposed soil, running water washes the layer and snowy terrain',()=>{
  const {world,chunk}=worldFixture(),m=new WaterEnvironment(world);
  let c=m.readColumn(0,0);
  m.updateSnow(c,{snow:1},8);assert.ok(m.snow.get('0,0').depth>0);
  chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
  m.updateSnow(c,{snow:1},8);
  assert.equal(m.snow.has('0,0'),false);assert.equal(world.getBlockId(0,12,0),1);
  chunk.waterColumns[0]=null;
  m.updateSnow(c,{snow:1},8);assert.ok(m.snow.has('0,0'),'snow can cover washed normal terrain again');
});

test('snow falls on the roof, not inside a subterranean room, and pauses with the game',()=>{
  const {world}=worldFixture(),m=new WaterEnvironment(world);
  m.update(1,{x:0,y:5,z:0},{snow:1},false);assert.equal(m.snow.size,0);
  const c=m.readColumn(0,0);m.updateSnow(c,{snow:1},8);
  assert.equal(m.snow.get('0,0').y,12);
});

test('vision tests actual water volume and solid ice rather than using global sea level',()=>{
  const {world,chunk}=worldFixture();world.hydrology={environment:new WaterEnvironment(world)};
  chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
  assert.equal(waterAtPoint(world,{x:0,y:13,z:0}).depth,.5);
  assert.equal(waterAtPoint(world,{x:0,y:14,z:0}),null);
  assert.equal(waterAtPoint(world,{x:1,y:13,z:0}),null);
  const m=world.hydrology.environment;m.readColumn(0,0);m.water.set('0,0,2.5',2);
  assert.equal(waterAtPoint(world,{x:0,y:3.5,z:0}).kind,'underground');
  assert.equal(waterAtPoint(world,{x:0,y:10,z:0}),null,'solid rock above the cave is not underwater');
});

test('pressure retains small volumes and accounts for all programmed drainage',()=>{
  const cells=new Map([['0,0',.0021],['1,0',.001]]);
  const sample=()=>({bed:.5,baseTop:.5,permeability:.01});
  const result=stepPressureV1147(cells,[],sample,.25,[],{deepDrainRate:.003,evaporationRate:.0001});
  assert.ok(Math.abs(sum(result.volumes)+result.removed-sum(cells))<1e-12);
});

test('several simultaneous dams share a bounded supply instead of multiplying river sources',()=>{
  const inlets=Array.from({length:10},(_,i)=>({damX:i*3,damZ:0,upstream:[{x:i*3+1,z:0}],rate:.85,headLimit:5}));
  const r=stepPressureV1147(new Map(),inlets,(x,z)=>z===0?{bed:.5,baseTop:1.5,dammed:x%3===0}:null);
  assert.ok(r.added<=.85*.25+1e-12);
  assert.ok(Math.abs(sum(r.volumes)+r.removed-r.added)<1e-10);
});

test('excavation alone does not create a new underground source',()=>{
  const {world}=worldFixture();
  world.dataStore={get(cx,cz,x,y,z){return x===0&&z===0&&y===3?0:undefined;}};
  const m=new WaterEnvironment(world),column=m.readColumn(0,0);
  assert.equal(column.cavities[0].natural,0);assert.equal(m.water.get('0,0,2.5'),0);
});

test('long run: bounded infiltration reaches a steady state and input leaves through explicit drainage',()=>{
  const {world,chunk}=worldFixture();
  chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
  const m=new WaterEnvironment(world);m.readColumn(0,0);
  for(let i=0;i<6000;i++)m.step(.25);
  const volume=sum(m.water),before=volume;
  assert.ok(Math.abs(m.balanceError())<1e-8);
  assert.ok(volume<2,'the whole four-block cavity does not fill');
  for(let i=0;i<1000;i++)m.step(.25);
  assert.ok(Math.abs(sum(m.water)-before)<.005,'inflow and outflow converge');
  chunk.waterColumns[0]=null;
  // Natural shallow channel remains; flood water recedes towards it.
  const natural=m.columns.get('0,0').cavities[0].natural;
  for(let i=0;i<6000;i++)m.step(.25);
  assert.ok(sum(m.water)<=natural+.002);
  assert.ok(Math.abs(m.balanceError())<1e-8);
});

test('surface flood water transferred into a cave is debited from its actual pressure reservoir',()=>{
  const {world,chunk}=worldFixture();
  const m=new WaterEnvironment(world);m.readColumn(0,0);
  chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
  world.hydrology={environment:m,pressureVolumes:new Map([['0,0',.1]]),
    flowCells:new Map(),pressureDirtyChunks:new Set()};
  const initial=sum(m.water)+.1;
  m.step(.25);
  assert.ok(world.hydrology.pressureVolumes.get('0,0')<.1);
  assert.ok(Math.abs(sum(m.water)+sum(world.hydrology.pressureVolumes)+m.ledger.drainage-initial)<1e-10);
  world.hydrology.pressureVolumes.clear();
  assert.equal(m.takeSurface({x:0,z:0,chunk,index:0},1),0,'a stale flood mesh cannot become an infinite source');
});


test('11.8.2: el índice de agua persiste tras simular y explorar otra columna',()=>{
  const {world}=worldFixture(),m=new WaterEnvironment(world);
  m.readColumn(0,0);const index=m.water;
  m.step(.25);assert.equal(m.water,index);assert.ok(m.water instanceof ColumnWaterMap);
  assert.doesNotThrow(()=>m.readColumn(1,0));
  m.water.set('1,0,2.5',.5);assert.ok(m.water.byColumn.get('1,0').has('1,0,2.5'));
});

test('11.8.2: el paso in situ conserva exactamente los volúmenes del paso puro',()=>{
  const nodes=new Map([['0,0,0',{x:0,z:0,bottom:0,roof:3,drain:.01}],['1,0,0',{x:1,z:0,bottom:0,roof:3,drain:0}]]);
  const input=new ColumnWaterMap([['0,0,0',2],['1,0,0',.1],['9,9,0',.7]]);
  const expected=stepCavities(nodes,input,.25).volumes;
  const actual=stepCavities(nodes,input,.25,1,true).volumes;
  assert.equal(actual,input);assert.deepEqual([...actual],[...expected]);assert.ok(input.byColumn.has('9,9'));
});

test('lava evaporation debits cave water at its own level and ignores stale surface water in a managed basin',()=>{
 const {world,chunk}=worldFixture(),m=new WaterEnvironment(world);world.hydrology={environment:m};
 m.readColumn(0,0);m.water.set('0,0,2.5',2);m.ledger.initial=2;m.ledger.inflow=0;m.ledger.displaced=0;m.ledger.drainage=0;
 assert.equal(m.lavaWaterAt(0,0,8,10),null);
 const source=m.lavaWaterAt(0,0,3,4);assert.equal(source.lavaDomain,'cave');
 assert.equal(m.takeLavaWater(source,.25),.25);assert.equal(m.water.get('0,0,2.5'),1.75);
 assert.ok(Math.abs(m.balanceError())<1e-9);
 assert.equal(m.takeLavaWater(source,5),1.75);assert.equal(m.takeLavaWater(source,1),0);
 chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
 world.hydrology.basins={ownsColumn:()=>true,columns:new Map([['0,0',{nodes:[{bottom:12.5,roof:20.5,volume:0,kind:'river'}]}]])};
 assert.equal(m.lavaWaterAt(0,0,12.5,14),null);
});
test('lava removes only available snow and preserves remaining snow history',()=>{
 const {world}=worldFixture(),m=new WaterEnvironment(world);
 m.snow.set('0,0',{x:0,z:0,y:12,depth:.1,ice:.03});
 assert.equal(m.meltLavaSnow(0,0,.04),.04);
 assert.ok(Math.abs(m.snow.get('0,0').depth-.06)<1e-9);
 assert.ok(Math.abs(m.meltLavaSnow(0,0,1)-.06)<1e-9);
 assert.equal(m.snow.has('0,0'),false);assert.equal(m.meltLavaSnow(0,0,1),0);
});

test('water temperature grows gradually beside a hot floor, independently of water above it',()=>{
 const {world,chunk,solid}=worldFixture(),m=new WaterEnvironment(world);
 const heat=new Map([['0,2,0',1000]]);
 world.hydrology={environment:m,regionalLava:{rockHeat:heat,rockTemperatureAt:(x,y,z)=>heat.get([x,y,z].join(','))??0}};
 chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
 const c=m.readColumn(0,0);m.water.set('0,0,2.5',2);
 const before=m.water.get('0,0,2.5');
 assert.equal(m.waterTemperatureAt(0,3,0),15);
 m.updateWaterTemperature(c,{temperature:15},1,1);
 const first=m.waterTemperatureAt(0,3,0);
 assert.ok(first>15&&first<100);
 for(let i=0;i<80;i++)m.updateWaterTemperature(c,{temperature:15},1,i%2);
 const hot=m.waterTemperatureAt(0,3,0);
 assert.ok(hot>first&&hot<=100);
 assert.equal(m.waterTemperatureAt(0,13,0),15);
 assert.equal(m.waterTemperatureAt(0,8,0),null);
 assert.equal(m.water.get('0,0,2.5'),before);
 const copy=new WaterEnvironment(world);copy.restore(JSON.parse(JSON.stringify(m.snapshot())));
 copy.readColumn(0,0);assert.equal(copy.waterTemperatureAt(0,3,0),hot);
 heat.clear();heat.set('0,1,0',1200); // behind the actual cold floor
 assert.equal(m.waterHeatSource(m.thermalSpans(0,0)[1]),0);
 m.updateWaterTemperature(c,{temperature:15},1,1);
 assert.ok(m.waterTemperatureAt(0,3,0)<hot);
 m.water.set('0,0,2.5',0);m.updateWaterTemperature(c,{temperature:15},1,1);
 assert.equal(m.waterTemperatureAt(0,3,0),null);assert.equal(m.waterHeat.size,0);
});
test('basin thermal spans use actual volumes rather than stale rendered water and remain parked when unloaded',()=>{
 const {world,chunk}=worldFixture(),m=new WaterEnvironment(world);
 const node={bottom:2.5,roof:6.5,volume:2,kind:'underground'};
 const heat=new Map([['0,2,0',1000]]);
 world.hydrology={environment:m,basins:{ownsColumn:()=>true,columns:new Map([['0,0',{nodes:[node]}]])},regionalLava:{rockHeat:heat,rockTemperatureAt:(x,y,z)=>heat.get([x,y,z].join(','))??0}};
 chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
 m.updateWaterTemperature({x:0,z:0},{temperature:15},8);
 assert.ok(m.waterTemperatureAt(0,3,0)>15);assert.equal(m.waterTemperatureAt(0,13,0),null);
 const old=m.waterHeat.snapshot();chunk.loaded=false;
 assert.equal(m.updateWaterTemperature({x:0,z:0},{temperature:15},8),false);
 assert.deepEqual(m.waterHeat.snapshot(),old);
 chunk.loaded=true;node.volume=0;
 m.updateWaterTemperature({x:0,z:0},{temperature:15},8);
 assert.equal(m.waterHeat.size,0);
});
test('water thermal memory dilutes additional cold volume, bounds records, and preserves optional metadata',async()=>{
 const {WaterThermalMemory,WATER_HEAT_LIMIT,validateWaterHeat,waterThermalStep}=await import('../scripts/waterThermal.js');
 const m=new WaterThermalMemory(),s={x:1,z:2,bottom:3.5,top:4.5,domain:'cave'};
 m.restore([[1,2,3.5,'cave',75,1]]);
 assert.equal(m.temperature({...s,top:5.5},15),45);
 assert.equal(m.temperature({...s,top:4},15),75);
 assert.ok(waterThermalStep(15,15,100,1,1)>waterThermalStep(15,15,100,4,1));
 assert.equal(waterThermalStep(100,15,100,1,1),100);
 for(let i=0;i<WATER_HEAT_LIMIT+5;i++)m.update({...s,x:i+10},15,100,8);
 assert.equal(m.size,WATER_HEAT_LIMIT);
 assert.equal(validateWaterHeat(m.snapshot()).length,WATER_HEAT_LIMIT);
 assert.deepEqual(validateWaterHeat([...m.snapshot(),[1,2,3.5,'cave',75,1]]),[]);
 m.retain(1,2,[]);assert.equal(m.size,WATER_HEAT_LIMIT-1);
});

test('parked basin columns preserve water heat until actual geometry is available',()=>{
 const {world}=worldFixture(),m=new WaterEnvironment(world);
 const columns=new Map();
 world.hydrology={environment:m,basins:{ownsColumn:()=>true,columns}};
 m.waterHeat.restore([[0,0,2.5,'basin',65,1]]);
 const old=m.waterHeat.snapshot();
 assert.equal(m.updateWaterTemperature({x:0,z:0},{temperature:15},8),false);
 assert.deepEqual(m.waterHeat.snapshot(),old);
 columns.set('0,0',{nodes:[{bottom:2.5,roof:6.5,volume:0,kind:'river'}]});
 m.updateWaterTemperature({x:0,z:0},{temperature:15},8);
 assert.equal(m.waterHeat.size,0);
});
test('a hot roof warms water only when the water touches its underside',()=>{
 const {world}=worldFixture(),m=new WaterEnvironment(world);
 world.hydrology={environment:m,regionalLava:{rockHeat:new Map([['0,7,0',1000]]),rockTemperatureAt:(x,y,z)=>x===0&&y===7&&z===0?1000:0}};
 const c=m.readColumn(0,0);m.water.set('0,0,2.5',3.2);
 assert.equal(m.waterHeatSource(m.thermalSpans(0,0)[0]),0);
 m.updateWaterTemperature(c,{temperature:15},8);
 assert.equal(m.waterTemperatureAt(0,3,0),15);
 m.water.set('0,0,2.5',4);
 assert.equal(m.waterHeatSource(m.thermalSpans(0,0)[0]),100);
});

test('thermal evaporation removes only finite hot water and debits the cavity ledger exactly',()=>{
 const {world}=worldFixture(),m=new WaterEnvironment(world),heat=new Map([['0,2,0',1000]]);
 world.hydrology={environment:m,regionalLava:{rockHeat:heat,rockTemperatureAt:(x,y,z)=>heat.get([x,y,z].join(','))??0}};
 const c=m.readColumn(0,0);m.water.set('0,0,2.5',2);m.ledger.initial=2;
 m.waterHeat.restore([[0,0,2.5,'cave',99,2]]);
 m.updateWaterTemperature(c,{temperature:15},8);
 const after=m.water.get('0,0,2.5'),loss=2-after;
 assert.ok(loss>0&&loss<=.3);
 assert.ok(Math.abs(m.regionalLedger.vaporized-loss)<1e-10);
 assert.ok(Math.abs(m.balanceError())<1e-10);
 assert.ok(m.waterTemperatureAt(0,3,0)<100);
 heat.clear();
 m.updateWaterTemperature(c,{temperature:15},8);
 assert.equal(m.water.get('0,0,2.5'),after);
});
test('thermal evaporation debits authoritative basin volume and never a prescribed surface reservoir',()=>{
 const {world,chunk}=worldFixture(),m=new WaterEnvironment(world),heat=new Map([['0,2,0',1000]]);
 const node={bottom:2.5,roof:6.5,volume:2,kind:'river'};
 let debited=0;
 const basins={ownsColumn:()=>true,columns:new Map([['0,0',{nodes:[node]}]]),exchange(x,z,bottom,delta){assert.equal(bottom,2.5);node.volume+=delta;debited-=delta;return delta;}};
 world.hydrology={environment:m,basins,regionalLava:{rockHeat:heat,rockTemperatureAt:(x,y,z)=>heat.get([x,y,z].join(','))??0}};
 m.waterHeat.restore([[0,0,2.5,'basin',99,2]]);
 m.updateWaterTemperature({x:0,z:0},{temperature:15},8);
 assert.ok(debited>0);assert.ok(Math.abs(node.volume+debited-2)<1e-10);
 assert.equal(m.regionalLedger.vaporized,debited);
 delete world.hydrology.basins;
 chunk.waterColumns[0]={y:13.25,depth:1,kind:'river',dynamic:true};
 heat.set('0,12,0',1000);
 m.waterHeat.restore([[0,0,12.5,'surface',99,1]]);
 m.updateWaterTemperature({x:0,z:0},{temperature:15},8);
 assert.equal(chunk.waterColumns[0].depth,1);
 assert.equal(m.regionalLedger.vaporized,debited);
});
test('a natural spring warms only water actually admitted, mixing with the prior basin volume',()=>{
 const {world}=worldFixture(),m=new WaterEnvironment(world);
 const node={bottom:2.5,roof:6.5,volume:2,kind:'river'};
 world.hydrology={environment:m,basins:{ownsColumn:()=>true,columns:new Map([['0,0',{nodes:[node]}]])}};
 assert.equal(m.warmSpringAdmission(0,0,2.5,0,15,1),false);
 assert.equal(m.waterHeat.size,0);
 assert.ok(m.warmSpringAdmission(0,0,2.5,1,15,1));
 const t=m.waterTemperatureAt(0,3,0);
 assert.equal(t,53.25);assert.equal(m.thermalWaterStateAt(0,3,0),'thermal');
 assert.equal(node.volume,2);
 const copy=new WaterEnvironment(world);copy.restore(JSON.parse(JSON.stringify(m.snapshot())));
 assert.equal(copy.waterTemperatureAt(0,3,0),t);
 assert.equal(copy.thermalWaterStateAt(0,8,0),null);
});
test('small temperature gains accumulate; evaporation requires both high temperature and heat source',async()=>{
 const {WaterThermalMemory,thermalEvaporation,thermalWaterState,springTemperature}=await import('../scripts/waterThermal.js');
 const m=new WaterThermalMemory(),s={x:1,z:2,bottom:3.5,top:7.5,domain:'cave'};
 for(let i=0;i<200;i++)m.update(s,15,45,.25);
 assert.ok(m.temperature(s,15)>25);
 assert.equal(thermalEvaporation(85,100,1,8),0);
 assert.equal(thermalEvaporation(99,80,1,8),0);
 assert.ok(thermalEvaporation(99,100,.001,8)<=.00015+1e-12);
 assert.equal(thermalWaterState(98),'boiling');
 assert.ok(springTemperature(15,1)>springTemperature(15,.4));
});

test('small spring admissions retain sub-degree warming across normal cooling',()=>{
 const {world}=worldFixture(),m=new WaterEnvironment(world);
 const node={bottom:2.5,roof:6.5,volume:4,kind:'river'};
 world.hydrology={environment:m,basins:{ownsColumn:()=>true,columns:new Map([['0,0',{nodes:[node]}]])}};
 for(let i=0;i<100;i++){
  // Replace only the admitted amount in a steady-volume pool, as a flowing
  // spring would: 0.013 is the low-pressure discharge over 6.5 seconds.
  assert.ok(m.warmSpringAdmission(0,0,2.5,.013,15,1));
  m.updateWaterTemperature({x:0,z:0},{temperature:15},6.5);
 }
 assert.ok(m.waterTemperatureAt(0,3,0)>17);
 assert.equal(node.volume,4);
 assert.equal(m.regionalLedger.vaporized,0);
});
