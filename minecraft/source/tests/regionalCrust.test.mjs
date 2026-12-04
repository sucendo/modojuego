import test from 'node:test';
import assert from 'node:assert/strict';
import {RegionalLavaRuntime,validateRegionalLava} from '../scripts/regionalLavaRuntime.js';
import {pickVoxel} from '../scripts/voxelPicking.js';
function fixture(){
 const chunk={loaded:true,position:{x:0,z:0}};
 const world={type:'snow',regions:{volcanoVersion:1,regions:[{id:'volcanic',weight:100}]},getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>y<=41?19:0};
 const r=new RegionalLavaRuntime({world,onChange(){}});world.hydrology={regionalLava:r};
 r.restore(validateRegionalLava([[11,20,41.5,.74,26]]));
 return {r,world};
}
test('saved fractional crust is picked at its exact height and not through empty space',()=>{
 const {r,world}=fixture(),b=r.crustAt(11,42,20);
 assert.ok(b);assert.ok(Math.abs(b.halfY*2-.74)<1e-10);
 const hit=pickVoxel(world,{x:11,y:45,z:20},{x:0,y:-1,z:0});
 assert.equal(hit.crust,true);assert.equal(hit.y,42);
 assert.equal(pickVoxel(world,{x:9,y:42.4,z:20},{x:1,y:0,z:0},4),null);
});
test('breaking existing crust removes only its stored volume and never respawns it from a save',()=>{
 const {r}=fixture();assert.equal(r.breakCrust(11,42,20),false);assert.equal(r.snapshot().length,1);assert.ok(Math.abs(r.balanceError())<1e-9);
 // The old record (cool=26) represents 680 C, not cold rock.
 const c=r.cells.get('11,20,41.5');c.temperature=80;c.cool=56;
 const restored=fixture().r;restored.clear();restored.restore(validateRegionalLava(r.snapshot()));
 assert.ok(restored.breakCrust(11,42,20));assert.ok(Math.abs(restored.balanceError())<1e-9);
 assert.ok(r.breakCrust(11,42,20));assert.equal(r.crustAt(11,42,20),null);assert.equal(r.breakCrust(11,42,20),false);assert.equal(r.snapshot().length,0);assert.ok(Math.abs(r.balanceError())<1e-9);
});
test('hot liquid is not a selectable solid crust',()=>{
 const {r,world}=fixture();r.cells.get('11,20,41.5').cool=0;
 assert.equal(r.crustAt(11,42,20),null);
 assert.equal(pickVoxel(world,{x:11,y:45,z:20},{x:0,y:-1,z:0}).y,41);
});
