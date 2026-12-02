import test from 'node:test';
import assert from 'node:assert/strict';
import {fallBow,curveCurtain,impactEmitter,particleBudget,particlePosition,isCeilingDrip,sheetPoint,particleCount} from '../scripts/waterImpact.js';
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

test('impact spray stays at the landing across the full width, never falling along the curtain',()=>{
 for(const transpose of [false,true]){
  const q=[[0,6,-.5],[0,6,.5],[0,1,.4],[0,1,-.4]].map(p=>transpose?[p[2],p[1],p[0]]:p);
  const strips=curveCurtain(q,transpose?0:1,transpose?1:0,.3);
  const sheet={quad:q,bend:[strips[0][3],strips[0][2]]};
  const e=impactEmitter(0,0,1,6,.3,false,true,sheet);
  const p=[];for(let t=0;t<3;t+=.015)for(let i=0;i<particleCount(e);i++){const v=particlePosition(e,i,t);if(v)p.push(v);}
  const axis=transpose?0:2;
  assert.ok(Math.min(...p.map(v=>v[axis]))<-.32);
  assert.ok(Math.max(...p.map(v=>v[axis]))>.32);
  assert.ok(p.every(v=>v[1]>=1&&v[1]<1.25));
  assert.deepEqual(sheetPoint(sheet,0,0),q[0]);assert.deepEqual(sheetPoint(sheet,1,1),q[2]);
  assert.ok(particleCount(e)>=8);
 }
});

test('weak drips have long gaps; a strong seep produces simultaneous drops without changing particle budget',()=>{
 const weak=impactEmitter(0,0,.5,5,.0005,true,false),strong=impactEmitter(0,0,.5,5,.06,true,true);
 assert.equal(particleCount(weak),2);assert.ok(particleCount(strong)>2&&particleCount(strong)<=10);
 let gap=0,overlap=0,weakVisible=0,strongVisible=0;
 for(let t=0;t<32;t+=.025){
  let a=0,b=0;
  for(let i=0;i<particleCount(weak);i+=2)if(particlePosition(weak,i,t))a++;
  for(let i=0;i<particleCount(strong);i+=2)if(particlePosition(strong,i,t))b++;
  if(!a)gap++;if(b>1)overlap++;weakVisible+=a;strongVisible+=b;
 }
 assert.ok(gap>1000&&weakVisible>0);
 assert.ok(overlap>0&&strongVisible>weakVisible*10);
 assert.ok(!isCeilingDrip({vertical:true,rate:.09}));
 assert.ok(!isCeilingDrip({vertical:false,rate:.001}));
});
