import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {LavaLighting} from '../scripts/lavaLighting.js';
import {lavaLightBudget,lavaLightProfile,lavaClusterSize,exposedLavaLight,selectLavaLights,lightPathOpen,thermalLightPulse} from '../scripts/lavaLightSources.js';
test('every quality retains light and thermal intensity, range and warm tint vary by band',()=>{
 assert.deepEqual(['low','medium','high'].map(lavaLightBudget),[1,2,3]);
 for(let b=1;b<=3;b++){
  assert.ok(lavaLightProfile(b).intensity>lavaLightProfile(b-1).intensity);
  assert.ok(lavaLightProfile(b).range>lavaLightProfile(b-1).range);
 }
 assert.ok(lavaLightProfile(0).intensity>0);
 assert.ok(lavaLightProfile(3,3).intensity>lavaLightProfile(3,.1).intensity);
 assert.ok(lavaLightProfile(3,1,true).intensity<lavaLightProfile(3,1).intensity);
 for(let t=0;t<10000;t+=100)assert.ok(Math.abs(thermalLightPulse(t,3)-1)<=.054);
});
test('sources are outside solid roofs and sealed rooms do not activate nearby lights',()=>{
 assert.ok(Math.abs(exposedLavaLight(0,0,2.5,3.5,()=>true).y-4.65)<1e-8);
 assert.equal(exposedLavaLight(0,0,2.5,3.5,()=>false),null);
 const side=exposedLavaLight(0,0,2.5,3.5,(x,y,z)=>y===3&&z===0&&(x===0||x===1));
 assert.equal(side.x,.62);assert.equal(side.y,3);
 const a={x:0,y:4,z:0},b={x:6,y:4,z:0,band:3,volume:2};
 assert.equal(lightPathOpen(a,b,(x)=>x!==3),false);
 assert.equal(selectLavaLights([b],a,'low',(x)=>x!==3).length,0);
 assert.equal(selectLavaLights([b],a,'low',()=>true).length,1);
});
test('nearest exposed sources share a bounded pool instead of one light per liquid column',()=>{
 const p={x:0,y:4,z:0};
 const sources=Array.from({length:50},(_,i)=>({x:i%10,z:Math.floor(i/10)*4,y:4,band:3,volume:1}));
 for(const quality of ['low','medium','high']){
  const result=selectLavaLights(sources,p,quality,()=>true);
  assert.equal(result.length,lavaLightBudget(quality));
  assert.ok(result.every(s=>s.intensity>=30&&s.range<=32));
  assert.ok(result.every((s,i)=>result.slice(0,i).every(q=>(q.x-s.x)**2+(q.y-s.y)**2+(q.z-s.z)**2>=12)));
 }
});
function fixture(){
 const layers=[new Map([[4*32+4,{bottom:2.5,top:3.5,kind:'lava',thermalBand:3}],[4*32+9,{bottom:2.5,top:3.5,kind:'lava',thermalBand:2}],[9*32+4,{bottom:2.5,top:3.5,kind:'lava',thermalBand:3}]])];
 const chunk={loaded:true,position:{x:0,z:0},dynamicRegionalLavaLayers:layers,regionalLavaRuntimeOwned:true};
 const runtime={cells:new Map(),rockHeat:new Map(),sources:new Map()};
 const world={type:'classic',regions:null,chunkSize:{width:32,height:80},getChunk:(x,z)=>x===0&&z===0?chunk:null,getBlockId:()=>0,hydrology:{regionalLava:runtime}};
 const scene=new THREE.Scene(),lighting=new LavaLighting(scene,world);
 return {chunk,runtime,world,scene,lighting};
}
test('real Three.js light objects stay active on low quality and reset when a world changes',()=>{
 const {chunk,runtime,lighting,scene}=fixture(),position={x:4,y:5,z:4};
 for(let t=1000;t<=2000;t+=250)lighting.update(position,t,'low');
 assert.equal(lighting.lights.filter(l=>l.visible).length,1);
 const first=lighting.lights[0];assert.ok(first.isPointLight&&first.intensity>20&&first.distance>=12);
 assert.equal(first.castShadow,false);
 lighting.update(position,2010,'high');lighting.update(position,2260,'high');
 assert.equal(lighting.lights.filter(l=>l.visible).length,3);
 lighting.update(position,2270,'medium');
 assert.equal(lighting.lights.filter(l=>l.visible).length,2);
 chunk.dynamicRegionalLavaLayers=[new Map()];runtime.cells=new Map();
 lighting.update(position,2280,'medium');
 assert.ok(lighting.lights.every(l=>!l.visible&&l.intensity===0));
 assert.equal(scene.children.filter(l=>l.isPointLight).length,3);
});
test('hot rock does not create floating light sources; the thermal simulation remains independent',()=>{
 const {chunk,runtime,world,lighting}=fixture(),position={x:4,y:5,z:4};
 chunk.dynamicRegionalLavaLayers=[new Map()];
 const rock={x:4,y:3,z:4,temperature:900};runtime.rockHeat.set('4,3,4',rock);
 world.getBlockId=(x,y,z)=>x===4&&y===3&&z===4?3:0;
 for(let t=1000;t<=2250;t+=250)lighting.update(position,t,'low');
 assert.equal(lighting.lights[0].visible,false);
 assert.equal(rock.temperature,900);
 assert.equal(lavaLightProfile(3,1,true).intensity,0);
});
test('lava emitter elevation falls back under ceilings rather than entering solid blocks',()=>{
 const open=(x,y,z)=>y<5;
 const p=exposedLavaLight(0,0,2.5,3.5,open);
 assert.ok(p.y>3.5&&p.y<4.4);
 assert.ok(open(0,Math.floor(p.y+.5),0));
 const result=selectLavaLights([{...p,band:3,volume:1,clearance:p.y-3.5}],{x:0,y:4,z:0},'low',open);
 assert.ok(result[0].intensity<lavaLightProfile(3).intensity);
});

