import test from 'node:test';import assert from 'node:assert/strict';import {PerformanceCapture} from '../scripts/performanceCapture.js';
test('disabled capture does not read clock or context',()=>{const c=new PerformanceCapture({clock:()=>{throw Error('clock');},context:()=>{throw Error('context');}});assert.equal(c.begin(),null);c.end('test',null);c.beginFrame(.1,true,{x:0,y:0,z:0});c.finishFrame();assert.equal(c.report(),null);});
test('capture groups active frames by chunk, excludes pause and records nested timing',()=>{let now=0;const c=new PerformanceCapture({clock:()=>now,context:()=>({water:{activeNodes:42}})});c.start(15);const p={x:-1,y:15,z:65};c.beginFrame(.016,true,p);c.finishFrame();c.beginFrame(.02,true,p);const t=c.begin();now+=7;c.end('hydrology',t);c.finishFrame();c.pause();c.beginFrame(8,true,p);c.finishFrame();c.beginFrame(.12,true,p);c.finishFrame();c.stop();const r=c.report();assert.equal(r.activeMs,140);assert.equal(r.summary.frames.count,2);assert.equal(r.summary.hitches,1);assert.deepEqual(r.summary.zones[0].chunk,[-1,2]);assert.equal(r.summary.sections.hydrology.meanMs,7);assert.equal(r.samples[0].water.activeNodes,42);assert.equal(r.frames[0].cpu.hydrology,7);});
test('capture stops at selected active duration and stale async tokens cannot leak',()=>{let now=0;const c=new PerformanceCapture({clock:()=>now});c.start(15);const old=c.begin();const p={x:0,y:0,z:0};c.beginFrame(.1,true,p);c.finishFrame();for(let i=0;i<150;i++){now+=100;c.beginFrame(.1,true,p);c.finishFrame();}assert.equal(c.running,false);assert.equal(c.report().stopReason,'duration');c.start(30);c.end('stale',old);assert.equal(c.report().sections.stale,undefined);});

import {displayGameVersion} from '../scripts/gameVersion.js';
import {readFileSync} from 'node:fs';
test('diagnostic reports the actual package build version',()=>{
 const pkg=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'));
 const version=displayGameVersion(pkg.version);
 const c=new PerformanceCapture({gameVersion:version});
 c.start(15);c.stop();assert.equal(c.report().gameVersion,version);
 assert.equal(displayGameVersion('11.9.9-patch.14.3'),'11.9.9.14.3');
 assert.equal(displayGameVersion('12.0.0'),'12.0.0');
 const main=readFileSync(new URL('../scripts/main.js',import.meta.url),'utf8');
 assert.match(main,/gameVersion:displayGameVersion\(packageInfo\.version\)/);
});
