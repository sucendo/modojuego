import test from 'node:test';
import assert from 'node:assert/strict';
import {SimplexNoise} from 'three/addons/math/SimplexNoise.js';
import {RNG} from '../scripts/rng.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
import {regionalCaveColumn,regionalCaveAt} from '../scripts/regionalCaves.js';
const params={seed:2397},s=new SimplexNoise(new RNG(params.seed));
const p=makeRegionProfile('custom',params.seed,[{id:'temperate',weight:100}]);
const rock=type=>({rock:type,fold:.2});
test('rock-specific passages are deterministic, with deep floors and a five-block roof',()=>{
 const stats={};
 for(const type of ['limestone','granite','volcanic','sandstone','sedimentary','clay']){
  let columns=0,longest=0,volume=0;
  for(let x=120;x<360;x+=3)for(let z=120;z<360;z+=3){
   const r=regionalCaveColumn(s,params,x,z,45,p,rock(type));assert.deepEqual(r,regionalCaveColumn(s,params,x,z,45,p,rock(type)));
   if(!r)continue;columns++;for(const [lo,hi] of r){assert.ok(lo>=4&&hi<=40&&hi>lo);longest=Math.max(longest,hi-lo+1);}
   for(let y=4;y<=40;y++)if(regionalCaveAt(r,y))volume++;
  }
  assert.ok(columns>0,type);assert.ok(volume<80*80*37*.45,type);stats[type]={columns,longest,volume};
 }
 assert.ok(stats.granite.longest>stats.volcanic.longest);
 assert.ok(stats.limestone.longest>stats.sandstone.longest);
 assert.ok(stats.clay.volume<stats.limestone.volume);
});
test('protected, wet, riverbank, shallow, legacy and lava columns cannot acquire regional cavities',()=>{
 const g=validateRegionProfile({...p,cavesProtectedBounds:[-200,-200,300,300]});
 assert.equal(regionalCaveColumn(s,params,220,220,45,g,rock('limestone')),null);
 const old={...p};delete old.cavesVersion;
 assert.equal(regionalCaveColumn(s,params,220,220,45,old,rock('limestone')),null);
 for(const opts of [{water:true},{bank:true},{mix:.99},{type:'lava'}])assert.equal(regionalCaveColumn(s,params,220,220,45,p,rock('limestone'),opts),null);
 assert.equal(regionalCaveColumn(s,params,220,220,12,p,rock('limestone')),null);
 assert.equal(regionalCaveColumn(s,params,32,32,45,p,rock('limestone')),null);
 assert.throws(()=>validateRegionProfile({...p,cavesProtectedBounds:[0,0,-1,1]}));
 const invalid={...p};delete invalid.geologyVersion;assert.throws(()=>validateRegionProfile(invalid));
});
test('adjacent chunk samples are independent of order and match across the boundary',()=>{
 const points=[];for(let x=310;x<=330;x++)for(let z=310;z<=330;z++)points.push([x,z]);
 const read=([x,z])=>regionalCaveColumn(s,params,x,z,50,p,rock('limestone'));
 assert.deepEqual(points.map(read),points.slice().reverse().map(read).reverse());
});
