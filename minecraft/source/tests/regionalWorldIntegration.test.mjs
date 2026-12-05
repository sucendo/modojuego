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
test('a real regional river receives verified natural inflow when its upstream chunk was never loaded',async()=>{
 const {MapTerrain}=await import('../scripts/mapTerrain.js');
 const {hydrographyDebugNetworkV1142}=await import('../scripts/hydrographyV1142.js');
 const {SimplexNoise}=await import('three/addons/math/SimplexNoise.js');const {RNG}=await import('../scripts/rng.js');
 const world=new World();world.params.seed=42;world.drawDistance=0;world.asyncLoading=false;world.chunkSize.height=80;world.terrainVersion=6;
 world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 world.regions=validateRegionProfile({...makeRegionProfile('custom',42,[{id:'temperate',weight:100}]),hydrologyVersion:1,processVersion:2});
 const sampler=new MapTerrain(world),noise=new SimplexNoise(new RNG(42)),routes=hydrographyDebugNetworkV1142(noise,world.params,'classic',-700,-700,700,700,world.regions);
 let selected;
 outer:for(const route of routes)for(const p of route.path){
  for(const [x,z,dx,dz] of [[Math.ceil(p.x/32)*32,p.z,-1,0],[p.x,Math.ceil(p.z/32)*32,0,-1]]){
   if(Math.hypot(x-32,z-32)<160||Math.hypot(x-p.x,z-p.z)>8)continue;
   const a=sampler.sample(x,z),b=sampler.sample(x+dx,z+dz);
   if(a.waterKind==='river'&&b.waterKind==='river'&&a.stableWater&&b.stableWater&&b.flowX*(-dx)+b.flowZ*(-dz)>.2*Math.hypot(b.flowX,b.flowZ)&&b.waterY>=a.waterY-.01){selected={x,z,dx,dz};break outer;}
  }
 }
 assert.ok(selected,'deterministic network must contain a suitable directed chunk crossing');
 const {x,z,dx,dz}=selected;world.generateChunk(Math.floor(x/32),Math.floor(z/32),true);
 assert.equal(world.getChunk(Math.floor((x+dx)/32),Math.floor((z+dz)/32)),null);
 const basins=world.hydrology.basins,column=basins.seedColumn(x,z);assert.ok(column);
 basins.updateSources();let node=column.nodes.find(n=>n.backgroundInlets?.some(v=>v[0]===dx&&v[1]===dz));
 assert.ok(node);assert.ok(node.sourceRate>0);
 const saved=JSON.parse(JSON.stringify(world.hydrology.snapshot()));world.hydrology.restore(saved);world.disposeChunks();world.generateChunk(Math.floor(x/32),Math.floor(z/32),true);
 basins.updateSources();node=basins.columns.get(x+','+z).nodes.find(n=>n.backgroundInlets?.some(v=>v[0]===dx&&v[1]===dz));assert.ok(node?.sourceRate>0);
 assert.equal(world.getChunk(Math.floor((x+dx)/32),Math.floor((z+dz)/32)),null);
 const before=world.chunkIndex.size;
 // A bridge above the hydraulic opening leaves its inlet intact.
 const nx=x+dx,nz=z+dz,cx=Math.floor(nx/32)*32,cz=Math.floor(nz/32)*32;
 world.dataStore.set(cx,cz,nx-cx,Math.ceil(node.sourceHead)+3,nz-cz,16);
 basins.updateSources();assert.ok(node.backgroundInlets.some(v=>v[0]===dx&&v[1]===dz));
 // A saved wall closes every voxel in the opening, even without loading it.
 for(let y=Math.floor(node.bottom+.5);y<=Math.ceil(node.sourceHead+.5);y++)world.dataStore.set(cx,cz,nx-cx,y,nz-cz,16);
 basins.updateSources();assert.equal(node.backgroundInlets.some(v=>v[0]===dx&&v[1]===dz),false);
 assert.equal(world.chunkIndex.size,before);world.disposeChunks();
});
test('HydrologyEngine restores remote lava buffers, terrain and balanced volumes together',()=>{
 const world=new World();world.params.seed=2397;world.terrainVersion=6;world.chunkSize.height=80;world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 world.regions=validateRegionProfile({...makeRegionProfile('custom',2397,[{id:'volcanic',weight:100}]),hydrologyVersion:1,processVersion:2});
 const r=world.hydrology.regionalLava;r.add(10,10,5.5,2);r.terrain.observe(10,10,5.5,5,20.5,20.5,61,false);
 r.sources.set('100,100',{remaining:100,pending:30,lastTime:1234.5});
 const state=JSON.parse(JSON.stringify(world.hydrology.snapshot()));world.hydrology.restore(state);
 assert.equal(r.total(),32);assert.ok(Math.abs(r.balanceError())<1e-9);assert.equal(r.terrain.rows.size,1);
 assert.deepEqual(world.hydrology.snapshot().regionalLavaSources,state.regionalLavaSources);
 assert.deepEqual(world.hydrology.snapshot().regionalLavaTerrain,state.regionalLavaTerrain);
});
test('new watershed generation builds real connected river/lake meshes and preserves v1 behind evolution bounds',async()=>{
 const world=new World();world.params.seed=42;world.drawDistance=0;world.asyncLoading=false;world.chunkSize.height=80;world.terrainVersion=6;
 world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 const prior=validateRegionProfile({...makeRegionProfile('custom',42,[{id:'temperate',weight:100}]),hydrologyVersion:1,processVersion:2});
 world.regions=prior;world.generateChunk(12,14,true);const old=world.getChunk(12,14),ids=old.voxels.ids.slice(),water=JSON.stringify(old.waterColumns);world.disposeChunks();
 world.regions=validateRegionProfile({...prior,watershedVersion:1,processVersion:3,evolutionBounds:[300,300,600,600],previousProfile:prior});world.generateChunk(12,14,true);
 assert.deepEqual(world.getChunk(12,14).voxels.ids,ids);assert.equal(JSON.stringify(world.getChunk(12,14).waterColumns),water);world.disposeChunks();
 world.regions=validateRegionProfile({...prior,watershedVersion:1,processVersion:3});
 const net=world.hydrology.regionalWater.net();let wet;
 for(let gx=10;gx<30&&!wet;gx++)for(let gz=10;gz<30&&!wet;gz++){const n=net.node(gx,gz);if(net.sample(n.x,n.z,n.height).waterY!==null)wet=n;}
 assert.ok(wet);const cx=Math.floor(wet.x/32),cz=Math.floor(wet.z/32),before=performance.now();world.generateChunk(cx,cz,true);
 const chunk=world.getChunk(cx,cz);assert.ok(chunk.loaded);assert.ok(chunk.waterColumns.some(c=>c?.kind==='river'||c?.kind==='lake'));assert.ok(chunk.children.some(m=>m.userData.waterSurface));
 assert.ok(performance.now()-before<5000,'headless terrain generation should remain bounded');
 const r=world.hydrology.regionalWater;r.ensure(400,450);for(let i=0;i<5;i++)r.update(1,{x:400,z:450},{day:1,timeMs:400000+i*1000});assert.ok(Math.abs(r.balanceError())<1e-8);
 const snapshot=JSON.parse(JSON.stringify(world.hydrology.snapshot()));world.hydrology.restore(snapshot);assert.deepEqual(world.hydrology.regionalWater.snapshot(),snapshot.regionalWater);world.disposeChunks();
});

