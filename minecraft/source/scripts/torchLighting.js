import {TORCH_FLAME_Y,updateTorchFlame} from './furniture.js';
import * as THREE from 'three';
import {StableLightPool,activationFade,lightDistance2} from './stableLightPool.js';
import {lightPathOpen,lightVoxelQuery} from './lavaLightSources.js';
export const TORCH_ACTIVATION=28,TORCH_RANGE=12;

// Keep the eight-light budget; nearby emitters retain their slots.
export class TorchLighting {
  constructor(scene,world,maxLights=8) {
    this.world=world;
    this.pool=Array.from({length:maxLights},()=>{
      const light=new THREE.PointLight(0xffbd65,0,TORCH_RANGE,2);
      light.visible=false;
      light.castShadow=false;
      scene.add(light);
      return light;
    });
    this.stable=new StableLightPool(this.pool);
    this.nextUpdate=0;this.identity=null;this.lastPosition=null;
    this.matrix=new THREE.Matrix4();this.point=new THREE.Vector3();
  }
  update(position,now=performance.now()) {
    updateTorchFlame(now);
    if(!this.pool.length)return;
    const w=this.world,identity=w.hydrology?.regionalLava?.cells??w.hydrology;
    if(this.identity!==identity){this.identity=identity;this.stable.clear();this.nextUpdate=0;}
    const isOpen=lightVoxelQuery(w);
    const valid=p=>isOpen(p.blockX,p.blockY,p.blockZ)&&w.getBlockId(p.blockX,p.blockY,p.blockZ)===21&&lightPathOpen(position,p,isOpen);
    const apply=()=>{if(this.stable.tick(now,undefined,valid))this.nextUpdate=0;};
    const moved=!this.lastPosition||lightDistance2(position,this.lastPosition)>2.25;
    if(now<this.nextUpdate&&!moved){apply();return;}
    this.nextUpdate=now+350;this.lastPosition={x:position.x,y:position.y,z:position.z};
    const nearest=[],retained=this.stable.keys(),width=w.chunkSize?.width??32;
    for(const chunk of w.children){
      if(!chunk.loaded)continue;
      const mesh=chunk.children.find(child=>child.name==='21');
      if(!mesh?.isInstancedMesh||!mesh.count)continue;
      const dx=Math.max(0,chunk.position.x-.5-position.x,position.x-(chunk.position.x+width-.5));
      const dz=Math.max(0,chunk.position.z-.5-position.z,position.z-(chunk.position.z+width-.5));
      if(dx*dx+dz*dz>=TORCH_ACTIVATION**2)continue;
      for(let index=0;index<mesh.count;index++){
        mesh.getMatrixAt(index,this.matrix);
        const point=this.point.setFromMatrixPosition(this.matrix).add(chunk.position);
        const distance2=lightDistance2(position,point);
        if(distance2>=TORCH_ACTIVATION**2)continue;
        const blockX=Math.round(point.x),blockY=Math.round(point.y),blockZ=Math.round(point.z);
        if(w.getBlockId(blockX,blockY,blockZ)!==21)continue;
        const key=[blockX,blockY,blockZ].join(',');
        const target={key,blockX,blockY,blockZ,x:point.x,y:point.y+TORCH_FLAME_Y,z:point.z,color:0xffbd65,range:TORCH_RANGE,intensity:5.5,
          activationWeight:activationFade(Math.sqrt(distance2),TORCH_ACTIVATION),score:distance2*(retained.has(key)?.55:1)};
        if(nearest.length>=96&&target.score>=nearest[nearest.length-1].score)continue;
        nearest.push(target);nearest.sort((a,b)=>a.score-b.score);if(nearest.length>96)nearest.pop();
      }
    }
    const selected=[];
    for(const target of nearest){
      if(!lightPathOpen(position,target,isOpen))continue;
      selected.push(target);if(selected.length>=this.pool.length)break;
    }
    this.stable.select(selected);apply();
  }
}
