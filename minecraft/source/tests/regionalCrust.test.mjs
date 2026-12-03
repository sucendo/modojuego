import test from 'node:test';
import assert from 'node:assert/strict';
import {RegionalLavaRuntime,validateRegionalLava} from '../scripts/regionalLavaRuntime.js';
import {pickVoxel} from '../scripts/voxelPicking.js';
function fixture(){
 const chunk={loaded:true,position:{x:-352,z:992}};
 const world={type:'snow',regions:{volcanoVersion:1,regions:[{id:'volcanic',weight:100}]},getChunk:(x,z)=>x===-11&&z===31?chunk:null,getBlockId:(x,y,z)=>y<=41?19:0};
 const r=new RegionalLavaRuntime({world,onChange(){}});world.hydrology={regionalLava:r};
 r.restore(validateRegionalLava([[-333,1012,41.5,.743088770048015,25.2552099905254]]));
 return {r,world};
}
test('saved fractional crust is picked at its exact height and not through empty space',()=>{
 const {r,world}=fixture(),b=r.crustAt(-333,42,1012);
 assert.ok(b);assert.ok(Math.abs(b.halfY*2-.743088770048015)<1e-10);
 const hit=pickVoxel(world,{x:-333,y:45,z:1012},{x:0,y:-1,z:0});
 assert.equal(hit.crust,true);assert.equal(hit.y,42);
 assert.equal(pickVoxel(world,{x:-335,y:42.4,z:1012},{x:1,y:0,z:0},4),null);
});
test('breaking existing crust removes only its stored volume and never respawns it from a save',()=>{
 const {r}=fixture();assert.ok(r.breakCrust(-333,42,1012));assert.equal(r.crustAt(-333,42,1012),null);assert.equal(r.breakCrust(-333,42,1012),false);assert.equal(r.snapshot().length,0);assert.ok(Math.abs(r.balanceError())<1e-9);
});
test('hot liquid is not a selectable solid crust',()=>{
 const {r,world}=fixture();r.cells.get('-333,1012,41.5').cool=0;
 assert.equal(r.crustAt(-333,42,1012),null);
 assert.equal(pickVoxel(world,{x:-333,y:45,z:1012},{x:0,y:-1,z:0}).y,41);
});
