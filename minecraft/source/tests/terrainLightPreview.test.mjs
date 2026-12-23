import test from 'node:test';
import assert from 'node:assert/strict';
import {TerrainLightPreview,bindTerrainLightPreview,connectedCornerRGB} from '../scripts/terrainLightPreview.js';
import {VoxelLightRegions} from '../scripts/voxelLightRegions.js';
import {makeFadeMaterial} from '../scripts/chunkFade.js';

const cacheFixture=()=>{
 const cache=new Map(),calls=[];
 return {cache,calls,region(...coords){
  calls.push(coords);const field={sample:()=>[15,9,3],isOpen:()=>true};
  cache.set(coords.join(','),{field});return field;
 }};
};
const player={x:8,y:8,z:8};
const dataAt=(p,x,y,z)=>Array.from(p.data.slice(4*((z*16+y)*16+x),4*((z*16+y)*16+x)+3));
const alphaAt=(p,x,y,z)=>p.data[4*((z*16+y)*16+x)+3];
test('preview has a fixed RGBA8 allocation, budget, no work when warm',()=>{
 const r=cacheFixture(),p=new TerrainLightPreview(r);
 assert.equal(p.data.length,16**3*4);
 assert.equal(p.update(player,0),true);assert.deepEqual(p.origin,[0,0,0]);
 assert.deepEqual(dataAt(p,0,0,0),[255,153,51]);
 assert.deepEqual(dataAt(p,8,0,0),[0,0,0]);
 assert.equal(alphaAt(p,0,0,0),255);assert.equal(alphaAt(p,8,0,0),0);
 assert.equal(p.update(player,99),false);assert.equal(r.calls.length,1);
 for(let t=100;t<=700;t+=100)p.update(player,t);
 assert.equal(r.calls.length,8);assert.deepEqual(dataAt(p,15,15,15),[255,153,51]);
 assert.equal(p.update(player,800),false);
});
test('invalidation clears stale atlas tiles even before next budget slot',()=>{
 const r=cacheFixture(),p=new TerrainLightPreview(r);
 p.update(player,0);r.cache.delete('0,0,0');
 assert.equal(p.update(player,1),true);assert.deepEqual(dataAt(p,0,0,0),[0,0,0]);
 assert.equal(alphaAt(p,0,0,0),0);assert.equal(r.calls.length,1);
 p.update(player,100);assert.equal(r.calls.length,2);
});
test('moving across negative region boundary does not reuse obsolete texels',()=>{
 const r=cacheFixture(),p=new TerrainLightPreview(r);
 p.update(player,0);
 p.update({x:-5,y:8,z:8},1);
 assert.deepEqual(p.origin,[-16,0,0]);assert.equal(p.data.some(Boolean),false);
 assert.equal(p.update({x:NaN,y:0,z:0},2),false);
});
test('real propagation reaches air but not a solid cell; invalidation clears copied RGB',()=>{
 const chunk={loaded:true,getBlockId:(x,y,z)=>x===4?3:0};
 const world={chunkSize:{width:32,height:32},getChunk:(cx,cz)=>cx===0&&cz===0?chunk:null};
 const cache=new VoxelLightRegions(world,{collect:()=>[{x:2,y:2,z:2,rgb:[15,9,3]}]});
 const p=new TerrainLightPreview(cache);p.update(player,0);
 assert.deepEqual(dataAt(p,3,2,2),[238,136,34]);
 assert.deepEqual(dataAt(p,4,2,2),[0,0,0]);
 assert.deepEqual(dataAt(p,5,2,2),[0,0,0]);
 assert.equal(alphaAt(p,3,2,2),255);assert.equal(alphaAt(p,4,2,2),0);assert.equal(alphaAt(p,5,2,2),255);
 assert.equal(cache.region(0,0,0).isOpen(8,2,2),false);
 cache.invalidate({minX:2,maxX:2,minY:2,maxY:2,minZ:2,maxZ:2});
 p.update(player,1);assert.deepEqual(dataAt(p,3,2,2),[0,0,0]);
});
test('shader preserves fade, albedo, existing shader hooks, and uses separate program key',()=>{
 const src={isMeshLambertMaterial:true,clone(){return {...this}},onBeforeCompile(){},customProgramCacheKey(){return 'lambert'}};
 const fade={value:1},uniforms={voxelPreviewTexture:{value:{}},voxelPreviewOrigin:{value:{}}};
 const mat=makeFadeMaterial(src,fade);bindTerrainLightPreview(mat,uniforms);
 const shader={uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <emissivemap_fragment>\n#include <dithering_fragment>\n}'};
 mat.onBeforeCompile(shader);
 assert.equal(shader.uniforms.chunkFade,fade);
 assert.equal(shader.uniforms.voxelPreviewTexture,uniforms.voxelPreviewTexture);
 assert.match(shader.vertexShader,/modelMatrix\*instanceMatrix\*vec4\(position/);
 assert.match(shader.vertexShader,/voxelPreviewCorner\(cell,a,b\)/);
 assert.match(shader.vertexShader,/if\(x.a>0.5\|\|y.a>0.5\)/);
 assert.match(shader.fragmentShader,/totalEmissiveRadiance\+=diffuseColor.rgb\*vVoxelPreviewRGB/);
 assert.ok(shader.fragmentShader.startsWith('varying vec3 vVoxelPreviewRGB;\n'));
 assert.match(shader.fragmentShader,/discard/);
 assert.match(mat.customProgramCacheKey(),/voxelChunkFade.*voxelTerrainPreviewSmooth2/);
 const glass={...src,transparent:true};const before=glass.onBeforeCompile;
 bindTerrainLightPreview(glass,uniforms);assert.equal(glass.onBeforeCompile,before);
 assert.equal(src.customProgramCacheKey(),'lambert');
});

test('fallback retains the original flat shader for unsupported vertex textures and custom geometry',()=>{
 const material={isMeshLambertMaterial:true,onBeforeCompile(){},customProgramCacheKey(){return 'lambert'}};
 bindTerrainLightPreview(material,{},{smooth:false});
 const shader={uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <emissivemap_fragment>\n}'};
 material.onBeforeCompile(shader);
 assert.match(shader.fragmentShader,/totalEmissiveRadiance\+=diffuseColor.rgb\*voxelRGB/);
 assert.doesNotMatch(shader.vertexShader,/texture2D/);
 assert.match(material.customProgramCacheKey(),/voxelTerrainPreview1/);
});
test('four connected open cells average RGB without changing the level scale',()=>{
 assert.deepEqual(connectedCornerRGB([12,8,4,1],[8,4,0,1],[4,0,0,1],[0,0,0,1]),[6,3,1]);
 assert.deepEqual(connectedCornerRGB([12,8,4,1],[0,0,0,1],[0,0,0,0],[0,0,0,0]),[6,4,2],'dark air still counts');
});
test('solid cells and disconnected diagonal light cannot illuminate a corner',()=>{
 const dark=[0,0,0,1],closed=[0,0,0,0],light=[15,9,3,1];
 assert.deepEqual(connectedCornerRGB(dark,closed,closed,light),[0,0,0]);
 assert.deepEqual(connectedCornerRGB(closed,light,light,light),[0,0,0]);
 assert.deepEqual(connectedCornerRGB(dark,dark,closed,light),[5,3,1]);
});
test('both sides of every connected shared corner agree for all 16 occupancy masks',()=>{
 const neighbors=[[1,2,3],[0,3,2],[3,0,1],[2,1,0]];
 for(let mask=0;mask<16;mask++){
  const cells=Array.from({length:4},(_,i)=>[i*4,i*2,i,mask>>i&1]);
  const result=i=>connectedCornerRGB(cells[i],...neighbors[i].map(j=>cells[j]));
  for(let i=0;i<4;i++)for(let j of neighbors[i].slice(0,2)){
   if(cells[i][3]&&cells[j][3])assert.deepEqual(result(i),result(j),`mask ${mask}, cells ${i} and ${j}`);
  }
 }
});
