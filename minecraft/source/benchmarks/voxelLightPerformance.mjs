import {performance} from 'node:perf_hooks';
import {VoxelLightRegions} from '../scripts/voxelLightRegions.js';
import {TerrainLightPreview} from '../scripts/terrainLightPreview.js';
const chunk={loaded:true,getBlockId:(x,y,z)=>y===0||x===16?3:0};
const world={chunkSize:{width:32,height:64},getChunk:()=>chunk};
const collect=()=>[{x:8,y:8,z:8,rgb:[15,9,3]}];
function stats(values){
 const sorted=[...values].sort((a,b)=>a-b);
 return {medianMs:sorted[Math.floor(sorted.length/2)],p95Ms:sorted[Math.ceil(sorted.length*.95)-1],maxMs:sorted.at(-1)};
}
for(const size of [16,24]){
 const regions=new VoxelLightRegions(world,{maxRegions:size===24?40:16,collect});
 const atlas=new TerrainLightPreview(regions,{size});
 const position={x:8,y:8,z:8};
 const cold=[],warm=[],edit=[],fluid=[];
 let tick=0;
 function step(p,values){const start=performance.now();atlas.update(p,tick);values.push(performance.now()-start);tick+=100;}
 for(let i=0;i<atlas.count;i++)step(position,cold);
 for(let i=0;i<300;i++)step(position,warm);
 for(let i=0;i<300;i++){
  regions.invalidateSourceChunk(0,0);
  step(position,fluid);
 }
 for(let i=0;i<10;i++){
  regions.invalidate({minX:8,maxX:8,minY:8,maxY:8,minZ:8,maxZ:8});
  for(let j=0;j<atlas.count;j++)step(position,edit);
 }
 console.log(JSON.stringify({size,textureBytes:atlas.data.byteLength,transitionBufferBytes:atlas.target.byteLength+atlas.from.byteLength,cacheEntries:regions.cache.size,cold:stats(cold),warm:stats(warm),unchangedFluidPublication:stats(fluid),edit:stats(edit),environment:'synthetic CPU only; not browser FPS'}));
}
