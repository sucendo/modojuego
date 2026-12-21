import test from 'node:test';
import assert from 'node:assert/strict';
import {isSafeRespawn,rememberSafePosition,findSafeRespawn,raisedRespawn} from '../scripts/safeRespawn.js';
import {staticLavaColumn} from '../scripts/lavaContact.js';
function fixture(){
 const chunk={loaded:true,position:{x:0,z:0},waterColumns:Array(1024).fill(null),hydrologyGround:new Float32Array(1024).fill(10.5)};
 const edits=new Map();
 const world={chunkSize:{width:32,height:80},getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>edits.get([x,y,z].join(','))??(y<=10?19:0)};
 const physics={broadPhase(p){const a=[],{x,y,z}=p.position;for(let i=Math.floor(x-.5);i<=Math.ceil(x+.5);i++)for(let j=Math.floor(y-p.height);j<=Math.ceil(y);j++)for(let k=Math.floor(z-.5);k<=Math.ceil(z+.5);k++){const id=world.getBlockId(i,j,k);if(id)a.push({x:i,y:j,z:k,id});}return a;}};
 const player={position:{x:10,y:12.25,z:10},height:1.75,radius:.5,onGround:true};
 const lava=(x,z)=>{chunk.waterColumns[z*32+x]=staticLavaColumn(10.5,12.5);};
 return {world,physics,player,lava,edits,chunk};
}
test('uses last safe visited location, then earlier safe location when lava reaches it',()=>{
 const {world,physics,player,lava}=fixture();
 rememberSafePosition(world,player,physics,.25);
 player.position.x=12;rememberSafePosition(world,player,physics,.25);
 player.position.x=14;lava(14,10);
 assert.deepEqual(findSafeRespawn(world,player,physics),[12,12.25,10]);
 lava(12,10);
 assert.deepEqual(findSafeRespawn(world,player,physics),[10,12.25,10]);
});
test('rejects airborne, solid obstruction and unloaded candidates',()=>{
 const {world,physics,player,edits,chunk}=fixture();
 player.onGround=false;rememberSafePosition(world,player,physics,1);
 assert.equal(player.lastSafePosition,undefined);
 assert.equal(isSafeRespawn(world,player,physics,[10,20,10]),false);
 edits.set('10,11,10',19);assert.equal(isSafeRespawn(world,player,physics,[10,12.25,10]),false);
 chunk.loaded=false;assert.equal(isSafeRespawn(world,player,physics,[11,12.25,10]),false);
});
test('no recorded history: finds a nearby safe floor and does not change the bed',()=>{
 const {world,physics,player,lava}=fixture();lava(10,10);
 player.respawnPoint=[31,40,31];
 const p=findSafeRespawn(world,player,physics);
 assert.ok(p&&Math.hypot(p[0]-10,p[2]-10)<=3);
 assert.ok(isSafeRespawn(world,player,physics,p));
 assert.deepEqual(player.respawnPoint,[31,40,31]);
});

test('respawn drops four blocks in open air and stops below the first ceiling',()=>{
 const {world,physics,player,edits}=fixture(),p=[10,12.25,10];
 assert.deepEqual(raisedRespawn(world,player,physics,p),[10,16.25,10]);
 edits.set('10,14,10',19);
 const q=raisedRespawn(world,player,physics,p);
 assert.ok(q[1]>p[1]&&q[1]<13.5);
 edits.set('10,13,10',19);
 assert.ok(raisedRespawn(world,player,physics,p)[1]<12.5);
});
test('unsafe or unloaded fallback is never raised',()=>{
 const {world,physics,player,chunk}=fixture(),p=[10,12.25,10];
 chunk.loaded=false;
 assert.deepEqual(raisedRespawn(world,player,physics,p),p);
});
