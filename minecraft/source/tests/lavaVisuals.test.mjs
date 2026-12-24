import test from 'node:test';
import assert from 'node:assert/strict';
import {lavaVisualBand,lavaLookSettings,applyRegionalLavaLook,updateLavaAnimation,lavaSparkOffset,volcanicPlumeOffset,volcanicPlumeStrength} from '../scripts/lavaVisuals.js';
import {applyWaterMotion} from '../scripts/waterVisuals.js';
import {regionalLavaGeometry} from '../scripts/regionalVolcanism.js';
const fake=()=>({uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <color_fragment>\n#include <emissivemap_fragment>\n#include <opaque_fragment>\n}'});
test('lava thermal bands distinguish hot skin and cold rock without changing physical state',()=>{
 assert.equal(lavaVisualBand({crust:true,hotSkin:true}),-2);assert.equal(lavaVisualBand({crust:true}),-1);
 assert.equal(lavaVisualBand({thermalBand:0}),0);assert.equal(lavaVisualBand({}),3);
 assert.equal(lavaLookSettings(-1).underHeat,0);assert.equal(lavaLookSettings(-2).underHeat,1);
 for(let i=1;i<4;i++)assert.ok(lavaLookSettings(i).heat>lavaLookSettings(i-1).heat);
});
test('regional shaders share clock, program, quality but not thermal uniforms',()=>{
 const a=applyRegionalLavaLook({},3),b=applyRegionalLavaLook({},-2),sa=fake(),sb=fake();a.onBeforeCompile(sa);b.onBeforeCompile(sb);
 assert.equal(a.customProgramCacheKey(),b.customProgramCacheKey());assert.equal(sa.uniforms.lavaTime,sb.uniforms.lavaTime);
 assert.notEqual(sa.uniforms.lavaHeat,sb.uniforms.lavaHeat);assert.equal(sb.uniforms.lavaUnderHeat.value,1);
 updateLavaAnimation(1000,'low');assert.equal(sa.uniforms.lavaQuality.value,0);
 assert.match(sa.vertexShader,/modelMatrix\*vec4\(transformed/);assert.match(sa.fragmentShader,/totalEmissiveRadiance=lavaAppearance.rgb/);
});
test('legacy lava retains transition vertex path and freshwater keeps original shader',()=>{
 const l=fake(),w=fake();applyWaterMotion({},'lava',true,true,true).onBeforeCompile(l);applyWaterMotion({},'river',true,true,true).onBeforeCompile(w);
 assert.match(l.vertexShader,/waterHeightMotion/);assert.match(l.fragmentShader,/lavaPattern\(waterWorldPosition/);assert.doesNotMatch(w.fragmentShader,/lavaPattern/);
 assert.ok(!l.fragmentShader.includes('\\n'));assert.ok(l.uniforms.lavaQuality);
});
test('dense lava curtain clips solid obstructions and leaves the pool surface',()=>{
 const cells=new Map([[0,{bottom:4.5,top:5.5,fallTop:10.5,kind:'lava'}]]);
 const a=regionalLavaGeometry(cells,1,()=>0,()=>null),b=regionalLavaGeometry(cells,1,(x,y,z)=>y===8?19:0,()=>null);
 assert.ok(a.includes(.45));assert.ok(a.includes(10.5));assert.notDeepEqual(a,b);assert.ok(b.length>0);
});

test('visual impact sparks stay in a bounded arc above their source',()=>{for(let i=0;i<48;i++)for(let t=0;t<3;t+=.1){const [x,y,z]=lavaSparkOffset(i,t);assert.ok(Math.hypot(x,z)<1);assert.ok(y>=0&&y<.53);}});

test('world-space pixel art and irregular molten veins preserve the stationary cold skin',()=>{const shader=fake();applyRegionalLavaLook({},-1).onBeforeCompile(shader);assert.match(shader.fragmentShader,/floor\(q\*24\.0\)/);assert.match(shader.fragmentShader,/\(1\.0-crust\)/);assert.match(shader.fragmentShader,/crack\*underHeat/);assert.equal(shader.uniforms.lavaUnderHeat.value,0);assert.equal(shader.uniforms.lavaCrust.value,1);});

test('adjacent chunk molten surfaces share their seam without duplicated inner wall',()=>{
 const a={bottom:4.5,top:5.1,kind:'lava'},b={bottom:4.5,top:5.3,kind:'lava'};
 const left=regionalLavaGeometry(new Map([[0,a]]),1,()=>0,()=>null,new Map([[0,a]]),(x,z)=>x===1&&z===0?b:null);
 const right=regionalLavaGeometry(new Map([[0,b]]),1,()=>0,()=>null,new Map([[0,b]]),(x,z)=>x===-1&&z===0?a:null);
 for(const [g,x] of [[left,.5],[right,-.5]]){const heights=[];for(let i=0;i<g.length;i+=3)if(g[i]===x&&g[i+1]>5)heights.push(g[i+1]);assert.ok(heights.length);assert.ok(heights.every(h=>Math.abs(h-5.2)<1e-8));}
});
test('plumes are bounded and tied to physical volcanic activity',()=>{
 assert.equal(volcanicPlumeStrength({stage:'repose',gas:1},0),0);assert.ok(volcanicPlumeStrength({stage:'eruption',gas:.9},.2)>.5);
 for(let i=0;i<96;i++){const [x,y,z]=volcanicPlumeOffset(i,100,1,1,-1);assert.ok([x,y,z].every(Number.isFinite));assert.ok(y>=0&&y<10);assert.ok(Math.hypot(x,z)<8);}
});

test('contact steam uses quality budgets, nearest 3D emitters and finite pixel puffs',async()=>{
 const {steamBudget,nearbySteam,steamParticleCount,steamPuffOffset,steamSpritePixels}=await import('../scripts/lavaVisuals.js');
 assert.ok(steamBudget('low')<steamBudget('medium')&&steamBudget('medium')<steamBudget('high'));
 const e={x:1,y:2,z:3,strength:1,life:2};
 const events=[{...e,y:200},{...e,life:0},e,{...e,x:2}];
 assert.deepEqual(nearbySteam(events,{x:1,y:2,z:3},1),[e]);
 assert.ok(steamParticleCount(1,'high')>steamParticleCount(.1,'high'));
 for(let i=0;i<36;i++){const [x,y,z]=steamPuffOffset(i,20,1);assert.ok(Math.hypot(x,z)<2&&y>=0&&y<4);}
 const sprite=steamSpritePixels();assert.equal(sprite.length,1024);assert.equal(sprite[3],0);assert.ok(sprite[(7*16+7)*4+3]>200);
});
test('steam cannot appear through sealed cave ceilings or sideways walls',async()=>{
 const {visibleSteamPuff}=await import('../scripts/lavaVisuals.js');
 const e={x:10,y:11,z:10};
 assert.deepEqual(visibleSteamPuff(e,[1,3,0],()=>true),[11,14,10]);
 assert.equal(visibleSteamPuff(e,[1,3,0],(x,y,z)=>y!==12),null);
 assert.equal(visibleSteamPuff(e,[2,2,0],(x,y,z)=>x!==11),null);
});
test('incandescent rock lighting is confined to nearby exposed faces',async()=>{
 const {hotRockLightCandidate}=await import('../scripts/lavaVisuals.js');
 const s={x:2,y:3,z:4,temperature:900},p={x:2,y:6,z:4};
 assert.deepEqual(hotRockLightCandidate(s,p,(x,y,z)=>y===4),{x:2,y:4,z:4,band:3});
 assert.equal(hotRockLightCandidate(s,p,()=>false),null);
 assert.equal(hotRockLightCandidate({...s,temperature:100},p,()=>true),null);
 assert.equal(hotRockLightCandidate(s,{x:100,y:100,z:100},()=>true),null);
});

test('lava direct light is attenuated to preserve the molten pattern under local light',()=>{
 const shader=fake();shader.fragmentShader=shader.fragmentShader.replace('}', '#include <lights_fragment_end>\n}');
 applyRegionalLavaLook({},3).onBeforeCompile(shader);
 assert.match(shader.fragmentShader,/min\(lavaIncident,lavaAppearance\.rgb\*\.14\)/);
 assert.match(shader.fragmentShader,/outgoingLight=mix\(lavaMoltenRadiance,lavaSolidRadiance/);
});

