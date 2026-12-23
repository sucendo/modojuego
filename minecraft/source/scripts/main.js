import {TerrainLightPreview,PREVIEW_SIZE,PREVIEW_GAIN,HYBRID_PREVIEW_GAIN,updateTerrainLightChunks} from './terrainLightPreview.js';
import {inspectThermalTarget} from './thermalVisuals.js';
import {t} from './i18n.js';
import { setupTouchControls } from './touchControls.js';
import * as THREE from 'three';
import Stats from 'three/addons/libs/stats.module.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { World } from './world.js';
import { Player } from './player.js';
import { Physics } from './physics.js';
import { setupUI } from './ui.js';
import { ModelLoader } from './modelLoader.js';
import { IndexedSaveManager } from './saveManager.js';
import { IndexedWorldStore } from './indexedWorldStore.js';
import { setupMenu } from './menu.js';
import { setupInventoryUI } from './inventoryUI.js';
import { TorchLighting } from './torchLighting.js';
import { setupStationUI } from './stationUI.js';
import { tickFurnaces } from './stations.js';
import { Animals } from './animals.js';
import { setupPlaytimeUI } from './playtimeUI.js';
import { DayNightLighting } from './dayNightLighting.js';
import { Atmosphere } from './atmosphere.js';
import { FogAtmosphere, DEFAULT_FOG } from './fogAtmosphere.js';
import { setupWorldProgressUI } from './worldProgressUI.js';
import { setupWorldMapUI } from './worldMapUI.js';
import { setupPerformanceUI } from './performanceUI.js';
import { DistantTerrain } from './distantTerrain.js';
import { updateWaterAnimation } from './waterVisuals.js';
import {updateLavaAnimation} from './lavaVisuals.js';
import {LavaLighting} from './lavaLighting.js';
import {LightingDiagnostics} from './lightingDiagnostics.js';
import { EnvironmentVisuals, UnderwaterVision } from './environmentVisuals.js';
import {WaterImpactVisuals} from './waterImpactVisuals.js';
import {playerTouchesLava} from './lavaContact.js';
import {rememberSafePosition,findSafeRespawn,raisedRespawn} from './safeRespawn.js';
import {ENVIRONMENT_LIMIT,WATER_HISTORY_LIMIT,SNOW_HISTORY_LIMIT} from './waterEnvironment.js';
import {PerformanceCapture} from './performanceCapture.js';
import packageInfo from '../package.json';
import {displayGameVersion} from './gameVersion.js';
import {setupCaptureUI} from './performanceCaptureUI.js';

let nextThermalInspection=0;
// UI Setup
const stats = new Stats();
document.body.appendChild(stats.dom);

// Renderer setup
const renderer = new THREE.WebGLRenderer();
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)); // cap costly 4K/HiDPI fill-rate
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x80a0e0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Scene setup
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x80a0e0, DEFAULT_FOG.near, DEFAULT_FOG.far);
scene.userData.fogPreferences={...DEFAULT_FOG};

const world = new World();
// Experimental URL-only opt-in: no new save setting or cost in the default path.
const voxelLightMode=new URLSearchParams(location.search).get('voxelLight');
// Stable candidate, still opt-in until visual acceptance. Keep the old URL alias.
const voxelOnly=voxelLightMode==='only'||voxelLightMode==='stable';
const atlasPreference=new URLSearchParams(location.search).get('voxelLightWide');
const expandedVoxelLight=(atlasPreference==='1'||(voxelOnly&&atlasPreference!=='0'))&&renderer.capabilities.maxTextureSize>=576;
if(expandedVoxelLight&&(voxelLightMode==='1'||voxelOnly))world.voxelLightRegions.maxRegions=40;
const terrainLightPreview=(voxelLightMode==='1'||voxelOnly)?new TerrainLightPreview(world.voxelLightRegions,{size:expandedVoxelLight?24:PREVIEW_SIZE}):null;
let terrainLightTexture;
if(terrainLightPreview){
  terrainLightTexture=new THREE.DataTexture(terrainLightPreview.data,terrainLightPreview.size,terrainLightPreview.size**2,THREE.RGBAFormat);
  terrainLightTexture.minFilter=terrainLightTexture.magFilter=THREE.NearestFilter;
  terrainLightTexture.needsUpdate=true;
  world.terrainLightPreviewSmooth=renderer.capabilities.maxVertexTextures>0&&new URLSearchParams(location.search).get('voxelLightFlat')!=='1';
  world.terrainLightPreviewUniforms={voxelPreviewSize:{value:terrainLightPreview.size},voxelPreviewGain:{value:voxelOnly?PREVIEW_GAIN:HYBRID_PREVIEW_GAIN},voxelPreviewTexture:{value:terrainLightTexture},voxelPreviewOrigin:{value:new THREE.Vector3()}};
}
scene.add(world);
// Visual-only LOD is a sibling, never a physics/collision chunk inside World.
const distantTerrain=new DistantTerrain(world);
scene.add(distantTerrain);

