import test from 'node:test';
import assert from 'node:assert/strict';
import {furnitureGeometry,torchMaterial,furnitureMaterial,torchFlameClock,updateTorchFlame,TORCH_FLAME_Y} from '../scripts/furniture.js';
import {makeFadeMaterial} from '../scripts/chunkFade.js';
const fake=()=>({uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <emissivemap_fragment>\n#include <dithering_fragment>\n}'});
test('torch has actual emissive voxel flame above the wooden handle',()=>{
 const g=furnitureGeometry.torch,p=g.getAttribute('position'),f=g.getAttribute('torchFlame');
 assert.equal(f.count,p.count);
 assert.ok(Array.from(f.array).some(v=>v===0));
 assert.ok(Array.from(f.array).some(v=>v===1));
 for(let i=0;i<f.count;i++)if(f.getX(i)===1)assert.ok(p.getY(i)>.23);
 assert.ok(TORCH_FLAME_Y>.3&&TORCH_FLAME_Y<.5);
 assert.equal(furnitureGeometry.table.getAttribute('torchFlame'),undefined);
});
test('placed torches retain their flame shader through chunk-material cloning and fade',()=>{
 const uniform={value:.5};
 const mat=makeFadeMaterial(torchMaterial,uniform),shader=fake();
 mat.onBeforeCompile(shader);
 assert.equal(shader.uniforms.torchTime,torchFlameClock);
 assert.equal(shader.uniforms.chunkFade,uniform);
 assert.ok(shader.vertexShader.includes('vTorchFlame=torchFlame'));
 assert.ok(shader.fragmentShader.includes('totalEmissiveRadiance += diffuseColor.rgb * vTorchFlame'));
 assert.ok(shader.fragmentShader.includes('discard'));
 assert.ok(mat.customProgramCacheKey().includes('voxel-torch-flame-v1'));
 updateTorchFlame(1000);assert.equal(shader.uniforms.torchTime.value,1);
 const ordinary=makeFadeMaterial(furnitureMaterial,uniform),s=fake();ordinary.onBeforeCompile(s);
 assert.equal(s.uniforms.torchTime,undefined);
 assert.ok(!s.vertexShader.includes('torchFlame'));
});