test('real World excavation drains an old volcanic reservoir and persists immediate save/load',()=>{
 const world=new World();world.params.seed=2397;world.drawDistance=0;world.asyncLoading=false;world.chunkSize.height=80;world.terrainVersion=6;
 world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 world.regions=makeRegionProfile('custom',2397,[{id:'volcanic',weight:100}]);
 let site;for(let x=0;x<5&&!site;x++)for(let z=0;z<5&&!site;z++){const s=volcanoSite(x*224,z*224,2397),v=regionalVolcanoAt(world.regions,2397,s.x,s.z);if(v?.state==='active')site=v;}
 assert.ok(site);const cx=Math.floor(site.x/32),cz=Math.floor(site.z/32);world.generateChunk(cx,cz,true);
 const chunk=world.getChunk(cx,cz),r=world.hydrology.regionalLava;r.supply=()=>{};
 const entry=[...chunk.regionalLavaColumns].find(([i,c])=>c.bottom>2.5&&i%32>1&&i%32<30&&Math.floor(i/32)>1&&Math.floor(i/32)<30);
 assert.ok(entry);const [i,pool]=entry,x=chunk.position.x+i%32,z=chunk.position.z+Math.floor(i/32),floor=Math.floor(pool.bottom-.5);
 const position={x,y:pool.top+10,z};r.update(.5,position,{day:1,timeMs:0});assert.equal(r.cells.size,0);
 assert.equal(world.removeBlock(x,floor,z),true);
 const saved=JSON.parse(JSON.stringify(world.hydrology.snapshot()));assert.ok(saved.regionalLavaActivation.includes(cx+','+cz));
 world.hydrology.restore(saved);r.supply=()=>{};
 for(let t=0;t<12;t++)r.update(.5,position,{day:1,timeMs:0});
 assert.ok([...r.cells.values()].some(c=>c.x===x&&c.z===z&&c.bottom<pool.bottom));
 assert.ok(chunk.children.some(m=>m.userData.regionalLava));assert.ok(Math.abs(r.balanceError())<1e-8);
 world.disposeChunks();
});