const player = new Player(scene, world);
const physics = new Physics(scene);
const torchLighting = new TorchLighting(scene,world,voxelOnly?0:8);
const lavaLighting=new LavaLighting(scene,world,{pointLights:!voxelOnly});
const lightingDiagnostics=new LightingDiagnostics(lavaLighting,torchLighting);
const animals = new Animals(scene,world);
player.animals=animals;
// The save manager generates the active world once after restoring its seed.

// Camera setup
const orbitCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
orbitCamera.position.set(24, 24, 24);
orbitCamera.layers.enable(1);

const controls = new OrbitControls(orbitCamera, renderer.domElement);
controls.update();
setupTouchControls(player, renderer.domElement, controls);

const modelLoader = new ModelLoader((models) => {
  player.setTool(models.pickaxe);
})

let sun, ambient;
function setupLights() {
  sun = new THREE.DirectionalLight();
  sun.intensity = 1.5;
  sun.position.set(50, 50, 50);
  sun.castShadow = true;

  // Set the size of the sun's shadow box
  sun.shadow.camera.left = -40;
  sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 40;
  sun.shadow.camera.bottom = -40;
  sun.shadow.camera.near = 0.1;
  sun.shadow.camera.far = 200;
  sun.shadow.bias = -0.0001;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);
  scene.add(sun.target);

  ambient = new THREE.AmbientLight();
  ambient.intensity = 0.2;
  scene.add(ambient);
}

