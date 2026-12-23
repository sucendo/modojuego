import { voxelWaterColumn } from './waterVoxelsV1134.js';

// Voxel light levels (0–15), not Three.js PointLight photometric intensities.
export const TORCH_VOXEL_RGB = Object.freeze([15, 11, 6]);
export const LAVA_VOXEL_RGB = Object.freeze([
  [5, 2, 1], [9, 3, 1], [12, 6, 2], [15, 9, 4]
].map(Object.freeze));
export const MAX_SOURCE_QUERY_CELLS = 65536;
// Legacy crust stages are gameplay cooling states, not Celsius.
// Preserve the existing non-emitting crust cutoff and old-save defaults.
export function legacyLavaLightBand(stage=0) {
  return stage === 0 ? 3 : stage === 1 ? 1 : null;
}
const TORCH_ID = 21;
const MIN_LAVA_VOLUME = .025;
const acceptsLava = id => id === 0 || id === 9 || id === TORCH_ID;
const overlaps = (a, b, low, high) =>
  Math.min(b, high) - Math.max(a, low);

// Read a fresh, bounded snapshot of the loaded world. No mesh/visibility
// dependency, no chunk generation, no listeners or frame-loop work.
export function collectVoxelLightSources(world, bounds, maxCells = MAX_SOURCE_QUERY_CELLS) {
  const { minX, minY, minZ, maxX, maxY, maxZ } = bounds;
  const dimensions = [maxX-minX+1, maxY-minY+1, maxZ-minZ+1];
  if (![minX,minY,minZ,maxX,maxY,maxZ,maxCells].every(Number.isSafeInteger) ||
      maxCells < 1 || maxCells > MAX_SOURCE_QUERY_CELLS ||
      dimensions.some(n => n < 1) || dimensions.reduce((a,b) => a*b,1) > maxCells)
    throw new RangeError('Invalid source query bounds');
  const { width, height } = world.chunkSize;
  if (![width,height].every(n => Number.isSafeInteger(n) && n > 0))
    throw new RangeError('Invalid chunk size');

  const registry = new Map(), chunks = new Map();
  const add = (x,y,z,kind,rgb) => {
    const key = [x,y,z].join(',');
    let source = registry.get(key);
    if (!source) {
      source = { key,x,y,z,kinds:[],rgb:[0,0,0],intensity:0 };
      registry.set(key,source);
    }
    if (!source.kinds.includes(kind)) source.kinds.push(kind);
    for (let c=0;c<3;c++) source.rgb[c] = Math.max(source.rgb[c],rgb[c]);
    source.intensity = Math.max(...source.rgb);
  };
  const lowY = Math.max(0,minY), highY = Math.min(height-1,maxY);
  if (lowY > highY) return [];
  for (let z=minZ;z<=maxZ;z++) for (let x=minX;x<=maxX;x++) {
    const cx=Math.floor(x/width),cz=Math.floor(z/width),chunkKey=cx+','+cz;
    if (!chunks.has(chunkKey)) chunks.set(chunkKey,world.getChunk(cx,cz));
    const chunk=chunks.get(chunkKey);
    if (!chunk?.loaded) continue;
    const lx=x-cx*width,lz=z-cz*width,i=lz*width+lx;
    const spans=[];
    const append=(bottom,top,band) => {
      if (![bottom,top,band].every(Number.isFinite) || top-bottom<=MIN_LAVA_VOLUME ||
          !Number.isInteger(band) || band<0 || band>3) return;
      spans.push({bottom,top,rgb:LAVA_VOXEL_RGB[band]});
    };
    const legacy=chunk.waterColumns?.[i];
    const liquid=voxelWaterColumn(legacy,chunk.hydrologyGround?.[i]);
    const legacyBand=legacyLavaLightBand(legacy?.coolingStage??0);
    if (legacy?.kind==='lava' && legacyBand!==null && liquid)
      append(liquid.bottom,liquid.top,legacyBand);
    // The environmental solver can hold lava in underground cavities
    // separately from the visible surface columns; read only its current data.
    const environment=world.hydrology?.environment;
    const column=environment?.columns?.get(x+','+z);
    if (column?.chunk===chunk) for (const cavity of column.cavities??[]) {
      const band=legacyLavaLightBand(cavity.coolingStage??0);
      if (cavity.kind!=='lava' || band===null) continue;
      const volume=environment.water?.get([x,z,cavity.bottom].join(','))??0;
      if (Number.isFinite(volume) && volume>MIN_LAVA_VOLUME)
        append(cavity.bottom,Math.min(cavity.roof,cavity.bottom+volume),band);
    }
    const layers=[
      ...(chunk.regionalLavaRuntimeOwned?[]:[chunk.regionalLavaColumns]),
      ...(chunk.dynamicRegionalLavaLayers??[chunk.dynamicRegionalLavaColumns])
    ];
    for (const layer of new Set(layers)) {
      const cell=layer?.get(i);
      if (!cell || cell.crust) continue;
      const band=cell.thermalBand??3;
      append(cell.bottom,cell.top,band);
      if (band>=1 && Number.isFinite(cell.top) && cell.fallTop>cell.top+.6)
        append(cell.top,cell.fallTop,band);
    }
    // Cells are centered on integer Y. Partial liquid counts only when the
    // occupied interval has positive visible volume; touching faces do not.
    for (let y=lowY;y<=highY;y++) {
      const id=chunk.getBlockId(lx,y,lz);
      if (id===TORCH_ID) add(x,y,z,'torch',TORCH_VOXEL_RGB);
      if (!spans.length || !acceptsLava(id)) continue;
      for (const span of spans) {
        const bottom=Math.max(span.bottom,y-.5),top=Math.min(span.top,y+.5);
        let occupied=top-bottom;
        if (legacy?.kind!=='lava' && liquid)
          occupied-=Math.max(0,overlaps(liquid.bottom,liquid.top,bottom,top));
        if (occupied>MIN_LAVA_VOLUME) add(x,y,z,'lava',span.rgb);
      }
    }
  }
  return [...registry.values()].sort((a,b)=>a.z-b.z||a.x-b.x||a.y-b.y)
    .map(source=>({...source,kinds:source.kinds.sort()}));
}
