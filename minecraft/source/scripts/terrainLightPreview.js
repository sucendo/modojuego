// Local lighting atlas. Source-only refreshes cross-fade; hard terrain
// invalidations clear stale light and occupancy immediately.
export const PREVIEW_SIZE=16;
export const PREVIEW_TRANSITION_MS=280;
const TILE=8,INTERVAL=100;
export class TerrainLightPreview {
 constructor(regions,{size=PREVIEW_SIZE,transitionMs=PREVIEW_TRANSITION_MS}={}){
  if(![16,24].includes(size))throw new RangeError('Invalid atlas size');
  if(!Number.isFinite(transitionMs)||transitionMs<0)throw new RangeError('Invalid transition');
  this.size=size;this.transitionMs=transitionMs;const n=size/TILE;
  this.offsets=Array.from({length:n**3},(_,i)=>[i%n,Math.floor(i/n)%n,Math.floor(i/(n*n))]);
  this.count=this.offsets.length;
  this.regions=regions;
  this.data=new Uint8Array(size**3*4);
  this.target=new Uint8Array(this.data.length);
  this.from=new Uint8Array(this.data.length);
  this.origin=null;this.keys=null;this.fields=new Array(this.count).fill(null);
  this.entries=new Array(this.count).fill(null);
  this.litTiles=new Uint8Array(this.count);this.targetLit=new Uint8Array(this.count);
  this.fadeStart=new Float64Array(this.count).fill(-1);this.cursor=0;this.nextBuild=0;
 }
 tileOffset(i){
  const [x,y,z]=this.offsets[i];return 4*TILE*((z*this.size+y)*this.size+x);
 }
 // Transfer rows; the flattened 3D atlas has a fixed texture allocation.
 rows(i,visit){
  const start=this.tileOffset(i);
  for(let z=0;z<TILE;z++)for(let y=0;y<TILE;y++)visit(start+4*(z*this.size+y)*this.size,z,y);
 }
 clearTile(i){
  this.rows(i,j=>{
   this.data.fill(0,j,j+TILE*4);this.target.fill(0,j,j+TILE*4);this.from.fill(0,j,j+TILE*4);
  });
  this.litTiles[i]=this.targetLit[i]=0;this.fadeStart[i]=-1;
 }
 writeTile(i,field,time=null){
  if(!field){this.clearTile(i);return;}
  const [dx,dy,dz]=this.offsets[i].map(v=>v*TILE),[ox,oy,oz]=this.origin;
  let lit=false;
  if(field.copyRGBA)lit=field.copyRGBA(this.target,this.tileOffset(i),this.size);
  else this.rows(i,(j,z,y)=>{
   for(let x=0;x<TILE;x++){
    const rgb=field.sample(ox+dx+x,oy+dy+y,oz+dz+z),k=j+x*4;
    for(let c=0;c<3;c++)this.target[k+c]=rgb?Math.round(rgb[c]*255/15):0;
    this.target[k+3]=field.isOpen(ox+dx+x,oy+dy+y,oz+dz+z)?255:0;
    if(this.target[k]||this.target[k+1]||this.target[k+2])lit=true;
   }
  });
  this.targetLit[i]=lit?1:0;
  let different=false;
  this.rows(i,j=>{
   this.from.set(this.data.subarray(j,j+TILE*4),j);
   for(let k=j;k<j+TILE*4;k+=4){
    // Occupancy is never interpolated. No light may remain in a solid cell.
    this.data[k+3]=this.target[k+3];
    for(let c=0;c<3;c++){
     if(!this.target[k+3])this.data[k+c]=this.from[k+c]=0;
     different||=this.data[k+c]!==this.target[k+c];
    }
   }
  });
  if(time!==null&&this.transitionMs>0&&different){
   this.fadeStart[i]=time;this.litTiles[i]=this.litTiles[i]||this.targetLit[i];
  }else{
   this.rows(i,j=>this.data.set(this.target.subarray(j,j+TILE*4),j));
   this.fadeStart[i]=-1;this.litTiles[i]=this.targetLit[i];
  }
 }
 advanceFades(time){
  let changed=false;
  for(let i=0;i<this.count;i++){
   if(this.fadeStart[i]<0)continue;
   const t=Math.max(0,Math.min(1,(time-this.fadeStart[i])/this.transitionMs)),a=t*t*(3-2*t);
   this.rows(i,j=>{
    for(let k=j;k<j+TILE*4;k+=4)for(let c=0;c<3;c++){
     const v=Math.round(this.from[k+c]+(this.target[k+c]-this.from[k+c])*a);
     if(this.data[k+c]!==v){this.data[k+c]=v;changed=true;}
    }
   });
   if(t===1){this.fadeStart[i]=-1;this.litTiles[i]=this.targetLit[i];}
  }
  return changed;
 }
 get hasLight(){return this.litTiles.some(Boolean);}
 rebase(origin){
  const oldKeys=this.keyStrings,oldFields=this.fields.slice(),oldEntries=this.entries.slice(),
   oldLit=this.litTiles.slice(),oldTargetLit=this.targetLit.slice(),oldFade=this.fadeStart.slice();
  const oldData=oldKeys?this.data.slice():null,oldTarget=oldKeys?this.target.slice():null,oldFrom=oldKeys?this.from.slice():null;
  this.origin=origin;this.data.fill(0);this.target.fill(0);this.from.fill(0);
  this.fields.fill(null);this.entries.fill(null);this.litTiles.fill(0);this.targetLit.fill(0);this.fadeStart.fill(-1);this.cursor=0;
  this.keys=this.offsets.map(o=>o.map((v,i)=>v+origin[i]/TILE));
  this.keyStrings=this.keys.map(k=>k.join(','));
  if(!oldKeys)return;
  // Copy overlapping tiles without re-starting their fade or relying on
  // a possibly dirty cache snapshot. The next update validates entry identity.
  const oldIndices=new Map(oldKeys.map((k,i)=>[k,i]));
  for(let i=0;i<this.count;i++){
   const oi=oldIndices.get(this.keyStrings[i]);if(oi===undefined)continue;
   const start=this.tileOffset(oi);
   this.rows(i,(j,z,y)=>{
    const from=start+4*(z*this.size+y)*this.size;
    this.data.set(oldData.subarray(from,from+TILE*4),j);
    this.target.set(oldTarget.subarray(from,from+TILE*4),j);
    this.from.set(oldFrom.subarray(from,from+TILE*4),j);
   });
   this.fields[i]=oldFields[oi];this.entries[i]=oldEntries[oi];
   this.litTiles[i]=oldLit[oi];this.targetLit[i]=oldTargetLit[oi];this.fadeStart[i]=oldFade[oi];
  }
 }
 syncTile(i,entry,time){
  const field=entry?.field??null;
  if(entry!==this.entries[i]){
   // Entry identity changes ONLY after hard invalidation or eviction.
   // Even if already rebuilt by another caller, discard all old RGB first.
   this.clearTile(i);this.entries[i]=entry??null;this.fields[i]=null;
  }
  if(field===this.fields[i])return false;
  this.fields[i]=field;this.writeTile(i,field,time);return true;
 }
 update(position,time){
  const p=[position.x,position.y,position.z];
  if(!p.every(Number.isFinite)||!Number.isFinite(time))return false;
  const origin=p.map(v=>(Math.floor((v+(this.size===16?4:0))/TILE)-1)*TILE);
  let changed=this.advanceFades(time);
  if(!this.origin||origin.some((v,i)=>v!==this.origin[i])){
   this.rebase(origin);changed=true;
  }
  for(let i=0;i<this.count;i++){
   const k=this.keyStrings[i],entry=this.regions.cache.get(k);
   // Active atlas regions must not be evicted before abandoned ones.
   if(entry){this.regions.cache.delete(k);this.regions.cache.set(k,entry);}
   const hard=(entry??null)!==this.entries[i];
   if(this.syncTile(i,entry??null,time)||hard)changed=true;
  }
  if(time>=this.nextBuild){
   // First fill missing tiles near the player. For dirty tiles use a
   // fair round-robin so a frequently updated lava cell cannot starve others.
   let selected=-1,nearest=Infinity;
   for(let n=0;n<this.count;n++){
    const i=(this.cursor+n)%this.count;
    if(this.fields[i])continue;
    const distance=this.keys[i].reduce((sum,v,j)=>sum+(v*TILE+TILE/2-p[j])**2,0);
    if(distance<nearest){nearest=distance;selected=i;}
   }
   if(selected<0)for(let n=0;n<this.count;n++){
    const i=(this.cursor+n)%this.count;
    if(this.entries[i]?.sourceDirty){selected=i;break;}
   }
   if(selected>=0){
    const i=selected;
    this.regions.region(...this.keys[i]);
    const entry=this.regions.cache.get(this.keyStrings[i]);
    if(this.syncTile(i,entry??null,time))changed=true;
    this.cursor=(i+1)%this.count;this.nextBuild=time+INTERVAL;
   }
  }
  return changed;
 }
}

