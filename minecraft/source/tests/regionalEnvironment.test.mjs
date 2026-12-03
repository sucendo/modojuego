import test from 'node:test';
import assert from 'node:assert/strict';
import {WaterEnvironment} from '../scripts/waterEnvironment.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
function fixture(id=2){
 const edits=new Map();let removed=0;
 const chunk={loaded:true,position:{x:0,z:0},waterColumns:Array(1024).fill(null),hydrologyGround:new Float32Array(1024).fill(.5)};
 const world={type:'classic',regions:validateRegionProfile({...makeRegionProfile('custom',42,[{id:'temperate',weight:100}]),hydrologyVersion:1,processVersion:2}),chunkSize:{width:32,height:80},params:{seed:42},hybridProtectedSet:new Set(),dataStore:{contains:()=>false},getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>edits.get([x,y,z].join(','))??(y===0?id:0),removeBlock(x,y,z){edits.set([x,y,z].join(','),0);removed++;return true;}};
 const model=new WaterEnvironment(world);return {world,chunk,model,removed:()=>removed};
}
test('porous connected aquifers conserve water and impermeable layers block exchange',()=>{
 const {model,chunk}=fixture();model.columns.set('1,1',{x:1,z:1,top:0,chunk});model.columns.set('2,1',{x:2,z:1,top:0,chunk});model.aquifer.set('1,1',1.8);model.aquifer.set('2,1',.1);
 for(let i=0;i<100;i++)model.stepAquifers(.25,{x:1,z:1});
 assert.ok(model.aquifer.get('2,1')>.1);assert.ok(Math.abs([...model.aquifer.values()].reduce((a,b)=>a+b,0)-1.9)<1e-10);
 const rock=fixture(57);rock.model.columns=model.columns;rock.model.aquifer.set('1,1',1.8);rock.model.aquifer.set('2,1',.1);rock.model.stepAquifers(8,{x:1,z:1});assert.equal(rock.model.aquifer.get('2,1'),.1);
});
test('ash accumulates on new stone materials, washes away with rain and is removable with broom',()=>{
 const {model,chunk}=fixture(57),c={x:1,z:1,top:0,chunk};
 model.updateRegionalSurface(c,{ash:1},8,0);assert.ok(model.ash.get('1,1').depth>0);
 const before=model.ash.get('1,1').depth;model.updateRegionalSurface(c,{rain:.1},8,0);assert.ok(model.ash.get('1,1').depth<before);
 assert.equal(model.clearSurface(1,0,1,'broom'),true);assert.equal(model.ash.has('1,1'),false);
});
test('volcanic heat removes natural vegetation within budget and preserves player vegetation',()=>{
 const a=fixture(7),c={x:1,z:1,top:0,chunk:a.chunk};a.model.heatPhysicalBudget=1;
 a.model.updateRegionalSurface(c,{ash:1,volcanicHeat:30},8,0);a.model.updateRegionalSurface(c,{ash:1,volcanicHeat:30},8,0);assert.equal(a.removed(),1);
 const b=fixture(7);b.world.dataStore.contains=()=>true;b.model.heatPhysicalBudget=1;
 for(let i=0;i<10;i++)b.model.updateRegionalSurface({...c,chunk:b.chunk},{ash:1,volcanicHeat:30},8,0);
 assert.equal(b.removed(),0);
});
