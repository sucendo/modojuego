import test from 'node:test';
import assert from 'node:assert/strict';
import {lightingSnapshot} from '../scripts/lightingDiagnostics.js';
test('diagnostics distinguishes active and transitioning sources without mutating pools',()=>{
 const light={position:{x:1,y:2,z:3},distance:12,intensity:5,visible:true};
 const pool={slots:[{current:{key:'a'},wanted:{key:'b'},fade:.5},{current:null,wanted:null,fade:0}],lights:[light,light]};
 const rows=lightingSnapshot(pool,{slots:[],lights:[]});
 assert.equal(rows.length,1);assert.equal(rows[0].kind,'lava');assert.equal(rows[0].state,'fading out');
 assert.equal(rows[0].wanted,'b');assert.equal(rows[0].range,12);assert.equal(pool.slots[0].fade,.5);
});