test('lava activation begins outside the lighting radius, including hot pools up to 56 blocks',()=>{
 const p={x:0,y:4,z:0};
 for(const [band,range,activation] of [[0,8,28],[1,12,28],[2,18,36],[3,24,44]]){
  const profile=lavaLightProfile(band);
  assert.equal(profile.range,range);assert.equal(profile.activation,activation);
  assert.equal(selectLavaLights([{x:activation-4,y:4,z:0,band,volume:1}],p,'low',()=>true).length,1);
  assert.equal(selectLavaLights([{x:activation,y:4,z:0,band,volume:1}],p,'low',()=>true).length,0);
 }
 const lake=lavaLightProfile(3,1,false,16);
 assert.equal(lake.range,32);assert.equal(lake.activation,56);
 assert.equal(selectLavaLights([{x:50,y:4,z:0,band:3,volume:1,cluster:16}],p,'low',()=>true).length,1);
 assert.equal(selectLavaLights([{x:50,y:4,z:0,band:3,volume:1,cluster:16}],p,'low',x=>x!==35).length,0);
});
test('large pools count connected molten neighbors only, never different floors or solid partitions',()=>{
 const cells=new Map();
 for(let x=0;x<5;x++)for(let z=0;z<5;z++){
  const p={key:x+','+z,x,z,columnX:x,columnZ:z,bottom:2.5,top:3.5,band:3,volume:1};
  cells.set(p.key,[p]);
 }
 const lookup=(x,z)=>cells.get(x+','+z);
 const p=lookup(2,2)[0];
 assert.equal(lavaClusterSize(p,lookup),16);
 assert.equal(lavaClusterSize(p,lookup,(x,y,z)=>x===2&&z===2),1);
 assert.equal(lavaClusterSize({...p,rock:true},lookup),1);
 assert.equal(lavaClusterSize({...p,bottom:8.5,top:9.5},lookup),1);
});

test('an occluded lava column cannot suppress a visible alternative in the same light bin',()=>{
 const {chunk,world,lighting}=fixture(),position={x:0,y:4,z:4};
 chunk.dynamicRegionalLavaLayers=[new Map([
  [4*32+4,{bottom:2.5,top:3.5,kind:'lava',thermalBand:3}],
  [6*32+4,{bottom:2.5,top:3.5,kind:'lava',thermalBand:3}]
 ])];
 world.getBlockId=(x,y,z)=>x===2&&y===4&&z===4?3:0;
 const hidden={x:4,y:4.65,z:4},visible={x:4,y:4.65,z:6};
 const open=(x,y,z)=>world.getBlockId(x,y,z)===0;
 assert.equal(lightPathOpen(position,hidden,open),false);
 assert.equal(lightPathOpen(position,visible,open),true);
 lighting.update(position,1000,'low');
 assert.equal(lighting.targets.length,1);
 assert.equal(lighting.targets[0].z,6);
 assert.equal(lighting.lights[0].visible,true);
 assert.equal(lighting.lights[0].position.z,6);
 for(let t=1250;t<=2000;t+=250)lighting.update(position,t,'low');
 assert.ok(lighting.lights[0].intensity>20);
});

