import test from 'node:test';
import assert from 'node:assert/strict';
import {fallBow,curveCurtain,impactEmitter,particleBudget,particlePosition,isCeilingDrip} from '../scripts/waterImpact.js';
test('curvature increases with actual discharge and height but endpoints remain fixed',()=>{
 const q=[[0,5,-.4],[0,5,.4],[0,1,.4],[0,1,-.4]];
 assert.equal(curveCurtain(q,1,0,.01).length,1);
 const r=curveCurtain(q,1,0,.3);assert.equal(r.length,2);
 assert.deepEqual(r[0].slice(0,2),q.slice(0,2));assert.deepEqual(r[1].slice(2),q.slice(2));
 assert.deepEqual(r[0][2],r[1][1]);assert.ok(r[0][2][0]>0&&r[0][2][0]<.25);
 assert.ok(fallBow(.2,4)>fallBow(.1,2));
});
test('drips fall under gravity and splash only after arrival; no effect without transfer',()=>{
 assert.equal(impactEmitter(0,0,1,5,0),null);
 const e=impactEmitter(0,0,1,5,.01,true,false);assert.ok(e.drip);assert.ok(isCeilingDrip({vertical:true,rate:.01}));
 let drops=0,splashes=0;
 for(let t=0;t<10;t+=.01){const p=particlePosition(e,0,t);if(p){drops++;assert.ok(p[1]>=1-1e-8&&p[1]<=5);}const q=particlePosition(e,1,t);if(q){splashes++;assert.ok(q[1]>=1&&q[1]<1.25);}}
 assert.ok(drops&&splashes);
 assert.ok(particleBudget('high',3)<particleBudget('high',0));assert.equal(particleBudget('high',0),120);
});
