import {THERMAL_PARTICLE_MAX,thermalBudget,nearbyThermalSpans,thermalSteamEvents,thermalBubble,geyserDroplet} from './thermalVisuals.js';
import {memoizePass,shouldPlanSnow} from './hydrologyPerformance.js';
import {snowSurfaces} from './snowSurfaces.js';
import { waterFlowVector, bindWaterFlow, refreshWaterFlowAttribute } from './waterFlow.js';
import { continuousCorner, connectedWater, WaterTransitions, waterTime } from './continuousWater.js';
import * as THREE from 'three';
import { waterAtPoint, surfaceWater } from './waterEnvironment.js';
import { exposedLiquidIntervals, exposedLiquidTop, mergeLiquidTiles } from './liquidShell.js';
import { applyWaterMotion,waterDepthColor } from './waterVisuals.js';
import {EnvironmentSectors,dirtyNeighbours} from './environmentSectors.js';
import {VisualWorkQueue,connectedDirty} from './visualWorkQueue.js';
import {curveCurtain,isCeilingDrip} from './waterImpact.js';
import {lavaOcclusionId} from './lavaContact.js';
import {STEAM_MAX_PARTICLES,steamBudget,nearbySteam,steamParticleCount,steamPuffOffset,steamSpritePixels,visibleSteamPuff} from './lavaVisuals.js';

export function immersionTarget(depth) {
  const d=Math.max(0,depth);
  return {near:.12,far:Math.max(5,19-d*.7),darkness:Math.min(.62,.13+d*.025)};
}

// Restore the exact atmospheric state BEFORE lighting/fog run each frame.
// No above-water preference, movement, speed, or camera FOV is modified.
export class UnderwaterVision {
  constructor(scene,renderer,world,sky=[]){
    this.scene=scene;this.renderer=renderer;this.world=world;this.sky=sky;
    this.saved=null;this.color=new THREE.Color();
  }
  restore(){
    if(!this.saved)return;
    const s=this.saved;
    this.scene.fog.near=s.near;this.scene.fog.far=s.far;
    this.scene.fog.color.copy(s.color);this.renderer.setClearColor(s.clear,s.alpha);
    for(const [object,visible] of s.visibility)object.visible=visible;
    this.saved=null;
  }
  update(camera){
    if(this.world.type==='lava')return;
    const water=waterAtPoint(this.world,camera.position);
    if(!water||!this.scene.fog)return;
    const fog=this.scene.fog;
    this.saved={near:fog.near,far:fog.far,color:fog.color.clone(),
      clear:this.renderer.getClearColor(new THREE.Color()),alpha:this.renderer.getClearAlpha(),
      visibility:this.sky.filter(Boolean).map(object=>[object,object.visible])};
    const target=immersionTarget(water.depth);
    const brightness=Math.max(.16,Math.min(1,this.saved.color.r+this.saved.color.g+this.saved.color.b));
    this.color.setHex(water.kind==='underground'?0x164954:0x236d80);
    this.color.multiplyScalar(brightness*(1-target.darkness));
    // A few centimetres blend the interface without flickering or retaining
    // a tint after leaving the water.
    const blend=Math.min(1,water.depth/.10);
    fog.near=this.saved.near+(target.near-this.saved.near)*blend;
    fog.far=this.saved.far+(target.far-this.saved.far)*blend;
    fog.color.lerp(this.color,blend);
    this.renderer.setClearColor(fog.color);
    for(const object of this.sky)if(object)object.visible=false;
  }
}

