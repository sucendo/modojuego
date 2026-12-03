import {voxelWaterColumn} from './waterVoxelsV1134.js';
import {exposedLiquidIntervals,liquidOccluder} from './liquidShell.js';

// Lava is not a global kill plane. A full solid voxel (including glass)
// shields the body; slabs use the same half-block clipping as the mesh.
export function lavaOcclusionId(id){
 return id===0||id===9||id===21?0:liquidOccluder(id)?id:3;
}
export function staticLavaColumn(bottom,top){
 if(!Number.isFinite(bottom)||!Number.isFinite(top)||top-bottom<=.001)return null;
 return {kind:'lava',bed:bottom,y:top-.25,depth:top-bottom,finite:true,dynamic:false,stable:true,source:false,flowX:0,flowZ:0};
}
// Normalize existing generated pools to their actual voxel bed BEFORE
// player changes. Convert the old blanket plane only on legacy terrain;
// newer dry terrain must stay dry even below the nominal lava altitude.
export function initializeLavaColumns(chunk,legacyPlane){
 if(chunk.type!=='lava')return;
 const width=chunk.size.width,count=width*width;
 if(!chunk.waterColumns)chunk.waterColumns=Array(count).fill(null);
 if(!chunk.hydrologyGround){
  chunk.hydrologyGround=new Float32Array(count).fill(-.5);
  for(let z=0;z<width;z++)for(let x=0;x<width;x++){
   let y=Math.min(chunk.size.height-1,chunk.maxFilledY);
   while(y>=0&&!lavaOcclusionId(chunk.getBlockId(x,y,z)))y--;
   chunk.hydrologyGround[z*width+x]=y+.5;
  }
 }
 for(let i=0;i<count;i++){
  const bed=chunk.hydrologyGround[i],original=chunk.waterColumns[i];
  const natural=original?.kind==='lava'?voxelWaterColumn(original,bed):null;
  const legacyTop=legacyPlane?chunk.params.terrain.waterOffset+.4:-Infinity;
  const lava=staticLavaColumn(natural?.bottom??bed,Math.max(natural?.top??-Infinity,legacyTop));
  if(lava&&original?.source)lava.source=true;
  if(lava&&original){lava.flowX=original.flowX||0;lava.flowZ=original.flowZ||0;}
  chunk.waterColumns[i]=lava;
 }
}
// Regional lava is separate from waterColumns and never enters the water solver.
export function regionalLavaSpans(cell,water,blockAt){
 if(!cell)return [];
 const liquid=water&&water.kind!=='lava'?voxelWaterColumn(water,water.bed):null;
 return exposedLiquidIntervals(cell.bottom,cell.top,liquid?[liquid]:[],y=>lavaOcclusionId(blockAt(y)));
}
// Test the same voxel-column volume as the renderer, clipped by actual
// solid geometry. Cylindrical player body uses eye Y as its upper endpoint.
// Missing chunks are unknown, not lava. No dependency on nominal sea level.
export function playerTouchesLava(world,player){
 if(!world||!player?.position||!Number.isFinite(player.height)||player.height<=0)return false;
 const {x,y,z}=player.position,r=player.radius??.5,feet=y-player.height;
 if(![x,y,z,r].every(Number.isFinite)||r<=0)return false;
 const width=world.chunkSize?.width??32,epsilon=.002;
 for(let wz=Math.floor(z-r+.5);wz<=Math.floor(z+r+.5);wz++)
 for(let wx=Math.floor(x-r+.5);wx<=Math.floor(x+r+.5);wx++){
  const dx=Math.max(0,Math.abs(x-wx)-.5),dz=Math.max(0,Math.abs(z-wz)-.5);
  if(dx*dx+dz*dz>=(r-epsilon)**2)continue;
  const chunk=world.getChunk?.(Math.floor(wx/width),Math.floor(wz/width));
  if(!chunk?.loaded)continue;
  const lx=wx-chunk.position.x,lz=wz-chunk.position.z,index=lz*width+lx;
  const cell=chunk.waterColumns?.[index],volumes=[];
  if(cell?.kind==='lava'){const v=voxelWaterColumn(cell,chunk.hydrologyGround?.[index]);if(v)volumes.push(v);}
  for(const regional of [...(chunk.dynamicRegionalLavaLayers??[chunk.dynamicRegionalLavaColumns]).map(m=>m?.get(index)),chunk.regionalLavaRuntimeOwned?null:chunk.regionalLavaColumns?.get(index)])
    if(regional&&!regional.crust){
      volumes.push(...regionalLavaSpans(regional,cell,y=>world.getBlockId(wx,y,wz)));
      if(Number.isFinite(regional.fallTop)&&regional.fallTop>regional.top)volumes.push(...regionalLavaSpans({bottom:regional.top,top:regional.fallTop},cell,y=>world.getBlockId(wx,y,wz)));
    }
  const model=world.hydrology?.environment,column=model?.columns.get(wx+','+wz);
  if(column?.chunk===chunk)for(const c of column.cavities??[]){
    if(c.kind!=='lava')continue;
    const v=model.water.get(wx+','+wz+','+c.bottom)||0;
    if(v>.001)volumes.push({bottom:c.bottom,top:Math.min(c.roof,c.bottom+v)});
  }
  for(const volume of volumes){
   const low=Math.max(feet,volume.bottom),high=Math.min(y,volume.top);
   if(high-low<=epsilon)continue;
   const spans=exposedLiquidIntervals(low,high,[],level=>lavaOcclusionId(world.getBlockId(wx,level,wz)));
   if(spans.some(span=>span.top-span.bottom>epsilon))return true;
  }
 }
 return false;
}
