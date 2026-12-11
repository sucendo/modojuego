import {terrainThermalMaterial} from './lavaThermal.js';
import * as THREE from 'three';
import {lavaSparkOffset,volcanicPlumeOffset,volcanicPlumeStrength,hotRockLightCandidate} from './lavaVisuals.js';
export class LavaLighting{
 constructor(scene,world){
  this.world=world;this.next=0;this.emitters=[];this.plumes=[];
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(48*3),3));geometry.setDrawRange(0,0);
  this.sparks=new THREE.Points(geometry,new THREE.PointsMaterial({color:0xff9a27,size:.095,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));this.sparks.visible=false;this.sparks.frustumCulled=false;scene.add(this.sparks);
  const plumeGeo=new THREE.BufferGeometry();plumeGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(96*3),3));plumeGeo.setDrawRange(0,0);
  this.gases=new THREE.Points(plumeGeo,new THREE.PointsMaterial({color:0x79716c,size:.48,transparent:true,opacity:.32,depthWrite:false}));this.gases.visible=false;this.gases.frustumCulled=false;scene.add(this.gases);
  this.lights=Array.from({length:2},()=>{const l=new THREE.PointLight(0xff691e,1.8,9,2);l.castShadow=false;l.visible=false;scene.add(l);return l;});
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
 update(position,now,quality,weather={}){
  if(quality==='low'){for(const l of this.lights)l.visible=false;this.sparks.visible=false;this.gases.visible=false;this.emitters=[];this.plumes=[];this.next=0;return;}
  if(now<this.next){this.updateSparks(position,now,quality);this.updatePlumes(position,now,quality,weather);return;}this.next=now+750;
  const w=this.world,limit=quality==='medium'?1:2,nearest=[],impacts=[];
  if(w.type!=='lava'&&!w.regions?.regions?.some(r=>r.id==='volcanic')){for(const l of this.lights)l.visible=false;this.sparks.visible=false;this.gases.visible=false;this.emitters=[];this.plumes=[];return;}
  const consider=(x,y,z,band)=>{
   if(band<2)return;
   const d=(x-position.x)**2+(y-position.y)**2+(z-position.z)**2;if(d>100||nearest.length>=32&&d>=nearest[nearest.length-1].d)return;
   // Maintain a bounded list even in a huge lake.
   nearest.push({x,y,z,d,band});nearest.sort((a,b)=>a.d-b.d);if(nearest.length>32)nearest.pop();
  };
  const n=w.chunkSize.width,cx=Math.floor(position.x/n),cz=Math.floor(position.z/n);
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
   const chunk=w.getChunk(cx+dx,cz+dz);if(!chunk?.loaded)continue;
   for(const cells of [chunk.regionalLavaRuntimeOwned?null:chunk.regionalLavaColumns,...(chunk.dynamicRegionalLavaLayers??[chunk.dynamicRegionalLavaColumns])]){
    for(const [i,c] of cells??[])if(!c.crust&&c.top-c.bottom>.025){
     const x=chunk.position.x+i%n,z=chunk.position.z+Math.floor(i/n),band=c.thermalBand??3;
     consider(x,c.top+.15,z,band);
     if(band>=1&&Number.isFinite(c.fallTop)&&c.fallTop>c.top+.6){const d=(x-position.x)**2+(c.top-position.y)**2+(z-position.z)**2;
      if(d<400&&(impacts.length<8||d<impacts[impacts.length-1].d)){impacts.push({x,y:c.top,z,d,phase:Math.abs(x*31+z*13)%31});impacts.sort((a,b)=>a.d-b.d);if(impacts.length>8)impacts.pop();}}
    }
   }
   if(w.type==='lava')for(let i=0;i<(chunk.waterColumns?.length??0);i++){const c=chunk.waterColumns[i];if(c?.kind==='lava'&&c.depth>.025&&(c.coolingStage??0)<2)consider(chunk.position.x+i%n,c.y+.40,chunk.position.z+Math.floor(i/n),3);}
  }
  // Reuse the same two shadowless lights, never create one per rock.
  const runtime=w.hydrology?.regionalLava;
  const isOpen=(x,y,z)=>y>=0&&y<w.chunkSize.height&&!!w.getChunk(Math.floor(x/n),Math.floor(z/n))?.loaded&&w.getBlockId(x,y,z)===0;
  for(const s of runtime?.rockHeat.values()??[]){
   if((s.x-position.x)**2+(s.y-position.y)**2+(s.z-position.z)**2>100)continue;
   if(!w.getChunk(Math.floor(s.x/n),Math.floor(s.z/n))?.loaded||!terrainThermalMaterial(w.getBlockId(s.x,s.y,s.z))?.rock)continue;
   const p=hotRockLightCandidate(s,position,isOpen);if(p)consider(p.x,p.y,p.z,p.band);
  }
  const picked=[];
  for(const p of nearest){if(picked.every(q=>(q.x-p.x)**2+(q.y-p.y)**2+(q.z-p.z)**2>9))picked.push(p);if(picked.length>=limit)break;}
  this.lights.forEach((l,i)=>{const p=picked[i];l.visible=!!p;if(p){l.position.set(p.x,p.y,p.z);l.intensity=p.band===3?1.8:1.05;}});
  this.emitters=impacts.slice(0,quality==='medium'?3:8);this.updateSparks(position,now,quality);
  this.plumes=[];
  for(const [id,source] of runtime?.sources??[]){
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