// Render loop
setupLights();
const lighting = new DayNightLighting(scene,renderer,sun,ambient);
const atmosphere = new Atmosphere(scene,world);
const fogAtmosphere = new FogAtmosphere(scene,world);
const environmentVisuals = new EnvironmentVisuals(scene,world);
const waterImpacts=new WaterImpactVisuals(scene,world,environmentVisuals);
const underwaterVision = new UnderwaterVision(scene,renderer,world,[
  lighting.sunMesh,lighting.moonMesh,lighting.stars,...atmosphere.clouds.meshes,
  atmosphere.precipitation.rain,atmosphere.precipitation.snow,atmosphere.precipitation.drips,distantTerrain
]);
const performancePanel=setupPerformanceUI({renderer,world,sun,atmosphere});
performancePanel.setDistantTerrain(distantTerrain);
let diagnosticGPU;
const diagnostics=new PerformanceCapture({gameVersion:displayGameVersion(packageInfo.version),context:()=>{
  if(diagnosticGPU===undefined){try{const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');diagnosticGPU={vendor:gl.getParameter(ext?.UNMASKED_VENDOR_WEBGL??gl.VENDOR),renderer:gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL??gl.RENDERER)};}catch{diagnosticGPU=null;}}
  const h=world.hydrology,b=h?.basins,e=h?.environment,draw=renderer.info.render,mem=renderer.info.memory;
  const loaded=[...world.chunkIndex.values()].filter(c=>c.loaded),p=player.position;
  return {position:[p.x,p.y,p.z],world:{type:world.type,seed:world.params.seed,terrainVersion:world.terrainVersion,day:saves.dayNight.day,timeMs:saves.dayNight.timeMs},
    device:{gpu:diagnosticGPU,userAgent:navigator.userAgent,logicalCores:navigator.hardwareConcurrency??null,deviceMemoryGiB:navigator.deviceMemory??null,viewport:[innerWidth,innerHeight],pixelRatio:renderer.getPixelRatio(),jsHeapBytes:performance.memory?.usedJSHeapSize??null},
    graphics:{quality:performancePanel.quality,adaptive:performancePanel.autoEnabled,renderLevel:performancePanel.renderLevel,renderScale:performancePanel.renderScale,shadowEnabled:renderer.shadowMap.enabled,shadowSize:sun.shadow.mapSize.x,calls:draw.calls,triangles:draw.triangles,geometries:mem.geometries,textures:mem.textures},
    terrain:{loaded:loaded.length,pending:world.pendingChunks.length,nearRadius:world.getRenderDistance(),horizonRadius:world.getHorizonDistance(),generationCount:world.generationCount,lastBuildMs:world.generationMsLast,totalBuildMs:world.generationMsTotal,voxelBytes:loaded.reduce((sum,c)=>sum+(c.voxels?.byteLength||0),0),lodTriangles:distantTerrain.triangles,lodPending:distantTerrain.pendingTiles},
    water:{liquidType:world.type==='lava'?'lava':'water',managedColumns:b?.columns.size,activeNodes:b?.active?.size??0,managedNodes:b?.nodes.size,parkedColumns:b?.restored.size,prewarmQueue:b?.prewarm.length,prewarmBudget:b?.prewarmBudget(),prewarmLast:b?.prewarmLast,prewarmTotal:b?.prewarmTotal,riverFrontier:b?.riverFrontier.size,riverReady:b?.riverReady.size,riverAdopted:b?.riverAdopted,detachedColumns:b?.detachedColumns(),supplied:b?.ledger.supplied,evaporated:b?.ledger.evaporated,infiltrated:b?.ledger.infiltrated,discharged:b?.ledger.discharged,solidified:b?.ledger.solidified,crustingSpans:b?.cooling?.size,meshQueue:b?.meshQueue.size,activationQueue:b?.activation.length,cachedColumns:e?.columns.size,environmentRecords:e?.water.size,environmentLimit:WATER_HISTORY_LIMIT,dryRecords:[...(e?.water.values()??[])].filter(v=>v===0).length,revision:e?.revision},
    watershed:{districts:h?.regionalWater.cells.size,stored:h?.regionalWater.total(),balanceError:h?.regionalWater.balanceError(),ledger:{...h?.regionalWater.ledger},lastWork:h?.regionalWater.lastWork,lastSpringWork:h?.regionalWater.lastSpringWork,limitHits:h?.regionalWater.limitHits},
    regional:{systems:world.regions?{hydrology:world.regions.hydrologyVersion??0,volcanism:world.regions.volcanoVersion??0,processes:world.regions.processVersion??0,watersheds:world.regions.watershedVersion??0}:null,
      lavaCells:h?.regionalLava.cells.size,lavaThermalSkins:h?.regionalLava.skins.size,lavaTemperatureRange:h?.regionalLava.cells.size?[...h.regionalLava.cells.values()].reduce(([min,max],c)=>[Math.min(min,c.temperature??1200-c.cool*20),Math.max(max,c.temperature??1200-c.cool*20)],[1200,0]):null,lavaCrusts:[...(h?.regionalLava.cells.values()??[])].filter(c=>c.cool>=25&&c.volume<1).length,lavaRemoteCells:h?.regionalLava.lastRemoteCells,lavaNearCells:h?.regionalLava.lastNearCells,
      lavaTerrainRecords:h?.regionalLava.terrain.rows.size,lavaTerrainMisses:h?.regionalLava.terrain.misses,lavaTerrainLimitHits:h?.regionalLava.terrain.limitHits,
      lavaBuffered:[...(h?.regionalLava.sources.values()??[])].reduce((sum,s)=>sum+(s.pending||0),0),magmaDeepGenerated:h?.regionalLava.ledger.deepGenerated,magmaActiveOutlets:[...(h?.regionalLava.legacyOutlets.entries()??[])].slice(0,32).map(([id,coords])=>({id,coords})),magmaConnectedSources:[...(h?.regionalLava.sources.values()??[])].filter(s=>s.connected).length,magmaDeepReserve:[...(h?.regionalLava.sources.values()??[])].filter(s=>s.connected).reduce((n,s)=>n+s.remaining,0),magmaPressure:[...(h?.regionalLava.sources.entries()??[])].filter(([,s])=>s.connected).slice(0,32).map(([id,s])=>({id,pressure:s.pressure??0,blocked:!!s.blocked,outflow:s.outflow??0,admitted:s.admitted??0,chamber:s.chamber??null,cycle:h.regionalLava.cycles.get(id)??null})),magmaTransitVolume:[...(h?.regionalLava.transit.values()??[])].reduce((n,r)=>n+r.segments.reduce((v,s)=>v+s.volume,0),0),magmaRoutes:h?.regionalLava.transit.size,magmaSegments:h?.regionalLava.transitIndex.size,magmaMassError:h?.regionalLava.balanceError(),lavaSeeds:h?.regionalLava.seededChunks.size,lavaSources:h?.regionalLava.sources.size,lavaLedger:{...h?.regionalLava.ledger},lavaLastMs:h?.regionalLava.lastUpdateMs,lavaMaxMs:h?.regionalLava.maxUpdateMs,
      aquiferRecords:e?.aquifer.size,aquiferVolume:[...(e?.aquifer.values()??[])].reduce((a,b)=>a+b,0),ashRecords:e?.ash.size,geothermalEvents:e?.geothermalEvents.length,waterLedger:{...e?.regionalLedger},basinBalanceError:b?.balanceError(),lavaBalanceError:h?.regionalLava.balanceError(),
      budgets:{lavaCellsPerStep:96,lavaMeshesPerStep:2,aquiferColumnsPerStep:64}},
    snow:{records:e?.snow.size,limit:SNOW_HISTORY_LIMIT,revision:e?.snowRevision,meshes:environmentVisuals.snowMeshes.length,sectors:environmentVisuals.snowSectors.size,lastRebuilt:environmentVisuals.lastSnowRebuilt,totalRebuilt:environmentVisuals.totalSnowRebuilt},caveVisuals:{impactParticles:waterImpacts.count,dripSources:waterImpacts.drips,dripRate:waterImpacts.dripRate,dripLanes:waterImpacts.dripLanes,falls:environmentVisuals.sectors.falls.size,sectors:environmentVisuals.waterSectors.size,lastRebuilt:environmentVisuals.lastWaterRebuilt,totalRebuilt:environmentVisuals.totalWaterRebuilt,pending:environmentVisuals.work.pending,lastSliceMs:environmentVisuals.work.lastSliceMs,maxSliceMs:environmentVisuals.work.maxSliceMs,reusedBuffers:environmentVisuals.reusedBuffers,createdBuffers:environmentVisuals.createdBuffers},soil:{records:e?.soil.size,limit:ENVIRONMENT_LIMIT},animals:animals.entries.size,save:{estimatedBytes:saves.storageUsage?.(),lastSuccessfulSave:saves.lastSaveSuccess,lastFailure:saves.lastSaveFailure}};
}});
world.diagnostics=diagnostics;world.hydrology.basins.diagnostics=diagnostics;world.hydrology.environment.diagnostics=diagnostics;environmentVisuals.diagnostics=diagnostics;
const orbitOffset=new THREE.Vector3(16,16,16);
let previousTime = performance.now();
let contextLost=false;
renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();contextLost=true;diagnostics.event('webgl-context-lost');diagnostics.pause();player.controls.unlock();});
renderer.domElement.addEventListener('webglcontextrestored',()=>{contextLost=false;diagnostics.event('webgl-context-restored');previousTime=performance.now();sun.shadow.needsUpdate=true;});
function animate() {
  requestAnimationFrame(animate);

  const currentTime = performance.now();
  if(contextLost||document.hidden){diagnostics.pause();saves.playtime.pause();previousTime=currentTime;return;}
  underwaterVision.restore();
  const rawDt = Math.max(0,(currentTime - previousTime) / 1000);
  const dt = Math.min(rawDt,.25);
  diagnostics.beginFrame(rawDt,player.controls.isLocked,player.position,world.chunkSize.width);
  let phase=diagnostics.begin();

  // Only update physics when player controls are locked
  if (player.controls.isLocked) {
    // Synchronize every active frame, including after a world restore or a missed lock event.
    saves.playtime.start();
    saves.dayNight.tick(dt*1000);
    physics.update(dt, player, world);
    diagnostics.end('physics',phase);phase=diagnostics.begin();
    if((world.type==='lava'||world.regions?.volcanoVersion===1&&world.regions.regions.some(r=>r.id==='volcanic')) && playerTouchesLava(world,player)){
      const point=findSafeRespawn(world,player,physics);
      player.respawn(raisedRespawn(world,player,physics,point??player.respawnPoint));
      player.safePositionElapsed=0;
      saves.progress.resetMovement(player.position);
      saves.markDirty();
      saves.showStatus(point?'lavaRespawnNearby':'lavaRespawn',true);
    }else if(world.type==='lava'||world.regions?.volcanoVersion===1&&world.regions.regions.some(r=>r.id==='volcanic')){
      rememberSafePosition(world,player,physics,dt);
    }
    player.update(world);
    saves.progress.observeMovement(player.position);
    diagnostics.end('player',phase);phase=diagnostics.begin();
    animals.update(dt,player.position,currentTime);
    diagnostics.end('animals',phase);phase=diagnostics.begin();
    world.update(player);
    diagnostics.end('worldUpdate',phase);phase=diagnostics.begin();
    if(world.hydrology)world.hydrology.regionalClock=saves.dayNight;
    world.hydrology?.update(dt,player.position);
    diagnostics.end('hydrology',phase);

    // Update positon of the orbit camera to track player 
    orbitCamera.position.copy(player.position).add(orbitOffset);
    controls.target.copy(player.position);
  } else saves.playtime.pause();

  // Screen-door transitions use no world edits and never touch save data.
  phase=diagnostics.begin();world.updateTransitions(dt);diagnostics.end('chunkTransitions',phase);

  // Furnaces keep cooking while their inventory UI is open (pointer lock is off).
  if(tickFurnaces(world,Math.min(dt,0.12)*1000))saves.markDirty();
  worldMapUI?.tick(currentTime);
  phase=diagnostics.begin();const weather=atmosphere.update(saves.dayNight,player.position,dt,player.controls.isLocked&&!document.hidden,currentTime);
  diagnostics.end('atmosphere',phase);phase=diagnostics.begin();
  world.hydrology?.environment.update(dt,player.position,weather,player.controls.isLocked&&!document.hidden);
  if(player.controls.isLocked&&!document.hidden)world.hydrology?.regionalLava.update(dt,player.position,saves.dayNight,weather);
  environmentVisuals.updateGeothermal(world.hydrology.environment,player.position,currentTime/1000,performancePanel.quality,weather);
  const thermalHUD=document.getElementById('thermal-inspection');
  if(thermalHUD){
    if(!player.controls.isLocked||document.hidden){thermalHUD.hidden=true;nextThermalInspection=0;}
    else if(currentTime>=nextThermalInspection){
      nextThermalInspection=currentTime+250;
      const target=inspectThermalTarget(world,player.raycaster.ray,player.mineCoords,weather.temperature);
      thermalHUD.hidden=!target;
      if(target)thermalHUD.textContent=t(target.kind==='water'?'thermalInspectWater':'thermalInspectRock')+' '+Math.round(target.temperature)+' °C';
    }
  }
  diagnostics.end('environmentSimulation',phase);phase=diagnostics.begin();
  lighting.update(saves.dayNight,player.position,world.type,currentTime,false,weather);
  fogAtmosphere.update(weather,player.position,dt,false,atmosphere.precipitation.underRoof);
  updateWaterAnimation(currentTime,performancePanel.quality,document.hidden);
  updateLavaAnimation(currentTime,performancePanel.quality);
  lavaLighting.update(player.position,currentTime,performancePanel.quality,weather);
  diagnostics.end('lightingAndFog',phase);phase=diagnostics.begin();
  distantTerrain.update(player.position,dt,weather);diagnostics.end('distantTerrain',phase);phase=diagnostics.begin();
  torchLighting.update(player.position,currentTime);lightingDiagnostics.update(currentTime,player.position);diagnostics.end('torches',phase);phase=diagnostics.begin();
  environmentVisuals.update(dt,player.position);diagnostics.end('environmentMeshes',phase);phase=diagnostics.begin();
  waterImpacts.update(dt,player.position,currentTime*.001,performancePanel.quality,performancePanel.renderLevel,player.controls.isLocked);diagnostics.end('waterImpacts',phase);phase=diagnostics.begin();
  if(terrainLightPreview){
    const playing=player.controls.isLocked;
    if(playing&&terrainLightPreview.update(player.position,currentTime)){
      world.terrainLightPreviewUniforms.voxelPreviewOrigin.value.fromArray(terrainLightPreview.origin);
      terrainLightTexture.needsUpdate=true;
    }
    updateTerrainLightChunks(world.chunkIndex.values(),terrainLightPreview,playing);
    diagnostics.end('voxelLightPreview',phase);phase=diagnostics.begin();
  }
  underwaterVision.update(player.controls.isLocked ? player.camera : orbitCamera);
  renderer.render(scene, player.controls.isLocked ? player.camera : orbitCamera);diagnostics.end('renderSubmit',phase);
  stats.update();
  performancePanel.sample(rawDt,player.controls.isLocked&&!document.hidden);
  diagnostics.finishFrame();

  previousTime = currentTime;
}

