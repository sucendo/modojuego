import test from 'node:test';
import assert from 'node:assert/strict';
import {RegionalLavaRuntime,validateLavaMemory} from '../scripts/regionalLavaRuntime.js';
import {deepMagmaRefill} from '../scripts/magmaPressure.js';
import {makeRegionProfile} from '../scripts/worldRegions.js';
const site={x:10,z:10,radius:80,state:'active',activity:0};
function fixture(){
 const chunk={loaded:true,position:{x:0,z:0},regionalLavaRuntimeOwned:true,regionalLavaColumns:new Map([[330,{bottom:10.5,top:12.5}],[331,{bottom:10.5,top:12.5}]]),hydrologyGround:new Float32Array(1024).fill(10.5),naturalWaterGround:new Float32Array(1024).fill(10.5),waterColumns:Array(1024).fill(null)};
 const edits=new Map();
 const world={type:'classic',regions:makeRegionProfile('custom',42,[{id:'volcanic',weight:100}]),params:{seed:42},chunkSize:{width:32,height:80},hybridProtectedSet:new Set(),getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>edits.get([x,y,z].join(','))??(y<=10?19:0),dataStore:{get:(cx,cz,x,y,z)=>edits.get([cx+x,y,cz+z].join(','))}};
 const r=new RegionalLavaRuntime({world,onChange(){}});r.seededChunks.add('0,0');return {r,world,chunk,edits};
}
test('legacy dry active crater acquires source without removing blocks',()=>{
 const {r}=fixture();r.legacyCraterSupply('10,10',site,undefined,{x:20,y:25,z:20},100,.5);
 assert.equal(r.sources.size,1);assert.ok(r.total()>0);assert.ok(r.cells.size>0);
 const source=r.sources.get('10,10');assert.ok(source.remaining<256);assert.ok(Math.abs(r.balanceError())<1e-8);
 const prior=r.total();r.legacyCraterSupply('10,10',site,source,{x:20,y:25,z:20},100,0);assert.equal(r.total(),prior);
});
test('blocked crater never removes edited plugs and uses other generated outlet',()=>{
 const {r,edits}=fixture();edits.set('10,11,10',16);
 const col=r.legacyCraterOutlet(site);assert.equal(col.x,11);
 edits.set('11,11,10',16);assert.equal(r.legacyCraterOutlet(site),null);
 r.legacyCraterSupply('10,10',site,undefined,{x:20,y:25,z:20},100,.5);
 assert.equal(r.sources.size,0);assert.equal(edits.get('10,11,10'),16);
});
test('exhausted source refills gradually and preserves volume',()=>{
 const {r}=fixture();const source={remaining:0,pending:0,lastTime:0};r.sources.set('10,10',source);
 r.legacyCraterSupply('10,10',site,source,{x:20,y:25,z:20},100,1);
 assert.ok(r.ledger.deepGenerated>0);assert.ok(r.total()>0);assert.ok(source.remaining<256);assert.ok(Math.abs(r.balanceError())<1e-8);
 const rows=[[10,10,source.remaining,source.pending,source.lastTime]];assert.deepEqual(validateLavaMemory({regionalLavaSources:rows}).regionalLavaSources,rows);
});
test('deep refill capped and extinct/protected sources excluded',()=>{
 const {r,world}=fixture();assert.equal(deepMagmaRefill(site,0,0,1200),30);assert.equal(deepMagmaRefill(site,250,4,1200),2);
 assert.equal(deepMagmaRefill({...site,state:'extinct'},0,0,1e9),0);
 r.legacyCraterSupply('10,10',{...site,state:'extinct'},undefined,{x:20,y:25,z:20},100,.5);assert.equal(r.sources.size,0);
 world.hybridProtectedSet.add('0,0');assert.equal(r.legacyCraterOutlet(site),null);
});
