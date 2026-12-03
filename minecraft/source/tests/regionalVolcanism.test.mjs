import test from 'node:test';
import assert from 'node:assert/strict';
import {SimplexNoise} from 'three/addons/math/SimplexNoise.js';
import {RNG} from '../scripts/rng.js';
import {volcanoSite,reliefTarget} from '../scripts/regionalRelief.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
import {regionalVolcanoAt,regionalLavaPool,regionalLavaGeometry,volcanicWeather} from '../scripts/regionalVolcanism.js';
import {regionalLavaSpans,playerTouchesLava} from '../scripts/lavaContact.js';
import {evolveSoil} from '../scripts/soilEvolution.js';
import {soilTransition} from '../scripts/soilMoisture.js';
const params={seed:2397,terrain:{waterOffset:3}},s=new SimplexNoise(new RNG(params.seed));
const p=makeRegionProfile('custom',params.seed,[{id:'volcanic',weight:100}]);
const sites={};for(let x=-1000;x<1000;x+=224)for(let z=-1000;z<1000;z+=224){const site=volcanoSite(x,z,params.seed),v=regionalVolcanoAt(p,params.seed,site.x,site.z);if(v)sites[v.state]=v;}
test('activity and crater locations are deterministic; all three states occur',()=>{
 assert.deepEqual(Object.keys(sites).sort(),['active','dormant','extinct']);
 for(const v of Object.values(sites))assert.deepEqual(v,regionalVolcanoAt(p,params.seed,v.x,v.z));
 const a=sites.active;assert.ok(volcanicWeather(p,params.seed,a.x,a.z,8,{day:2}).heat>volcanicWeather(p,params.seed,a.x,a.z,30,{day:2}).heat);
 assert.equal(volcanicWeather(p,params.seed,sites.extinct.x,sites.extinct.z,8,{day:2}).heat,0);
});
test('lava pools have bounded depth, unchanged relief, and never replace wet or protected terrain',()=>{
 const a=sites.active,x=Math.round(a.x),z=Math.round(a.z),h=Math.round(reliefTarget(s,params,'volcanic',x,z)),pool=regionalLavaPool(s,params,x,z,h,p);
 assert.ok(pool);assert.ok(pool.top-pool.bottom<=5);
 for(const opts of [{water:true},{bank:true},{mix:.99},{supported:false},{type:'lava'}])assert.equal(regionalLavaPool(s,params,x,z,h,p,opts),null);
 for(const v of [sites.dormant,sites.extinct])assert.equal(regionalLavaPool(s,params,v.x,v.z,Math.round(reliefTarget(s,params,'volcanic',v.x,v.z)),p),null);
 const protectedProfile=validateRegionProfile({...p,volcanoProtectedBounds:[x-128,z-128,x+128,z+128]});
 assert.equal(regionalVolcanoAt(protectedProfile,params.seed,x,z),null);
 const old={...p};delete old.volcanoVersion;assert.equal(regionalVolcanoAt(old,params.seed,x,z),null);
 assert.equal(regionalVolcanoAt(makeRegionProfile('custom',params.seed,[{id:'temperate',weight:100}]),params.seed,x,z),null);
});
test('regional lava stays separate from water and is visible and dangerous only in exposed volume',()=>{
 const cell={bottom:4.5,top:5.25,kind:'lava'},cells=new Map([[5,cell]]),ids=new Map();
 const blockAt=(x,y,z)=>ids.get([x,y,z].join(','))||0;
 assert.ok(regionalLavaGeometry(cells,4,blockAt,()=>null).length>0);
 const chunk={position:{x:0,z:0},loaded:true,regionalLavaColumns:cells,waterColumns:Array(16).fill(null)};
 const world={type:'classic',chunkSize:{width:4},getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:blockAt};
 const player={position:{x:1,y:6,z:1},radius:.5,height:1.75};
 assert.equal(playerTouchesLava(world,player),true);assert.equal(chunk.waterColumns[5],null);
 ids.set('1,5,1',3);assert.equal(playerTouchesLava(world,player),false);assert.equal(regionalLavaGeometry(cells,4,blockAt,()=>null).length,0);
 ids.clear();
 const water={kind:'lake',bed:4.5,y:5,depth:.75};chunk.waterColumns[5]=water;
 assert.deepEqual(regionalLavaSpans(cell,water,()=>0),[]);assert.equal(playerTouchesLava(world,player),false);
});
test('hot ash dries exposed grass without converting construction or wet ground',()=>{
 let r={moisture:.4,growth:0,dry:0};const w={temperature:38,hour:12,ash:.8,volcanicHeat:22};
 for(let i=0;i<5;i++)r=evolveSoil(r,w,8,{id:1});
 assert.equal(soilTransition(1,r,{scorching:true}),2);assert.equal(soilTransition(1,r,{scorching:true,wet:true}),1);
 assert.equal(soilTransition(16,r,{scorching:true}),16);
});
