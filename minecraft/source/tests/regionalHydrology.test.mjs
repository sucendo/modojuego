import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
import {regionalRiverRegime} from '../scripts/regionalHydrology.js';
import {hydrographyColumnV1142,hydrographyDebugNetworkV1142} from '../scripts/hydrographyV1142.js';
import {regionalReliefHeight} from '../scripts/regionalRelief.js';
import {advancedSurfaceHeight,V10_HEIGHT} from '../scripts/terrainV10.js';
import {hybridHydrologyColumn,makeHybridContext} from '../scripts/hybridHydrology.js';
const params={seed:345,terrain:{scale:100,magnitude:8,offset:6,waterOffset:4}};
const noise={noise(x,z){return Math.sin(x*1.7+z*.92)*Math.cos(x*.81-z*1.13);}};
const p=id=>validateRegionProfile({...makeRegionProfile('custom',345,[{id,weight:100}]),hydrologyVersion:1});
const base=(x,z)=>advancedSurfaceHeight(noise,params,'classic',x,z,V10_HEIGHT);
const sample=(profile,x,z)=>hydrographyColumnV1142(noise,params,'classic',x,z,345,base,undefined,null,profile);
test('regional regime is deterministic, bounded, and wet regions exceed deserts',()=>{
 const wet=regionalRiverRegime(p('jungle'),345,100,100),dry=regionalRiverRegime(p('desert'),345,100,100);
 assert.ok(wet.sourceChance>dry.sourceChance*3);
 assert.ok(wet.widthScale>dry.widthScale);
 assert.ok(wet.tributaryScale>dry.tributaryScale);
 assert.deepEqual(wet,regionalRiverRegime(p('jungle'),345,100,100));
});
test('new profile round trips; old profiles stay legacy and protected saves cannot silently upgrade',()=>{
 const profile=p('temperate');
 assert.deepEqual(validateRegionProfile(JSON.parse(JSON.stringify(profile))),profile);
 assert.equal(makeRegionProfile('custom',345).hydrologyVersion,undefined);
 assert.deepEqual(validateRegionProfile({...profile,protectedBounds:[0,0,100,100]}).protectedBounds,[0,0,100,100]);
 assert.throws(()=>validateRegionProfile({...profile,hydrologyVersion:2}));
});
test('regional rivers descend, have supported water, and use the same height sampler as dry terrain',()=>{
 const profile=p('snowMountain');
 const routes=hydrographyDebugNetworkV1142(noise,params,'classic',-700,-700,700,700,profile);
 assert.ok(routes.length>0);
 let wet=0;
 for(const route of routes){
  for(let i=1;i<route.path.length;i++)assert.ok(route.path[i].h<=route.path[i-1].h);
  const c=sample(profile,route.source.x,route.source.z);
  if(c.waterY!==null){wet++;assert.ok(c.waterY>c.height+.5);}
 }
 assert.ok(wet>0);
 const points=[[250,450],[-500,300],[600,-550]];
 const before=points.map(([x,z])=>sample(profile,x,z));
 for(let i=0;i<8;i++)sample(p('desert'),3000+i*176,4500);
 assert.deepEqual(points.map(([x,z])=>sample(profile,x,z)),before);
});
test('hybrid protected chunks preserve old geometry and unprotected regional sampling is shared',()=>{
 const hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};
 const set=new Set(hybrid.protectedChunks),profile=p('temperate');
 const ctx=(x,z,reg)=>makeHybridContext(set,new Set(),hybrid,Math.floor(x/32),Math.floor(z/32),reg);
 const x=45,z=45;
 assert.deepEqual(hybridHydrologyColumn(noise,params,'classic',x,z,ctx(x,z,profile)),hybridHydrologyColumn(noise,params,'classic',x,z,ctx(x,z,null)));
 const far=500;
 assert.deepEqual(hybridHydrologyColumn(noise,params,'classic',far,far,ctx(far,far,profile)),{...sample(profile,far,far),mix:1});
});
