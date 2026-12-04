import test from 'node:test';
import assert from 'node:assert/strict';
import {lavaTransfer,RegionalLavaRuntime} from '../scripts/regionalLavaRuntime.js';

test('viscous flux uses physical opening, temperature and finite volume',()=>{
 const a={bottom:10.5,volume:2,temperature:1200},b={bottom:10.5,volume:0,cap:5};
 const q=lavaTransfer(a,b,.5);
 assert.ok(q>0&&q<=a.volume*.25);
 assert.ok(lavaTransfer({...a,temperature:850},b,.5)<q);
 assert.equal(lavaTransfer({...a,temperature:700},b,.5),0);
 assert.equal(lavaTransfer(a,{...b,bottom:13.5},.5),0);
 assert.equal(lavaTransfer(a,{...b,openTop:10.5},.5),0);
 assert.equal(lavaTransfer(a,{...b,volume:5},.5),0);
 assert.ok(lavaTransfer(a,{...b,bottom:1.5,openTop:12.5},.5)>0);
});
function fixture(){
 const open=new Set(['10,8,10','11,8,10','11,9,10','11,10,10','11,11,10','12,11,10']);
 const chunk={loaded:true,position:{x:0,z:0},hydrologyGround:new Float32Array(1024).fill(30.5),naturalWaterGround:new Float32Array(1024).fill(30.5),waterColumns:Array(1024).fill(null)};
 const world={type:'classic',regions:{volcanoVersion:1,regions:[{id:'volcanic',weight:100}]},params:{seed:42},chunkSize:{width:32,height:80},hybridProtectedSet:new Set(),getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>open.has([x,y,z].join(','))?0:19};
 const r=new RegionalLavaRuntime({world,onChange(){}});
 r.allowed=()=>true;
 return {r,open,chunk,port:{x:10,z:10,bottom:7.5,cap:5}};
}
test('pressure reaches a higher excavated pocket only through open connected rock geometry',()=>{
 const {r,open,port,chunk}=fixture();
 assert.equal(r.pressureGalleryOutlet(port,2),null);
 const outlet=r.pressureGalleryOutlet(port,8);
 assert.ok(outlet);assert.equal(outlet.x,12);assert.equal(outlet.bottom,10.5);
 open.delete('11,9,10');assert.equal(r.pressureGalleryOutlet(port,8),null);
 open.add('11,9,10');chunk.loaded=false;assert.equal(r.pressureGalleryOutlet(port,8),null);
});
