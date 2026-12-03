import test from 'node:test';
import assert from 'node:assert/strict';
import {eruptionPhase,magmaIntrusion} from '../scripts/regionalVolcanism.js';
import {lavaTransfer,validateRegionalLava,RegionalLavaRuntime} from '../scripts/regionalLavaRuntime.js';
import {aquiferRecharge,aquiferRelease,regionalRunoff} from '../scripts/regionalHydrology.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
test('activity follows saved calendar and extinct volcanoes never erupt',()=>{
 const site={state:'active',activity:.17,radius:80,x:0,z:0};
 const stages=new Set();
 for(let i=0;i<96;i++){const clock={day:1+Math.floor(i/12),timeMs:(i%12)*100000};const a=eruptionPhase(site,clock);stages.add(a.stage);assert.deepEqual(a,eruptionPhase(site,clock));assert.ok(a.output>=0&&a.output<=1);assert.equal(eruptionPhase({...site,state:'extinct'},clock).output,0);}
 assert.ok(stages.has('eruption')&&stages.has('repose')&&stages.has('pressure')&&stages.has('cooling'));
 assert.equal(magmaIntrusion(site,0,0,12,60),true);
 assert.equal(magmaIntrusion(site,100,0,12,60),false);
 assert.equal(magmaIntrusion(site,0,0,58,60),false);
});
test('lava moves only down hydraulic head, never more than available or capacity',()=>{
 const a={bottom:10.5,volume:1.8},b={bottom:9.5,volume:.1};
 const q=lavaTransfer(a,b,.5);assert.ok(q>0&&q<a.volume);
 assert.equal(lavaTransfer(a,{bottom:13.5,volume:0},.5),0);
 assert.equal(lavaTransfer(a,{bottom:9.5,volume:2.5},.5),0);
 assert.equal(lavaTransfer(a,{bottom:9.5,volume:1,cap:1},.5),0);
 const total=a.volume+b.volume;a.volume-=q;b.volume+=q;assert.ok(Math.abs(a.volume+b.volume-total)<1e-10);
});
test('lava records are bounded, unique and survive roundtrip',()=>{
 const runtime=new RegionalLavaRuntime({world:null});
 const rows=[[5,6,9.5,1.2,12]];runtime.restore(validateRegionalLava(rows));assert.deepEqual(runtime.snapshot(),rows);
 assert.throws(()=>validateRegionalLava([...rows,...rows]));assert.throws(()=>validateRegionalLava([[0,0,1.5,3,0]]));
});
test('rain/melt recharge and underground withdrawal conserve admitted volume',()=>{
 let volume=0,admitted=0,released=0;
 for(let i=0;i<200;i++){const r=aquiferRecharge(volume,{rain:1,melt:.01,conductance:.009,dt:.5});volume=r.volume;admitted+=r.admitted;const q=aquiferRelease(volume,1,.02,.5);volume-=q;released+=q;assert.ok(volume>=0&&volume<=2);}
 assert.ok(Math.abs(admitted-released-volume)<1e-9);
 assert.equal(aquiferRecharge(0,{rain:1,conductance:0,dt:5}).admitted,0);
 assert.equal(aquiferRelease(0,1,.1,1),0);
});
test('regional runoff bounded and deterministic; legacy unchanged',()=>{
 const p=validateRegionProfile({...makeRegionProfile('custom',42,[{id:'snowMountain',weight:100}]),hydrologyVersion:1});
 let values=[];for(let day=1;day<=48;day++){let c={day,timeMs:0},v=regionalRunoff(p,42,100,100,c);assert.ok(v>=.18&&v<=1.65);assert.equal(v,regionalRunoff(p,42,100,100,c));values.push(v);}
 assert.ok(Math.max(...values)-Math.min(...values)>.1);
 assert.equal(regionalRunoff(null,42,0,0,{day:1,timeMs:0}),1);
});
