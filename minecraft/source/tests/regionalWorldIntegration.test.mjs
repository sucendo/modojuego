import test from 'node:test';
import assert from 'node:assert/strict';
// Only image fetching is stubbed. Real World/WorldChunk/Three geometry and
// all simulation modules execute; this is NOT a GPU or visual test.
globalThis.document={createElementNS(){return {addEventListener(){},removeEventListener(){},set src(v){}};}};
const {World}=await import('../scripts/world.js');
const {makeRegionProfile,validateRegionProfile}=await import('../scripts/worldRegions.js');
const {volcanoSite}=await import('../scripts/regionalRelief.js');
const {regionalVolcanoAt}=await import('../scripts/regionalVolcanism.js');
const {validateRegionalLava}=await import('../scripts/regionalLavaRuntime.js');
test('real generated volcanic chunk has hollow liquid chamber, meshes, saved finite layers and no duplicate reseeding',()=>{
 const world=new World();world.params.seed=2397;world.drawDistance=0;world.asyncLoading=false;world.chunkSize.height=80;world.terrainVersion=6;
 world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 world.regions=validateRegionProfile({...makeRegionProfile('custom',2397,[{id:'volcanic',weight:100}]),hydrologyVersion:1,processVersion:2});
 let site;for(let x=0;x<5&&!site;x++)for(let z=0;z<5&&!site;z++){const s=volcanoSite(x*224,z*224,2397),v=regionalVolcanoAt(world.regions,2397,s.x,s.z);if(v?.state==='active')site=v;}
 assert.ok(site);const cx=Math.floor(site.x/32),cz=Math.floor(site.z/32);world.generateChunk(cx,cz,true);
 const chunk=world.getChunk(cx,cz);assert.ok(chunk.loaded);assert.ok(chunk.magmaticInitialColumns?.size>0);
 const position={x:site.x,y:35,z:site.z},runtime=world.hydrology.regionalLava;
 runtime.supply=()=>{};runtime.update(.5,position,{day:1,timeMs:0});
 assert.ok(runtime.cells.size>0);assert.ok(chunk.regionalLavaRuntimeOwned);assert.ok(chunk.children.some(m=>m.userData.regionalLava));
 const stored=JSON.parse(JSON.stringify(world.hydrology.snapshot()));validateRegionalLava(stored.regionalLava);
 assert.ok(stored.regionalLavaSeeds.includes(cx+','+cz));
 const count=runtime.cells.size,volume=[...runtime.cells.values()].reduce((s,c)=>s+c.volume,0);
 runtime.seedChambers(position);assert.equal(runtime.cells.size,count);assert.equal([...runtime.cells.values()].reduce((s,c)=>s+c.volume,0),volume);
 world.hydrology.restore(stored);runtime.supply=()=>{};world.disposeChunks();world.generateChunk(cx,cz,true);runtime.update(.5,position,{day:1,timeMs:0});
 assert.ok(world.getChunk(cx,cz).children.some(m=>m.userData.regionalLava));
 assert.ok(Math.abs([...runtime.cells.values()].reduce((s,c)=>s+c.volume,0)+runtime.ledger.solidified-volume)<1e-8);
 world.disposeChunks();
});
test('evolution regenerates protected terrain and river columns byte-for-byte like the prior profile',()=>{
 const world=new World();world.params.seed=42;world.drawDistance=0;world.asyncLoading=false;world.chunkSize.height=80;world.terrainVersion=6;
 world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 const prior=makeRegionProfile('custom',42,[{id:'temperate',weight:100}]);world.regions=prior;
 world.generateChunk(12,14,true);const old=world.getChunk(12,14),ids=old.voxels.ids.slice(),water=JSON.stringify(old.waterColumns);
 world.disposeChunks();world.regions=validateRegionProfile({...prior,hydrologyVersion:1,processVersion:2,evolutionBounds:[300,300,600,600],previousProfile:prior});
 world.generateChunk(12,14,true);const next=world.getChunk(12,14);
 assert.deepEqual(next.voxels.ids,ids);assert.equal(JSON.stringify(next.waterColumns),water);assert.equal(next.magmaticInitialColumns,null);
 world.disposeChunks();
});
