import * as THREE from 'three';
import {STEAM_CLOUD_MAX,steamSources,buildSteamClouds} from './steamClouds.js';
import {SkyExposure} from './skyExposure.js';

// Same instanced-box/opacity technique as the meteorological cloud layer,
// with lit Lambert faces so the existing lava lights tint the steam.
export function steamCloudShader(material){
 material.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('void main() {',
   'attribute float steamOpacity;\nvarying float vSteamOpacity;\nvoid main() {\nvSteamOpacity=steamOpacity;');
  shader.fragmentShader=shader.fragmentShader.replace('void main() {',
   'varying float vSteamOpacity;\nvoid main() {');
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',
   '#include <color_fragment>\ndiffuseColor.a *= vSteamOpacity;');
 };
 material.customProgramCacheKey=()=> 'local-steam-cloud-opacity-v1';
 return material;
}
export class SteamCloudRenderer{
 constructor(group,world){
  this.group=group;this.world=world;this.sky=new SkyExposure(world);this.mesh=null;
  this.helper=new THREE.Object3D();this.next=0;this.model=null;this.cells=null;this.quality=null;
 }
 ensure(){
  if(this.mesh)return this.mesh;
  const geo=new THREE.BoxGeometry(1,1,1);
  geo.setAttribute('steamOpacity',new THREE.InstancedBufferAttribute(new Float32Array(STEAM_CLOUD_MAX),1).setUsage(THREE.DynamicDrawUsage));
  const mat=steamCloudShader(new THREE.MeshLambertMaterial({color:0xe9f0f3,emissive:0x25282b,emissiveIntensity:.3,transparent:true,opacity:1,depthWrite:false,side:THREE.FrontSide}));
  const mesh=new THREE.InstancedMesh(geo,mat,STEAM_CLOUD_MAX);
  mesh.count=0;mesh.visible=false;mesh.frustumCulled=false;mesh.castShadow=false;mesh.receiveShadow=false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.renderOrder=3;
  this.group.add(mesh);this.mesh=mesh;return mesh;
 }
 hide(){if(this.mesh){this.mesh.count=0;this.mesh.visible=false;}}
 update(model,thermal,position,time,quality,weather={}){
  const w=this.world,runtime=w.hydrology?.regionalLava;
  if(this.model!==model.water||this.cells!==runtime?.cells||this.quality!==quality){
   this.model=model.water;this.cells=runtime?.cells;this.quality=quality;this.next=0;this.sky.clear();this.hide();
  }
  const contact=runtime?.steam??[],vents=model.geothermalEvents??[];
  if(!contact.length&&!thermal.length&&!vents.length){this.hide();this.next=0;return;}
  if(time<this.next)return;
  this.next=time+(quality==='low'?.14:quality==='medium'?.10:.075);
  const width=w.chunkSize?.width??32,height=w.chunkSize?.height??80;
  const loaded=(x,z)=>!!w.getChunk?.(Math.floor(x/width),Math.floor(z/width))?.loaded;
  const isOpen=(x,y,z)=>y>=0&&y<height&&loaded(x,z)&&w.getBlockId(x,y,z)===0;
  const skyVisible=e=>loaded(Math.round(e.x),Math.round(e.z))&&this.sky.skyVisible(Math.round(e.x),e.y,Math.round(e.z),time*1000);
  const sources=steamSources(contact,thermal,vents,position,quality);
  const parts=buildSteamClouds(sources,position,time,quality,isOpen,skyVisible,weather);
  if(!parts.length){this.hide();return;}
  const mesh=this.ensure(),alpha=mesh.geometry.getAttribute('steamOpacity');
  for(let i=0;i<parts.length;i++){
   const p=parts[i];this.helper.position.set(p.x,p.y,p.z);this.helper.scale.set(p.sx,p.sy,p.sz);this.helper.updateMatrix();
   mesh.setMatrixAt(i,this.helper.matrix);alpha.setX(i,p.opacity);
  }
  mesh.count=parts.length;mesh.visible=true;mesh.instanceMatrix.needsUpdate=true;alpha.needsUpdate=true;
 }
}