// A face can sample an adjacent cell one block beyond the chunk.
// Use world coordinates, including negative chunk origins.
export function previewTouchesChunk(origin,x,z,width,size=PREVIEW_SIZE){
 return !!origin&&x-1<=origin[0]+size-1&&x+width>=origin[0]&&
  z-1<=origin[2]+size-1&&z+width>=origin[2];
}
export function updateTerrainLightChunks(chunks,preview,playing){
 const enabled=playing&&preview.hasLight;
 for(const chunk of chunks){
  const u=chunk.terrainLightPreviewUniforms?.voxelPreviewChunkActive;
  if(u)u.value=enabled&&chunk.loaded&&previewTouchesChunk(preview.origin,chunk.position.x,chunk.position.z,chunk.size.width,preview.size)?1:0;
 }
}

// Reserve headroom for existing Lambert illumination. Never subtract
// sunlight, legacy point lights or material emission. Linear RGB budget.
export const PREVIEW_GAIN=0.28;
export const HYBRID_PREVIEW_GAIN=0.12;
export function previewBlendWeight(rgb){
 const peak=Math.max(0,...rgb);
 return Math.max(0,Math.min(1,1-peak));
}
// Reduce saturated red fringes and flatten hotspots without whitening lava.
const naturalGLSL=`
 uniform float voxelPreviewGain;
 vec3 voxelNaturalRGB(vec3 rgb){
  float peak=max(max(rgb.r,rgb.g),rgb.b);
  return mix(rgb,peak*vec3(1.0,0.52,0.28),0.38)*(0.60+0.40*peak);
 }
`;
const edgeGLSL=`
 float voxelEdgeWeight(vec3 cell,float size){
  vec3 d=min(cell+0.5,vec3(size-0.5)-cell);
  return smoothstep(0.0,2.0,min(min(d.x,d.y),d.z));
 }
`;
const blendGLSL=`
 float previewWeight=clamp(1.0-max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b),0.0,1.0);
 outgoingLight+=voxelPreviewContribution*previewWeight;
`;
// Patch only cloned opaque Lambert terrain materials, after chunk fading.
// RGB increases emissive radiance using the textured albedo; neither the
// existing soil/thermal instance colors nor sun/fog/shadows are overwritten.
export function bindTerrainLightPreview(material,uniforms,{smooth=true}={}){
 if(!material.isMeshLambertMaterial||material.transparent||material.alphaTest>0)return;
 const before=material.onBeforeCompile,priorKey=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=(shader,renderer)=>{
  before.call(material,shader,renderer);
  Object.assign(shader.uniforms,uniforms);
  shader.uniforms.voxelPreviewSize=uniforms.voxelPreviewSize??{value:PREVIEW_SIZE};
  shader.uniforms.voxelPreviewGain=uniforms.voxelPreviewGain??{value:PREVIEW_GAIN};
  shader.uniforms.voxelPreviewChunkActive=uniforms.voxelPreviewChunkActive??{value:0};
  if(smooth){bindSmoothShader(shader);return;}
  shader.vertexShader='uniform float voxelPreviewChunkActive;\nvarying vec3 vVoxelPreviewPosition;\nvarying vec3 vVoxelPreviewNormal;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vVoxelPreviewPosition=vec3(0.0);vVoxelPreviewNormal=vec3(0.0);
   if(voxelPreviewChunkActive>0.5){
   vec4 previewPosition=vec4(position,1.0);
   vec3 previewNormal=normal;
   #ifdef USE_INSTANCING
    previewPosition=instanceMatrix*previewPosition;
    previewNormal=mat3(instanceMatrix)*previewNormal;
   #endif
   vVoxelPreviewPosition=(modelMatrix*previewPosition).xyz;
   vVoxelPreviewNormal=normalize(mat3(modelMatrix)*previewNormal);
   }
  `);
  shader.fragmentShader=`uniform float voxelPreviewChunkActive;
uniform sampler2D voxelPreviewTexture;
uniform vec3 voxelPreviewOrigin;
uniform float voxelPreviewSize;
varying vec3 vVoxelPreviewPosition;
varying vec3 vVoxelPreviewNormal;
`+naturalGLSL+edgeGLSL+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   vec3 voxelPreviewContribution=vec3(0.0);
   // Face samples the adjacent open voxel, not the opaque block itself.
   if(voxelPreviewChunkActive>0.5){
   vec3 cell=floor(vVoxelPreviewPosition+normalize(vVoxelPreviewNormal)*0.025+0.5)-voxelPreviewOrigin;
   if(all(greaterThanEqual(cell,vec3(0.0))) && all(lessThan(cell,vec3(voxelPreviewSize)))){
    vec2 uv=vec2((cell.x+0.5)/voxelPreviewSize,(cell.z*voxelPreviewSize+cell.y+0.5)/(voxelPreviewSize*voxelPreviewSize));
    vec4 texel=texture2D(voxelPreviewTexture,uv);
    vec3 voxelRGB=texel.a>0.5?texel.rgb:vec3(0.0);
    voxelPreviewContribution=diffuseColor.rgb*voxelNaturalRGB(voxelRGB)*voxelPreviewGain*voxelEdgeWeight(cell,voxelPreviewSize);
   }
   }
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',blendGLSL+'\n#include <opaque_fragment>');
 };
 material.customProgramCacheKey=()=>priorKey()+(smooth?'|voxelTerrainPreviewSmooth5':'|voxelTerrainPreviewFlat4');
}

// Each corner considers the four air cells in the plane just outside the face.
// Average only the component connected to the face's own cell by edge steps;
// diagonally touching air separated by two solid blockers cannot leak light.
export function connectedCornerRGB(base,a,b,d){
 if(!base[3])return [0,0,0];
 const cells=[base];
 if(a[3])cells.push(a);
 if(b[3])cells.push(b);
 if(d[3]&&(a[3]||b[3]))cells.push(d);
 return [0,1,2].map(c=>cells.reduce((sum,v)=>sum+v[c],0)/cells.length);
}

function bindSmoothShader(shader){
 shader.vertexShader=`uniform float voxelPreviewChunkActive;
uniform sampler2D voxelPreviewTexture;
uniform vec3 voxelPreviewOrigin;
uniform float voxelPreviewSize;
varying vec3 vVoxelPreviewRGB;
${edgeGLSL}
vec4 voxelPreviewRead(vec3 worldCell){
 vec3 cell=worldCell-voxelPreviewOrigin;
 if(any(lessThan(cell,vec3(0.0)))||any(greaterThanEqual(cell,vec3(voxelPreviewSize))))return vec4(0.0);
 vec4 sampleValue=texture2D(voxelPreviewTexture,vec2((cell.x+0.5)/voxelPreviewSize,(cell.z*voxelPreviewSize+cell.y+0.5)/(voxelPreviewSize*voxelPreviewSize)));
 sampleValue.rgb*=voxelEdgeWeight(cell,voxelPreviewSize);
 return sampleValue;
}
vec3 voxelPreviewCorner(vec3 cell,vec3 a,vec3 b){
 vec4 base=voxelPreviewRead(cell);
 if(base.a<0.5)return vec3(0.0);
 vec4 x=voxelPreviewRead(cell+a),y=voxelPreviewRead(cell+b);
 vec3 total=base.rgb;
 float count=1.0;
 if(x.a>0.5){total+=x.rgb;count+=1.0;}
 if(y.a>0.5){total+=y.rgb;count+=1.0;}
 if(x.a>0.5||y.a>0.5){
  vec4 d=voxelPreviewRead(cell+a+b);
  if(d.a>0.5){total+=d.rgb;count+=1.0;}
 }
 return total/count;
}
`+shader.vertexShader;
 shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vVoxelPreviewRGB=vec3(0.0);
  #ifdef USE_INSTANCING
   if(voxelPreviewChunkActive>0.5){
   vec3 center=(modelMatrix*instanceMatrix[3]).xyz;
   vec3 localCenter=floor(center+0.5)-voxelPreviewOrigin;
   if(all(greaterThanEqual(localCenter,vec3(-1.0)))&&all(lessThan(localCenter,vec3(voxelPreviewSize+1.0)))){
   vec3 vertex=(modelMatrix*instanceMatrix*vec4(position,1.0)).xyz;
   vec3 n=floor(normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal)+0.5);
   vec3 cell=floor(center+0.5)+n;
   vec3 tangent=sign(vertex-center)*(vec3(1.0)-abs(n));
   vec3 a,b;
   if(abs(n.x)>0.5){a=vec3(0.0,tangent.y,0.0);b=vec3(0.0,0.0,tangent.z);}
   else if(abs(n.y)>0.5){a=vec3(tangent.x,0.0,0.0);b=vec3(0.0,0.0,tangent.z);}
   else{a=vec3(tangent.x,0.0,0.0);b=vec3(0.0,tangent.y,0.0);}
   vVoxelPreviewRGB=voxelPreviewCorner(cell,a,b);
   }
   }
  #endif
 `);
 shader.fragmentShader='varying vec3 vVoxelPreviewRGB;\n'+naturalGLSL+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  vec3 voxelPreviewContribution=diffuseColor.rgb*voxelNaturalRGB(vVoxelPreviewRGB)*voxelPreviewGain;
 `);
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',blendGLSL+'\n#include <opaque_fragment>');
}