test('real generated active magma chamber stays hot even if an old save marked it cold',()=>{
 const world=new World();world.params.seed=2397;world.drawDistance=0;world.asyncLoading=false;world.chunkSize.height=80;world.terrainVersion=6;
 world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 world.regions=validateRegionProfile({...makeRegionProfile('custom',2397,[{id:'volcanic',weight:100}]),hydrologyVersion:1,processVersion:2});
 let site;for(let x=0;x<5&&!site;x++)for(let z=0;z<5&&!site;z++){const s=volcanoSite(x*224,z*224,2397),v=regionalVolcanoAt(world.regions,2397,s.x,s.z);if(v?.state==='active')site=v;}
 assert.ok(site);const cx=Math.floor(site.x/32),cz=Math.floor(site.z/32);world.generateChunk(cx,cz,true);
 const chunk=world.getChunk(cx,cz),r=world.hydrology.regionalLava;const pos={x:site.x,y:35,z:site.z};r.supply=()=>{};r.seedChambers(pos);
 const cell=[...r.cells.values()].find(c=>c.bottom<17&&r.hotChamber(c,r.column(c.x,c.z,true,c.bottom)));assert.ok(cell);
 // Test a cold, partial cell in a previously generated natural chamber.
 const original=cell.volume;cell.volume=.45;r.ledger.initial+=.45-original;cell.cool=30;r.urgent.add(cell.x+','+cell.z);
 r.update(.5,pos,{day:1,timeMs:0});assert.ok(cell.cool<25);assert.ok(Math.abs(r.balanceError())<1e-8);world.disposeChunks();
});

test('seed 2397 old volcanic profile migrates the saved reserve into a real chamber',()=>{
 const world=new World();world.params.seed=2397;world.drawDistance=0;world.asyncLoading=false;world.chunkSize.height=80;world.terrainVersion=6;
 Object.assign(world.params.terrain,{scale:115,magnitude:11,offset:9,waterOffset:3});
 world.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};world.hybridProtectedSet=new Set(['1,1']);
 world.regions=validateRegionProfile({version:1,mode:'custom',regions:[{id:'snowMountain',weight:50},{id:'volcanic',weight:20},{id:'temperate',weight:30}],protectedBounds:[-576,-96,351,799],reliefVersion:1,geologyVersion:1,cavesVersion:1,volcanoVersion:1});
 const site=regionalVolcanoAt(world.regions,2397,-331,1013);assert.equal(site?.state,'active');
 const cx=Math.floor(site.x/32),cz=Math.floor(site.z/32);world.generateChunk(cx,cz,true);
 const chunk=world.getChunk(cx,cz),r=world.hydrology.regionalLava;assert.ok(chunk.regionalLavaColumns?.size);
 const id=Math.round(site.x)+','+Math.round(site.z);r.seededChunks.add(cx+','+cz);chunk.regionalLavaRuntimeOwned=true;
 const clock={day:45,timeMs:524321};
 const now=(clock.day-1)*1200+clock.timeMs/1000;
 r.sources.set(id,{remaining:18.962250609495765,pending:231.00951946457002,lastTime:now});
 r.ledger.initial=231.00951946457002;
 const port=r.chamberPort(site);assert.ok(port);assert.ok(port.bottom<17);
 const before=chunk.voxels.ids.slice();
 r.supply({x:-278.84,y:7.25,z:963.29},clock,.5);
 assert.ok(r.sources.get(id).connected);
 assert.ok(r.cells.get(id+','+port.bottom)?.volume>=2.99);
 assert.ok(r.hotChamber(r.cells.get(id+','+port.bottom),port));
 const chamberCells=[...r.cells.values()].filter(c=>c.bottom<17);
 assert.ok(chamberCells.length>=8,'legacy migration must fill a visible pool, not just the port');
 assert.ok(chamberCells.reduce((v,c)=>v+c.volume,0)>=15);
 assert.ok(chamberCells.every(c=>c.temperature>=1000));
 assert.deepEqual(chunk.voxels.ids,before);
 const total=r.total(),initial=r.ledger.initial;
 r.supply({x:-278.84,y:7.25,z:963.29},clock,.5);
 assert.ok(Math.abs(r.total()-total)<1e-8);assert.equal(r.ledger.initial,initial);
 assert.ok(Math.abs(r.balanceError())<1e-8);
 const state=JSON.parse(JSON.stringify(world.hydrology.snapshot()));world.hydrology.restore(state);assert.ok(r.sources.get(id).connected);assert.ok(Math.abs(r.total()-total)<1e-8);assert.ok(Math.abs(r.balanceError())<1e-8);
 // Simulate a v15.6.18 save with only three units in the central port.
 const sparse={...state,regionalLava:state.regionalLava.filter(c=>c[0]===Math.round(site.x)&&c[1]===Math.round(site.z)&&c[2]===port.bottom).map(c=>{const row=[...c];row[3]=3;return row;}),regionalLavaSources:[[Math.round(site.x),Math.round(site.z),18.962250609495765,231.00951946457002,now,1]]};
 world.hydrology.restore(sparse);
 assert.equal(r.cells.size,1);
 const sparseTotal=r.total();
 r.supply({x:-278.84,y:7.25,z:963.29},{day:45,timeMs:526321},.5);
 assert.ok(r.cells.size>1,'already connected save must receive distributed magma');
 assert.ok(Math.abs(r.total()-sparseTotal-r.ledger.deepGenerated)<1e-8);
 assert.ok(Math.abs(r.balanceError())<1e-8);
 assert.deepEqual(chunk.voxels.ids,before);
 world.disposeChunks();
});

