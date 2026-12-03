import test from 'node:test';
import assert from 'node:assert/strict';
import {BasinHydrology} from '../scripts/basinHydrology.js';
import {WaterEnvironment,ENVIRONMENT_LIMIT,SNOW_HISTORY_LIMIT,EnvironmentalCoverMap} from '../scripts/waterEnvironment.js';
import {frozenTerrainSurface,evolveSnow} from '../scripts/snowEvolution.js';
import {snowSurfaces} from '../scripts/snowSurfaces.js';
function fixture(id=2){
 const chunk={loaded:true,position:{x:0,z:0},waterColumns:Array(1024).fill(null),hydrologyGround:new Float32Array(1024).fill(5.5)};
 const world={type:'snow',chunkSize:{width:32,height:16},params:{seed:0,terrain:{waterOffset:0}},getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:(x,y,z)=>y<=4?3:y===5?id:0};
 const env=new WaterEnvironment(world),b=new BasinHydrology({world,environment:env,onChange(){}});world.hydrology={environment:env,basins:b};
 const {spans,top,snowTop}=b.readSpans(0,0),column={x:0,z:0,chunk,index:0,top,snowTop,nodes:spans.map(c=>({...c,volume:0,kind:'lake'}))};
 b.columns.set('0,0',column);return {world,env,b,column};
}
test('repeated basin publication preserves the elapsed snow clock on dirt, roofs, glass and leaves',()=>{
 for(const id of [1,2,3,7,12,16,17,20,32,33,49]){
  const {env,b,column}=fixture(id);
  b.writeColumn('0,0',column);
  const c=env.readColumn(0,0);assert.equal(c.snowTop,5);c.snowTime=1;
  for(let i=0;i<24;i++)b.writeColumn('0,0',column);
  const next=env.readColumn(0,0);assert.equal(next.snowTime,1);
  env.updateSnow(next,{snow:1,temperature:-5},7-next.snowTime);
  assert.ok(env.snow.get('0,0').depth>.014);
  assert.equal(env.snow.get('0,0').y,5);
 }
});
test('a saturated global snow cache allows new nearby roofs without removing local snow',()=>{
 const {env}=fixture(16);env.snow.set('1,0',{x:1,z:0,y:5,depth:.1});
 for(let i=1;i<ENVIRONMENT_LIMIT;i++)env.snow.set((100+i)+',0',{x:100+i,z:0,y:5,depth:.1});
 env.updateSnow({x:0,z:0,top:5},{snow:1,temperature:-5},4);
 assert.ok(env.snow.has('0,0'));assert.ok(env.snow.has('1,0'));assert.equal(env.snow.size,ENVIRONMENT_LIMIT+1);assert.ok(env.snow.has('101,0'));assert.ok(env.snow.size<=SNOW_HISTORY_LIMIT);
});
test('natural frozen surface remains the original voxel, construction keeps a raised ice layer',()=>{
 let r={depth:.12};for(let i=0;i<90;i++)r=evolveSnow(r,{temperature:-5},1);
 for(const id of [1,2,3,8,10,14,19,27])assert.ok(frozenTerrainSurface(id,r));
 for(const id of [15,16,17,28,32,33,49,51])assert.equal(frozenTerrainSurface(id,r),false);
 const natural=snowSurfaces([{x:0,z:0,y:5,id:2,...r}]),roof=snowSurfaces([{x:0,z:0,y:5,id:16,...r}]);
 assert.ok(natural.ice.length>0&&roof.ice.length>0);
 const maxY=a=>Math.max(...a.filter((_,i)=>i%3===1));
 assert.ok(maxY(natural.ice)<5.51);assert.ok(maxY(roof.ice)>5.6);
 for(let i=0;i<1000;i++)r=evolveSnow(r,{temperature:12},1);
 assert.equal(frozenTerrainSurface(2,r),false);
});

test('expanded snow history is indexed by loaded chunks and never silently prunes remote snow',()=>{
 const map=new EnvironmentalCoverMap();map.set('0,0',{x:0,z:0,y:5,depth:.1});map.set('-1,0',{x:-1,z:0,y:5,depth:.1});map.set('640,0',{x:640,z:0,y:5,depth:.1});
 const world={chunkSize:{width:32},chunkIndex:new Map([['0,0',{loaded:true,position:{x:0,z:0}}]])};
 assert.deepEqual([...map.loadedEntries(world)].map(([k])=>k),['0,0']);map.delete('0,0');assert.equal(map.byChunk.has('0,0'),false);assert.equal(map.size,2);
 const {env}=fixture();for(let i=0;i<SNOW_HISTORY_LIMIT;i++)env.snow.set((100+i)+',0',{x:100+i,z:0,y:5,depth:.1});
 env.updateSnow({x:0,z:0,top:5},{snow:1,temperature:-5},4);assert.equal(env.snow.size,SNOW_HISTORY_LIMIT);assert.ok(env.snow.has('100,0'));
});
