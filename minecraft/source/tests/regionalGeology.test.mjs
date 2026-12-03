import test from 'node:test';
import assert from 'node:assert/strict';
import {SimplexNoise} from 'three/addons/math/SimplexNoise.js';
import {RNG} from '../scripts/rng.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
import {regionalGeologyColumn,regionalUndergroundBlock} from '../scripts/regionalGeology.js';
const params={seed:2397},s=new SimplexNoise(new RNG(params.seed));
const profile=id=>makeRegionProfile('custom',params.seed,[{id,weight:100}]);
test('each geology creates its own coherent natural deposits',()=>{
 const expected={snowMountain:57,temperate:58,dryMountain:59,prairie:55,swamp:55,volcanic:61};
 for(const [name,id] of Object.entries(expected)){
 const p=profile(name),counts=new Map();
 for(let x=120;x<340;x+=4)for(let z=120;z<340;z+=4){const c=regionalGeologyColumn(s,params,x,z,p);assert.ok(c);for(let y=3;y<45;y++){const id=regionalUndergroundBlock(s,x,y,z,48,3,c);counts.set(id,(counts.get(id)||0)+1);}}
 assert.ok(counts.get(id)>500,name+' expected material');
 if(name==='volcanic')assert.ok(counts.get(60)>0);
 }
});
test('existing ore, air, artificial blocks, bedrock and all protected columns are untouched',()=>{
 const p=profile('temperate'),c=regionalGeologyColumn(s,params,220,220,p);
 for(const id of [0,4,5,16,19,29,30,31,35,62])assert.equal(regionalUndergroundBlock(s,220,15,220,40,id,c),id);
 assert.equal(regionalUndergroundBlock(s,220,2,220,40,3,c),3);
 for(const opts of [{water:true},{bank:true},{mix:.99},{type:'lava'}])assert.equal(regionalGeologyColumn(s,params,220,220,p,opts),null);
 const old={...p};delete old.geologyVersion;assert.equal(regionalGeologyColumn(s,params,220,220,old),null);
 const guarded=validateRegionProfile({...p,protectedBounds:[0,0,100,100],geologyProtectedBounds:[-200,-200,300,300]});
 assert.equal(regionalGeologyColumn(s,params,220,220,guarded),null);
 assert.ok(regionalGeologyColumn(s,params,800,800,guarded));
 assert.throws(()=>validateRegionProfile({...p,geologyProtectedBounds:[0,0,-1,1]}));
});
test('copper occurs in bounded coherent shallow veins and all results are deterministic',()=>{
 const p=profile('snowMountain');let copper=0;
 for(let x=0;x<150;x+=2)for(let z=0;z<150;z+=2){const c=regionalGeologyColumn(s,params,x,z,p);assert.deepEqual(c,regionalGeologyColumn(s,params,x,z,p));for(let y=3;y<40;y++){const id=regionalUndergroundBlock(s,x,y,z,45,3,c);if(id===62){assert.ok(y>=7&&y<=35&&45-y>=5);copper++;}}}assert.ok(copper>0);assert.ok(copper<150*150*40*.1);
});