test('real rock meshes show saved heat, cool reversibly and reload without changing voxel IDs',async()=>{
 const {rockHeatTint}=await import('../scripts/lavaThermal.js');
 const w=new World();w.drawDistance=0;w.asyncLoading=false;w.params.seed=2397;
 // Thermal state is intentionally not persisted by non-volcanic legacy worlds.
 w.terrainVersion=6;w.chunkSize.height=80;
 w.hybrid={sourceVersion:5,protectedChunks:['1,1'],blendBlocks:96,hydrographyVersion:3};
 w.hybridProtectedSet=new Set(['1,1']);
 w.regions=validateRegionProfile({...makeRegionProfile('custom',2397,[{id:'volcanic',weight:100}]),hydrologyVersion:1,processVersion:2});
 w.generateChunk(0,0,true);
 const c=w.getChunk(0,0),r=w.hydrology.regionalLava;
 let p;
 outer:for(let x=0;x<32;x++)for(let y=1;y<Math.min(79,c.size.height);y++)for(let z=0;z<32;z++){
  const b=c.getBlock(x,y,z);
  if([3,19,57,58,59,60,61].includes(b?.id)&&Number.isInteger(b.instanceId)){p={x,y,z,id:b.id};break outer;}
 }
 assert.ok(p,'expected a visible natural rock');
 const {x,y,z,id}=p,k=[x,y,z].join(','),before=c.voxels.ids.slice();
 const colors=ch=>{const b=ch.getBlock(x,y,z),m=ch.children.find(m=>m.isInstancedMesh&&Number(m.name)===id);return [...(m.instanceColor?.array.slice(b.instanceId*3,b.instanceId*3+3)??[1,1,1])];};
 r.restoreThermal([[x,y,z,900,0]],[]);r.updateRockHeat(.5,{});
 assert.ok(colors(c)[1]<.5);assert.deepEqual(c.voxels.ids,before);
 const snap=w.hydrology.snapshot();w.disposeChunks();w.hydrology.restore(snap);w.generateChunk(0,0,true);
 const next=w.getChunk(0,0);r.updateRockHeat(.5,{});assert.ok(colors(next)[1]<.6);
 r.rockHeat.get(k).temperature=20;r.updateRockHeat(.5,{});
 assert.deepEqual(colors(next),[1,1,1]);assert.deepEqual(next.voxels.ids,before);
 assert.equal(rockHeatTint(20)[1],1);w.disposeChunks();
});
