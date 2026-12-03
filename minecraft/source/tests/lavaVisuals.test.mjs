import test from 'node:test';
import assert from 'node:assert/strict';
import {lavaVisualBand,lavaLookSettings,applyRegionalLavaLook,updateLavaAnimation,lavaSparkOffset} from '../scripts/lavaVisuals.js';
import {applyWaterMotion} from '../scripts/waterVisuals.js';
import {regionalLavaGeometry} from '../scripts/regionalVolcanism.js';
const fake=()=>({uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <color_fragment>\n#include <emissivemap_fragment>\n}'});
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

test('world-space pixel art and irregular molten veins preserve the stationary cold skin',()=>{const shader=fake();applyRegionalLavaLook({},-1).onBeforeCompile(shader);assert.match(shader.fragmentShader,/floor\(q\*32\.0\)/);assert.match(shader.fragmentShader,/\(1\.0-crust\)/);assert.match(shader.fragmentShader,/crack\*underHeat/);assert.equal(shader.uniforms.lavaUnderHeat.value,0);assert.equal(shader.uniforms.lavaCrust.value,1);});
