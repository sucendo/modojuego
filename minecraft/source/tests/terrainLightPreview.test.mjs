import test from 'node:test';
import assert from 'node:assert/strict';
import {previewBlendWeight,PREVIEW_GAIN,TerrainLightPreview,bindTerrainLightPreview,connectedCornerRGB,previewTouchesChunk,updateTerrainLightChunks} from '../scripts/terrainLightPreview.js';
import {VoxelLightRegions,voxelLightBlockAffectsField} from '../scripts/voxelLightRegions.js';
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
 const r=cacheFixture(),p=new TerrainLightPreview(r,{transitionMs:0});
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
 const r=cacheFixture(),p=new TerrainLightPreview(r,{transitionMs:0});
 p.update(player,0);r.cache.delete('0,0,0');
 assert.equal(p.update(player,1),true);assert.deepEqual(dataAt(p,0,0,0),[0,0,0]);
 assert.equal(alphaAt(p,0,0,0),0);assert.equal(r.calls.length,1);
 p.update(player,100);assert.equal(r.calls.length,2);
});
test('moving across negative region boundary does not reuse obsolete texels',()=>{
 const r=cacheFixture(),p=new TerrainLightPreview(r,{transitionMs:0});
 p.update(player,0);
 p.update({x:-5,y:8,z:8},1);
 assert.deepEqual(p.origin,[-16,0,0]);assert.equal(p.data.some(Boolean),false);
 assert.equal(p.update({x:NaN,y:0,z:0},2),false);
});
test('real propagation reaches air but not a solid cell; invalidation clears copied RGB',()=>{
 const chunk={loaded:true,getBlockId:(x,y,z)=>x===4?3:0};
 const world={chunkSize:{width:32,height:32},getChunk:(cx,cz)=>cx===0&&cz===0?chunk:null};
 const cache=new VoxelLightRegions(world,{collect:()=>[{x:2,y:2,z:2,rgb:[15,9,3]}]});
 const p=new TerrainLightPreview(cache,{transitionMs:0});p.update(player,0);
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
 const shader={uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <emissivemap_fragment>\n#include <opaque_fragment>\n#include <dithering_fragment>\n}'};
 mat.onBeforeCompile(shader);
 assert.equal(shader.uniforms.chunkFade,fade);
 assert.equal(shader.uniforms.voxelPreviewTexture,uniforms.voxelPreviewTexture);
 assert.match(shader.vertexShader,/modelMatrix\*instanceMatrix\*vec4\(position/);
 assert.match(shader.vertexShader,/voxelPreviewCorner\(cell,a,b\)/);
 assert.match(shader.vertexShader,/if\(voxelPreviewChunkActive>0.5\)/);
 assert.match(shader.vertexShader,/lessThan\(localCenter,vec3\(voxelPreviewSize\+1.0\)\)/);
 assert.match(shader.vertexShader,/if\(x.a>0.5\|\|y.a>0.5\)/);
 assert.match(shader.fragmentShader,/voxelPreviewContribution=diffuseColor.rgb\*voxelNaturalRGB\(vVoxelPreviewRGB\)/);
 assert.match(shader.fragmentShader,/outgoingLight\+=voxelPreviewContribution\*previewWeight/);
 assert.ok(shader.fragmentShader.startsWith('varying vec3 vVoxelPreviewRGB;\n'));
 assert.match(shader.fragmentShader,/discard/);
 assert.match(mat.customProgramCacheKey(),/voxelChunkFade.*voxelTerrainPreviewSmooth5/);
 const glass={...src,transparent:true};const before=glass.onBeforeCompile;
 bindTerrainLightPreview(glass,uniforms);assert.equal(glass.onBeforeCompile,before);
 assert.equal(src.customProgramCacheKey(),'lambert');
});

test('fallback retains the original flat shader for unsupported vertex textures and custom geometry',()=>{
 const material={isMeshLambertMaterial:true,onBeforeCompile(){},customProgramCacheKey(){return 'lambert'}};
 bindTerrainLightPreview(material,{},{smooth:false});
 const shader={uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <emissivemap_fragment>\n#include <opaque_fragment>\n}'};
 material.onBeforeCompile(shader);
 assert.match(shader.fragmentShader,/voxelPreviewContribution=diffuseColor.rgb\*voxelNaturalRGB\(voxelRGB\)/);
 assert.doesNotMatch(shader.vertexShader,/texture2D/);
 assert.match(material.customProgramCacheKey(),/voxelTerrainPreviewFlat4/);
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

test('chunk gating handles atlas edges and negative coordinates without excluding adjacent faces',()=>{
 assert.equal(previewTouchesChunk([0,0,0],-32,0,32),true);
 assert.equal(previewTouchesChunk([0,0,0],32,0,32),false);
 assert.equal(previewTouchesChunk([-16,0,-16],-32,-32,32),true);
 assert.equal(previewTouchesChunk([-16,0,-16],0,0,32),true);
 assert.equal(previewTouchesChunk([-16,0,-16],32,0,32),false);
 assert.equal(previewTouchesChunk(null,0,0,32),false);
});
test('menu, empty atlas, distant and unloaded chunks never execute the RGB shader work',()=>{
 const r=cacheFixture(),p=new TerrainLightPreview(r,{transitionMs:0});
 const chunk=(x,z,loaded=true)=>({loaded,position:{x,z},size:{width:32},terrainLightPreviewUniforms:{voxelPreviewChunkActive:{value:0}}});
 const near=chunk(0,0),edge=chunk(-32,0),far=chunk(64,0),unloaded=chunk(0,0,false),chunks=[near,edge,far,unloaded];
 const values=()=>chunks.map(c=>c.terrainLightPreviewUniforms.voxelPreviewChunkActive.value);
 updateTerrainLightChunks(chunks,p,true);assert.deepEqual(values(),[0,0,0,0]);
 p.update(player,0);assert.equal(p.hasLight,true);
 updateTerrainLightChunks(chunks,p,true);assert.deepEqual(values(),[1,1,0,0]);
 updateTerrainLightChunks(chunks,p,false);assert.deepEqual(values(),[0,0,0,0]);
 r.cache.delete('0,0,0');p.update(player,1);
 assert.equal(p.hasLight,false);updateTerrainLightChunks(chunks,p,true);assert.deepEqual(values(),[0,0,0,0]);
});
test('traversable but dark voxels do not enable a chunk',()=>{
 const r=cacheFixture();r.region=(...coords)=>{
  const field={sample:()=>[0,0,0],isOpen:()=>true};r.cache.set(coords.join(','),{field});return field;
 };
 const p=new TerrainLightPreview(r,{transitionMs:0});p.update(player,0);
 assert.equal(alphaAt(p,0,0,0),255);assert.equal(p.hasLight,false);
});

test('preview budget preserves existing light and limits additive RGB headroom',()=>{
 for(const peak of [0,.2,.5,.9,1,2]){
  const w=previewBlendWeight([peak,0,0]);
  assert.ok(w>=0&&w<=1);
  assert.ok(peak+PREVIEW_GAIN*w<=Math.max(1,peak));
 }
 assert.equal(previewBlendWeight([0,0,0]),1);
 assert.equal(previewBlendWeight([0,1,0]),0);
});

test('warm atlas reuses region keys and refreshes active LRU entries',()=>{
 const r=cacheFixture(),p=new TerrainLightPreview(r,{transitionMs:0});
 p.update(player,0);const keys=p.keys;
 r.cache.set('99,99,99',{field:{}});
 assert.equal(p.update(player,1),false);
 assert.equal(p.keys,keys);
 assert.equal([...r.cache.keys()].at(-1),'0,0,0');
 assert.equal(r.calls.length,1);
 p.update({x:16,y:8,z:8},2);assert.notEqual(p.keys,keys);
});

test('expanded atlas covers 27 regions with the same rebuild interval',()=>{
 const r=cacheFixture(),p=new TerrainLightPreview(r,{size:24,transitionMs:0});
 assert.equal(p.data.length,24**3*4);
 for(let t=0;t<=2600;t+=100)p.update(player,t);
 assert.equal(r.calls.length,27);assert.equal(p.fields.filter(Boolean).length,27);
 assert.equal(p.update(player,2700),false);
 assert.equal(previewTouchesChunk([0,0,0],16,0,8,24),true);
 assert.equal(previewTouchesChunk([0,0,0],25,0,8,24),false);
 const old=p.fields[0];
 r.cache.delete('0,0,0');
 // After warmup the rebuild budget is available immediately.
 assert.equal(p.update(player,2701),true);
 assert.notEqual(p.fields[0],old);
 assert.equal(p.fields[0],r.cache.get('0,0,0').field);
 assert.equal(r.calls.length,28);
 // A second invalidation before the next slot must clear stale texels.
 r.cache.delete('0,0,0');
 assert.equal(p.update(player,2702),true);
 assert.equal(p.fields[0],null);
 assert.deepEqual(Array.from(p.data.slice(0,4)),[0,0,0,0]);
 assert.equal(r.calls.length,28);
 p.update(player,2801);
 assert.equal(r.calls.length,29);
 assert.deepEqual(Array.from(p.data.slice(0,4)),[255,153,51,255]);
});

test('packed region copy matches scalar reference for both atlas sizes',()=>{
 const chunk={loaded:true,getBlockId:(x,y,z)=>x===4?3:0};
 const world={chunkSize:{width:32,height:32},getChunk:(cx,cz)=>cx===0&&cz===0?chunk:null};
 const regions=new VoxelLightRegions(world,{collect:()=>[{x:2,y:2,z:2,rgb:[15,9,3]}]});
 const field=regions.region(0,0,0);
 for(const size of [16,24]){
  const a=new TerrainLightPreview(regions,{size,transitionMs:0}),b=new TerrainLightPreview(regions,{size,transitionMs:0});
  a.origin=b.origin=[-8,-8,-8];const i=a.offsets.findIndex(o=>o.every(v=>v===1));
  a.writeTile(i,field);b.writeTile(i,{sample:field.sample,isOpen:field.isOpen});
  assert.deepEqual(a.data,b.data);assert.equal(a.hasLight,b.hasLight);
  a.writeTile(i,null);assert.equal(a.data.some(Boolean),false);assert.equal(a.hasLight,false);
 }
});

function liveFixture(size=16){
 const chunk={loaded:true,waterColumns:[],getBlockId(x){return wall&&x===4?3:0;}};
 let wall=false;
 const world={chunkSize:{width:32,height:32},getChunk:(x,z)=>x===0&&z===0?chunk:null};
 const layer=new Map([[2+2*32,{bottom:1.5,top:2.1,thermalBand:3}]]);
 chunk.dynamicRegionalLavaLayers=[layer];
 const regions=new VoxelLightRegions(world,{maxRegions:size===24?40:16});
 const p=new TerrainLightPreview(regions,{size});
 const pos={x:8,y:8,z:8};
 const update=t=>p.update(pos,t);
 const warm=()=>{
  for(let t=0;t<=size**3/512*100+300;t+=100)update(t);
 };
 const sample=(x,y,z)=>Array.from(p.data.slice(4*(((z-p.origin[2])*size+y-p.origin[1])*size+x-p.origin[0]),4*(((z-p.origin[2])*size+y-p.origin[1])*size+x-p.origin[0])+4));
 return {p,pos,regions,chunk,layer,update,warm,sample,setWall(){wall=true;}};
}
test('real lava subcell motion at 60Hz does not flash, blank or repropagate a warm atlas',()=>{
 for(const size of [16,24]){
  const f=liveFixture(size);f.warm();
  const original=f.sample(2,2,2);
  assert.deepEqual(original,[255,153,68,255]);
  const entries=new Map([...f.regions.cache].map(([k,e])=>[k,e.field]));
  for(let t=4000;t<=8000;t+=16){
   f.layer.get(66).top=2.1+.08*Math.sin(t/50);
   f.regions.invalidateSourceChunk(0,0);
   assert.equal(f.update(t),false,'unchanged emitter should not upload the texture');
   assert.deepEqual(f.sample(2,2,2),original,'flow should not extinguish the light');
  }
  for(const [k,field] of entries)assert.equal(f.regions.cache.get(k).field,field);
 }
});
test('extinguishing lava smoothly approaches darkness without changing occupancy',()=>{
 const f=liveFixture();f.warm();
 const old=f.sample(2,2,2);
 f.layer.clear();f.regions.invalidateSourceChunk(0,0);
 // Build round-robin until the source tile is refreshed. During its wait
 // it holds the last field; after refresh it monotonically fades.
 let last=old[0],partial=false;
 for(let t=2000;t<=3400;t+=20){
  f.update(t);const v=f.sample(2,2,2);
  assert.ok(v[0]<=last);assert.equal(v[3],255);
  partial||=v[0]>0&&v[0]<old[0];last=v[0];
 }
 assert.ok(partial,'fade must have intermediate RGB values');
 assert.deepEqual(f.sample(2,2,2),[0,0,0,255]);
 assert.equal(f.p.hasLight,false);
});
test('source changes may restart a fade, but never clear the prior light in between',()=>{
 const f=liveFixture();f.warm();
 f.layer.get(66).thermalBand=1;f.regions.invalidateSourceChunk(0,0);
 let previous=255;
 for(let t=2000;t<=3200;t+=20){
  f.update(t);const v=f.sample(2,2,2)[0];
  assert.ok(v>=153&&v<=previous);previous=v;
 }
 assert.equal(previous,153);
 f.layer.get(66).thermalBand=3;f.regions.invalidateSourceChunk(0,0);
 for(let t=3400;t<=4600;t+=20){
  f.update(t);const v=f.sample(2,2,2)[0];
  assert.ok(v>=previous&&v<=255);previous=v;
 }
 assert.equal(previous,255);
});
test('new wall discards old RGB immediately even if the invalidated entry was already rebuilt',()=>{
 const f=liveFixture();f.warm();
 assert.ok(f.sample(5,2,2)[0]>0);
 f.setWall();
 f.regions.invalidate({minX:4,maxX:4,minY:0,maxY:31,minZ:0,maxZ:31});
 f.regions.region(0,0,0);
 f.update(2000);
 assert.deepEqual(f.sample(5,2,2),[0,0,0,255]);
 assert.deepEqual(f.sample(4,2,2),[0,0,0,0]);
 for(let t=2020;t<=3400;t+=20){
  f.update(t);assert.equal(f.sample(5,2,2)[0],0);
 }
});
test('overlapping world cells retain the live transition when the atlas moves',()=>{
 const f=liveFixture(24);f.warm();
 const before=f.sample(2,2,2);
 assert.ok(before[0]>0);
 f.pos.x=3;f.update(4000);
 assert.deepEqual(f.p.origin,[-8,0,0]);assert.deepEqual(f.sample(2,2,2),before);
 f.pos.x=8;f.update(4016);
 assert.deepEqual(f.p.origin,[0,0,0]);assert.deepEqual(f.sample(2,2,2),before);
});
test('hard world reset cancels any in-flight fade and never shows old world light',()=>{
 const f=liveFixture();f.warm();f.layer.clear();
 f.regions.invalidateSourceChunk(0,0);f.update(2000);f.update(2050);
 f.regions.clear();f.update(2051);
 assert.equal(f.p.data.some(Boolean),false);assert.equal(f.p.hasLight,false);
 assert.equal(f.p.fadeStart.every(t=>t===-1),true);
});

test('only opacity and torch changes invalidate terrain light',()=>{
 for(const [a,b] of [[0,9],[3,61],[1,1],[9,0]])assert.equal(voxelLightBlockAffectsField(a,b),false);
 for(const [a,b] of [[0,1],[1,0],[0,21],[21,0],[21,9],[21,3]])assert.equal(voxelLightBlockAffectsField(a,b),true);
});
test('removing a torch is a hard change, not a lingering liquid fade',()=>{
 let torch=true;
 const chunk={loaded:true,getBlockId:(x,y,z)=>torch&&x===2&&y===2&&z===2?21:0};
 const world={chunkSize:{width:32,height:32},getChunk:(cx,cz)=>cx===0&&cz===0?chunk:null};
 const cache=new VoxelLightRegions(world);
 const p=new TerrainLightPreview(cache);
 for(let t=0;t<=1000;t+=100)p.update(player,t);
 assert.ok(dataAt(p,2,2,2)[0]>0);
 torch=false;cache.invalidate({minX:2,maxX:2,minY:2,maxY:2,minZ:2,maxZ:2});
 p.update(player,1001);
 assert.deepEqual(dataAt(p,2,2,2),[0,0,0]);
 assert.equal(p.hasLight,false);
});
