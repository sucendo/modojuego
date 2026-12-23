// Opt-in terrain preview. The texture covers 2x2x2 existing 8-cube regions.
// RGBA8, 16x256 texels; one expensive cache miss at most per 100ms.
export const PREVIEW_SIZE=16;
const TILE=8,INTERVAL=100;
export class TerrainLightPreview {
 constructor(regions,{size=PREVIEW_SIZE}={}){
  if(![16,24].includes(size))throw new RangeError('Invalid atlas size');
  this.size=size;const n=size/TILE;
  this.offsets=Array.from({length:n**3},(_,i)=>[i%n,Math.floor(i/n)%n,Math.floor(i/(n*n))]);
  this.count=this.offsets.length;
  this.regions=regions;
  this.data=new Uint8Array(size**3*4);
  this.origin=null;this.keys=null;this.fields=new Array(this.count).fill(null);this.litTiles=new Uint8Array(this.count);this.cursor=0;this.nextBuild=0;
 }
 writeTile(i,field){
  const [dx,dy,dz]=this.offsets[i].map(v=>v*TILE),[ox,oy,oz]=this.origin;
  if(field?.copyRGBA){
   this.litTiles[i]=field.copyRGBA(this.data,4*((dz*this.size+dy)*this.size+dx),this.size)?1:0;
   return;
  }
  if(!field){
   for(let z=dz;z<dz+TILE;z++)for(let y=dy;y<dy+TILE;y++){
    const start=4*((z*this.size+y)*this.size+dx);
    this.data.fill(0,start,start+TILE*4);
   }
   this.litTiles[i]=0;return;
  }
  let lit=false;
  for(let z=dz;z<dz+TILE;z++)for(let y=dy;y<dy+TILE;y++)for(let x=dx;x<dx+TILE;x++){
   const j=4*((z*this.size+y)*this.size+x);
   const rgb=field?.sample(ox+x,oy+y,oz+z);
   for(let c=0;c<3;c++)this.data[j+c]=rgb?Math.round(rgb[c]*255/15):0;
   // Alpha records traversability; dark air and solid rock are different.
   this.data[j+3]=field?.isOpen(ox+x,oy+y,oz+z)?255:0;
   if(this.data[j]||this.data[j+1]||this.data[j+2])lit=true;
  }
  this.litTiles[i]=lit?1:0;
 }
 get hasLight(){return this.litTiles.some(Boolean);}
 update(position,time){
  const p=[position.x,position.y,position.z];
  if(!p.every(Number.isFinite)||!Number.isFinite(time))return false;
  const origin=p.map(v=>(Math.floor((v+(this.size===16?4:0))/TILE)-1)*TILE);
  let changed=false;
  if(!this.origin||origin.some((v,i)=>v!==this.origin[i])){
   this.origin=origin;this.data.fill(0);this.fields.fill(null);this.litTiles.fill(0);this.cursor=0;changed=true;
   this.keys=this.offsets.map(o=>o.map((v,i)=>v+origin[i]/TILE));
   this.keyStrings=this.keys.map(k=>k.join(','));
  }
  const keys=this.keys;
  // A field invalidated by an edit, liquid change or unload is immediately
  // removed from the GPU copy. An old field can never illuminate a new wall.
  for(let i=0;i<this.count;i++){
   const entry=this.regions.cache.get(this.keyStrings[i]);
   const field=entry?.field??null;
   // Active atlas regions must not be evicted before recently abandoned ones.
   if(entry){this.regions.cache.delete(this.keyStrings[i]);this.regions.cache.set(this.keyStrings[i],entry);}
   if(field!==this.fields[i]){
    this.fields[i]=field;this.writeTile(i,field);changed=true;
   }
  }
  if(time>=this.nextBuild){
   for(let n=0;n<this.count;n++){
    const i=(this.cursor+n)%this.count;
    if(this.fields[i])continue;
    const field=this.regions.region(...keys[i]);
    this.fields[i]=field;this.writeTile(i,field);this.cursor=(i+1)%this.count;
    this.nextBuild=time+INTERVAL;changed=true;break;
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
export const PREVIEW_GAIN=0.35;
export function previewBlendWeight(rgb){
 const peak=Math.max(0,...rgb);
 return Math.max(0,Math.min(1,1-peak));
}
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
`+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   vec3 voxelPreviewContribution=vec3(0.0);
   // Face samples the adjacent open voxel, not the opaque block itself.
   if(voxelPreviewChunkActive>0.5){
   vec3 cell=floor(vVoxelPreviewPosition+normalize(vVoxelPreviewNormal)*0.025+0.5)-voxelPreviewOrigin;
   if(all(greaterThanEqual(cell,vec3(0.0))) && all(lessThan(cell,vec3(voxelPreviewSize)))){
    vec2 uv=vec2((cell.x+0.5)/voxelPreviewSize,(cell.z*voxelPreviewSize+cell.y+0.5)/(voxelPreviewSize*voxelPreviewSize));
    vec3 voxelRGB=texture2D(voxelPreviewTexture,uv).rgb;
    voxelPreviewContribution=diffuseColor.rgb*voxelRGB*${PREVIEW_GAIN};
   }
   }
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',blendGLSL+'\n#include <opaque_fragment>');
 };
 material.customProgramCacheKey=()=>priorKey()+(smooth?'|voxelTerrainPreviewSmooth4':'|voxelTerrainPreviewFlat3');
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
vec4 voxelPreviewRead(vec3 worldCell){
 vec3 cell=worldCell-voxelPreviewOrigin;
 if(any(lessThan(cell,vec3(0.0)))||any(greaterThanEqual(cell,vec3(voxelPreviewSize))))return vec4(0.0);
 return texture2D(voxelPreviewTexture,vec2((cell.x+0.5)/voxelPreviewSize,(cell.z*voxelPreviewSize+cell.y+0.5)/(voxelPreviewSize*voxelPreviewSize)));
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
 shader.fragmentShader='varying vec3 vVoxelPreviewRGB;\n'+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  vec3 voxelPreviewContribution=diffuseColor.rgb*vVoxelPreviewRGB*${PREVIEW_GAIN};
 `);
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',blendGLSL+'\n#include <opaque_fragment>');
}
