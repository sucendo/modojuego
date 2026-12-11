import test from 'node:test';
import assert from 'node:assert/strict';
import {thermalStep,mobility,mixTemperature,skinThickness,skinThermalStep,surfaceTemperature,extractable,basalThermalStep,rockThermalStep} from '../scripts/lavaThermal.js';
import {RegionalLavaRuntime,validateRegionalLava,validateLavaMemory} from '../scripts/regionalLavaRuntime.js';
test('thermal model: thick lava and shelter cool slower; water and cold air cool faster',()=>{
 const t=thermalStep(1200,1,{volume:1});assert.ok(thermalStep(1200,1,{volume:4})>t);assert.ok(thermalStep(1200,1,{covered:true})>t);assert.ok(thermalStep(1200,1,{wet:true})<t);assert.ok(thermalStep(1200,1,{ambient:-20})<t);assert.equal(thermalStep(1200,1,{hot:true}),1200);assert.ok(mobility(800)<mobility(1100));assert.equal(mixTemperature(1000,1,1200,1),1100);
});
function fixture(){
 const chunk={loaded:true,position:{x:0,z:0},hydrologyGround:new Float32Array(1024).fill(10.5),naturalWaterGround:new Float32Array(1024).fill(10.5),waterColumns:Array(1024).fill(null)};
 const w={type:'classic',regions:{volcanoVersion:1,regions:[{id:'volcanic',weight:100}]},params:{seed:42},chunkSize:{width:32,height:80},getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>y<=10||x===11?19:0};
 return new RegionalLavaRuntime({world:w,onChange(){},environment:{takeSurface:()=>0}});
}
test('anchored skin reserves finite volume, survives draining and reload, breaks without removing liquid',()=>{
 const r=fixture();r.add(10,10,10.5,2.4,5,950);r.ledger.initial=2.4;const c=r.cells.get('10,10,10.5');
 assert.ok(r.formSkin(c,r.column(10,10,true,10.5)));const skin=r.skins.get('10,10');assert.ok(skin.volume>0);
 assert.ok(Math.abs(r.balanceError())<1e-8);const before=c.volume;
 assert.ok(r.crustAt(10,13,10)?.skin);
 const copy=fixture();copy.restore(validateRegionalLava(JSON.parse(JSON.stringify(r.snapshot()))));copy.restoreSkins(validateLavaMemory({regionalLavaSkins:r.skinSnapshot()}).regionalLavaSkins);
 assert.equal(copy.cells.get('10,10,10.5').temperature,950);assert.equal(copy.breakCrust(10,13,10),false);copy.skins.get('10,10').temperature=80;assert.ok(copy.breakCrust(10,13,10));assert.equal(copy.cells.get('10,10,10.5').volume,before);assert.ok(Math.abs(copy.balanceError())<1e-8);
});
test('legacy rows remain compatible, invalid thermal and skin rows rejected',()=>{
 assert.deepEqual(validateRegionalLava([[10,10,10.5,.4,26]]),[[10,10,10.5,.4,26]]);
 assert.throws(()=>validateRegionalLava([[10,10,10.5,2,0,10.5,1500]]));
 assert.throws(()=>validateLavaMemory({regionalLavaSkins:[[10,10,12.4,.4]]}));
 assert.ok(skinThickness(12.51,2)<.05);
});

test('anchored roof stays fixed while molten material leaves beneath it',()=>{
 const r=fixture();r.add(10,10,10.5,2.4,5,950);r.ledger.initial=2.4;
 const c=r.cells.get('10,10,10.5');assert.ok(r.formSkin(c,r.column(10,10,true,10.5)));
 const skin=r.skins.get('10,10'),before=skin.bottom;
 const accepted=r.add(9,10,10.5,c.volume,5,c.temperature);c.volume-=accepted;r.cells.delete('10,10,10.5');
 assert.equal(r.skins.get('10,10').bottom,before);assert.ok(r.crustAt(10,13,10));
 assert.ok(Math.abs(r.balanceError())<1e-8);
});
test('heat reaches an adjacent exposed surface, not one behind a solid block',()=>{
 const r=fixture();r.add(10,10,10.5,2);assert.ok(r.surfaceHeatAt(9,10,10)>0);assert.equal(r.surfaceHeatAt(11,10,10),0);
});

