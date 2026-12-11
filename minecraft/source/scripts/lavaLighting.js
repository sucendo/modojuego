import {LAVA_LIGHT_MAX,lavaLightProfile,exposedLavaLight,selectLavaLights,thermalLightPulse} from './lavaLightSources.js';
import {voxelWaterColumn} from './waterVoxelsV1134.js';
import {terrainThermalMaterial} from './lavaThermal.js';
import * as THREE from 'three';
import {lavaSparkOffset,volcanicPlumeOffset,volcanicPlumeStrength,hotRockLightCandidate} from './lavaVisuals.js';
export class LavaLighting{
 constructor(scene,world){
  this.world=world;this.next=0;this.emitters=[];this.plumes=[];this.targets=[];this.identity=null;this.lastPosition=null;this.lastQuality=null;
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(48*3),3));geometry.setDrawRange(0,0);
  this.sparks=new THREE.Points(geometry,new THREE.PointsMaterial({color:0xff9a27,size:.095,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));this.sparks.visible=false;this.sparks.frustumCulled=false;scene.add(this.sparks);
  const plumeGeo=new THREE.BufferGeometry();plumeGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(96*3),3));plumeGeo.setDrawRange(0,0);
  this.gases=new THREE.Points(plumeGeo,new THREE.PointsMaterial({color:0x79716c,size:.48,transparent:true,opacity:.32,depthWrite:false}));this.gases.visible=false;this.gases.frustumCulled=false;scene.add(this.gases);
  this.lights=Array.from({length:LAVA_LIGHT_MAX},()=>{const l=new THREE.PointLight(0xff7926,0,12,2);l.castShadow=false;l.visible=false;scene.add(l);return l;});
 }
 updateSparks(position,now,quality){
  const count=quality==='low'?0:quality==='medium'?4:6,attr=this.sparks.geometry.getAttribute('position');let n=0;
  for(const e of this.emitters){if(!count||Math.hypot(e.x-position.x,e.z-position.z)>20)continue;for(let j=0;j<count&&n<48;j++){const [dx,dy,dz]=lavaSparkOffset(j+e.phase,now*.001);attr.setXYZ(n++,e.x+dx,e.y+.03+dy,e.z+dz);}}
  this.sparks.geometry.setDrawRange(0,n);this.sparks.visible=n>0;if(n)attr.needsUpdate=true;
 }
 updatePlumes(position,now,quality,weather={}){
  const attr=this.gases.geometry.getAttribute('position');let n=0;const count=quality==='low'?0:quality==='medium'?12:24;
  for(const e of this.plumes){if(!count||Math.hypot(e.x-position.x,e.z-position.z)>64)continue;for(let i=0;i<count&&n<96;i++){const [dx,dy,dz]=volcanicPlumeOffset(i+e.phase,now*.001,e.strength,weather.windX||0,weather.windZ||0);attr.setXYZ(n++,e.x+dx,e.y+dy,e.z+dz);}}
  this.gases.geometry.setDrawRange(0,n);this.gases.visible=n>0;if(n)attr.needsUpdate=true;
 }
 applyLights(now){
  this.lights.forEach((l,i)=>{
   const p=this.targets[i];l.visible=!!p;
   if(!p){l.intensity=0;return;}
   l.position.set(p.x,p.y,p.z);l.color.setHex(p.color);l.distance=p.range;
   l.intensity=p.intensity*thermalLightPulse(now,p.x*.23+p.z*.17);
  });
 }
 update(position,now,quality,weather={}){
  const w=this.world,runtime=w.hydrology?.regionalLava;
  const identity=runtime?.cells??w.hydrology;
  if(this.identity!==identity||this.lastQuality!==quality){
   this.identity=identity;this.lastQuality=quality;this.next=0;this.targets=[];this.emitters=[];this.plumes=[];
  }
  const last=this.lastPosition,moved=!last||(last.x-position.x)**2+(last.y-position.y)**2+(last.z-position.z)**2>2.25;
  if(now<this.next&&!moved){this.applyLights(now);this.updateSparks(position,now,quality);this.updatePlumes(position,now,quality,weather);return;}
  this.next=now+350;this.lastPosition={x:position.x,y:position.y,z:position.z};
  const nearest=[],impacts=[],n=w.chunkSize.width,cx=Math.floor(position.x/n),cz=Math.floor(position.z/n);
  const loaded=(x,z)=>!!w.getChunk(Math.floor(x/n),Math.floor(z/n))?.loaded;
  const isOpen=(x,y,z)=>y>=0&&y<w.chunkSize.height&&loaded(x,z)&&[0,9,21].includes(w.getBlockId(x,y,z));
  const consider=(x,y,z,band,volume=1,rock=false)=>{
   if(band<0)return;
   const d=(x-position.x)**2+(y-position.y)**2+(z-position.z)**2;
   if(d>225)return;
   const profile=lavaLightProfile(band,volume,rock),score=d/(.6+profile.intensity/35);
   if(nearest.length>=96&&score>=nearest[nearest.length-1].score)return;
   nearest.push({x,y,z,band,volume,rock,score});
   nearest.sort((a,b)=>a.score-b.score);if(nearest.length>96)nearest.pop();
  };
  const considerSpan=(x,z,bottom,top,band)=>{
   if((x-position.x)**2+(z-position.z)**2>225||Math.abs(top-position.y)>16)return;
   const p=exposedLavaLight(x,z,bottom,top,isOpen);
   if(p)consider(p.x,p.y,p.z,band,top-bottom);
  };
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
   const chunk=w.getChunk(cx+dx,cz+dz);if(!chunk?.loaded)continue;
   for(const cells of [chunk.regionalLavaRuntimeOwned?null:chunk.regionalLavaColumns,...(chunk.dynamicRegionalLavaLayers??[chunk.dynamicRegionalLavaColumns])]){
    for(const [i,c] of cells??[])if(!c.crust&&c.top-c.bottom>.025){
     const x=chunk.position.x+i%n,z=chunk.position.z+Math.floor(i/n),band=c.thermalBand??3;
     considerSpan(x,z,c.bottom,c.top,band);
     if(band>=1&&Number.isFinite(c.fallTop)&&c.fallTop>c.top+.6){const y=Math.min(c.fallTop-.01,Math.max(c.top+.01,position.y));considerSpan(x,z,Math.max(c.top,y-.45),y,band);}
     if(quality!=='low'&&band>=1&&Number.isFinite(c.fallTop)&&c.fallTop>c.top+.6){const d=(x-position.x)**2+(c.top-position.y)**2+(z-position.z)**2;
      if(d<400&&(impacts.length<8||d<impacts[impacts.length-1].d)){impacts.push({x,y:c.top,z,d,phase:Math.abs(x*31+z*13)%31});impacts.sort((a,b)=>a.d-b.d);if(impacts.length>8)impacts.pop();}}
    }
   }
   if(w.type==='lava')for(let i=0;i<(chunk.waterColumns?.length??0);i++){const c=chunk.waterColumns[i];if(c?.kind!=='lava'||(c.coolingStage??0)>=2)continue;const span=voxelWaterColumn(c,chunk.hydrologyGround?.[i]);if(span)considerSpan(chunk.position.x+i%n,chunk.position.z+Math.floor(i/n),span.bottom,span.top,3);}
  }
  // Same bounded pool for exposed hot rock; no permanent lights per voxel.
  for(const s of runtime?.rockHeat.values()??[]){
   if((s.x-position.x)**2+(s.y-position.y)**2+(s.z-position.z)**2>100)continue;
   if(!w.getChunk(Math.floor(s.x/n),Math.floor(s.z/n))?.loaded||!terrainThermalMaterial(w.getBlockId(s.x,s.y,s.z))?.rock)continue;
   const p=hotRockLightCandidate(s,position,isOpen);if(p)consider(p.x,p.y,p.z,p.band,1,true);
  }
  this.targets=selectLavaLights(nearest,position,quality,isOpen);
  this.applyLights(now);
  this.emitters=impacts.slice(0,quality==='medium'?3:8);this.updateSparks(position,now,quality);
  this.plumes=[];
  for(const [id,source] of quality==='low'?[]:(runtime?.sources??[])){
   const strength=volcanicPlumeStrength(runtime.cycles.get(id),source.outflow);if(strength<=.02)continue;
   const route=runtime.transit.get(id);if(!route||source.blocked||source.outflow<=0)continue;
   const {x,z,bottom}=route.outlet,chunk=w.getChunk(Math.floor(x/n),Math.floor(z/n));
   if(!chunk?.loaded||Math.hypot(x-position.x,z-position.z)>64)continue;
   const i=(z-chunk.position.z)*n+x-chunk.position.x;
   if(bottom<(chunk.hydrologyGround?.[i]??bottom)-.01)continue;
   const cell=runtime.cells.get(x+','+z+','+bottom);
   this.plumes.push({x,y:bottom+(cell?.volume??0),z,strength,phase:Math.abs(x*31+z*13)%31});
   if(this.plumes.length>=4)break;
  }
  this.updatePlumes(position,now,quality,weather);
 }
}
