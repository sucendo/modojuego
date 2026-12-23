import {StableLightPool} from './stableLightPool.js';
import {LAVA_LIGHT_MAX,lavaLightBudget,lavaLightProfile,lavaClusterSize,exposedLavaLight,selectLavaLights,thermalLightPulse,lightPathOpen,lightVoxelQuery} from './lavaLightSources.js';
import {voxelWaterColumn} from './waterVoxelsV1134.js';
import * as THREE from 'three';
import {lavaSparkOffset,volcanicPlumeOffset,volcanicPlumeStrength} from './lavaVisuals.js';
// Match the exact liquid layer, not merely another hot column at the same X/Z.
// Work is bounded by the active slots and the layers of one loaded chunk.
export function lavaEmitterPresent(world,p,isOpen){
 const n=world.chunkSize.width,x=p.columnX,z=p.columnZ;
 const cx=Math.floor(x/n),cz=Math.floor(z/n),chunk=world.getChunk(cx,cz);
 if(!chunk?.loaded)return false;
 const index=(z-cz*n)*n+x-cx*n;
 const matches=c=>{
  if(!c||c.crust||(c.thermalBand??3)<0||![c.bottom,c.top,p.originBottom].every(Number.isFinite)||c.top-c.bottom<=.025||Math.abs(c.bottom-p.originBottom)>1e-5)return false;
  if(p.fall){
   // A previous sample may move up and down a real, continuous waterfall.
   return (c.thermalBand??3)>=1&&Number.isFinite(c.fallTop)&&c.fallTop>c.top+.6&&
    p.y>=c.top-.1&&p.y<=c.fallTop+1.15&&Math.hypot(p.x-x,p.z-z)<=.75;
  }
  if(!isOpen(x,Math.floor(c.top-.001+.5),z))return false;
  const exposed=exposedLavaLight(x,z,c.bottom,c.top,isOpen);
  return !!exposed&&Math.hypot(p.x-exposed.x,p.y-exposed.y,p.z-exposed.z)<=.75;
 };
 if(p.originKind==='legacy'){
  const c=chunk.waterColumns?.[index];
  if(c?.kind!=='lava'||(c.coolingStage??0)>=2)return false;
  return matches(voxelWaterColumn(c,chunk.hydrologyGround?.[index]));
 }
 for(const cells of [chunk.regionalLavaRuntimeOwned?null:chunk.regionalLavaColumns,...(chunk.dynamicRegionalLavaLayers??[chunk.dynamicRegionalLavaColumns])]){
  if(matches(cells?.get(index)))return true;
 }
 return false;
}
export class LavaLighting{
 constructor(scene,world,{pointLights=true}={}){
  this.world=world;this.next=0;this.emitters=[];this.plumes=[];this.targets=[];this.identity=null;this.lastPosition=null;this.lastQuality=null;
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(48*3),3));geometry.setDrawRange(0,0);
  this.sparks=new THREE.Points(geometry,new THREE.PointsMaterial({color:0xff9a27,size:.095,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));this.sparks.visible=false;this.sparks.frustumCulled=false;scene.add(this.sparks);
  const plumeGeo=new THREE.BufferGeometry();plumeGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(96*3),3));plumeGeo.setDrawRange(0,0);
  this.gases=new THREE.Points(plumeGeo,new THREE.PointsMaterial({color:0x79716c,size:.48,transparent:true,opacity:.32,depthWrite:false}));this.gases.visible=false;this.gases.frustumCulled=false;scene.add(this.gases);
  this.lights=Array.from({length:pointLights?LAVA_LIGHT_MAX:0},()=>{const l=new THREE.PointLight(0xff7926,0,12,1.5);l.castShadow=false;l.visible=false;scene.add(l);return l;});
  this.lightPool=new StableLightPool(this.lights);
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
 applyLights(now,valid){
  if(this.lightPool.tick(now,(p,t)=>thermalLightPulse(t,p.x*.23+p.z*.17),valid))this.next=0;
 }
 update(position,now,quality,weather={}){
  const w=this.world,runtime=w.hydrology?.regionalLava;
  const identity=runtime?.cells??w.hydrology;
  if(this.identity!==identity){this.identity=identity;this.lightPool.clear();this.next=0;this.targets=[];this.emitters=[];this.plumes=[];}
  if(this.lastQuality!==quality){this.lastQuality=quality;this.next=0;}
  const pointLights=this.lights.length>0;
  const isOpen=pointLights?lightVoxelQuery(w):null;
  const valid=p=>lavaEmitterPresent(w,p,isOpen)&&lightPathOpen(position,p,isOpen);
  const last=this.lastPosition,moved=!last||(last.x-position.x)**2+(last.y-position.y)**2+(last.z-position.z)**2>2.25;
  if(now<this.next&&!moved){if(pointLights)this.applyLights(now,valid);this.updateSparks(position,now,quality);this.updatePlumes(position,now,quality,weather);return;}
  this.next=now+350;this.lastPosition={x:position.x,y:position.y,z:position.z};
  const bins=new Map(),columns=new Map(),impacts=[],n=w.chunkSize.width,cx=Math.floor(position.x/n),cz=Math.floor(position.z/n),reach=Math.ceil(56/n);
  const retained=pointLights?this.lightPool.keys():null;
  const consider=(p)=>{
   if(p.band<0)return;
   const d=(p.x-position.x)**2+(p.y-position.y)**2+(p.z-position.z)**2;
   const profile=lavaLightProfile(p.band,p.volume,p.rock,p.rock||p.fall?1:16);
   if(d>=profile.activation**2)return;
   const score=d/(.6+profile.intensity/35)*(retained.has(p.key)?.55:1);
   p.score=score;
   const bin=[Math.floor(p.x/4),Math.floor(p.y/4),Math.floor(p.z/4)].join(',');
   // Keep several alternatives: the closest emitter may be behind a wall.
   // Preserve the bounded candidate and ray budgets of the final selector.
   const alternatives=bins.get(bin)??[];
   alternatives.push(p);alternatives.sort((a,b)=>a.score-b.score);
   if(alternatives.length>4)alternatives.pop();
   bins.set(bin,alternatives);
  };
  const considerSpan=(x,z,bottom,top,band,fall=false,originBottom=bottom,originKind='regional')=>{
   if((x-position.x)**2+(z-position.z)**2>56*56||Math.abs(top-position.y)>56)return;
   if(!isOpen(x,Math.floor(top-.001+.5),z))return;
   const p=exposedLavaLight(x,z,bottom,top,isOpen);
   if(!p)return;
   const source={...p,key:[fall?'fall':originKind==='legacy'?'legacy':'lava',x,z,originBottom].join(','),columnX:x,columnZ:z,originBottom,originKind,bottom,top,band,volume:top-bottom,fall,clearance:p.y-top};
   if(!fall){
    const k=x+','+z,items=columns.get(k)??[];items.push(source);columns.set(k,items);
   }
   consider(source);
  };
  for(let dz=-reach;dz<=reach;dz++)for(let dx=-reach;dx<=reach;dx++){
   const chunk=w.getChunk(cx+dx,cz+dz);if(!chunk?.loaded)continue;
   for(const cells of [chunk.regionalLavaRuntimeOwned?null:chunk.regionalLavaColumns,...(chunk.dynamicRegionalLavaLayers??[chunk.dynamicRegionalLavaColumns])]){
    for(const [i,c] of cells??[])if(!c.crust&&c.top-c.bottom>.025){
     const x=chunk.position.x+i%n,z=chunk.position.z+Math.floor(i/n),band=c.thermalBand??3;
     if(pointLights)considerSpan(x,z,c.bottom,c.top,band);
     if(pointLights&&band>=1&&Number.isFinite(c.fallTop)&&c.fallTop>c.top+.6){const y=Math.min(c.fallTop-.01,Math.max(c.top+.01,Math.floor(position.y)+.5));considerSpan(x,z,Math.max(c.top,y-.45),y,band,true,c.bottom);}
     if(quality!=='low'&&band>=1&&Number.isFinite(c.fallTop)&&c.fallTop>c.top+.6){const d=(x-position.x)**2+(c.top-position.y)**2+(z-position.z)**2;
      if(d<400&&(impacts.length<8||d<impacts[impacts.length-1].d)){impacts.push({x,y:c.top,z,d,phase:Math.abs(x*31+z*13)%31});impacts.sort((a,b)=>a.d-b.d);if(impacts.length>8)impacts.pop();}}
    }
   }
   if(pointLights&&w.type==='lava')for(let i=0;i<(chunk.waterColumns?.length??0);i++){const c=chunk.waterColumns[i];if(c?.kind!=='lava'||(c.coolingStage??0)>=2)continue;const span=voxelWaterColumn(c,chunk.hydrologyGround?.[i]);if(span)considerSpan(chunk.position.x+i%n,chunk.position.z+Math.floor(i/n),span.bottom,span.top,3,false,span.bottom,'legacy');}
  }
  // Hot rock retains its physical thermal tint, never a floating point light.
  if(pointLights){
  const nearest=[...bins.values()].flat().sort((a,b)=>a.score-b.score).slice(0,128);
  for(const p of nearest)p.cluster=lavaClusterSize(p,(x,z)=>columns.get(x+','+z),isOpen);
  this.targets=this.lights.length?selectLavaLights(nearest,position,quality,isOpen,retained):[];
  this.lightPool.select(this.targets,Math.min(this.lights.length,lavaLightBudget(quality)));this.applyLights(now,valid);
  }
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