test('solid lava is not mobile or extractable until below 100 C; independent skin heat persists',()=>{
 assert.equal(mobility(700),0);assert.equal(extractable(100),false);assert.equal(extractable(99),true);
 assert.ok(surfaceTemperature(950)<700);assert.ok(skinThermalStep(600,1200,1)>600);
 const r=fixture();r.add(10,10,10.5,2.4,5,950);const c=r.cells.get('10,10,10.5');assert.ok(r.formSkin(c,r.column(10,10,true,10.5)));
 const raw=validateLavaMemory({regionalLavaSkins:r.skinSnapshot(),regionalLavaSkinTemperatures:r.skinTemperatureSnapshot()});const copy=fixture();copy.restoreSkins(raw.regionalLavaSkins,raw.regionalLavaSkinTemperatures);assert.deepEqual(copy.skinTemperatureSnapshot(),r.skinTemperatureSnapshot());
 const full=fixture();full.add(10,10,10.5,2,5,500);assert.equal(full.crustAt(10,11,10).temperature,500);assert.equal(full.breakCrust(10,11,10),false);
});

test('basal temperature cools against cold terrain, and remains warmer over hot rock',()=>{
 assert.ok(basalThermalStep(950,1100,15,.5,2)<950);
 assert.ok(basalThermalStep(950,1100,1000,.5,2)>950);
 assert.ok(rockThermalStep(30,15,1,1000)>30);
});
test('thermal metadata survives reload without changing liquid volume or legacy save rows',()=>{
 const r=fixture();r.add(10,10,10.5,2,5,1000);r.cells.get('10,10,10.5').baseT=650;r.rockHeat.set('10,10,10',{x:10,y:10,z:10,temperature:450,formed:true});
 const raw=validateLavaMemory({regionalLavaBasalHeat:r.basalSnapshot(),regionalLavaRockHeat:r.rockHeatSnapshot()});
 const c=fixture();c.restore(validateRegionalLava(r.snapshot()));c.restoreThermal(raw.regionalLavaRockHeat,raw.regionalLavaBasalHeat);
 assert.equal(c.total(),2);assert.equal(c.cells.get('10,10,10.5').baseT,650);assert.equal(c.rockTemperatureAt(10,10,10),450);
 assert.deepEqual(validateLavaMemory({regionalLavaRockHeat:[[1,2,3,2000,1]]}).regionalLavaRockHeat,[]);
});

test('Samuland floating point temperature overshoot is recoverable without changing lava mass',()=>{
 const rows=[[-328,1013,7.5,0.12859957678214398,0,7.5,1200.0000000000002],[-328,1012,7.5,0.13075068063924314,0,7.5,1200.0000000000002],[-331,1018,7.5,0.06094563551559374,0,7.5,1200.0000000000002],[-329,1019,7.5,0.054306523993871744,0,7.5,1200.0000000000002],[-330,1020,7.5,0.04585862323623893,0,7.5,1200.0000000000002]];
 const valid=validateRegionalLava(rows);
 assert.deepEqual(valid,rows.map(r=>[...r.slice(0,6),1200]));
 assert.throws(()=>validateRegionalLava([[0,0,7.5,1,0,7.5,1200.01]]));
 assert.ok(mixTemperature(1200,.12859957678214398,1200,.13075068063924314)<=1200);
 const runtime=fixture();runtime.restore(valid);
 for(const cell of runtime.cells.values())cell.temperature=1200.0000000000002;
 assert.deepEqual(runtime.snapshot(),valid);
 assert.deepEqual(validateRegionalLava(runtime.snapshot()),valid);
});

test('steam events refresh independently at different elevations and stay bounded',()=>{
 const r=fixture();
 r.emitContactSteam(1,10,1,.2);r.emitContactSteam(1,10.2,1,.8);
 assert.equal(r.steam.length,1);assert.equal(r.steam[0].strength,.8);
 r.emitContactSteam(1,20,1,.5);assert.equal(r.steam.length,2);
 for(let i=0;i<200;i++)r.emitContactSteam(i+10,10,1,.5);
 assert.equal(r.steam.length,128);
});
