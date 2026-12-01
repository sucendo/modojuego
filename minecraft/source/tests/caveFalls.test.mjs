import test from 'node:test';import assert from 'node:assert/strict';import {recordCaveFall,caveFallShape} from '../scripts/caveFalls.js';import {stepBasinWater} from '../scripts/basinHydrology.js';import {stepCavities} from '../scripts/waterEnvironment.js';
const source={x:0,z:0,bottom:4.5,roof:9.5,volume:1},target={x:1,z:0,bottom:1.5,roof:9.5,volume:.1};
test('real downhill basin transfer produces a narrow curtain and conserves water',()=>{const a={...source},b={...target};stepBasinWater(new Map([['a',a],['b',b]]));assert.ok(b.incomingFalls?.length);assert.ok(Math.abs(a.volume+b.volume-1.1)<1e-9);const s=caveFallShape(b,b.incomingFalls[0],b.volume,()=>0);assert.ok(s.high>s.low+1);assert.ok(s.half<.5);assert.ok(s.foam);});
test('legacy cavity transfer records its actual admitted discharge without changing volumes',()=>{const a={...source},b={...target};const r=stepCavities(new Map([['a',a],['b',b]]),new Map([['a',1],['b',.1]]));assert.ok(b.incomingFalls?.length);assert.ok(Math.abs(r.volumes.get('a')+r.volumes.get('b')-1.1)<1e-9);});
test('no waterfalls for no transfer, uphill recipient or submerged ledge',()=>{const b={...target};recordCaveFall(source,b,0,.1,5.5);recordCaveFall(target,{...source},1,.1,2.5);assert.equal(b.incomingFalls,undefined);recordCaveFall(source,b,.02,.1,5.5);assert.equal(caveFallShape(b,b.incomingFalls[0],4,()=>0),null);});
test('curtain stops at the first solid, never reappears below it; no landing foam on rock',()=>{const b={...target};recordCaveFall(source,b,.02,.1,5.5);const s=caveFallShape(b,b.incomingFalls[0],.1,y=>y===3?3:0);assert.equal(s.low,3.5);assert.equal(s.foam,null);assert.equal(caveFallShape(b,b.incomingFalls[0],.1,y=>y===4?3:0),null);});
test('vertical seepage begins below the receiving ceiling, only from admitted water',()=>{const b={...target};recordCaveFall({x:1,z:0,bottom:12.5},b,.001,.1,13,true);const s=caveFallShape(b,b.incomingFalls[0],.1,y=>y>=10?3:0);assert.equal(s.high,b.roof);assert.equal(s.curtains.length,2);assert.ok(s.half<=.075);});

test('small cave cascades are sheets rather than threads, while ceiling seepage remains fine',()=>{
 const b={...target};recordCaveFall(source,b,.0001,.1,5.5);const s=caveFallShape(b,b.incomingFalls[0],.1,()=>0);
 assert.ok(s.half>=.32);const q=s.curtains[0];assert.ok(Math.abs(q[2][2]-q[3][2])>=.60);
 assert.ok(q[2][1]<b.bottom+.1&&q[2][1]>=b.bottom);
});