window.addEventListener('resize', () => {
  // Resize camera aspect ratio and renderer size to the new window size
  orbitCamera.aspect = window.innerWidth / window.innerHeight;
  orbitCamera.updateProjectionMatrix();
  player.camera.aspect = window.innerWidth / window.innerHeight;
  player.camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

const settingsPanel = setupUI(world, player, physics, scene);
const saves = new IndexedSaveManager(world, player, physics, scene, () => {
  underwaterVision.restore();
  animals.reset();
  settingsPanel.refresh();
  atmosphere.lastUpdate=-Infinity;
  atmosphere.precipitation.resetCover();
  const weather=atmosphere.update(saves.dayNight,player.position,0,false,performance.now());
  lighting.update(saves.dayNight,player.position,world.type,performance.now(),true,weather);
  fogAtmosphere.update(weather,player.position,0,true,atmosphere.precipitation.underRoof);
},new IndexedWorldStore());
settingsPanel.onChange(() => saves.markDirty());
setupMenu(player, saves);
saves.diagnostics=diagnostics;setupCaptureUI(diagnostics);
setupInventoryUI(player, saves);
setupStationUI(player,saves,world);
animals.onChange=()=>saves.markDirty();
animals.onSpotted=(type)=>saves.progress.spotSpecies(type);
player.onSleep=()=>{
  const slept=saves.dayNight.sleep();
  if(slept){
    saves.progress.increment('nightsSlept');saves.markDirty();
    atmosphere.lastUpdate=-Infinity;
    const weather=atmosphere.update(saves.dayNight,player.position,0,false,performance.now());
    lighting.update(saves.dayNight,player.position,world.type,performance.now(),true,weather);
    fogAtmosphere.update(weather,player.position,0,true,atmosphere.precipitation.underRoof);
  }
  return slept;
};
player.onFeedback = (key, error) => saves.showStatus(key,error);
let worldMapUI=null;
async function startGame(){
const initialized=await saves.run('initialize');
// A failed restore must not regenerate a half-applied saved world or start
// autosave on an invalid index. Keep the menu available for retry/export.
if(!initialized){
  console.error('World initialization failed; original stored data retained.');
  return;
}
setupPlaytimeUI(saves,player);
setupWorldProgressUI(saves,player);
worldMapUI=setupWorldMapUI(saves,player,world);
atmosphere.lastUpdate=-Infinity;
const initialWeather=atmosphere.update(saves.dayNight,player.position,0,false,performance.now());
lighting.update(saves.dayNight,player.position,world.type,performance.now(),true,initialWeather);
fogAtmosphere.update(initialWeather,player.position,0,true,atmosphere.precipitation.underRoof);
// Keep the world clock paused while navigating menus or the browser is hidden.
player.controls.addEventListener('lock',()=>{
  if (!document.hidden&&!contextLost) saves.playtime.start();
  const panel=document.getElementById('performance-panel');if(panel)panel.hidden=true;
});
player.controls.addEventListener('unlock',()=>{saves.playtime.pause();diagnostics.pause();});
document.addEventListener('visibilitychange',()=>{
  previousTime=performance.now();
  if (document.hidden) saves.playtime.pause();
  else if (player.controls.isLocked) saves.playtime.start();
});
// Save only the active world. Movement and look direction are included.
setInterval(() => {void saves.run('autosave');}, 15000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)void saves.run('autosave');});
window.addEventListener('pagehide',() => { saves.playtime.endSession(); void saves.run('autosave'); });
previousTime=performance.now();animate();
}
void startGame();
