import {snowSurfaces} from './snowSurfaces.js';
import { waterFlowVector, bindWaterFlow, refreshWaterFlowAttribute } from './waterFlow.js';
import { continuousCorner, connectedWater, WaterTransitions, waterTime } from './continuousWater.js';
import * as THREE from 'three';
import { waterAtPoint, surfaceWater } from './waterEnvironment.js';
import { exposedLiquidIntervals, exposedLiquidTop, mergeLiquidTiles } from './liquidShell.js';
import { applyWaterMotion } from './waterVisuals.js';
import {EnvironmentSectors} from './environmentSectors.js';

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
      transparent:true,opacity:.48,depthWrite:false,side:THREE.DoubleSide}),'river',false,true,true);
    this.waterMaterial.forceSinglePass=true;
    this.snowMaterial=new THREE.MeshLambertMaterial({color:0xf2f5fa,side:THREE.DoubleSide});
    this.iceMaterial=new THREE.MeshLambertMaterial({color:0xa6cddd,side:THREE.DoubleSide});
    this.snowMeshes=[];this.snowRevision=-1;this.snowChunkRevision=-1;
    this.meshes=[];this.revision=-1;this.flowRevision=-1;this.elapsed=0;
    this.transitions=new WaterTransitions();this.sectors=new EnvironmentSectors(world);
    this.waterSectors=new Map();this.snowSectors=new Map();this.modelIdentity=null;
    this.lastWaterRebuilt=0;this.lastSnowRebuilt=0;this.totalWaterRebuilt=0;this.totalSnowRebuilt=0;
    world.environmentVisuals=this;
  }
  invalidate(x,z){this.sectors.invalidate(x,z);}
  disposeMeshes(meshes){for(const mesh of meshes){this.group.remove(mesh);mesh.geometry.dispose();}}
  resetIfNeeded(model){
    if(this.modelIdentity===model.water)return;
    this.disposeMeshes(this.meshes);this.disposeMeshes(this.snowMeshes);this.meshes=[];this.snowMeshes=[];
    this.waterSectors.clear();this.snowSectors.clear();this.transitions.clear();this.sectors.clear();
    this.modelIdentity=model.water;this.revision=-1;this.snowRevision=-1;this.snowChunkRevision=-1;this.waterChunkRevision=-1;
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
    const water=[],tops=[],motion=[],meshes=[];
    const timeline=this.transitions;timeline.begin(owner);
    const previous=old?.presented??new Map(),nextPresented=new Map();
    const pushWater=(a,b,c,d,meta)=>{
      quad(water,a,b,c,d);
      for(const i of [0,1,2,0,2,3])motion.push(meta[i]);
    };
    const {volumesAt,surfaceAt}=plan;
    const cornersFor=c=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sz])=>
      continuousCorner(c.x,c.z,sx,sz,(x,z)=>{
        if(x===c.x&&z===c.z)return {...c,kind:'river',flow:waterFlowVector(c),open:c.top<c.roof-.001};
        let best=null,delta=Infinity;
        for(const v of volumesAt(x,z)){
          if(Math.min(v.top,c.top)<=Math.max(v.bottom,c.bottom)+.001)continue;
          const d=Math.abs(v.top-c.top);if(d<delta){best=v;delta=d;}
        }
        return best;
      }));
    const metadata=(c,corner,y,normal=true)=>({key:'cave:'+corner.key,from:previous.has(c.id)?y:c.bottom,
      fixed:!Number.isFinite(corner.top)||Math.abs(y-corner.top)>1e-6,
      alphaKey:'cave-cell:'+c.id,alpha:c.drying?0:1,fromAlpha:previous.has(c.id)?1:0,
      flow:corner.flow||waterFlowVector(c),flowSamples:corner.flowSamples||[[c.x,c.z,c.bottom]],normal:normal?corner.normal:null});
    for(const entry of entries){
        const {c,id,volume:v}=entry,drying=!entry.wet;
        nextPresented.set(id,{top:c.bottom+v,dryStart:entry.dryStart});
        const top=Math.min(c.roof,c.bottom+v),x=c.x,z=c.z;
        const draw={...c,id,top,volume:v,drying},cs=cornersFor(draw);
        const surface=surfaceAt(x,z);
        if(surface&&surface.bottom<=c.bottom+.001&&surface.top>=top-.001)continue;
        if(top<c.roof-.001&&exposedLiquidTop(top,y=>this.world.getBlockId(x,y,z)))
          tops.push({x,z,top,kind:'river',corners:cs,cell:draw});
        for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const covered=volumesAt(x+dx,z+dz);
          if(covered.some(n=>connectedWater({...draw,kind:'river'},n)))continue;
          for(const span of exposedLiquidIntervals(c.bottom,top,covered,
            y=>this.world.getBlockId(x+dx,y,z+dz))){
            const low=span.bottom,high=span.top;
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
    const byCell=new Map(tops.map(t=>[`${t.x},${t.z},${Math.round(t.top*10000)}`,t]));
    const flat=tops.filter(t=>waterFlowVector(t.cell).every(v=>Math.abs(v)<1e-7)&&t.corners.every(c=>Math.abs(c.top-t.top)<1e-7)&&
      (!previous.size||t.corners.every(c=>{
        const r=timeline.records.get('cave:'+c.key);
        return !r||r.to===t.top&&now>=r.start+r.duration;
      })));
    const mergedCells=new Set(flat.map(t=>`${t.x},${t.z},${Math.round(t.top*10000)}`));
    for(const r of mergeLiquidTiles(flat)){
      const {x,z,top,width,depth}=r;
      const locations=[[x,z,0],[x,z+depth-1,3],[x+width-1,z+depth-1,2],[x+width-1,z,1]];
      const meta=locations.map(([cx,cz,k])=>{const t=byCell.get(`${cx},${cz},${Math.round(top*10000)}`);return metadata(t.cell,t.corners[k],top);});
      pushWater([x-.5,top,z-.5],[x-.5,top,z+depth-.5],
        [x+width-.5,top,z+depth-.5],[x+width-.5,top,z-.5],meta);
    }
    for(const t of tops){
      if(mergedCells.has(`${t.x},${t.z},${Math.round(t.top*10000)}`))continue;
      const {x,z,corners:cs,cell}=t;
      pushWater([x-.5,cs[0].top,z-.5],[x-.5,cs[3].top,z+.5],
        [x+.5,cs[2].top,z+.5],[x+.5,cs[1].top,z-.5],
        [0,3,2,1].map(k=>metadata(cell,cs[k],cs[k].top)));
    }
    for(const [positions,material,layer] of [[water,this.waterMaterial,1]]){
      if(!positions.length)continue;
      const geometry=new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.computeVertexNormals();
      if(layer===1){
        const heights=[],alphas=[],flow=[];
        for(let i=0;i<motion.length;i++){
          const m=motion[i],y=positions[i*3+1];
          const h=m.fixed?{from:y,start:now,duration:0}:timeline.target(m.key,y,now,m.from);
          const a=timeline.target(m.alphaKey,m.alpha,now,m.fromAlpha);
          flow.push(...(m.flow||[0,0]));heights.push(h.from,h.start,h.duration);alphas.push(a.from,a.to,a.start,a.duration);
          if(m.normal)geometry.attributes.normal.setXYZ(i,...m.normal);
        }
        geometry.setAttribute('waterHeightMotion',new THREE.Float32BufferAttribute(heights,3));
        geometry.setAttribute('waterAlphaMotion',new THREE.Float32BufferAttribute(alphas,4));
        geometry.setAttribute('waterFlow',new THREE.Float32BufferAttribute(flow,2));
        if(THREE.DynamicDrawUsage!==undefined)geometry.getAttribute?.('waterFlow')?.setUsage?.(THREE.DynamicDrawUsage);
        bindWaterFlow(geometry,motion);
        geometry.computeBoundingBox();
        for(let i=0;i<heights.length;i+=3){
          geometry.boundingBox.min.y=Math.min(geometry.boundingBox.min.y,heights[i]);
          geometry.boundingBox.max.y=Math.max(geometry.boundingBox.max.y,heights[i]);
        }
        geometry.boundingSphere=geometry.boundingBox.getBoundingSphere(new THREE.Sphere());
      }
      const mesh=new THREE.Mesh(geometry,material);mesh.layers.set(layer);mesh.receiveShadow=true;
      this.group.add(mesh);meshes.push(mesh);
    }
    timeline.end();if(old)this.disposeMeshes(old.meshes);
    this.waterSectors.set(owner,{meshes,presented:nextPresented});
  }
  rebuildSnow(model){
    this.resetIfNeeded(model);
    const plan=this.sectors.snowPlan(model);this.lastSnowRebuilt=0;
    for(const id of plan.dirty){
      const covers=plan.groups.get(id),old=this.snowSectors.get(id);
      if(!covers?.length){if(old)this.disposeMeshes(old);this.snowSectors.delete(id);continue;}
      const {powder,ice}=snowSurfaces(covers,plan.neighbors),meshes=[];
      for(const [positions,material] of [[powder,this.snowMaterial],[ice,this.iceMaterial]])if(positions.length){
        const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.computeVertexNormals();
        const mesh=new THREE.Mesh(geometry,material);mesh.layers.set(0);mesh.receiveShadow=true;
        this.group.add(mesh);meshes.push(mesh);
      }
      if(old)this.disposeMeshes(old);this.snowSectors.set(id,meshes);this.lastSnowRebuilt++;
    }
    this.totalSnowRebuilt+=this.lastSnowRebuilt;this.snowMeshes=[...this.snowSectors.values()].flat();
  }
  update(dt){
    const model=this.world.hydrology?.environment;
    if(!model)return;
    this.resetIfNeeded(model);
    this.group.visible=this.world.type!=='lava';
    this.elapsed+=dt;
    if(this.elapsed<.15)return;
    this.elapsed=0;
    // Sample all relevant boundary levels together; no stale seam on a sector edge.
    const now=waterTime();
    if(this.revision!==model.revision||this.waterChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtyWater.size||now>=this.sectors.nextExpiry){
      const trace=this.diagnostics?.begin();this.rebuild(model,now);if(trace)this.diagnostics.end('caveWaterMesh',trace);
      this.revision=model.revision;this.waterChunkRevision=this.world.snowChunkRevision;
    }
    if(this.flowRevision!==model.flowRevision){
      this.flowRevision=model.flowRevision;
      const sample=(x,z,bottom)=>{
        const surface=surfaceWater(this.world,x,z);
        if(surface&&Math.abs(surface.bottom-bottom)<.001)return waterFlowVector(surface.column);
        const cell=model.columns.get(`${x},${z}`)?.cavities.find(c=>Math.abs(c.bottom-bottom)<.001);
        return cell?waterFlowVector({...cell,volume:model.water.get(`${x},${z},${bottom}`)||0}):[0,0];
      };
      for(const mesh of this.meshes)if(mesh.material===this.waterMaterial)refreshWaterFlowAttribute(mesh.geometry,sample);
    }
    if(this.snowRevision!==model.snowRevision||this.snowChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtySnow.size){
      this.snowRevision=model.snowRevision;this.snowChunkRevision=this.world.snowChunkRevision;const trace=this.diagnostics?.begin();this.rebuildSnow(model);if(trace)this.diagnostics.end('snowMesh',trace);
    }
  }
}