function quad(positions,a,b,c,d){positions.push(...a,...b,...c,...a,...c,...d);}
export class EnvironmentVisuals {
  constructor(scene,world){
    this.world=world;this.group=new THREE.Group();scene.add(this.group);
    this.waterMaterial=applyWaterMotion(new THREE.MeshLambertMaterial({color:0x377d8b,
      transparent:true,opacity:.48,depthWrite:false,side:THREE.DoubleSide}),'river',true,true,true);
    this.waterMaterial.forceSinglePass=true;
    this.waterMaterial.polygonOffset=true;this.waterMaterial.polygonOffsetFactor=-1;this.waterMaterial.polygonOffsetUnits=-1;
    this.lavaMaterial=applyWaterMotion(new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true,emissive:0x9c2200,emissiveIntensity:.55,transparent:true,opacity:1,depthWrite:true,side:THREE.DoubleSide}),'lava',true,true,false);
    this.lavaMaterial.forceSinglePass=true;
    this.snowMaterial=new THREE.MeshLambertMaterial({color:0xf2f5fa,side:THREE.DoubleSide});
    this.iceMaterial=new THREE.MeshLambertMaterial({color:0xa6cddd,side:THREE.DoubleSide});
    this.ashMaterial=new THREE.MeshLambertMaterial({color:0x77716c,side:THREE.DoubleSide});
    this.snowMeshes=[];this.snowRevision=-1;this.snowChunkRevision=-1;
    this.meshes=[];this.revision=-1;this.flowRevision=-1;this.elapsed=0;this.waterElapsed=0;this.snowElapsed=0;
    this.transitions=new WaterTransitions();this.sectors=new EnvironmentSectors(world);
    this.waterSectors=new Map();this.snowSectors=new Map();this.modelIdentity=null;
    this.work=new VisualWorkQueue();this.reusedBuffers=0;this.createdBuffers=0;this.queueChunkRevision=-1;
    this.lastWaterRebuilt=0;this.lastSnowRebuilt=0;this.totalWaterRebuilt=0;this.totalSnowRebuilt=0;
    world.environmentVisuals=this;
    const gasGeometry=new THREE.BufferGeometry();gasGeometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(192*3),3));
    this.gasPoints=new THREE.Points(gasGeometry,new THREE.PointsMaterial({color:0xd9e4e6,size:.65,transparent:true,opacity:.38,depthWrite:false}));
    this.group.add(this.gasPoints);this.gasPoints.frustumCulled=false;
    // Dedicated contact steam is allocated lazily, never during world load.
    this.contactSteam=null;this.steamNext=0;this.steamIdentity=null;
    this.thermalPoints=null;this.thermalNext=0;this.thermalIdentity=null;this.thermalSteam=[];

  }
  updateGeothermal(model,position,time,quality='high'){
    const events=model.geothermalEvents||[],attr=this.gasPoints.geometry.getAttribute('position');
    let n=0;
    for(const e of events){
      if(n>=192||Math.hypot(e.x-position.x,e.z-position.z)>96)continue;
      for(let j=0;j<3&&n<192;j++){
        const rise=((time*.45+j*.31)%1+1)%1,height=e.geyser?5:2;
        attr.setXYZ(n++,e.x+Math.sin(j*2.1+time)*rise*.35,e.y+rise*height,e.z+Math.cos(j*2.1+time)*rise*.35);
      }
    }
    attr.needsUpdate=true;this.gasPoints.geometry.setDrawRange(0,n);this.gasPoints.visible=n>0;
    this.updateThermalWater(model,position,time,quality);
    this.updateContactSteam(position,time,quality);
  }
  updateThermalWater(model,position,time,quality){
    if(this.thermalIdentity!==model.waterHeat){
      this.thermalIdentity=model.waterHeat;this.thermalNext=0;this.thermalSteam=[];
      if(this.thermalPoints)this.thermalPoints.visible=false;
    }
    const geysers=(model.geothermalEvents??[]).filter(e=>e.geyser&&e.life>0&&(e.x-position.x)**2+(e.y-position.y)**2+(e.z-position.z)**2<=576).slice(0,quality==='low'?2:4);
    if(!model.waterHeat?.size&&!geysers.length){this.thermalSteam=[];if(this.thermalPoints)this.thermalPoints.visible=false;this.thermalNext=0;return;}
    if(time<this.thermalNext)return;
    this.thermalNext=time+.20;
    const w=this.world,width=w.chunkSize?.width??32;
    const isOpen=(x,y,z)=>y>=0&&y<w.chunkSize.height&&!!w.getChunk?.(Math.floor(x/width),Math.floor(z/width))?.loaded&&w.getBlockId(x,y,z)===0;
    const spans=nearbyThermalSpans(model,position,quality);
    this.thermalSteam=thermalSteamEvents(spans,isOpen);
    if(!spans.length&&!geysers.length){if(this.thermalPoints)this.thermalPoints.visible=false;return;}
    if(!this.thermalPoints){
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(THERMAL_PARTICLE_MAX*3),3));
      geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(THERMAL_PARTICLE_MAX*3),3));
      const texture=new THREE.DataTexture(steamSpritePixels(),16,16);
      texture.magFilter=THREE.NearestFilter;texture.minFilter=THREE.NearestFilter;texture.needsUpdate=true;
      this.thermalPoints=new THREE.Points(geo,new THREE.PointsMaterial({map:texture,size:.09,vertexColors:true,transparent:true,opacity:.8,depthWrite:false,alphaTest:.05}));
      this.thermalPoints.frustumCulled=false;this.group.add(this.thermalPoints);
    }
    const p=this.thermalPoints,attr=p.geometry.getAttribute('position'),colors=p.geometry.getAttribute('color'),limit=thermalBudget(quality);
    let count=0;
    for(const e of geysers)for(let j=0;j<6&&count<limit;j++){
      const p=geyserDroplet(e,j,time,isOpen);
      if(p){attr.setXYZ(count,...p);colors.setXYZ(count,.44,.77,1);count++;}
    }
    for(const s of spans){
      const quota=s.temperature>=98?12:s.temperature>=75?8:3;
      const rgb=s.temperature>=98?[1,.95,.8]:s.temperature>=75?[.85,.96,1]:[.42,.85,.85];
      for(let j=0;j<quota&&count<limit;j++){
        const point=thermalBubble(s,j,time,isOpen);
        if(point){attr.setXYZ(count,...point);colors.setXYZ(count,...rgb);count++;}
      }
      if(count>=limit)break;
    }
    p.geometry.setDrawRange(0,count);p.visible=count>0;
    if(count){attr.needsUpdate=true;colors.needsUpdate=true;}
  }
  updateContactSteam(position,time,quality){
    const runtime=this.world.hydrology?.regionalLava,events=[...(runtime?.steam??[]),...this.thermalSteam];
    if(this.steamIdentity!==runtime?.cells){
      this.steamIdentity=runtime?.cells;this.steamNext=0;
      if(this.contactSteam)this.contactSteam.visible=false;
    }
    if(!events?.length){if(this.contactSteam)this.contactSteam.visible=false;this.steamNext=0;return;}
    if(time<this.steamNext)return;
    this.steamNext=time+.1;
    const sources=nearbySteam(events,position,quality==='low'?6:12);
    if(!sources.length){if(this.contactSteam)this.contactSteam.visible=false;return;}
    if(!this.contactSteam){
      const geo=new THREE.BufferGeometry(),texture=new THREE.DataTexture(steamSpritePixels(),16,16);
      texture.magFilter=THREE.NearestFilter;texture.minFilter=THREE.NearestFilter;texture.needsUpdate=true;
      geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(STEAM_MAX_PARTICLES*3),3));
      geo.setDrawRange(0,0);
      this.contactSteam=new THREE.Points(geo,new THREE.PointsMaterial({color:0xe9f0f3,map:texture,size:1.15,transparent:true,opacity:.48,depthWrite:false}));
      this.contactSteam.frustumCulled=false;this.contactSteam.visible=false;this.group.add(this.contactSteam);
    }
    const p=this.contactSteam,attr=p.geometry.getAttribute('position'),limit=steamBudget(quality);
    const w=this.world,width=w.chunkSize?.width??32;
    const isOpen=(x,y,z)=>y>=0&&y<(w.chunkSize?.height??80)&&!!w.getChunk?.(Math.floor(x/width),Math.floor(z/width))?.loaded&&w.getBlockId(x,y,z)===0;
    let count=0;
    for(const e of sources){
      const quota=steamParticleCount(e.strength,quality);
      for(let j=0;j<quota&&count<limit;j++){
        const point=visibleSteamPuff(e,steamPuffOffset(j,time,e.strength),isOpen);
        if(point)attr.setXYZ(count++,...point);
      }
      if(count>=limit)break;
    }
    p.geometry.setDrawRange(0,count);p.visible=count>0;if(count)attr.needsUpdate=true;
  }
  invalidate(x,z){const ids=new Set();dirtyNeighbours(ids,x,z);this.cancelWork(j=>j.ids.some(id=>ids.has(id)));this.sectors.invalidate(x,z);}
  cancelWork(predicate){const pending=this.work.cancel(predicate);for(const id of pending.water)this.sectors.dirtyWater.add(id);for(const id of pending.snow)this.sectors.dirtySnow.add(id);}
  attribute(geometry,name,values,size){
    const old=geometry.getAttribute(name);
    if(old&&old.array.length===values.length&&old.itemSize===size){old.array.set(values);old.needsUpdate=true;this.reusedBuffers++;return old;}
    const attr=new THREE.Float32BufferAttribute(values,size);attr.setUsage(THREE.DynamicDrawUsage);geometry.setAttribute(name,attr);this.createdBuffers++;return attr;
  }
  reusableMesh(old,positions,material,layer){
    let mesh=old?.find(m=>m.material===material&&m.geometry.getAttribute('position').count===positions.length/3);
    if(!mesh){mesh=new THREE.Mesh(new THREE.BufferGeometry(),material);mesh.layers.set(layer);mesh.receiveShadow=true;this.group.add(mesh);}
    this.attribute(mesh.geometry,'position',positions,3);mesh.geometry.computeVertexNormals();return mesh;
  }
  disposeMeshes(meshes){for(const mesh of meshes){this.group.remove(mesh);mesh.geometry.dispose();}}
  resetIfNeeded(model){
    if(this.modelIdentity===model.water)return;
    this.work.cancel();this.disposeMeshes(this.meshes);this.disposeMeshes(this.snowMeshes);this.meshes=[];this.snowMeshes=[];
    this.waterSectors.clear();this.snowSectors.clear();this.transitions.clear();this.sectors.clear();
    this.queueChunkRevision=-1;this.waterElapsed=0;this.snowElapsed=0;this.modelIdentity=model.water;this.revision=-1;this.snowRevision=-1;this.snowChunkRevision=-1;this.waterChunkRevision=-1;
  }
  rebuild(model,now=waterTime()){
    this.resetIfNeeded(model);
    const plan=this.sectors.waterPlan(model,now);
    this.lastWaterRebuilt=0;
    for(const id of plan.dirty){
      const entries=plan.groups.get(id),old=this.waterSectors.get(id);
      if(!entries?.length){if(old){this.disposeMeshes(old.meshes);this.transitions.release(id);this.waterSectors.delete(id);}continue;}
      this.rebuildWaterSector(id,entries,plan,now,old);this.lastWaterRebuilt++;
    }
    this.totalWaterRebuilt+=this.lastWaterRebuilt;this.meshes=[...this.waterSectors.values()].flatMap(s=>s.meshes);
  }
  rebuildWaterSector(owner,entries,plan,now,old){
    const task=this.prepareWaterSector(owner,entries,plan,now,old);let r;do{r=task.next();}while(!r.done);this.publishWaterSector(owner,r.value,now);
  }
  *prepareWaterSector(owner,entries,plan,now,old){
    const water=[],tops=[],motion=[],lava=this.world.type==='lava';
    const blockAt=(x,y,z)=>lava?lavaOcclusionId(this.world.getBlockId(x,y,z)):this.world.getBlockId(x,y,z);
    const timeline=this.transitions;
    const previous=old?.presented??new Map(),nextPresented=new Map();
    const pushWater=(a,b,c,d,meta)=>{
      quad(water,a,b,c,d);
      for(const i of [0,1,2,0,2,3])motion.push(meta[i]);
    };
    const {volumesAt,surfaceAt}=plan;
    const cornersFor=c=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sz])=>
      continuousCorner(c.x,c.z,sx,sz,(x,z)=>{
        if(x===c.x&&z===c.z)return {...c,kind:lava?'lava':'river',flow:waterFlowVector(c),open:c.top<c.roof-.001};
        let best=null,delta=Infinity;
        for(const v of volumesAt(x,z)){
          if(Math.min(v.top,c.top)<=Math.max(v.bottom,c.bottom)+.001)continue;
          const d=Math.abs(v.top-c.top);if(d<delta){best=v;delta=d;}
        }
        return best;
      }));
    const metadata=(c,corner,y,normal=true)=>({key:'cave:'+corner.key,from:lava||previous.has(c.id)?y:c.bottom,
      fixed:lava||!Number.isFinite(corner.top)||Math.abs(y-corner.top)>1e-6,
      alphaKey:'cave-cell:'+c.id,alpha:c.drying?0:1,fromAlpha:lava||previous.has(c.id)?1:0,
      ...(lava?{tint:waterDepthColor('lava','lava',1,c.coolingStage||0)}:{}),
      flow:corner.flow||waterFlowVector(c),flowSamples:corner.flowSamples||[[c.x,c.z,c.bottom]],normal:normal?corner.normal:null});
    let workCount=0;
    for(const entry of entries){
        if(workCount++%16===15)yield;
        if(entry.fallOnly){
          const {id,shape,drying}=entry,seen=previous.has(id);nextPresented.set(id,{fall:true});
          const meta=(strength,alpha=1)=>({key:'fall-height:'+id,fixed:true,alphaKey:'fall-alpha:'+id+':'+alpha,alpha:drying?0:alpha,fromAlpha:lava||seen?alpha:0,flow:[0,0],fall:strength});
          // Ceiling seepage becomes sparse animated drops instead of a
          // permanent thread. Strong vertical flows retain both curtains.
          if(lava||!isCeilingDrip(entry.fall)){
            const dx=entry.fall.vertical?0:entry.x-entry.fall.x,dz=entry.fall.vertical?0:entry.z-entry.fall.z;
            for(const q of shape.curtains){
              for(const strip of (lava?[q]:curveCurtain(q,dx,dz,entry.fall.rate)))pushWater(...strip,strip.map((_,i)=>meta(i>=2?1.35:1)));
            }
          }
          // Use the receiving curtain's foot as a soft highlight instead of a
          // second overlapping horizontal plane (which produced bright stripes).
          // Geometry stays in the same sector mesh and render pass.
          continue;
        }
        const {c,id,volume:v}=entry,drying=!entry.wet;
        nextPresented.set(id,{top:c.bottom+v,dryStart:entry.dryStart});
        const top=Math.min(c.roof,c.bottom+v),x=c.x,z=c.z;
        const draw={...c,id,top,volume:v,drying};
        let cs=null;const corners=()=>cs??(cs=cornersFor(draw));
        const surface=surfaceAt(x,z);
        if(surface&&surface.bottom<=c.bottom+.001&&surface.top>=top-.001)continue;
        if(top<c.roof-.001&&exposedLiquidTop(top,y=>blockAt(x,y,z)))
          tops.push({x,z,top,kind:lava?'lava':'river',corners:corners(),cell:draw});
        for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const covered=volumesAt(x+dx,z+dz);
          if(covered.some(n=>connectedWater({...draw,kind:lava?'lava':'river'},n)))continue;
          for(const span of exposedLiquidIntervals(c.bottom,top,covered,
            y=>blockAt(x+dx,y,z+dz))){
            const low=span.bottom,high=span.top;
            const cs=corners();
            const edge=dx>0?[cs[1],cs[2]]:dx<0?[cs[0],cs[3]]:dz>0?[cs[3],cs[2]]:[cs[0],cs[1]];
            const ha=Math.max(low,Math.min(high,edge[0].top)),hb=Math.max(low,Math.min(high,edge[1].top));
            const fixed={key:`bottom:${id}:${low}`,top:low};
            const meta=[metadata(draw,fixed,low,false),metadata(draw,edge[0],ha,false),
              metadata(draw,edge[1],hb,false),metadata(draw,fixed,low,false)];
            // A bottom vertex is a physical floor, not a free surface.
            meta[0].fixed=true;meta[3].fixed=true;
            if(dx)pushWater([x+dx*.5,low,z-.5],[x+dx*.5,ha,z-.5],[x+dx*.5,hb,z+.5],[x+dx*.5,low,z+.5],meta);
            else pushWater([x-.5,low,z+dz*.5],[x-.5,ha,z+dz*.5],[x+.5,hb,z+dz*.5],[x+.5,low,z+dz*.5],meta);
          }
        }
    }
    yield;
    const byCell=new Map(tops.map(t=>[`${t.x},${t.z},${Math.round(t.top*10000)}`,t]));
    const flat=tops.filter(t=>!lava&&waterFlowVector(t.cell).every(v=>Math.abs(v)<1e-7)&&t.corners.every(c=>Math.abs(c.top-t.top)<1e-7)&&
      (!previous.size||t.corners.every(c=>{
        const r=timeline.records.get('cave:'+c.key);
        return !r||r.to===t.top&&now>=r.start+r.duration;
      })));
    const mergedCells=new Set(flat.map(t=>`${t.x},${t.z},${Math.round(t.top*10000)}`));
    for(const r of mergeLiquidTiles(flat)){
      if(workCount++%32===31)yield;
      const {x,z,top,width,depth}=r;
      const locations=[[x,z,0],[x,z+depth-1,3],[x+width-1,z+depth-1,2],[x+width-1,z,1]];
      const meta=locations.map(([cx,cz,k])=>{const t=byCell.get(`${cx},${cz},${Math.round(top*10000)}`);return metadata(t.cell,t.corners[k],top);});
      pushWater([x-.5,top,z-.5],[x-.5,top,z+depth-.5],
        [x+width-.5,top,z+depth-.5],[x+width-.5,top,z-.5],meta);
    }
    for(const t of tops){
      if(workCount++%32===31)yield;
      if(mergedCells.has(`${t.x},${t.z},${Math.round(t.top*10000)}`))continue;
      const {x,z,corners:cs,cell}=t;
      pushWater([x-.5,cs[0].top,z-.5],[x-.5,cs[3].top,z+.5],
        [x+.5,cs[2].top,z+.5],[x+.5,cs[1].top,z-.5],
        [0,3,2,1].map(k=>metadata(cell,cs[k],cs[k].top)));
    }
    return {water,motion,nextPresented,old};
  }
  publishWaterSector(owner,data,now){
    if(!data){const old=this.waterSectors.get(owner);if(old)this.disposeMeshes(old.meshes);this.transitions.release(owner);this.waterSectors.delete(owner);return;}
    const {water,motion,nextPresented,old}=data,meshes=[],timeline=this.transitions;timeline.begin(owner);
    for(const [positions,material,layer] of [[water,this.world.type==='lava'?this.lavaMaterial:this.waterMaterial,1]]){
      if(!positions.length)continue;
      const mesh=this.reusableMesh(old?.meshes,positions,material,layer),geometry=mesh.geometry;
      if(material===this.lavaMaterial){const colors=[];for(const m of motion)colors.push(...(m.tint||waterDepthColor('lava','lava',1)));this.attribute(geometry,'color',colors,3);}
      if(layer===1){
        const heights=[],alphas=[],flow=[],falls=[];
        for(let i=0;i<motion.length;i++){
          const m=motion[i],y=positions[i*3+1];
          const h=m.fixed?{from:y,start:now,duration:0}:timeline.target(m.key,y,now,m.from);
          const a=timeline.target(m.alphaKey,m.alpha,now,m.fromAlpha);
          falls.push(m.fall||0);flow.push(...(m.flow||[0,0]));heights.push(h.from,h.start,h.duration);alphas.push(a.from,a.to,a.start,a.duration);
          if(m.normal)geometry.attributes.normal.setXYZ(i,...m.normal);
        }
        this.attribute(geometry,'waterHeightMotion',heights,3);
        this.attribute(geometry,'waterAlphaMotion',alphas,4);
        this.attribute(geometry,'waterFlow',flow,2);
        this.attribute(geometry,'waterFall',falls,1);
        if(THREE.DynamicDrawUsage!==undefined)geometry.getAttribute?.('waterFlow')?.setUsage?.(THREE.DynamicDrawUsage);
        bindWaterFlow(geometry,motion);
        geometry.computeBoundingBox();
        for(let i=0;i<heights.length;i+=3){
          geometry.boundingBox.min.y=Math.min(geometry.boundingBox.min.y,heights[i]);
          geometry.boundingBox.max.y=Math.max(geometry.boundingBox.max.y,heights[i]);
        }
        geometry.boundingSphere=geometry.boundingBox.getBoundingSphere(new THREE.Sphere());
      }
      meshes.push(mesh);
    }
    timeline.end();if(old)this.disposeMeshes(old.meshes.filter(m=>!meshes.includes(m)));
    this.waterSectors.set(owner,{meshes,presented:nextPresented});
  }
  rebuildSnow(model){
    this.resetIfNeeded(model);
    const plan=this.sectors.snowPlan(model);this.lastSnowRebuilt=0;
    for(const id of plan.dirty){
      const covers=plan.groups.get(id),ash=plan.ashGroups.get(id),old=this.snowSectors.get(id);
      if(!covers?.length&&!ash?.length){if(old)this.disposeMeshes(old);this.snowSectors.delete(id);continue;}
      this.publishSnowSector(id,this.prepareSnowAndAsh(id,plan));this.lastSnowRebuilt++;
    }
    this.totalSnowRebuilt+=this.lastSnowRebuilt;this.snowMeshes=[...this.snowSectors.values()].flat();
  }
  prepareSnowAndAsh(id,plan){
    const covers=plan.groups.get(id),ash=plan.ashGroups.get(id);
    if(!covers?.length&&!ash?.length)return null;
    return {...(covers?.length?snowSurfaces(covers,plan.neighbors):{powder:[],ice:[]}),ash:ash?.length?snowSurfaces(ash,plan.ashNeighbors).powder:[]};
  }
  publishSnowSector(id,data){
    const old=this.snowSectors.get(id),meshes=[];
    if(data)for(const [positions,material] of [[data.powder,this.snowMaterial],[data.ice,this.iceMaterial],[data.ash??[],this.ashMaterial]])if(positions.length){
      const mesh=this.reusableMesh(old,positions,material,0);mesh.geometry.computeBoundingBox();mesh.geometry.computeBoundingSphere();meshes.push(mesh);
    }
    if(old)this.disposeMeshes(old.filter(m=>!meshes.includes(m)));
    if(meshes.length)this.snowSectors.set(id,meshes);else this.snowSectors.delete(id);
  }
  enqueueWater(model,now,position){
    const plan=this.sectors.waterPlan(model,now);
    const ids=[...plan.dirty].filter(id=>plan.groups.has(id)||this.waterSectors.has(id));
    this.lastWaterRebuilt=0;
    const self=this;this.work.enqueue('water',connectedDirty(ids,position),function*(id){
      const entries=plan.groups.get(id);if(!entries?.length)return null;
      return yield* self.prepareWaterSector(id,entries,plan,now,self.waterSectors.get(id));
    },prepared=>{
      const publishTime=waterTime();for(const [id,data] of prepared){this.publishWaterSector(id,data,publishTime);if(data){this.lastWaterRebuilt++;this.totalWaterRebuilt++;}}
      this.meshes=[...this.waterSectors.values()].flatMap(s=>s.meshes);
    });
  }
  enqueueSnow(model,position){
    const plan=this.sectors.snowPlan(model),ids=[...plan.dirty].filter(id=>plan.groups.has(id)||plan.ashGroups.has(id)||this.snowSectors.has(id));this.lastSnowRebuilt=0;
    const self=this;this.work.enqueue('snow',connectedDirty(ids,position),function*(id){return self.prepareSnowAndAsh(id,plan);},prepared=>{
      for(const [id,data] of prepared){this.publishSnowSector(id,data);if(data){this.lastSnowRebuilt++;this.totalSnowRebuilt++;}}
      this.snowMeshes=[...this.snowSectors.values()].flat();
    });
  }
  measure(kind,fn){const trace=this.diagnostics?.begin();try{return fn();}finally{if(trace)this.diagnostics.end(kind==='water'?'caveWaterMesh':'snowMesh',trace);}}
  update(dt,position=null){
    const model=this.world.hydrology?.environment;
    if(!model)return;
    this.resetIfNeeded(model);
    this.group.visible=true;
    if(position&&this.queueChunkRevision!==this.world.snowChunkRevision){this.cancelWork();this.queueChunkRevision=this.world.snowChunkRevision;}
    this.elapsed+=dt;this.waterElapsed+=dt;this.snowElapsed+=dt;
    if(this.elapsed<.15){if(position&&this.work.pending)this.work.pump(4,()=>performance.now(),(k,fn)=>this.measure(k,fn));return;}
    this.elapsed=0;
    // Sample all relevant boundary levels together; no stale seam on a sector edge.
    const now=waterTime();
    // Routine level changes share a visual snapshot about every .30s,
    // within the existing .4s GPU interpolation. Edits, load/unload and
    // expired falls are never delayed by this coalescing interval.
    const urgent=this.waterChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtyWater.size||now>=this.sectors.nextExpiry;
    let waterPlanned=false;
    if(!this.work.has('water')&&(urgent||this.revision!==model.revision&&(!position||this.waterElapsed>=.30))){
      waterPlanned=true;
      this.waterElapsed=0;
      this.measure('water',()=>position?this.enqueueWater(model,now,position):this.rebuild(model,now));
      this.revision=model.revision;this.waterChunkRevision=this.world.snowChunkRevision;
    }
    if(this.flowRevision!==model.flowRevision){
      this.flowRevision=model.flowRevision;
      const sample=memoizePass((x,z,bottom)=>{
        const surface=surfaceWater(this.world,x,z);
        if(surface&&Math.abs(surface.bottom-bottom)<.001)return waterFlowVector(surface.column);
        const cell=model.columns.get(`${x},${z}`)?.cavities.find(c=>Math.abs(c.bottom-bottom)<.001);
        return cell?waterFlowVector({...cell,volume:model.water.get(`${x},${z},${bottom}`)||0}):[0,0];
      });
      for(const mesh of this.meshes)if(mesh.material===this.waterMaterial)refreshWaterFlowAttribute(mesh.geometry,sample);
    }
    const snowUrgent=this.snowChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtySnow.size>0;
    if(this.world.type!=='lava'&&!this.work.has('snow')&&shouldPlanSnow({position,urgent:snowUrgent,changed:this.snowRevision!==model.snowRevision,elapsed:this.snowElapsed,waterPlanned})){
      this.snowElapsed=0;
      this.snowRevision=model.snowRevision;this.snowChunkRevision=this.world.snowChunkRevision;this.measure('snow',()=>position?this.enqueueSnow(model,position):this.rebuildSnow(model));
    }
    if(position&&this.work.pending)this.work.pump(4,()=>performance.now(),(k,fn)=>this.measure(k,fn));
  }
}
