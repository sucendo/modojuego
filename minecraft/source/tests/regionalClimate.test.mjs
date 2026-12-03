import test from 'node:test';
import assert from 'node:assert/strict';
import {DAY_MS} from '../scripts/dayNight.js';
import {sampleWeather} from '../scripts/weather.js';
import {surfaceTemperature,evolveSnow} from '../scripts/snowEvolution.js';
import {evolveSoil} from '../scripts/soilEvolution.js';
import {makeRegionProfile,regionalClimateWeights} from '../scripts/worldRegions.js';
import {createClimateSampler,climateTemperature,REGIONAL_CLIMATES} from '../scripts/regionalClimate.js';
const at=(day,hour)=>({day,timeMs:hour/24*DAY_MS});
const world=(regions=null,type='classic',enabled=true)=>({params:{seed:2397},type,regions,weatherEnabled:enabled,hybridProtectedSet:new Set()});
const single=id=>makeRegionProfile('custom',2397,[{id,weight:100}]);
test('legacy and protected regional territory retain the original local forecast exactly',()=>{
 const clock=at(37,13),expected={...sampleWeather(2397,'snow',clock),hour:13};
 const p={...makeRegionProfile('custom',2397),protectedBounds:[-400,-100,200,900]};
 const w=world(p,'snow');
 for(const [x,z] of [[-400,0],[20,650],[200,900]])assert.deepEqual(createClimateSampler(w,clock)(x,z,20),expected);
 assert.deepEqual(createClimateSampler(world(null,'snow'),clock)(999,999,20),expected);
 w.hybridProtectedSet.add('50,50');assert.deepEqual(createClimateSampler(w,clock)(1601,1601,20),expected);
});
test('all regional climate weights sum to one, including 1% provinces and wraparound',()=>{
 const p=makeRegionProfile('custom',2397,[{id:'snowMountain',weight:1},{id:'temperate',weight:49},{id:'volcanic',weight:50}]);
 for(let z=-8300;z<8400;z+=7){const a=regionalClimateWeights(p,2397,17,z);assert.ok(Math.abs(a.reduce((n,r)=>n+r.weight,0)-1)<1e-8);assert.ok(a.every(r=>r.weight>=0));}
});
test('temperature depends on climate, hour and elevation without changing global clock',()=>{
 assert.ok(climateTemperature('cold',12,12)<climateTemperature('temperateWet',12,12));
 assert.ok(climateTemperature('temperate',12,60)<climateTemperature('temperate',12,12));
 assert.ok(climateTemperature('hotArid',12)>climateTemperature('hotArid',0));
 assert.ok(REGIONAL_CLIMATES.tropicalWet.humidity>REGIONAL_CLIMATES.hotArid.humidity);
});
test('local snow and rain depend on temperature, with no precipitation in disabled mode',()=>{
 let wet=false;for(let day=1;day<=40;day++){
 const clock=at(day,12),cold=createClimateSampler(world(single('glacier')),clock)(0,0,18),warm=createClimateSampler(world(single('jungle')),clock)(0,0,18);
 assert.equal(cold.rain,0);assert.equal(warm.snow,0);if(cold.snow>0)wet=true;
 for(const id of ['glacier','jungle','volcanic','desert']){const w=createClimateSampler(world(single(id),'classic',false),clock)(0,0,18);assert.equal(w.rain+w.snow+w.ash+w.dust+w.storm+w.lightning,0);assert.ok(Number.isFinite(w.temperature));}
 }assert.ok(wet);
});
test('climate transitions are smooth and deterministic in space, including preserved border',()=>{
 const p={...makeRegionProfile('custom',2397),protectedBounds:[-100,-100,100,100]},clock=at(3,14),w=world(p,'snow'),sample=createClimateSampler(w,clock);
 for(let z=99;z<8500;z+=1){const a=sample(0,z,12),b=sample(0,z+1,12),ta=surfaceTemperature(w.type,a,12),tb=surfaceTemperature(w.type,b,12);assert.ok(Math.abs(ta-tb)<.8,`boundary ${z}: ${ta} -> ${tb}`);assert.ok(Math.abs(a.rain-b.rain)<.07);assert.ok(Math.abs(a.snow-b.snow)<.07);}
 assert.deepEqual(sample(123,456,55),createClimateSampler(w,clock)(123,456,55));
});
test('local snow and soil evolution use climate and humidity, independently of camera',()=>{
 const clock=at(6,12),cold=createClimateSampler(world(single('glacier')),clock)(0,0,12),warm=createClimateSampler(world(single('jungle')),clock)(0,0,12);
 const r={depth:.12,ice:.06,cold:70};assert.ok(evolveSnow(r,cold,8).depth>=evolveSnow(r,warm,8).depth);
 const soil={moisture:.6,growth:0,dry:0},weather={hour:12,temperature:22,rain:0};
 assert.ok(evolveSoil(soil,{...weather,humidity:.9},8).moisture>evolveSoil(soil,{...weather,humidity:.1},8).moisture);
});
