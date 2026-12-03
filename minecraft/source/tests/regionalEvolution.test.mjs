import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRegionProfile,validateRegionProfile,naturalProfileAt,regionAt,regionalProcessEnabled} from '../scripts/worldRegions.js';
import {hybridHydrologyColumn,makeHybridContext} from '../scripts/hybridHydrology.js';
import {magmaVoid} from '../scripts/regionalVolcanism.js';
import {validateLavaMemory,RegionalLavaRuntime} from '../scripts/regionalLavaRuntime.js';
import {geothermalDischarge} from '../scripts/regionalGeothermal.js';
const base=makeRegionProfile('custom',42,[{id:'temperate',weight:100}]);
const evolved=validateRegionProfile({...base,hydrologyVersion:1,processVersion:2,evolutionBounds:[-128,-128,159,159],previousProfile:base});
test('known chunks select exact old profile and new processes wait for the transition margin',()=>{
 assert.deepEqual(naturalProfileAt(evolved,10,10),base);assert.equal(regionalProcessEnabled(evolved,10,10),false);
 assert.equal(regionalProcessEnabled(evolved,200,10),false);assert.equal(regionalProcessEnabled(evolved,300,10),true);
 assert.equal(regionAt(evolved,42,10,10).id,'temperate');
 assert.throws(()=>validateRegionProfile({...evolved,previousProfile:undefined}));
 let recursive=evolved;for(let i=0;i<5;i++)recursive={...evolved,previousProfile:recursive};assert.throws(()=>validateRegionProfile(recursive));
});
test('protected hydrology returns exactly the former generator in both sampling directions',()=>{
 const noise={noise:(x,z)=>Math.sin(x*.9+z)*.3},params={seed:42,terrain:{scale:100,magnitude:8,offset:6,waterOffset:4}};
 const hybrid={sourceVersion:5,blendBlocks:96,hydrographyVersion:3,protectedChunks:['1,1']},set=new Set(['1,1']);
 for(const [x,z] of [[-128,0],[159,0],[0,-128],[0,159],[10,10]]){
  const ctx=profile=>makeHybridContext(set,new Set(),hybrid,Math.floor(x/32),Math.floor(z/32),profile);
  assert.deepEqual(hybridHydrologyColumn(noise,params,'classic',x,z,ctx(evolved)),hybridHydrologyColumn(noise,params,'classic',x,z,ctx(base)));
 }
});
test('magma chambers and chimneys are hollow, bounded and extinct intrusions stay solid',()=>{
 const s={x:0,z:0,radius:80,state:'active',activity:.2};
 assert.equal(magmaVoid(s,0,0,12,50),true);assert.equal(magmaVoid(s,0,0,42,50),true);
 assert.equal(magmaVoid(s,40,0,12,50),false);assert.equal(magmaVoid(s,0,0,49,50),false);
 assert.equal(magmaVoid({...s,state:'extinct'},0,0,12,50),false);
});
test('lava initialization memory and finite fissure budgets roundtrip and reject hostile imports',()=>{
 const m={regionalLavaSeeds:['0,0','-1,2'],regionalLavaSources:[[100,100,0],[200,100,256]]};
 assert.deepEqual(validateLavaMemory(JSON.parse(JSON.stringify(m))),m);
 assert.throws(()=>validateLavaMemory({...m,regionalLavaSeeds:['0,0','0,0']}));
 assert.throws(()=>validateLavaMemory({...m,regionalLavaSources:[[1,1,257]]}));
 const r=new RegionalLavaRuntime({world:null});r.restore([[1,2,7.5,2,0]]);assert.equal(r.cells.size,1);
});
test('geothermal discharge cannot exceed groundwater or recipient capacity',()=>{
 for(const stored of [0,.001,1,2])for(const capacity of [0,.001,.1,1]){
  const out=geothermalDischarge(stored,{heat:1,pressure:1,dt:100,capacity});assert.ok(out>=0&&out<=stored&&out<=capacity);
 }
 assert.equal(geothermalDischarge(1,{heat:0,dt:10,capacity:1}),0);
});