test('voxel traversal rejects a corner leak, negative-coordinate wall, and closed endpoint',()=>{
 const p={x:0,y:4,z:0},q={x:3,y:7,z:3};
 assert.equal(lightPathOpen(p,q,(x,y,z)=>!(x===1&&y===4&&z===0)),false);
 assert.equal(lightPathOpen(p,q,()=>true),true);
 assert.equal(lightPathOpen({x:-2,y:4,z:0},{x:-5,y:4,z:0},x=>x!==-3),false);
 assert.equal(lightPathOpen(p,q,(x,y,z)=>!(x===3&&y===7&&z===3)),false);
 assert.equal(lightPathOpen(p,p,()=>false),false);
});
test('a lava light shuts off on cooling, disappearance, solid obstruction and unload before the next selection',()=>{
 for(const cause of ['crust','removed','wall','roof','unloaded']){
  const {chunk,world,lighting}=fixture(),position={x:0,y:4,z:4};
  chunk.dynamicRegionalLavaLayers=[new Map([[4*32+4,{bottom:2.5,top:3.5,thermalBand:3}]])];
  for(let t=0;t<=1000;t+=250)lighting.update(position,t,'low');
  assert.ok(lighting.lights[0].intensity>20,cause);
  const c=chunk.dynamicRegionalLavaLayers[0].get(132);
  if(cause==='crust')c.crust=true;
  if(cause==='removed')chunk.dynamicRegionalLavaLayers[0].delete(132);
  if(cause==='wall')world.getBlockId=(x,y,z)=>x===2?3:0;
  if(cause==='roof')world.getBlockId=(x,y,z)=>x===4&&y>=4?3:0;
  if(cause==='unloaded')chunk.loaded=false;
  lighting.update(position,1010,'low');
  assert.ok(lighting.lights.every(l=>!l.visible&&l.intensity===0),cause);
 }
});
test('a different liquid layer does not keep a vanished emitter alive',()=>{
 const {chunk,lighting}=fixture(),position={x:4,y:5,z:4};
 chunk.dynamicRegionalLavaLayers=[new Map([[132,{bottom:2.5,top:3.5,thermalBand:3}]])];
 for(let t=0;t<=1000;t+=250)lighting.update(position,t,'low');
 assert.ok(lighting.lights[0].visible);
 chunk.dynamicRegionalLavaLayers=[new Map([[132,{bottom:8.5,top:9.5,thermalBand:3}]])];
 lighting.update(position,1010,'low');assert.equal(lighting.lights[0].visible,false);
});
test('waterfall identity stays constant as the sample moves and is invalidated when the fall ends',()=>{
 const {chunk,lighting}=fixture();
 const cell={bottom:2.5,top:3.5,fallTop:20,thermalBand:3};
 chunk.dynamicRegionalLavaLayers=[new Map([[132,cell]])];
 lighting.update({x:4,y:12,z:4},1000,'low');
 const key=lighting.targets[0].key;assert.ok(key.startsWith('fall,'));
 lighting.update({x:4,y:15,z:4},1010,'low');
 assert.equal(lighting.targets[0].key,key);
 assert.ok(lighting.lights[0].visible);
 delete cell.fallTop;lighting.update({x:4,y:15,z:4},1020,'low');
 assert.equal(lighting.lights[0].visible,false);
});
test('legacy lava column cooling invalidates its light between selections',()=>{
 const {chunk,world,lighting}=fixture(),position={x:4,y:5,z:4};
 world.type='lava';chunk.dynamicRegionalLavaLayers=[];
 chunk.waterColumns=[];chunk.hydrologyGround=[];chunk.hydrologyGround[132]=2.5;
 const cell={kind:'lava',y:3.5,depth:1};chunk.waterColumns[132]=cell;
 for(let t=0;t<=1000;t+=250)lighting.update(position,t,'low');
 assert.ok(lighting.lights[0].visible);
 cell.coolingStage=2;lighting.update(position,1010,'low');
 assert.equal(lighting.lights[0].visible,false);
});
