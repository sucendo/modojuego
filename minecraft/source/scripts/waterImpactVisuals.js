import * as THREE from 'three';
import {impactEmitter,particleBudget,particlePosition} from './waterImpact.js';
// A single bounded point cloud for all nearby drips and splashes. Reuse its
// buffer; no per-drop Mesh, texture, light, collision or physical update.
export class WaterImpactVisuals{
 constructor(scene,world,environment){
  this.world=world;this.environment=environment;this.elapsed=1;this.sources=[];this.count=0;this.drips=0;
  this.geometry=new THREE.BufferGeometry();this.positions=new Float32Array(120*3);
  const a=new THREE.BufferAttribute(this.positions,3);a.setUsage(THREE.DynamicDrawUsage);this.geometry.setAttribute('position',a);
  this.geometry.setDrawRange(0,0);
  this.material=new THREE.PointsMaterial({color:0xb6e5f3,size:.075,transparent:true,opacity:.65,depthWrite:false});
  this.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>','if(length(gl_PointCoord-vec2(0.5))>0.5)discard;\\n#include <alphatest_fragment>');};
  this.material.customProgramCacheKey=()=> 'minecraft-water-impact-1198';
  this.points=new THREE.Points(this.geometry,this.material);this.points.frustumCulled=false;this.points.layers.set(1);scene.add(this.points);
 }
 refresh(position){
  const candidates=[],radius=22;
  const collect=e=>{
   if(!e)return;const d=Math.hypot(e.x-position.x,e.z-position.z,Math.max(0,e.low-position.y,position.y-e.high));
   if(d<radius)candidates.push({e,d});
  };
  for(const entry of this.environment.sectors.falls.values()){
   if(entry.drying)continue;
   const {shape,fall,target}=entry;
   const dx=fall.vertical?0:fall.x-target.x,dz=fall.vertical?0:fall.z-target.z;
   collect(impactEmitter(target.x+dx*.32,target.z+dz*.32,shape.low,shape.high,fall.rate,fall.vertical,!!shape.foam));
  }
  const width=this.world.chunkSize.width,cx=Math.floor(position.x/width),cz=Math.floor(position.z/width);
  for(let z=cz-1;z<=cz+1;z++)for(let x=cx-1;x<=cx+1;x++){
   const chunk=this.world.getChunk(x,z);
   if(!chunk?.loaded||chunk.fadeTarget===0)continue;
   for(const e of chunk.waterImpactEmitters??[])collect(e);
  }
  candidates.sort((a,b)=>a.d-b.d);this.sources=candidates.slice(0,28).map(c=>c.e);
 }
 update(dt,position,time,quality,level,active){
  this.points.visible=!!active&&this.world.type!=='lava';
  if(!this.points.visible){this.geometry.setDrawRange(0,0);this.sources=[];this.elapsed=1;this.count=0;this.drips=0;return;}
  this.elapsed+=dt;if(this.elapsed>=.35){this.elapsed=0;this.refresh(position);}
  const budget=particleBudget(quality,level);let count=0,drips=0;
  for(const e of this.sources){
   if(count>=budget)break;
   // Reject sources whose path is newly blocked, rather than draw through edits.
   const x=Math.floor(e.x+.5),z=Math.floor(e.z+.5),y=Math.floor((e.low+e.high)*.5+.5);
   const id=this.world.getBlockId(x,y,z);if(id!==0&&id!==9&&id!==21)continue;
   if(e.drip)drips++;
   const n=e.drip?2:Math.min(9,2+Math.floor(e.strength*7));
   for(let i=0;i<n&&count<budget;i++){
    const p=particlePosition(e,i,time);if(!p)continue;
    const voxel=this.world.getBlockId(Math.floor(p[0]+.5),Math.floor(p[1]+.5),Math.floor(p[2]+.5));
    if(voxel!==0&&voxel!==9&&voxel!==21)continue;
    this.positions.set(p,count++*3);
   }
  }
  this.count=count;this.drips=drips;this.geometry.setDrawRange(0,count);
  if(count)this.geometry.attributes.position.needsUpdate=true;
 }
}
