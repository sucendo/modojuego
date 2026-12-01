import test from 'node:test';
import assert from 'node:assert/strict';
import {AdaptiveRenderLoad,effectiveRenderProfile} from '../scripts/adaptiveRenderLoad.js';
import {graphicsProfile} from '../scripts/graphicsQuality.js';
const feed=(a,fps,seconds,active=true)=>{for(let i=0;i<Math.ceil(fps*seconds);i++)a.sample(1/fps,active);};
test('sustained slow rendering reduces resolution in steps and recovers slowly',()=>{
 const a=new AdaptiveRenderLoad();feed(a,12,16);assert.equal(a.level,3);
 feed(a,60,10);assert.equal(a.level,3);feed(a,60,12);assert.equal(a.level,2);
});
test('isolated hitches and menus do not reduce resolution; frequent hitches do not reset slow history',()=>{
 const a=new AdaptiveRenderLoad();a.sample(2,true);feed(a,60,8);assert.equal(a.level,0);
 feed(a,10,20,false);assert.equal(a.level,0);
 for(let i=0;i<100;i++){a.sample(.1,true);if(i%10===0)a.sample(1.5,true);}
 assert.ok(a.level>=2);a.reset();assert.equal(a.level,0);
});
test('adaptive profiles preserve manual settings and cap shadows without increasing low quality',()=>{
 const high=graphicsProfile('high',1),low=graphicsProfile('low',1);
 const result=effectiveRenderProfile(high,3);
 assert.equal(result.pixelRatio,.55);assert.equal(result.shadowMapSize,512);assert.equal(result.shadowRadius,1);
 assert.equal(high.pixelRatio,1);assert.equal(high.shadowRadius,null);
 assert.equal(effectiveRenderProfile(low,1).shadowMapSize,512);
 assert.deepEqual(effectiveRenderProfile(high,0),high);
});
