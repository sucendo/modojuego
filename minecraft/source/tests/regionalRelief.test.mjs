import test from 'node:test';
import assert from 'node:assert/strict';
import {SimplexNoise} from 'three/addons/math/SimplexNoise.js';
import {RNG} from '../scripts/rng.js';
import {advancedSurfaceHeight} from '../scripts/terrainV10.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
import {regionalReliefHeight,reliefTarget} from '../scripts/regionalRelief.js';
import {hydrographyColumnV1142} from '../scripts/hydrographyV1142.js';
import {makeHybridContext,hybridHydrologyColumn} from '../scripts/hybridHydrology.js';
import {MapTerrain} from '../scripts/mapTerrain.js';
const params={seed:2397,terrain:{scale:115,magnitude:11,offset:9,waterOffset:3},biomes:{scale:500,variation:{scale:50,amplitude:.2},tundraToTemperate:.25,temperateToJungle:.5,jungleToDesert:.75}};
const simplex=new SimplexNoise(new RNG(params.seed));
const single=id=>makeRegionProfile('custom',params.seed,[{id,weight:100}]);
const base=(x,z)=>advancedSurfaceHeight(simplex,params,'snow',x,z,80);
const height=(p,x,z)=>regionalReliefHeight(simplex,params,'snow',x,z,base(x,z),p);
test('regional relief is deterministic, bounded, and differs across relief profiles',()=>{
 const ids=['prairie','snowMountain','dryMountain','steppe','canyon','swamp','islands','volcanic','temperate'];
 const stats=ids.map(id=>{const p=single(id),a=[];for(let x=0;x<600;x+=8)for(let z=0;z<600;z+=8){const h=height(p,x,z);assert.ok(h>=1&&h<=71);a.push(h);}return {id,max:Math.max(...a),min:Math.min(...a),mean:a.reduce((a,b)=>a+b,0)/a.length};});
 const get=id=>stats.find(r=>r.id===id);
 assert.ok(get('snowMountain').mean>get('prairie').mean+8);assert.ok(get('islands').min<=3);assert.ok(get('volcanic').max>35);assert.ok(get('canyon').max-get('canyon').min>12);
 assert.equal(height(single('snowMountain'),421,555),height(single('snowMountain'),421,555));
});
test('existing regional saves and both immutable protected rectangles retain exact original heights',()=>{
 const p=single('snowMountain');const old={...p};delete old.reliefVersion;delete old.reliefProtectedBounds;
 const guarded=validateRegionProfile({...p,protectedBounds:[-100,-100,100,100],reliefProtectedBounds:[-400,-400,400,700]});
 for(const [x,z] of [[0,0],[300,500],[-400,700]])assert.equal(height(guarded,x,z),base(x,z));
 for(let z=600;z<1600;z+=7)assert.equal(height(old,0,z),base(0,z));
 assert.throws(()=>validateRegionProfile({...p,reliefProtectedBounds:[0,0,-1,1]}));
});
test('existing river and lake columns, flow and sources are identical with regional relief enabled',()=>{
 const p=single('snowMountain'),relief=(x,z,h)=>regionalReliefHeight(simplex,params,'snow',x,z,h,p);
 let wet=0,changed=0;
 for(let x=-250;x<250;x+=4)for(let z=-250;z<250;z+=4){
 const a=hydrographyColumnV1142(simplex,params,'snow',x,z,params.seed,base),b=hydrographyColumnV1142(simplex,params,'snow',x,z,params.seed,base,undefined,relief);
 assert.equal(a.waterY,b.waterY);assert.equal(a.kind,b.kind);
 if(a.waterY!==null){wet++;assert.deepEqual(a,b);}else if(a.height!==b.height)changed++;
 }assert.ok(wet>0);assert.ok(changed>100);
});
test('map and hybrid generator share the new height, old cells remain unchanged',()=>{
 const p=single('prairie'),hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3},set=new Set(hybrid.protectedChunks);
 const world={params,type:'snow',regions:p,terrainVersion:6,hybrid,hybridProtectedSet:set,hybridLegacySet:new Set(),hybridV1Set:new Set(),hybridV2Set:new Set(),chunkSize:{height:80}};
 const map=new MapTerrain(world);
 for(const [x,z] of [[150,200],[320,270],[-250,350],[600,700]]){
 const cx=Math.floor(x/32),cz=Math.floor(z/32),ctx=makeHybridContext(set,new Set(),hybrid,cx,cz,p);
 assert.equal(map.sample(x,z).height,hybridHydrologyColumn(simplex,params,'snow',x,z,ctx).height);
 }
 const guarded={...p,reliefProtectedBounds:[-500,-500,500,500]};
 world.regions=guarded;const x=320,z=270,ctx=makeHybridContext(set,new Set(),hybrid,10,8);
 assert.equal(map.sample(x,z).height,hybridHydrologyColumn(simplex,params,'snow',x,z,ctx).height);
});
test('volcanic relief has a crater and a higher rim, without lava generation',()=>{
 let center=null;for(let x=60;x<=160;x+=2)for(let z=60;z<=160;z+=2){const h=reliefTarget({noise:()=>0},params,'volcanic',x,z);if(!center||h>center.h)center={x,z,h};}
 assert.ok(center.h>35);let pit=Infinity;for(let x=94;x<=130;x+=2)for(let z=94;z<=130;z+=2)pit=Math.min(pit,reliefTarget({noise:()=>0},params,'volcanic',x,z));assert.ok(center.h-pit>5);
});

test('orography cannot erase water retained by the older hybrid transition',()=>{
 const p=single('snowMountain'),hybrid={sourceVersion:5,protectedChunks:['7,7'],blendBlocks:96,hydrographyVersion:3},set=new Set(hybrid.protectedChunks);
 let checked=0;
 for(let cx=4;cx<=10;cx++)for(let cz=4;cz<=10;cz++){
  const a=makeHybridContext(set,new Set(),hybrid,cx,cz),b=makeHybridContext(set,new Set(),hybrid,cx,cz,p);
  for(let x=cx*32;x<cx*32+32;x+=4)for(let z=cz*32;z<cz*32+32;z+=4){
   const old=hybridHydrologyColumn(simplex,params,'snow',x,z,a),next=hybridHydrologyColumn(simplex,params,'snow',x,z,b);
   assert.equal(next.waterY,old.waterY);assert.equal(next.kind,old.kind);
   if(old.waterY!==null){assert.equal(next.height,old.height);checked++;}
  }
 }
 assert.ok(checked>0);
});
