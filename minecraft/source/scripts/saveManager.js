import {validateWaterHeat} from './waterThermal.js';
import {validateRegionalWater} from './regionalWaterBalance.js';
import {validateLavaTerrain} from './regionalLavaTerrain.js';
import {makeRegionProfile} from './worldRegions.js';
import {validateRegionalLava,validateLavaMemory} from './regionalLavaRuntime.js';
import { BASIN_SAVED_COLUMNS, BASIN_SAVED_NODES, BASIN_COLUMNS, BASIN_NODES, RIVER_FRONTIER_LIMIT } from './basinHydrology.js';
import { resources } from './blocks.js';
import {recoverBasinContinuity} from './basinContinuityRecovery.js';
import { migrateFogPreferences } from './fogAtmosphere.js';
import { t } from './i18n.js';
import { ITEM_CATALOG, createStartingInventory } from './inventory.js';
import { WORLD_TYPES, normalizeWorldType, applyWorldPreset } from './worldTypes.js';
import {validateRegionProfile,protectedRegionalBounds} from './worldRegions.js';
import { TERRAIN_V10, V10_HEIGHT, LEGACY_HEIGHT } from './terrainV10.js';
import { TERRAIN_HYBRID, HYBRID_BLEND_BLOCKS, collectProtectedChunks, validateHybrid } from './hybridTerrain.js';
import { TERRAIN_V11 } from './hydrology.js';
import { TERRAIN_V112 } from './hydrologyV112.js';
import { TERRAIN_HYBRID_V112, HYBRID_V112_SOURCES, validateHydrologyHybrid } from './hybridHydrology.js';
import { validateStations } from './stations.js';
import { PlaytimeTracker, validatePlaytime, emptyPlaytime } from './playtime.js';
import { DayNightClock, validateDayNight, freshDayNight } from './dayNight.js';
import { ProgressTracker, validateProgress, freshProgress } from './progress.js';
import { ExplorationTracker, validateExploration, freshExploration } from './exploration.js';
import { AchievementTracker, validateAchievements, freshAchievements } from './achievements.js';

const INDEX_KEY = 'minecraftjs_worlds_v2';
const SLOT_PREFIX = 'minecraftjs_slot_';
const PREVIOUS_KEY = 'minecraftjs_save_v1';
const OLD_PARAMS_KEY = 'minecraft_params';
const OLD_DATA_KEY = 'minecraft_data';
const SAVE_FORMAT = 'minecraftjs-save';
const SAVE_VERSION = 30;
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_EDITED_BLOCKS = 400000;
const BLOCK_KEY = /^(-?\d+),(-?\d+),(\d+),(\d+),(\d+)$/;
const INVENTORY_IDS = ITEM_CATALOG.map(item => item.id);
const SPAWN_GROUND_IDS = new Set([1,2,3,8,10,14,19]);
const SOIL_TYPES = new Set(['gravel','sand','dirt','clay','rock','impermeable']);
const WATER_TYPES = new Set(['river','lake','oasis']);

function validateHydrology(raw) {
  if (raw === undefined) return { version:2, cells:[] };
  if (!isObject(raw) || ![1,2].includes(raw.version) || !Array.isArray(raw.cells) || raw.cells.length > 8192) invalidFile();
  const seen = new Set();
  const cells=raw.cells.map(cell => {
    if (!Array.isArray(cell) || cell.length !== 6) invalidFile();
    const [x,z,water,ground,material,kind] = cell;
    if (!Number.isSafeInteger(x) || !Number.isSafeInteger(z) || Math.abs(x)>100000 || Math.abs(z)>100000 ||
        !validNumber(water,0,24) || !validNumber(ground,0,24) ||
        !SOIL_TYPES.has(material) || !WATER_TYPES.has(kind)) invalidFile();
    const key = `${x},${z}`;
    if (seen.has(key)) invalidFile();
    seen.add(key);
    return [x,z,water,ground,material,kind];
  });
  const flows = raw.flows === undefined ? [] : raw.flows;
  if (!Array.isArray(flows) || flows.length > 8192) invalidFile();
  const flowSeen = new Set();
  const checkedFlows = flows.map(flow => {
    if (!Array.isArray(flow) || flow.length !== 5) invalidFile();
    const [x,z,y,depth,kind] = flow;
    if (!Number.isSafeInteger(x) || !Number.isSafeInteger(z) || Math.abs(x)>100000 ||
        Math.abs(z)>100000 || !validNumber(y,-1,255) || !validNumber(depth,.125,1) ||
        !WATER_TYPES.has(kind)) invalidFile();
    const k = `${x},${z}`;
    if (flowSeen.has(k)) invalidFile();
    flowSeen.add(k);
    return [x,z,y,depth,kind];
  });
  const suppressed=raw.suppressed===undefined?[]:raw.suppressed;
  if(!Array.isArray(suppressed)||suppressed.length>8192)invalidFile();
  const checkedSuppressed=suppressed.map(cell=>{
    if(!Array.isArray(cell)||cell.length!==2||!cell.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=100000))invalidFile();
    return cell;
  });
  if(new Set(checkedSuppressed.map(c=>c.join(','))).size!==checkedSuppressed.length)invalidFile();
  const pressure=raw.pressure===undefined?[]:raw.pressure;
  if(!Array.isArray(pressure)||pressure.length>4096)invalidFile();
  const checkedPressure=pressure.map(cell=>{
    if(!Array.isArray(cell)||cell.length!==3||
      !Number.isSafeInteger(cell[0])||!Number.isSafeInteger(cell[1])||
      Math.abs(cell[0])>100000||Math.abs(cell[1])>100000||
      !validNumber(cell[2],Number.MIN_VALUE,12))invalidFile();
    return cell;
  });
  if(new Set(checkedPressure.map(c=>`${c[0]},${c[1]}`)).size!==checkedPressure.length)invalidFile();
  const pressureInlets=raw.pressureInlets===undefined?[]:raw.pressureInlets;
  if(!Array.isArray(pressureInlets)||pressureInlets.length>512)invalidFile();
  const checkedInlets=pressureInlets.map(inlet=>{
    if(!Array.isArray(inlet)||inlet.length!==5||
      !Number.isSafeInteger(inlet[0])||!Number.isSafeInteger(inlet[1])||
      Math.abs(inlet[0])>100000||Math.abs(inlet[1])>100000||
      !validNumber(inlet[2],0,8)||!validNumber(inlet[3],0,255)||
      !Array.isArray(inlet[4])||inlet[4].length>4||
      inlet[4].some(p=>!Array.isArray(p)||p.length!==2||
        p.some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)))invalidFile();
    return inlet;
  });
  if(new Set(checkedInlets.map(c=>`${c[0]},${c[1]}`)).size!==checkedInlets.length)invalidFile();
  const drains=raw.pressureDrains===undefined?[]:raw.pressureDrains;
  if(!Array.isArray(drains)||drains.length>512)invalidFile();
  const checkedDrains=drains.map(d=>{
    if(!Array.isArray(d)||d.length!==5||
      d.slice(0,4).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||
      !validNumber(d[4],0,8))invalidFile();
    return d;
  });
  if(new Set(checkedDrains.map(c=>`${c[0]},${c[1]}`)).size!==checkedDrains.length)invalidFile();
  let environment;
  if(raw.environment!==undefined){
    const source=raw.environment;
    if(!isObject(source)||!Array.isArray(source.water)||!Array.isArray(source.snow)||
      source.water.length>65536||source.snow.length>65536)invalidFile();
    const validateRecords=(records,snow)=>{
      const seen=new Set();
      return records.map(c=>{
        if(!Array.isArray(c)||!(snow?[4,6].includes(c.length):c.length===4)||
          c.slice(0,2).some(n=>!Number.isSafeInteger(n)||Math.abs(n)>100000)||
          !validNumber(c[2],0,255)||
          (snow?!Number.isInteger(c[2]):!Number.isInteger(c[2]*2))||
          !validNumber(c[3],0,snow?.18:255))invalidFile();
        if(snow&&c.length===6&&(!validNumber(c[4],0,c[3])||!validNumber(c[5],0,120)))invalidFile();
        const k=c.slice(0,snow?2:3).join(',');
        if(seen.has(k))invalidFile();seen.add(k);return [...c];
      });
    };
    environment={water:validateRecords(source.water,false),snow:validateRecords(source.snow,true)};
    // Optional temperature metadata: invalid entries never invalidate physical water or a world.
    if(source.waterHeat!==undefined){const rows=validateWaterHeat(source.waterHeat);if(rows.length)environment.waterHeat=rows;}
    if(source.ash!==undefined){if(!Array.isArray(source.ash)||source.ash.length>16384)invalidFile();environment.ash=validateRecords(source.ash,true);if(environment.ash.some(r=>r.length!==4))invalidFile();}
    if(source.aquifer!==undefined){
      if(!Array.isArray(source.aquifer)||source.aquifer.length>16384)invalidFile();const seen=new Set();
      environment.aquifer=source.aquifer.map(r=>{if(!Array.isArray(r)||r.length!==3||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||!validNumber(r[2],0,2))invalidFile();const k=r.slice(0,2).join(',');if(seen.has(k))invalidFile();seen.add(k);return [...r];});
    }
    if(source.soil!==undefined){
      if(!Array.isArray(source.soil)||source.soil.length>16384)invalidFile();
      const seen=new Set();environment.soil=source.soil.map(c=>{
        if(!Array.isArray(c)||c.length!==6||c.slice(0,2).some(n=>!Number.isSafeInteger(n)||Math.abs(n)>100000)||!Number.isInteger(c[2])||!validNumber(c[2],0,255)||!validNumber(c[3],0,1)||!validNumber(c[4],0,1)||!validNumber(c[5],0,240))invalidFile();
        const k=c.slice(0,2).join(',');if(seen.has(k))invalidFile();seen.add(k);return [...c];
      });
    }
  }
  let basins;
  if(raw.basins!==undefined){
    const b=raw.basins;
    if(!isObject(b)||!Array.isArray(b.columns)||b.columns.length>BASIN_SAVED_COLUMNS||
      !Array.isArray(b.displaced)||b.displaced.length>BASIN_SAVED_COLUMNS)invalidFile();
    const seenColumns=new Set();let count=0;
    const columns=b.columns.map(c=>{
      if(!Array.isArray(c)||c.length!==3||
        c.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||!Array.isArray(c[2]))invalidFile();
      const id=c.slice(0,2).join(',');if(seenColumns.has(id))invalidFile();seenColumns.add(id);
      const floors=new Set();
      const spans=c[2].map(n=>{
        if(!Array.isArray(n)||n.length!==3||!validNumber(n[0],0,255)||
          !Number.isInteger(n[0]*2)||!validNumber(n[1],0,255)||!(WATER_TYPES.has(n[2])||n[2]==='lava')||floors.has(n[0]))invalidFile();
        floors.add(n[0]);if(++count>BASIN_SAVED_NODES)invalidFile();return [...n];
      });
      return [c[0],c[1],spans];
    });
    const ids=new Set();
    const displaced=b.displaced.map(c=>{
      if(!Array.isArray(c)||c.length!==3||c.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||!validNumber(c[2],0,4194304))invalidFile();
      const id=c.slice(0,2).join(',');if(ids.has(id))invalidFile();ids.add(id);return [...c];
    });
    let focus;
    if(b.focus!==undefined){
      if(!Array.isArray(b.focus)||b.focus.length!==2||b.focus.some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000))invalidFile();
      focus=[...b.focus];
    }
    let continuity;
    if(b.continuity!==undefined){
      if(!Array.isArray(b.continuity)||b.continuity.length>BASIN_COLUMNS)invalidFile();
      // Continuity is derived topology, not stored liquid. Recover only this
      // cache; keep validated columns/displaced volumes strictly intact.
      continuity=recoverBasinContinuity(columns,b.continuity,BASIN_COLUMNS,BASIN_NODES);
    }
    let riverFrontier;
    if(b.riverFrontier!==undefined){
      if(!Array.isArray(b.riverFrontier)||b.riverFrontier.length>RIVER_FRONTIER_LIMIT)invalidFile();
      const seen=new Set();
      riverFrontier=b.riverFrontier.map(row=>{
        if(!Array.isArray(row)||row.length!==3||row.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||!validNumber(row[2],0,255))invalidFile();
        const key=row.slice(0,2).join(',');if(seen.has(key))invalidFile();seen.add(key);return [...row];
      });
    }
    let cooling;
    if(b.cooling!==undefined){
      if(!Array.isArray(b.cooling)||b.cooling.length>BASIN_SAVED_NODES)invalidFile();
      const allowed=new Set(columns.flatMap(([x,z,spans])=>spans.filter(n=>n[2]==='lava').map(n=>[x,z,n[0]].join(',')))),seen=new Set();
      cooling=b.cooling.map(row=>{
        if(!Array.isArray(row)||row.length!==4||!row.slice(0,3).every(Number.isFinite)||!validNumber(row[3],0,90))invalidFile();
        const key=row.slice(0,3).join(',');if(!allowed.has(key)||seen.has(key))invalidFile();seen.add(key);return [...row];
      });
    }
    basins={columns,displaced,...(focus?{focus}:{}),...(continuity?{continuity}:{}),...(riverFrontier?{riverFrontier}:{}),...(cooling?{cooling}:{})};
  }
  // Legacy v1 water volumes accumulated on camera approach and caused the
  // artificial flooding. Drop just those transient cells when opening an
  // older save; its player edits, terrain and exploration are preserved.
  return raw.version===1?{version:2,cells:[]}:
    {version:2,cells,...(raw.regionalLava===undefined?{}:{regionalLava:validateRegionalLava(raw.regionalLava,invalidFile)}),...validateLavaMemory(raw,invalidFile),...(raw.regionalWater===undefined?{}:{regionalWater:validateRegionalWater(raw.regionalWater,invalidFile)}),...(raw.regionalLavaTerrain===undefined?{}:{regionalLavaTerrain:validateLavaTerrain(raw.regionalLavaTerrain,invalidFile)}),...(basins?{basins}:{}),...(environment?{environment}:{}),...(raw.flows===undefined?{}:{flows:checkedFlows}),
      ...(raw.suppressed===undefined?{}:{suppressed:checkedSuppressed}),
      ...(raw.pressure===undefined?{}:{pressure:checkedPressure}),
      ...(raw.pressureInlets===undefined?{}:{pressureInlets:checkedInlets}),
      ...(raw.pressureDrains===undefined?{}:{pressureDrains:checkedDrains})};
}

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const validNumber = (v,min,max) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
const clone = value => JSON.parse(JSON.stringify(value));
const worldName = (name, fallback = 'Mundo') => String(name || '').trim().replace(/[\x00-\x1f]/g,'').slice(0,40) || fallback;

class SaveFileError extends Error {
  constructor(messageKey) { super(messageKey); this.messageKey = messageKey; }
}
function invalidFile() { throw new SaveFileError('invalidFile'); }
function storageErrorKey(error,fallback='saveError'){
  if(error?.name==='QuotaExceededError'||error?.name==='NS_ERROR_DOM_QUOTA_REACHED'||error?.code===22||error?.code===1014)return 'storageFull';
  if(error?.name==='SecurityError'||error?.name==='NotAllowedError')return 'storageUnavailable';
  return error?.messageKey||fallback;
}

function validateParamTree(defaultValue, incoming, key = '') {
  if (isObject(defaultValue)) {
    if (!isObject(incoming)) invalidFile();
    const result = {};
    for (const childKey of Object.keys(defaultValue)) {
      result[childKey] = validateParamTree(defaultValue[childKey],
        incoming[childKey] === undefined ? defaultValue[childKey] : incoming[childKey], `${key}.${childKey}`);
    }
    return result;
  }
  if (!validNumber(incoming, 0, 100000) || (key.endsWith('.scale') && incoming === 0)) invalidFile();
  return incoming;
}
function validateBlocks(blocks, terrainVersion = 1) {
  const maxY = [TERRAIN_V10,TERRAIN_HYBRID,TERRAIN_V11,TERRAIN_V112,TERRAIN_HYBRID_V112].includes(terrainVersion) ? V10_HEIGHT - 1 : LEGACY_HEIGHT - 1;
  if (!isObject(blocks)) invalidFile();
  const result = Object.create(null);
  const entries = Object.entries(blocks);
  if (entries.length > MAX_EDITED_BLOCKS) invalidFile();
  for (const [key, value] of entries) {
    const parts = BLOCK_KEY.exec(key);
    if (!parts || !Number.isInteger(value) || value < 0 || value > 62) invalidFile();
    const nums = parts.slice(1).map(Number);
    if (!nums.every(Number.isSafeInteger)) invalidFile();
    if (Math.abs(nums[0]) > 100000 || Math.abs(nums[1]) > 100000 ||
        nums[2] > 31 || nums[3] > maxY || nums[4] > 31) invalidFile();
    result[key] = value;
  }
  return result;
}
function validateVector(values, n, min, max) {
  if (!Array.isArray(values) || values.length !== n || !values.every(v => validNumber(v,min,max))) invalidFile();
  return [...values];
}
function validateSettings(value) {
  if (value === undefined) return {};
  if (!isObject(value)) invalidFile();
  const result = {};
  if (value.drawDistance !== undefined) {
    if (!Number.isInteger(value.drawDistance) || value.drawDistance < 0 || value.drawDistance > 5) invalidFile();
    result.drawDistance = value.drawDistance;
  }
  if (value.asyncLoading !== undefined) {
    if (typeof value.asyncLoading !== 'boolean') invalidFile();
    result.asyncLoading = value.asyncLoading;
  }
  if (value.weatherEnabled !== undefined) {
    if (typeof value.weatherEnabled !== 'boolean') invalidFile();
    result.weatherEnabled = value.weatherEnabled;
  }
  if (value.cloudStyle !== undefined) {
    if (!['fast','fancy','advanced'].includes(value.cloudStyle)) invalidFile();
    result.cloudStyle = value.cloudStyle;
  }
  for (const key of ['fogNear','fogFar','simulationRate']) {
    if (value[key] !== undefined) {
      if (!validNumber(value[key],.1,1000)) invalidFile();
      result[key] = value[key];
    }
  }
  if (value.resources !== undefined) {
    if (!Array.isArray(value.resources) || value.resources.length > resources.length) invalidFile();
    result.resources = value.resources.map(item => {
      if (!isObject(item) || !resources.some(r => r.id === item.id) ||
          !validNumber(item.scarcity,0,1) || !isObject(item.scale)) invalidFile();
      for (const dimension of ['x','y','z']) {
        if (!validNumber(item.scale[dimension],1,10000)) invalidFile();
      }
      return { id: item.id, scarcity: item.scarcity, scale: { ...item.scale } };
    });
  }
  return result;
}
function validateInventory(raw) {
  if (raw === undefined) return createStartingInventory('creative');
  if (!isObject(raw) || !['survival','creative'].includes(raw.mode)) invalidFile();
  const validateStack = stack => {
    if (stack === null) return null;
    if (!isObject(stack) || !INVENTORY_IDS.some(id => String(id) === String(stack.id)) ||
        !Number.isInteger(stack.count) || stack.count < 1 ||
        stack.count > (ITEM_CATALOG.find(item => String(item.id) === String(stack.id))?.maxStack || 64)) invalidFile();
    // Use the canonical type: string ids for objects and number ids for blocks.
    const item = ITEM_CATALOG.find(item => String(item.id) === String(stack.id));
    return { id: item.id, count: stack.count };
  };
  if (Array.isArray(raw.slots)) {
    if (raw.slots.length !== 36 || !Number.isInteger(raw.selectedSlot) || raw.selectedSlot < 0 || raw.selectedSlot > 8 ||
        ![2,3].includes(raw.craftSize) || !Array.isArray(raw.craftGrid) || raw.craftGrid.length !== 9) invalidFile();
    const slots = raw.slots.map(validateStack);
    const craftGrid = raw.craftGrid.map(validateStack);
    if(raw.craftSize === 2 && craftGrid.some((cell,i)=>cell && ![0,1,3,4].includes(i))) invalidFile();
    const reserve={};
    if(raw.reserve!==undefined){
      if(!isObject(raw.reserve)||Object.keys(raw.reserve).length>INVENTORY_IDS.length)invalidFile();
      for(const [id,n] of Object.entries(raw.reserve)){
        if(!INVENTORY_IDS.some(item=>String(item)===id)||!Number.isSafeInteger(n)||n<1||n>2000000)invalidFile();
        reserve[id]=n;
      }
    }
    return { mode: raw.mode, slots, selectedSlot: raw.selectedSlot, craftSize: raw.craftSize, craftGrid, reserve }; 
  }
  // Legacy v2 aggregate counts. Inventory.restore distributes them into stacks.
  if (!isObject(raw.items) || Object.keys(raw.items).length > INVENTORY_IDS.length) invalidFile();
  const items = {};
  for (const [id,amount] of Object.entries(raw.items)) {
    if (!/^\d+$/.test(id) || !INVENTORY_IDS.includes(Number(id)) || !Number.isInteger(amount) || amount < 1 || amount > 99999) invalidFile();
    items[id] = amount;
  }
  return { mode: raw.mode, items };
}
function validateRemovedAnimals(raw) {
  if(raw===undefined)return [];
  if(!Array.isArray(raw)||raw.length>30000)invalidFile();
  const seen=new Set();
  for(const id of raw){
    if(typeof id!=='string'||! /^-?\d+:-?\d+:[01]$/.test(id) || id.length>40)invalidFile();
    const [x,z]=id.split(':').map(Number);
    if(!Number.isSafeInteger(x)||!Number.isSafeInteger(z)||Math.abs(x)>100000||Math.abs(z)>100000||seen.has(id))invalidFile();
    seen.add(id);
  }
  return [...raw];
}
function assignNestedValues(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (isObject(value)) assignNestedValues(target[key], value);
    else target[key] = value;
  }
}
function newId() {
  return `w${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`;
}

export class SaveManager {
  constructor(world, player, physics, scene, onRestored = () => {}) {
    this.world = world;
    this.player = player;
    this.physics = physics;
    this.scene = scene;
    this.onRestored = onRestored;
    this.defaultParams = clone(world.params);
    this.statusTimer = null;
    this.index = null;
    this.onWorldsChange = () => {};
    this.dirty = false;
    this.lastPose = null;
    this.playtime = new PlaytimeTracker();
    this.dayNight = new DayNightClock();
    this.exploration = new ExplorationTracker(() => {this.markDirty();this.checkAchievements();});
    this.achievements = new AchievementTracker(() => this.markDirty(), key => this.showStatus('achievementEarned'));
    this.progress = new ProgressTracker(() => {this.markDirty();this.checkAchievements();});
    this.lastSavedPlaytimeMs = 0;
    world.dataStore.onChange = () => this.markDirty();
    if(world.hydrology)world.hydrology.onChange = () => this.markDirty();
    if (player.inventory) {
      player.inventory.onChange = () => this.markDirty();
      player.inventory.onCraft = (recipe) => this.progress.increment('itemsCrafted', recipe.count);
    }
    player.progress = this.progress;
  }

  // New v10 worlds begin just above their actual surface instead of falling
  // from the world ceiling. Legacy worlds keep their saved spawn unchanged.
  positionFreshSpawn(snapshot = null) {
    const world = this.world;
    if(![TERRAIN_V10,TERRAIN_V11,TERRAIN_V112,TERRAIN_HYBRID_V112].includes(world.terrainVersion) || typeof world.getBlockId!=='function')return;
    let surface=-1;
    for(let y=world.chunkSize.height-2;y>=0;y--){
      if(SPAWN_GROUND_IDS.has(world.getBlockId(32,y,32))){surface=y;break;}
    }
    if(surface<0)return;
    const ground=surface+.5+this.player.height+.001;
    const height=Math.min(world.chunkSize.height-.55,ground+10);
    const spawn=[32,height,32];
    const landing=[32,ground,32];
    this.player.position.fromArray(spawn);
    this.player.respawnPoint=[...landing];
    this.player.lastSafePosition=null;
    this.player.recentSafePositions=[];
    this.player.safePositionElapsed=0;
    this.progress.resetMovement(this.player.position);
    if(snapshot){snapshot.player.position=[...spawn];snapshot.player.respawnPoint=[...landing];delete snapshot.player.lastSafePosition;}
  }

  markDirty() { this.dirty = true; }
  checkAchievements(announce=true) {
    this.achievements.update(this.progress.data,this.exploration.data,announce);
  }

  showStatus(key, error = false) {
    this.lastStatusKey=key;this.lastStatusError=error;
    const node = document.getElementById('status');
    if (!node) return;
    node.textContent = t(key);
    node.classList.toggle('error', error);
    node.classList.add('visible');
    clearTimeout(this.statusTimer);
    this.statusTimer = setTimeout(() => node.classList.remove('visible'), 4500);
  }

  createSnapshot() {
    const { world, player, physics, scene } = this;
    return {
      format: SAVE_FORMAT, version: SAVE_VERSION, savedAt: new Date().toISOString(),
      playtime: this.playtime.snapshot(),
      dayNight: this.dayNight.snapshot(), progress: this.progress.snapshot(),
      exploration: this.exploration.snapshot(), achievements: this.achievements.snapshot(),
      world: { type: normalizeWorldType(world.type), terrainVersion:world.terrainVersion, hybrid:world.hybrid?clone(world.hybrid):undefined, regions:world.regions?clone(world.regions):undefined, params: clone(world.params), blocks: { ...world.dataStore.data },
        legacyIceEdits:[...(world.dataStore.legacyIceEdits??[])],
        hydrology: world.hydrology?.snapshot?.() || {version:2,cells:[]},
        stations: clone(world.stations||{}), removedAnimals:[...(world.removedAnimals||[])], landmarksEnabled:!!world.landmarksEnabled },
      player: {
        position: player.position.toArray(), quaternion: player.camera.quaternion.toArray(),
        respawnPoint: player.respawnPoint || [32,32,32], ...(Array.isArray(player.lastSafePosition)?{lastSafePosition:[...player.lastSafePosition]}:{}), mineMode: player.mineMode, 
        activeBlockId: player.activeBlockId, equippedToolId:player.equippedToolId || 'basic_pickaxe',
        rightObjectId:player.rightObjectId ?? 21, maxSpeed: player.maxSpeed, jumpSpeed: player.jumpSpeed,
        inventory: player.inventory?.snapshot() ?? { mode: 'creative', items: {} }
      },
      settings: {
        drawDistance: world.drawDistance, asyncLoading: world.asyncLoading, weatherEnabled:world.weatherEnabled, cloudStyle:world.cloudStyle,
        fogNear: scene.userData?.fogPreferences?.near ?? scene.fog.near, fogFar: scene.userData?.fogPreferences?.far ?? scene.fog.far, simulationRate: physics.simulationRate,
        resources: resources.map(r => ({ id: r.id, scarcity: r.scarcity, scale: { ...r.scale } }))
      }
    };
  }

  decode(raw) {
    if (!isObject(raw) || raw.format !== SAVE_FORMAT) invalidFile();
    if (![1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,SAVE_VERSION].includes(raw.version)) throw new SaveFileError('unsupportedVersion');
    if (!isObject(raw.world)) invalidFile();
    if (raw.world.landmarksEnabled !== undefined && typeof raw.world.landmarksEnabled !== 'boolean')invalidFile();
    const terrainVersion = raw.world.terrainVersion === undefined ? 1 : raw.world.terrainVersion;
    if (![1,TERRAIN_V10,TERRAIN_HYBRID,TERRAIN_V11,TERRAIN_V112,TERRAIN_HYBRID_V112].includes(terrainVersion) ||
      (raw.version < 10 && terrainVersion !== 1) ||
      (raw.version < 11 && terrainVersion === TERRAIN_HYBRID) ||
      (raw.version < 12 && terrainVersion === TERRAIN_V11) ||
      (raw.version < 13 && terrainVersion === TERRAIN_V112) ||
      (raw.version < 14 && terrainVersion === TERRAIN_HYBRID_V112)) invalidFile();
    const hybrid=terrainVersion===TERRAIN_HYBRID_V112
      ? validateHydrologyHybrid(raw.world.hybrid,terrainVersion,invalidFile)
      : validateHybrid(raw.world.hybrid,terrainVersion,invalidFile);
    const validatedBlocks=validateBlocks(raw.world.blocks,terrainVersion);
    const oldIceKeys=raw.world.legacyIceEdits===undefined
      ? Object.keys(validatedBlocks).filter(k=>validatedBlocks[k]===0)
      : raw.world.legacyIceEdits;
    if(!Array.isArray(oldIceKeys)||oldIceKeys.length>MAX_EDITED_BLOCKS||
      oldIceKeys.some(k=>typeof k!=='string'||!BLOCK_KEY.test(k)||validatedBlocks[k]!==0)||
      new Set(oldIceKeys).size!==oldIceKeys.length)invalidFile();
    const normalized = {
      world: { terrainVersion, hybrid, regions:validateRegionProfile(raw.world.regions,invalidFile), type: raw.world.type === undefined ? 'classic' : (WORLD_TYPES.includes(raw.world.type) ? raw.world.type : invalidFile()), params: validateParamTree(this.defaultParams, raw.world.params), blocks: validatedBlocks,
        legacyIceEdits:oldIceKeys,
        hydrology:validateHydrology(raw.world.hydrology),
        stations: validateStations(raw.world.stations,invalidFile), removedAnimals:validateRemovedAnimals(raw.world.removedAnimals),
        landmarksEnabled:raw.world.landmarksEnabled===true },
      settings: validateSettings(raw.settings),
      playtime: validatePlaytime(raw.playtime,invalidFile),
      dayNight: validateDayNight(raw.dayNight,invalidFile), progress: validateProgress(raw.progress,invalidFile),
      exploration:validateExploration(raw.exploration,invalidFile), achievements:validateAchievements(raw.achievements,invalidFile)
    };
    if (raw.player !== undefined) {
      const player = raw.player;
      if (!isObject(player)) invalidFile();
      const position = validateVector(player.position,3,-1000000,1000000);
      const quaternion = validateVector(player.quaternion,4,-1,1);
      const respawnPoint = player.respawnPoint === undefined ? [32,32,32] : validateVector(player.respawnPoint,3,-1000000,1000000);
      if (quaternion.every(v => v === 0)) invalidFile();
      if (!Number.isInteger(player.activeBlockId) ||
          ![0,...ITEM_CATALOG.filter(item=>Number.isInteger(item.id)&&item.blockId).map(item=>item.id)].includes(player.activeBlockId) ||
          !validNumber(player.maxSpeed,1,20) || !validNumber(player.jumpSpeed,1,10)) invalidFile();
      if(player.mineMode!==undefined && typeof player.mineMode!=='boolean') invalidFile();
      const equippedToolId = player.equippedToolId === undefined ? 'basic_pickaxe' : player.equippedToolId;
      const rightObjectId = player.rightObjectId === undefined ? 21 : player.rightObjectId;
      if(!['basic_pickaxe','wood_pickaxe','stone_pickaxe','iron_pickaxe','saw','sword','broom','spear'].includes(equippedToolId) ||
         ![18,21,22,23,24,25,26,null].includes(rightObjectId))invalidFile();
      // A recovery hint is optional metadata, never grounds to reject an entire world.
      const hint=player.lastSafePosition;
      const lastSafePosition=Array.isArray(hint)&&hint.length===3&&hint.every(v=>Number.isFinite(v)&&Math.abs(v)<=1000000)?[...hint]:null;
      normalized.player = { position, quaternion, respawnPoint, ...(lastSafePosition?{lastSafePosition}:{}), mineMode: player.mineMode===undefined ? player.activeBlockId===0 : player.mineMode, activeBlockId: player.activeBlockId, equippedToolId, rightObjectId,
        maxSpeed: player.maxSpeed, jumpSpeed: player.jumpSpeed, inventory: validateInventory(player.inventory) };
    }
    return normalized;
  }

  decodeLegacy(paramsJson, blocksJson) {
    let params, blocks;
    try { params = JSON.parse(paramsJson); blocks = JSON.parse(blocksJson); }
    catch { invalidFile(); }
    return { world: { type:'classic', params: validateParamTree(this.defaultParams,params), blocks: validateBlocks(blocks),stations:{},removedAnimals:[] }, settings: {}, playtime:emptyPlaytime(), dayNight:freshDayNight(), progress:freshProgress(), exploration:freshExploration(), achievements:freshAchievements() };
  }

  /** Prepare a save once, on load, with no button or confirmation. Only the
   * never-explored footprint switches to the newest hydrology generator. */
  upgradeSnapshot(raw,normalized,visible=[]) {
    const terrainVersion=normalized.world.terrainVersion;
    const existingHybrid=terrainVersion===TERRAIN_HYBRID_V112;
    if(existingHybrid&&normalized.world.hybrid.hydrographyVersion===3)return null;
    if(!existingHybrid&&!HYBRID_V112_SOURCES.includes(terrainVersion))return null;
    const player=normalized.player;
    const oldHybrid=normalized.world.hybrid;
    const frozen=new Set(collectProtectedChunks({
      explored:normalized.exploration.explored,
      blocks:normalized.world.blocks,stations:normalized.world.stations,
      markers:normalized.exploration.markers,
      player:player?.position??[32,32,32],spawn:player?.respawnPoint??[32,32,32],visible
    }));
    if(existingHybrid){
      // v11.3.5 worlds already have a frozen footprint. The player may have
      // explored many more chunks since that first migration: include them
      // all BEFORE changing the unvisited terrain's hydrology algorithm.
      for(const k of oldHybrid.protectedChunks)frozen.add(k);
    }
    if(terrainVersion===TERRAIN_HYBRID){
      for(const k of oldHybrid.legacyChunks)frozen.add(k);
    }
    if(frozen.size>25000)throw new SaveFileError('invalidFile');
    const upgraded=clone(raw);
    upgraded.version=SAVE_VERSION;
    upgraded.world.terrainVersion=TERRAIN_HYBRID_V112;
    const formerProtected=new Set(existingHybrid?oldHybrid.protectedChunks:[]);
    const newlyProtected=existingHybrid&&[1,2].includes(oldHybrid.hydrographyVersion)
      ?[...frozen].filter(k=>!formerProtected.has(k)).sort():[];
    upgraded.world.hybrid={
      ...(existingHybrid?oldHybrid:{sourceVersion:terrainVersion}),
      protectedChunks:[...frozen].sort(),blendBlocks:HYBRID_BLEND_BLOCKS,
      hydrographyVersion:3,
      ...(existingHybrid&&oldHybrid.hydrographyVersion===1
        ?{hydrographyV1Chunks:newlyProtected,
          hydrographyV1BaseChunks:[...oldHybrid.protectedChunks]}:{}),
      ...(existingHybrid&&oldHybrid.hydrographyVersion===2
        ?{hydrographyV2Chunks:newlyProtected,
          hydrographyV2BaseChunks:[...oldHybrid.protectedChunks]}:{}),
      ...(!existingHybrid&&oldHybrid?.legacyChunks?{legacyChunks:[...oldHybrid.legacyChunks]}:{})};
    // The old automatic solver is meaningful only for original visited land.
    // Spurious old water in unvisited chunks must not leak into new channels.
    const cells=normalized.world.hydrology.cells.filter(([x,z])=>
      frozen.has(`${Math.floor(x/32)},${Math.floor(z/32)}`));
    upgraded.world.hydrology={version:2,cells};
    // Canonical validation also protects malicious or corrupted imported files.
    this.decode(upgraded);
    return upgraded;
  }

  /** Persist the frozen footprint before generating any terrain with it. If
   * quota/storage fails, fall back to the original unmodified world. */
  prepareStoredSlot(id,raw) { return this.decode(raw); }

  apply(normalized) {
    const { world, player, physics, scene } = this;
    this.playtime.restore(normalized.playtime || emptyPlaytime());
    this.dayNight.restore(normalized.dayNight || freshDayNight());
    this.progress.restore(normalized.progress || freshProgress());
    this.exploration.restore(normalized.exploration || freshExploration());
    this.achievements.restore(normalized.achievements || freshAchievements());
    this.checkAchievements(false);
    this.lastSavedPlaytimeMs = this.playtime.total();
    assignNestedValues(world.params, normalized.world.params);
    world.type = normalized.world.type;
    world.regions = normalized.world.regions || null;
    world.terrainVersion = normalized.world.terrainVersion || 1;
    world.hybrid = normalized.world.hybrid || null;
    world.hybridProtectedSet = new Set(world.hybrid?.protectedChunks || world.hybrid?.legacyChunks || []);
    world.hybridV1Set = new Set(world.hybrid?.hydrographyV1Chunks || []);
    world.hybridV2Set = new Set(world.hybrid?.hydrographyV2Chunks || []);
    world.hybridLegacySet = new Set(world.hybrid?.legacyChunks || []);
    world.chunkSize.height = [TERRAIN_V10,TERRAIN_HYBRID,TERRAIN_V11,TERRAIN_V112,TERRAIN_HYBRID_V112].includes(world.terrainVersion) ? V10_HEIGHT : LEGACY_HEIGHT;
    world.dataStore.data = normalized.world.blocks;
    world.dataStore.legacyIceEdits = new Set(normalized.world.legacyIceEdits || []);
    world.hydrology?.restore(normalized.world.hydrology);
    world.stations = normalized.world.stations || {};
    world.removedAnimals = normalized.world.removedAnimals || [];
    world.landmarksEnabled = normalized.world.landmarksEnabled===true;
    world.weatherEnabled=normalized.settings.weatherEnabled ?? true;
    world.cloudStyle=normalized.settings.cloudStyle ?? 'advanced';
    for (const key of ['drawDistance','asyncLoading']) {
      if (normalized.settings[key] !== undefined) world[key] = normalized.settings[key];
    }
    if (scene.userData?.fogPreferences) {
      // The v10.1 defaults were always saved as 50/75, even when unchanged.
      // Migrate only that pair; retain other user-adjusted fog preferences.
      const preference=migrateFogPreferences(normalized.settings.fogNear,normalized.settings.fogFar);
      Object.assign(scene.userData.fogPreferences,preference); // keep GUI bindings
    } else {
      if (normalized.settings.fogNear !== undefined) scene.fog.near = normalized.settings.fogNear;
      if (normalized.settings.fogFar !== undefined) scene.fog.far = normalized.settings.fogFar;
    }
    if (normalized.settings.simulationRate !== undefined) physics.simulationRate = normalized.settings.simulationRate;
    if (normalized.settings.resources) {
      for (const value of normalized.settings.resources) {
        const resource = resources.find(r => r.id === value.id);
        resource.scarcity = value.scarcity;
        Object.assign(resource.scale, value.scale);
      }
    }
    if (normalized.player) {
      player.position.fromArray(normalized.player.position);
      player.respawnPoint = normalized.player.respawnPoint || [32,32,32];
      player.camera.quaternion.fromArray(normalized.player.quaternion).normalize();
      player.maxSpeed = normalized.player.maxSpeed;
      player.jumpSpeed = normalized.player.jumpSpeed;
      if (player.inventory) player.inventory.restore(normalized.player.inventory);
      player.mineMode=normalized.player.mineMode;
      player.equippedToolId=normalized.player.equippedToolId || 'basic_pickaxe';
      player.rightObjectId=normalized.player.rightObjectId ?? 21;
      player.refreshToolModel?.();
      if (normalized.player.inventory?.items && player.setSelectedBlock && normalized.player.activeBlockId)
        player.setSelectedBlock(normalized.player.activeBlockId);
      else if (player.syncSelectedSlot) player.syncSelectedSlot();
      else if (player.setSelectedBlock) player.setSelectedBlock(normalized.player.activeBlockId);
      else {
        player.activeBlockId = normalized.player.activeBlockId;
        player.tool.container.visible = player.activeBlockId === 0;
        document.querySelectorAll('.toolbar-icon').forEach(icon => {
          icon.classList.toggle('selected', icon.id === `toolbar-${player.activeBlockId}`);
        });
      }
    } else if (player.inventory) { player.inventory.restore(); player.respawnPoint=[32,32,32]; player.mineMode=true;player.equippedToolId='basic_pickaxe';player.rightObjectId=21;player.refreshToolModel?.(); }
    player.lastSafePosition=normalized.player?.lastSafePosition??null;
    player.recentSafePositions=[];
    player.safePositionElapsed=0;
    player.velocity.set(0,0,0);
    player.input.set(0,0,0);
    player.sprinting = false;
    player.onGround = false;
    player.selectedCoords = null;
    player.selectionHelper.visible = false;
    this.progress.resetMovement(player.position);
    world.generate(false,player.position);
    this.onRestored();
    this.dirty = false;
    this.rememberPose();
  }

  rememberPose() {
    this.lastPose = [...this.player.position.toArray(), ...this.player.camera.quaternion.toArray()];
  }
  poseChanged() {
    if (!this.lastPose) return true;
    const now = [...this.player.position.toArray(), ...this.player.camera.quaternion.toArray()];
    return now.some((value,index) => Math.abs(value - this.lastPose[index]) > .025);
  }

  slotKey(id) { return SLOT_PREFIX + id; }
  currentWorld() { return this.index?.worlds.find(w => w.id === this.index.activeId) || null; }
  listWorlds() { return this.index ? this.index.worlds.map(w => ({ ...w, active: w.id === this.index.activeId })) : []; }
  storageUsage(){
    // Approximate size of this game's stored JSON, not the browser quota.
    try{
      const keys=[INDEX_KEY,PREVIOUS_KEY,OLD_PARAMS_KEY,OLD_DATA_KEY,...(this.index?.worlds||[]).map(w=>this.slotKey(w.id))];
      return keys.reduce((sum,key)=>{const value=localStorage.getItem(key);return sum+(value===null?0:(key.length+value.length)*2);},0);
    }catch{return null;}
  }
  notifyWorlds() { this.onWorldsChange(this.listWorlds()); }

  writeIndex(index) {
    localStorage.setItem(INDEX_KEY, JSON.stringify(index));
    this.index = index;
    this.notifyWorlds();
  }

  addSlot(name, snapshot, makeActive = true) {
    if(this.index.worlds.length>=50)throw new SaveFileError('worldLimit');
    const id = newId();
    const metadata = { id, name: worldName(name, t('worldDefault')), createdAt: new Date().toISOString(),
      savedAt: snapshot.savedAt || new Date().toISOString(), seed: snapshot.world.params.seed, type: normalizeWorldType(snapshot.world.type), terrainVersion: snapshot.world.terrainVersion || 1 };
    const next = { version: 2, activeId: makeActive ? id : this.index.activeId,
      worlds: [...this.index.worlds, metadata] };
    localStorage.setItem(this.slotKey(id), JSON.stringify(snapshot));
    try { this.writeIndex(next); }
    catch (error) { localStorage.removeItem(this.slotKey(id)); throw error; }
    return metadata;
  }

  initialize() {
    if (this.index) return true;
    try {
      const stored = localStorage.getItem(INDEX_KEY);
      if (stored !== null) {
        const index = JSON.parse(stored);
        if (!isObject(index) || index.version !== 2 || !Array.isArray(index.worlds) ||
            !index.worlds.length || index.worlds.length > 50 ||
            !index.worlds.some(w => w.id === index.activeId) ||
            index.worlds.some(w => !isObject(w) || !/^w[a-z\d]{5,40}$/.test(w.id) || typeof w.name !== 'string')) invalidFile();
        const saved = localStorage.getItem(this.slotKey(index.activeId));
        if (saved === null || saved.length > MAX_FILE_BYTES) invalidFile();
        const normalized = this.prepareStoredSlot(index.activeId,JSON.parse(saved));
        this.index = index;
        this.apply(normalized);
        if(normalized.world.terrainVersion===TERRAIN_HYBRID_V112)
          this.updateTerrainMetadata(index.activeId,TERRAIN_HYBRID_V112);
        this.notifyWorlds();
        return true;
      }
      this.index = { version: 2, activeId: null, worlds: [] };
      let restoredSnapshot = null;
      const old = localStorage.getItem(PREVIOUS_KEY);
      if (old !== null) {
        if (old.length > MAX_FILE_BYTES) throw new SaveFileError('fileTooLarge');
        const raw = JSON.parse(old);
        const normalized = this.decode(raw);
        restoredSnapshot = clone(raw);
        this.apply(this.decode(restoredSnapshot));
      } else {
        const params = localStorage.getItem(OLD_PARAMS_KEY);
        const blocks = localStorage.getItem(OLD_DATA_KEY);
        if (params !== null && blocks !== null) {
          this.apply(this.decodeLegacy(params,blocks));
          const legacySnapshot=this.createSnapshot();
          restoredSnapshot=this.upgradeSnapshot(legacySnapshot,this.decode(legacySnapshot)) || legacySnapshot;
          this.apply(this.decode(restoredSnapshot));
        }
      }
      if(!restoredSnapshot){
        this.world.terrainVersion=TERRAIN_HYBRID_V112;
        this.world.hybrid={sourceVersion:TERRAIN_V112,
          protectedChunks:['1,1'],blendBlocks:HYBRID_BLEND_BLOCKS,hydrographyVersion:3};
        this.world.hybridProtectedSet=new Set(['1,1']);
        this.world.hybridV1Set=new Set();
        this.world.hybridV2Set=new Set();
        this.world.hybridLegacySet=new Set();
        this.world.chunkSize.height=V10_HEIGHT;
        this.player.position.fromArray([32,72,32]);
        this.player.respawnPoint=[32,72,32];
      }
      const snapshot = restoredSnapshot || this.createSnapshot();
      if (!restoredSnapshot) {
        snapshot.player.inventory = createStartingInventory('creative');
        snapshot.world.landmarksEnabled = true;
        this.world.landmarksEnabled = true;
        this.world.generate(false,this.player.position);
        this.positionFreshSpawn(snapshot);
      }
      this.addSlot(t('worldDefault'),snapshot);
      this.rememberPose();
      return true;
    } catch (error) {
      console.error('Cannot initialize worlds:',error);
      this.index = null; // Never overwrite unreadable legacy/index data.
      this.showStatus(storageErrorKey(error),true);
      return false;
    }
  }

  saveLocal(showMessage = true) {
    if (!this.index && !this.initialize()) return false;
    try {
      const snapshot = this.createSnapshot();
      const current = this.currentWorld();
      localStorage.setItem(this.slotKey(current.id),JSON.stringify(snapshot));
      // Slot is the authoritative save; a failed metadata update does not erase it.
      const updated = { ...this.index, worlds: this.index.worlds.map(w => w.id === current.id
        ? { ...w, savedAt: snapshot.savedAt, seed: snapshot.world.params.seed, type: normalizeWorldType(snapshot.world.type), terrainVersion: snapshot.world.terrainVersion || 1 } : w) };
      try { this.writeIndex(updated); } catch (err) { console.warn('Save metadata update failed',err); }
      this.dirty = false;
      this.lastSavedPlaytimeMs = snapshot.playtime.totalMs;
      this.rememberPose();
      this.lastSaveError=null;
      if (showMessage) this.showStatus('saved');
      return true;
    } catch (error) {
      console.error('Cannot save locally:',error);
      this.lastSaveError=storageErrorKey(error);
      if (showMessage) this.showStatus(this.lastSaveError,true);
      return false;
    }
  }

  updateTerrainMetadata(id,version) {
    if(!this.index)return;
    const next={...this.index,worlds:this.index.worlds.map(w=>w.id===id?{...w,terrainVersion:version}:w)};
    try{this.writeIndex(next);}catch(error){console.warn('World listing update postponed',error);}
  }

  autosave() {
    if (!this.index) return;
    if (this.dirty || this.poseChanged() || this.playtime.total() - this.lastSavedPlaytimeMs >= 1000) {
      if (!this.saveLocal(false)) this.showStatus('autosaveError',true);
    }
  }

  loadLocal() {
    if (!this.index && !this.initialize()) return false;
    try {
      const json = localStorage.getItem(this.slotKey(this.index.activeId));
      if (json === null) throw new SaveFileError('noSave');
      if (json.length > MAX_FILE_BYTES) throw new SaveFileError('fileTooLarge');
      if (!window.confirm(t('confirmLoad'))) return false;
      const normalized = this.prepareStoredSlot(this.index.activeId,JSON.parse(json));
      this.apply(normalized);
      this.updateTerrainMetadata(this.index.activeId,normalized.world.terrainVersion);
      this.showStatus('loaded');
      return true;
    } catch (error) {
      console.error('Cannot load:',error);
      this.showStatus(error.messageKey || 'invalidFile',true);
      return false;
    }
  }

  switchWorld(id) {
    if (!this.index || id === this.index.activeId) return false;
    const target = this.index.worlds.find(w => w.id === id);
    if (!target) return false;
    try {
      const json = localStorage.getItem(this.slotKey(id));
      if (!json) invalidFile();
      if (!this.saveLocal(false)) { this.showStatus('saveError',true); return false; }
      const normalized = this.prepareStoredSlot(id,JSON.parse(json));
      this.writeIndex({ ...this.index, activeId: id });
      this.apply(normalized);
      this.updateTerrainMetadata(id,normalized.world.terrainVersion);
      this.notifyWorlds();
      this.showStatus('worldLoaded');
      return true;
    } catch (error) {
      console.error('Cannot switch world:',error);
      this.showStatus(error.messageKey || 'invalidFile',true);
      return false;
    }
  }

  createWorld(name, seed, type = 'classic', mode = 'creative', starterKit = true, regions = null) {
    if (!this.index && !this.initialize()) return false;
    if(this.index.worlds.length>=50){this.showStatus('worldLimit',true);return false;}
    if (!['creative','survival'].includes(mode)) { this.showStatus('invalidFile',true); return false; }
    if (!WORLD_TYPES.includes(type)) { this.showStatus('invalidWorldType',true); return false; }
    if (!Number.isInteger(seed) || seed < 0 || seed > 10000) { this.showStatus('invalidSeed',true); return false; }
    if (!this.saveLocal(false)) { this.showStatus(this.lastSaveError||'saveError',true); return false; }
    try {
      const snapshot = this.createSnapshot();
      snapshot.world.params = clone(this.defaultParams);
      snapshot.world.params.seed = seed;
      snapshot.world.type = type;
      snapshot.world.regions = validateRegionProfile(regions,invalidFile);
      snapshot.world.terrainVersion = TERRAIN_HYBRID_V112;
      snapshot.world.hybrid={sourceVersion:TERRAIN_V112,
        protectedChunks:['1,1'],blendBlocks:HYBRID_BLEND_BLOCKS,hydrographyVersion:3};
      applyWorldPreset(snapshot.world.params,type);
      snapshot.settings.weatherEnabled = true;
      snapshot.world.blocks = {};
      snapshot.world.legacyIceEdits = [];
      snapshot.world.hydrology = {version:2,cells:[]};
      snapshot.world.stations = {};
      snapshot.world.removedAnimals = [];
      snapshot.world.landmarksEnabled = true;
      snapshot.player.position = [32,72,32];
      snapshot.player.respawnPoint = [32,72,32];
      delete snapshot.player.lastSafePosition;
      snapshot.player.quaternion = [0,0,0,1];
      snapshot.player.activeBlockId = 0;
      snapshot.player.mineMode = true;
      snapshot.player.equippedToolId=mode==='survival'&&starterKit?'wood_pickaxe':'basic_pickaxe';
      snapshot.player.rightObjectId=21;
      snapshot.player.inventory = createStartingInventory(mode,starterKit);
      snapshot.playtime = emptyPlaytime(); // Each newly created world starts at zero.
      snapshot.dayNight = freshDayNight();
      snapshot.progress = freshProgress();
      snapshot.exploration = freshExploration();
      snapshot.achievements = freshAchievements();
      snapshot.savedAt = new Date().toISOString();
      // Validate before touching the persistent index; addSlot rolls back its own failed index write.
      const normalized=this.decode(snapshot);
      this.addSlot(name,snapshot);
      this.apply(normalized);
      this.positionFreshSpawn();
      if(!this.saveLocal(false)){this.showStatus('worldCreatedSaveWarning',true);return true;}
      this.showStatus('worldCreated');
      return true;
    } catch (error) {
      console.error('Cannot create world:',error);
      this.showStatus(storageErrorKey(error,'worldCreateError'),true);
      return false;
    }
  }

  enableMixedGeneration() {
    if(!this.index || this.world.terrainVersion!==1)return false;
    if(!this.saveLocal(false)) {this.showStatus('saveError',true);return false;}
    const current=this.currentWorld();
    const savedBefore=localStorage.getItem(this.slotKey(current.id));
    try {
      const old=this.createSnapshot();
      const legacyChunks=collectProtectedChunks({
        explored:this.exploration.data.explored,
        blocks:old.world.blocks,stations:old.world.stations,
        markers:this.exploration.data.markers,
        player:old.player.position,spawn:old.player.respawnPoint,
        visible:[...this.world.chunkIndex.keys()]
      });
      old.version=SAVE_VERSION;
      old.world.terrainVersion=TERRAIN_HYBRID;
      old.world.hybrid={legacyChunks,blendBlocks:HYBRID_BLEND_BLOCKS};
      const valid=this.decode(old);
      // Persist the frozen protection list before exposing the new terrain.
      localStorage.setItem(this.slotKey(current.id),JSON.stringify(old));
      this.apply(valid);
      try {this.writeIndex({...this.index,worlds:this.index.worlds.map(w=>w.id===current.id?
        {...w,terrainVersion:TERRAIN_HYBRID,savedAt:old.savedAt}:w)});}catch(error){console.warn('Hybrid metadata update failed',error);}
      this.showStatus('hybridEnabled');
      return true;
    } catch(error) {
      // If the conversion was rejected, retain the original local save.
      if(this.world.terrainVersion===1 && savedBefore!==null){
        try{localStorage.setItem(this.slotKey(current.id),savedBefore);}catch{}
      }
      console.error('Cannot enable mixed terrain',error);
      this.showStatus('saveError',true);
      return false;
    }
  }

  enableLandmarks() {
    if(!this.index || this.world.landmarksEnabled)return false;
    // Explicit opt-in on legacy worlds: their original terrain stays unchanged
    // until the user elects to add deterministic structures.
    this.world.landmarksEnabled=true;
    this.world.generate(false,this.player.position);
    this.markDirty();
    this.showStatus('mapPlacesEnabled');
    return true;
  }

  renameWorld(id,name) {
    if (!this.index || !this.index.worlds.some(w => w.id === id)) return false;
    try {
      this.writeIndex({ ...this.index, worlds: this.index.worlds.map(w => w.id === id
        ? { ...w, name: worldName(name,w.name) } : w) });
      return true;
    } catch { this.showStatus('saveError',true); return false; }
  }

  duplicateWorld(id) {
    if (!this.index || !this.index.worlds.some(w => w.id === id)) return false;
    if (id === this.index.activeId && !this.saveLocal(false)) { this.showStatus('saveError',true); return false; }
    try {
      const source = this.index.worlds.find(w => w.id === id);
      const snapshot = JSON.parse(localStorage.getItem(this.slotKey(id)));
      this.decode(snapshot);
      const copy = clone(snapshot);
      copy.savedAt = new Date().toISOString();
      copy.playtime = emptyPlaytime(); // Duplicate the construction, not the other world's time log.
      copy.dayNight = freshDayNight();
      copy.progress = freshProgress();
      copy.exploration = freshExploration();
      copy.achievements = freshAchievements();
      this.addSlot(`${source.name} (${t('copy')})`,copy,false);
      this.showStatus('worldDuplicated');
      return true;
    } catch (error) { console.error(error); this.showStatus('saveError',true); return false; }
  }

  deleteWorld(id) {
    if (!this.index || this.index.worlds.length < 2 || !this.index.worlds.some(w => w.id === id)) return false;
    try {
      const nextActive = this.index.activeId === id
        ? this.index.worlds.find(w => w.id !== id).id : this.index.activeId;
      const normalized = nextActive !== this.index.activeId
        ? this.prepareStoredSlot(nextActive,JSON.parse(localStorage.getItem(this.slotKey(nextActive)))) : null;
      this.writeIndex({ ...this.index, activeId: nextActive,
        worlds: this.index.worlds.filter(w => w.id !== id) });
      localStorage.removeItem(this.slotKey(id));
      if (normalized) this.apply(normalized);
      this.notifyWorlds();
      this.showStatus('worldDeleted');
      return true;
    } catch (error) { console.error(error); this.showStatus('saveError',true); return false; }
  }

  exportFile(id=this.index?.activeId) {
    try {
      const metadata=this.index?.worlds.find(w=>w.id===id);
      const snapshot=id&&id!==this.index?.activeId?JSON.parse(localStorage.getItem(this.slotKey(id))):this.createSnapshot();
      if(!snapshot)throw new SaveFileError('noSave');
      snapshot.name = metadata?.name || this.currentWorld()?.name || t('worldDefault');
      const blob = new Blob([JSON.stringify(snapshot)],{type:'application/json;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const cleanName = snapshot.name.replace(/[^a-z0-9-_áéíóúüñ ]/gi,'').trim().replace(/\s+/g,'-') || 'world';
      link.download = `${cleanName}-${new Date().toISOString().slice(0,10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url),1500);
      this.showStatus('exported');
    } catch (error) { console.error(error); this.showStatus('exportError',true); }
  }

  async importFile(file) {
    if (!file) return false;
    if (file.size > MAX_FILE_BYTES) { this.showStatus('fileTooLarge',true); return false; }
    try {
      const raw = JSON.parse(await file.text());
      const normalized = this.decode(raw);
      if (!this.index && !this.initialize()) return false;
      if (!this.saveLocal(false)) { this.showStatus('saveError',true); return false; }
      const name = worldName(raw.name, file.name?.replace(/\.json$/i,'') || t('worldDefault'));
      const snapshot = clone(raw);
      // Canonicalize old saves to the new schema (inventory + newly supported block types).
      snapshot.format = SAVE_FORMAT;
      snapshot.version = SAVE_VERSION;
      snapshot.world.type = normalized.world.type;
      const prepared=this.decode(snapshot);
      snapshot.world.terrainVersion = prepared.world.terrainVersion;
      if(prepared.world.hybrid)snapshot.world.hybrid=prepared.world.hybrid;
      else delete snapshot.world.hybrid;
      if (normalized.player) snapshot.player.inventory = normalized.player.inventory;
      snapshot.playtime = normalized.playtime;
      snapshot.dayNight = normalized.dayNight;
      snapshot.progress = normalized.progress;
      snapshot.exploration = normalized.exploration;
      snapshot.achievements = normalized.achievements;
      snapshot.world.landmarksEnabled = normalized.world.landmarksEnabled;
      this.addSlot(name,snapshot);
      this.apply(prepared);
      this.showStatus('imported');
      return true;
    } catch (error) {
      console.error('Cannot import:',error);
      this.showStatus(error.messageKey || 'importError',true);
      return false;
    }
  }
}

// Browser storage manager: persistent writes are awaited; existing legacy API remains available for compatibility tests.
export class IndexedSaveManager extends SaveManager {
  constructor(world,player,physics,scene,onRestored,store){super(world,player,physics,scene,onRestored);this.store=store;this.sizes=new Map();this.changeSerial=0;this.busy=false;this.lastSaveFailure=null;this.lastSaveSuccess=null;this.onSaveHealthChange=()=>{};this.lastAutosaveWarning=0;}
  markDirty(){super.markDirty();this.changeSerial=(this.changeSerial||0)+1;}
  storageUsage(){return this.index?[...this.sizes.values()].reduce((a,b)=>a+b,0):null;}
  notifyWorlds(){try{super.notifyWorlds();}catch(error){console.warn('World list display failed',error);}}
  notifySaveHealth(){try{this.onSaveHealthChange();}catch(error){console.warn('Save status display failed',error);}}
  saveFailure(error,stage){
    const key=storageErrorKey(error,stage==='snapshot'?'saveSnapshotError':stage==='index'?'saveIndexError':'saveWriteError');
    this.lastSaveError=key;
    this.lastSaveFailure={key,stage,name:String(error?.name||'Error'),message:String(error?.message||error).slice(0,300),at:new Date().toISOString()};
    console.error('Minecraft save failed',this.lastSaveFailure,error);this.notifySaveHealth();return key;
  }
  async run(operation,...args){
    // An emergency export never needs a database write lock or a fresh index.
    if(operation==='exportFile'&&(!args[0]||args[0]===this.index?.activeId))return this.exportFile(...args);
    if(this.busy){if(operation!=='autosave')this.showStatus('storageBusy',true);return false;}
    this.busy=true;
    const execute=async()=>{
      if(operation!=='initialize'&&this.index){
        const disk=await this.store.getItem(INDEX_KEY);
        if(disk!==JSON.stringify(this.index)){this.saveFailure(Object.assign(new Error('Saved index changed; export before reloading'),{messageKey:'storageOtherTab'}),'index');this.showStatus('storageOtherTab',true);return false;}
      }
      if(['loadLocal','switchWorld','createWorld','deleteWorld','importFile','enableMixedGeneration','expandRegionalWorld','enableRegionalRelief','enableRegionalGeology','enableRegionalCaves','enableRegionalVolcanoes','evolveWorld','restoreEvolution'].includes(operation)&&this.player.controls?.isLocked)this.player.controls.unlock();
      return this[operation](...args);
    };
    try{const locks=globalThis.navigator?.locks;return await (locks?locks.request('minecraftjs-world-write',execute):execute());}
    catch(error){const key=this.saveFailure(error,'index');if(operation!=='autosave'||Date.now()-this.lastAutosaveWarning>=60000){this.lastAutosaveWarning=Date.now();this.showStatus(key,true);}return false;}finally{this.busy=false;}
  }
  async prepareStoredSlot(id,raw) { return this.decode(raw); }

  async writeIndex(index) {
    await this.store.setItem(INDEX_KEY, JSON.stringify(index));
    this.index = index;
    this.notifyWorlds();
  }

  async addSlot(name, snapshot, makeActive = true) {
    if(this.index.worlds.length>=50)throw new SaveFileError('worldLimit');
    const id = newId();
    const metadata = { id, name: worldName(name, t('worldDefault')), createdAt: new Date().toISOString(),
      savedAt: snapshot.savedAt || new Date().toISOString(), seed: snapshot.world.params.seed, type: normalizeWorldType(snapshot.world.type), terrainVersion: snapshot.world.terrainVersion || 1 };
    const next = { version: 2, activeId: makeActive ? id : this.index.activeId,
      worlds: [...this.index.worlds, metadata] };
    const serialized=JSON.stringify(snapshot);
    await this.store.commit([[this.slotKey(id),serialized],[INDEX_KEY,JSON.stringify(next)]]);
    this.index=next;this.sizes.set(id,serialized.length*2);this.notifyWorlds();
    return metadata;
  }

  // Only decode failures are recoverable here. Storage and renderer
  // failures must still surface and must never trigger automatic writes.
  async readStartupSlot(id){
    const raw=await this.store.getItem(this.slotKey(id));
    try{
      if(typeof raw!=='string'||raw.length>MAX_FILE_BYTES)invalidFile();
      return await this.prepareStoredSlot(id,JSON.parse(raw));
    }catch(error){
      if(!(error instanceof SaveFileError)&&!(error instanceof SyntaxError))throw error;
      console.warn('Stored world could not be decoded; original retained:',id,error.message);
      return null;
    }
  }

  async initialize() {
    if (this.index) return true;
    try {
      await this.store.open();
      await this.store.migrateLegacy(raw=>this.decode(raw),raw=>{const index=JSON.parse(raw);if(!isObject(index)||index.version!==2||!Array.isArray(index.worlds)||!index.worlds.length||index.worlds.length>50||!index.worlds.some(w=>w.id===index.activeId)||index.worlds.some(w=>!isObject(w)||!/^w[a-z\d]{5,40}$/.test(w.id)||typeof w.name!=='string')||new Set(index.worlds.map(w=>w.id)).size!==index.worlds.length)invalidFile();return index;});
      const stored = await this.store.getItem(INDEX_KEY);
      if (stored !== null) {
        const index = JSON.parse(stored);
        if (!isObject(index) || index.version !== 2 || !Array.isArray(index.worlds) ||
            !index.worlds.length || index.worlds.length > 50 ||
            !index.worlds.some(w => w.id === index.activeId) ||
            index.worlds.some(w => !isObject(w) || !/^w[a-z\d]{5,40}$/.test(w.id) || typeof w.name !== 'string')) invalidFile();
        // A bad active slot must not disable every healthy saved world.
        // Leave the raw slots byte-for-byte unchanged, including invalid ones.
        let id=index.activeId,normalized=await this.readStartupSlot(id);
        const recovering=!normalized;
        if(!normalized)for(const w of index.worlds){
          if(w.id===id)continue;
          normalized=await this.readStartupSlot(w.id);
          if(normalized){id=w.id;break;}
        }
        this.sizes=await this.store.sizes(index.worlds.map(w=>w.id));
        if(normalized){
          this.apply(normalized);
          if(recovering)await this.writeIndex({...index,activeId:id});
          else this.index=index;
          this.lastSaveSuccess=this.currentWorld()?.savedAt||null;this.notifySaveHealth();
          if(normalized.world.terrainVersion===TERRAIN_HYBRID_V112)
            await this.updateTerrainMetadata(id,TERRAIN_HYBRID_V112);
          this.notifyWorlds();
          if(recovering)this.showStatus('worldRecoveredOther',true);
          return true;
        }
        // All slots unreadable: add a separate fresh recovery slot, if space
        // permits. Do not delete, normalize, or save over the original slots.
        if(index.worlds.length>=50)throw new SaveFileError('worldLimit');
        this.index=index;
      }else this.index = { version: 2, activeId: null, worlds: [] };
      const recovering=this.index.worlds.length>0;
      let restoredSnapshot = null;
      const old = recovering?null:await this.store.getItem(PREVIOUS_KEY);
      if (old !== null) {
        if (old.length > MAX_FILE_BYTES) throw new SaveFileError('fileTooLarge');
        const raw = JSON.parse(old);
        const normalized = this.decode(raw);
        restoredSnapshot = clone(raw);
        this.apply(this.decode(restoredSnapshot));
      } else if(!recovering) {
        const params = await this.store.getItem(OLD_PARAMS_KEY);
        const blocks = await this.store.getItem(OLD_DATA_KEY);
        if (params !== null && blocks !== null) {
          this.apply(this.decodeLegacy(params,blocks));
          const legacySnapshot=this.createSnapshot();
          restoredSnapshot=this.upgradeSnapshot(legacySnapshot,this.decode(legacySnapshot)) || legacySnapshot;
          this.apply(this.decode(restoredSnapshot));
        }
      }
      if(!restoredSnapshot){
        this.world.terrainVersion=TERRAIN_HYBRID_V112;
        this.world.hybrid={sourceVersion:TERRAIN_V112,
          protectedChunks:['1,1'],blendBlocks:HYBRID_BLEND_BLOCKS,hydrographyVersion:3};
        this.world.hybridProtectedSet=new Set(['1,1']);
        this.world.hybridV1Set=new Set();
        this.world.hybridV2Set=new Set();
        this.world.hybridLegacySet=new Set();
        this.world.chunkSize.height=V10_HEIGHT;
        this.player.position.fromArray([32,72,32]);
        this.player.respawnPoint=[32,72,32];
      }
      const snapshot = restoredSnapshot || this.createSnapshot();
      if (!restoredSnapshot) {
        snapshot.player.inventory = createStartingInventory('creative');
        snapshot.world.landmarksEnabled = true;
        this.world.landmarksEnabled = true;
        this.world.generate(false,this.player.position);
        this.positionFreshSpawn(snapshot);
      }
      await this.addSlot(t(recovering?'worldRecoveryName':'worldDefault'),snapshot);
      this.rememberPose();
      if(recovering)this.showStatus('worldRecoveredFresh',true);
      return true;
    } catch (error) {
      console.error('Cannot initialize worlds:',error);
      this.index = null; // Never overwrite unreadable legacy/index data.
      this.showStatus(this.saveFailure(error,'index'),true);
      return false;
    }
  }

  async saveLocal(showMessage = true) {
    if (!this.index && !await this.initialize()) return false;
    let stage='snapshot';
    let trace=this.diagnostics?.begin();
    try {
      const snapshot = this.createSnapshot();
      const current = this.currentWorld();
      if(trace)this.diagnostics.end('saveSnapshot',trace);trace=this.diagnostics?.begin();
      const serialized=JSON.stringify(snapshot);
      if(trace)this.diagnostics.end('saveSerialize',trace,{characters:serialized.length});trace=this.diagnostics?.begin();
      if(!current)throw new SaveFileError('noSave');
      stage='write';
      const updated = { ...this.index, worlds: this.index.worlds.map(w => w.id === current.id
        ? { ...w, savedAt: snapshot.savedAt, seed: snapshot.world.params.seed, type: normalizeWorldType(snapshot.world.type), terrainVersion: snapshot.world.terrainVersion || 1 } : w) };
      const change=this.changeSerial,pose=[...snapshot.player.position,...snapshot.player.quaternion];
      await this.store.commit([[this.slotKey(current.id),serialized],[INDEX_KEY,JSON.stringify(updated)]]);
      if(trace)this.diagnostics.end('saveCommitElapsed',trace);trace=null;
      this.index=updated;this.sizes.set(current.id,serialized.length*2);
      this.dirty=this.changeSerial!==change;
      this.lastSavedPlaytimeMs = snapshot.playtime.totalMs;
      this.lastPose=pose;
      this.lastSaveError=null;this.lastSaveFailure=null;this.lastSaveSuccess=snapshot.savedAt;this.lastAutosaveWarning=0;
      this.notifySaveHealth();this.notifyWorlds();
      if (showMessage) this.showStatus('saved');
      return true;
    } catch (error) {
      if(trace)this.diagnostics.end('saveFailedElapsed',trace,{stage,errorName:String(error?.name||'Error')});
      this.saveFailure(error,stage);
      if (showMessage) this.showStatus(this.lastSaveError,true);
      return false;
    }
  }

  async updateTerrainMetadata(id,version) {
    if(!this.index)return;
    const next={...this.index,worlds:this.index.worlds.map(w=>w.id===id?{...w,terrainVersion:version}:w)};
    try{await this.writeIndex(next);}catch(error){console.warn('World listing update postponed',error);}
  }

  async autosave() {
    if (!this.index) return;
    if (this.dirty || this.poseChanged() || this.playtime.total() - this.lastSavedPlaytimeMs >= 1000) {
      if (!await this.saveLocal(false)&&Date.now()-this.lastAutosaveWarning>=60000){this.lastAutosaveWarning=Date.now();this.showStatus(this.lastSaveError||'autosaveError',true);}
    }
  }

  async loadLocal() {
    if (!this.index && !await this.initialize()) return false;
    try {
      const json = await this.store.getItem(this.slotKey(this.index.activeId));
      if (json === null) throw new SaveFileError('noSave');
      if (json.length > MAX_FILE_BYTES) throw new SaveFileError('fileTooLarge');
      if (!window.confirm(t('confirmLoad'))) return false;
      const normalized = await this.prepareStoredSlot(this.index.activeId,JSON.parse(json));
      this.apply(normalized);
      await this.updateTerrainMetadata(this.index.activeId,normalized.world.terrainVersion);
      this.showStatus('loaded');
      return true;
    } catch (error) {
      console.error('Cannot load:',error);
      this.showStatus(storageErrorKey(error,'invalidFile'),true);
      return false;
    }
  }

  async switchWorld(id) {
    if (!this.index || id === this.index.activeId) return false;
    const target = this.index.worlds.find(w => w.id === id);
    if (!target) return false;
    try {
      const json = await this.store.getItem(this.slotKey(id));
      if (!json) invalidFile();
      if (!await this.saveLocal(false)) { this.showStatus(this.lastSaveError||'saveError',true); return false; }
      const normalized = await this.prepareStoredSlot(id,JSON.parse(json));
      const previous=this.index.activeId;
      try{this.apply(normalized);await this.writeIndex({...this.index,activeId:id});}
      catch(error){const old=await this.store.getItem(this.slotKey(previous));if(old)this.apply(this.decode(JSON.parse(old)));throw error;}
      await this.updateTerrainMetadata(id,normalized.world.terrainVersion);
      this.notifyWorlds();
      this.showStatus('worldLoaded');
      return true;
    } catch (error) {
      console.error('Cannot switch world:',error);
      this.showStatus(storageErrorKey(error,'invalidFile'),true);
      return false;
    }
  }

  async createWorld(name, seed, type = 'classic', mode = 'creative', starterKit = true, regions = null) {
    if (!this.index && !await this.initialize()) return false;
    if(this.index.worlds.length>=50){this.showStatus('worldLimit',true);return false;}
    if (!['creative','survival'].includes(mode)) { this.showStatus('invalidFile',true); return false; }
    if (!WORLD_TYPES.includes(type)) { this.showStatus('invalidWorldType',true); return false; }
    if (!Number.isInteger(seed) || seed < 0 || seed > 10000) { this.showStatus('invalidSeed',true); return false; }
    if (!await this.saveLocal(false)) { this.showStatus(this.lastSaveError||'saveError',true); return false; }
    try {
      const snapshot = this.createSnapshot();
      snapshot.world.params = clone(this.defaultParams);
      snapshot.world.params.seed = seed;
      snapshot.world.type = type;
      snapshot.world.regions = validateRegionProfile(regions,invalidFile);
      snapshot.world.terrainVersion = TERRAIN_HYBRID_V112;
      snapshot.world.hybrid={sourceVersion:TERRAIN_V112,
        protectedChunks:['1,1'],blendBlocks:HYBRID_BLEND_BLOCKS,hydrographyVersion:3};
      applyWorldPreset(snapshot.world.params,type);
      snapshot.settings.weatherEnabled = true;
      snapshot.world.blocks = {};
      snapshot.world.legacyIceEdits = [];
      snapshot.world.hydrology = {version:2,cells:[]};
      snapshot.world.stations = {};
      snapshot.world.removedAnimals = [];
      snapshot.world.landmarksEnabled = true;
      snapshot.player.position = [32,72,32];
      snapshot.player.respawnPoint = [32,72,32];
      delete snapshot.player.lastSafePosition;
      snapshot.player.quaternion = [0,0,0,1];
      snapshot.player.activeBlockId = 0;
      snapshot.player.mineMode = true;
      snapshot.player.equippedToolId=mode==='survival'&&starterKit?'wood_pickaxe':'basic_pickaxe';
      snapshot.player.rightObjectId=21;
      snapshot.player.inventory = createStartingInventory(mode,starterKit);
      snapshot.playtime = emptyPlaytime(); // Each newly created world starts at zero.
      snapshot.dayNight = freshDayNight();
      snapshot.progress = freshProgress();
      snapshot.exploration = freshExploration();
      snapshot.achievements = freshAchievements();
      snapshot.savedAt = new Date().toISOString();
      // Validate before touching the persistent index; addSlot rolls back its own failed index write.
      const normalized=this.decode(snapshot);
      const previous=this.index.activeId;
      const created=await this.addSlot(name,snapshot,false);
      try{this.apply(normalized);this.positionFreshSpawn();await this.writeIndex({...this.index,activeId:created.id});}
      catch(error){const old=await this.store.getItem(this.slotKey(previous));if(old)this.apply(this.decode(JSON.parse(old)));throw error;}
      if(!await this.saveLocal(false)){this.showStatus('worldCreatedSaveWarning',true);return true;}
      this.showStatus('worldCreated');
      return true;
    } catch (error) {
      console.error('Cannot create world:',error);
      this.showStatus(storageErrorKey(error,'worldCreateError'),true);
      return false;
    }
  }

  async enableMixedGeneration() {
    if(!this.index || this.world.terrainVersion!==1)return false;
    if(!await this.saveLocal(false)) {this.showStatus(this.lastSaveError||'saveError',true);return false;}
    const current=this.currentWorld();
    const savedBefore=await this.store.getItem(this.slotKey(current.id));
    try {
      const old=this.createSnapshot();
      const legacyChunks=collectProtectedChunks({
        explored:this.exploration.data.explored,
        blocks:old.world.blocks,stations:old.world.stations,
        markers:this.exploration.data.markers,
        player:old.player.position,spawn:old.player.respawnPoint,
        visible:[...this.world.chunkIndex.keys()]
      });
      old.version=SAVE_VERSION;
      old.world.terrainVersion=TERRAIN_HYBRID;
      old.world.hybrid={legacyChunks,blendBlocks:HYBRID_BLEND_BLOCKS};
      const valid=this.decode(old);
      // Persist the frozen protection list before exposing the new terrain.
      await this.store.setItem(this.slotKey(current.id),JSON.stringify(old));
      this.apply(valid);
      try {await this.writeIndex({...this.index,worlds:this.index.worlds.map(w=>w.id===current.id?
        {...w,terrainVersion:TERRAIN_HYBRID,savedAt:old.savedAt}:w)});}catch(error){console.warn('Hybrid metadata update failed',error);}
      this.showStatus('hybridEnabled');
      return true;
    } catch(error) {
      // If the conversion was rejected, retain the original local save.
      if(this.world.terrainVersion===1 && savedBefore!==null){
        try{await this.store.setItem(this.slotKey(current.id),savedBefore);}catch{}
      }
      console.error('Cannot enable mixed terrain',error);
      this.showStatus(this.lastSaveError||'saveError',true);
      return false;
    }
  }

  async inspectEvolution(id) {
    const metadata=this.index?.worlds.find(w=>w.id===id);if(!metadata)return null;
    const raw=id===this.index.activeId?this.createSnapshot():JSON.parse(await this.store.getItem(this.slotKey(id)));
    const normalized=this.decode(raw),r=normalized.world.regions;
    return {id,name:metadata.name,terrainVersion:normalized.world.terrainVersion,
      systems:{regions:r?.version??0,climate:r?.version??0,relief:r?.reliefVersion??0,geology:r?.geologyVersion??0,caves:r?.cavesVersion??0,volcanism:r?.volcanoVersion??0,hydrology:r?.hydrologyVersion??0,processes:r?.processVersion??0,watersheds:r?.watershedVersion??0},
      available:r?.watershedVersion!==1,backupId:metadata.evolutionBackupId??null};
  }

  async evolveWorld(id,{experimental=false}={}) {
    const metadata=this.index?.worlds.find(w=>w.id===id);if(!metadata)return false;
    if(this.index.worlds.length+(experimental?2:1)>50){this.showStatus('worldLimit',true);return false;}
    try{
      const before=id===this.index.activeId?this.createSnapshot():JSON.parse(await this.store.getItem(this.slotKey(id)));
      const normalized=this.decode(before);
      // A full-world experiment always has a distinct slot. It retains edits,
      // inventory, clocks and exploration, but deliberately regenerates nature.
      const next=clone(this.upgradeSnapshot(before,normalized)||before);
      next.world.hydrology=clone(before.world.hydrology||{version:2,cells:[]});
      const prior=normalized.world.regions;
      if(!experimental&&prior?.watershedVersion===1)return false;
      const base=prior||makeRegionProfile('all',normalized.world.params.seed);
      const bounds=protectedRegionalBounds(before,id===this.index.activeId?[...this.world.chunkIndex.keys()]:[]);
      const profile={...base,reliefVersion:1,geologyVersion:1,cavesVersion:1,volcanoVersion:1,hydrologyVersion:1,processVersion:3,watershedVersion:1};
      if(experimental){
        next.world.terrainVersion=TERRAIN_HYBRID_V112;
        next.world.hybrid={sourceVersion:TERRAIN_V112,protectedChunks:['1,1'],blendBlocks:HYBRID_BLEND_BLOCKS,hydrographyVersion:3};
        for(const k of ['protectedBounds','reliefProtectedBounds','geologyProtectedBounds','cavesProtectedBounds','volcanoProtectedBounds','evolutionBounds','previousProfile'])delete profile[k];
      }else{profile.evolutionBounds=bounds;profile.previousProfile=prior;}
      next.world.regions=validateRegionProfile(profile,invalidFile);
      next.savedAt=new Date().toISOString();next.version=SAVE_VERSION;
      const valid=this.decode(next);
      const backupId=newId(),targetId=experimental?newId():id;
      const backup={...metadata,id:backupId,name:worldName(metadata.name+' (copia antes de 15.6.5)',t('worldDefault')),createdAt:next.savedAt};
      delete backup.evolutionBackupId;
      const target={...metadata,id:targetId,name:experimental?worldName(metadata.name+' (experimental 15.6.5)',t('worldDefault')):metadata.name,
        savedAt:next.savedAt,terrainVersion:next.world.terrainVersion,evolutionBackupId:backupId};
      const index={...this.index,worlds:[...this.index.worlds.map(w=>w.id===id&&!experimental?target:w),backup,...(experimental?[target]:[])]};
      const previousIndex=this.index;
      const entries=[[this.slotKey(backupId),JSON.stringify(before)],[this.slotKey(targetId),JSON.stringify(next)],[INDEX_KEY,JSON.stringify(index)]];
      // One IndexedDB transaction: quota/abort leaves BOTH the original and
      // listing intact. No world is regenerated until the transaction commits.
      await this.store.commit(entries);
      this.index=index;for(const [k,v] of entries)if(k.startsWith(SLOT_PREFIX))this.sizes.set(k.slice(SLOT_PREFIX.length),v.length*2);
      if(!experimental&&id===index.activeId){
        try{this.apply(valid);}catch(error){
          await this.store.commit([[this.slotKey(id),JSON.stringify(before)],[INDEX_KEY,JSON.stringify(previousIndex)]],[this.slotKey(backupId)]);
          this.index=previousIndex;this.sizes.delete(backupId);this.apply(normalized);throw error;
        }
      }
      this.notifyWorlds();this.showStatus('saved');return targetId;
    }catch(error){console.error('World evolution failed',error);this.showStatus(storageErrorKey(error,'saveError'),true);return false;}
  }

  async restoreEvolution(id) {
    const metadata=this.index?.worlds.find(w=>w.id===id);
    if(!metadata?.evolutionBackupId)return false;
    const backup=this.index.worlds.find(w=>w.id===metadata.evolutionBackupId);if(!backup)return false;
    try{
      const raw=await this.store.getItem(this.slotKey(backup.id));if(!raw)invalidFile();
      const valid=this.decode(JSON.parse(raw));
      const current=id===this.index.activeId?JSON.stringify(this.createSnapshot()):await this.store.getItem(this.slotKey(id));
      const index={...this.index,worlds:this.index.worlds.map(w=>w.id===id?{...w,terrainVersion:valid.world.terrainVersion}:w)};
      // Swap backup and target, so restoration is itself reversible.
      await this.store.commit([[this.slotKey(id),raw],[this.slotKey(backup.id),current],[INDEX_KEY,JSON.stringify(index)]]);
      const previousIndex=this.index;
      this.index=index;this.sizes.set(id,raw.length*2);this.sizes.set(backup.id,current.length*2);
      if(id===index.activeId){
        try{this.apply(valid);}catch(error){
          await this.store.commit([[this.slotKey(id),current],[this.slotKey(backup.id),raw],[INDEX_KEY,JSON.stringify(previousIndex)]]);
          this.index=previousIndex;this.sizes.set(id,current.length*2);this.sizes.set(backup.id,raw.length*2);this.apply(this.decode(JSON.parse(current)));throw error;
        }
      }
      this.notifyWorlds();this.showStatus('loaded');return true;
    }catch(error){console.error(error);this.showStatus(storageErrorKey(error,'saveError'),true);return false;}
  }

  async enableRegionalVolcanoes() {
    const previous=this.world.regions;
    if(!this.index||!previous?.cavesVersion||previous.volcanoVersion||!previous.regions.some(r=>r.id==='volcanic')||this.world.type==='lava'||this.world.terrainVersion!==TERRAIN_HYBRID_V112)return false;
    if(this.index.worlds.length>=50){this.showStatus('worldLimit',true);return false;}
    if(!await this.saveLocal(false))return false;
    const current=this.currentWorld();
    if(!current)return false;
    try{
      const before=this.createSnapshot(),bounds=protectedRegionalBounds(before,[...this.world.chunkIndex.keys()]);
      const regions=validateRegionProfile({...previous,volcanoVersion:1,volcanoProtectedBounds:bounds},invalidFile);
      await this.addSlot(current.name+' (backup 15.5)',before,false);
      this.world.regions=regions;
      this.world.terrainEpoch=(this.world.terrainEpoch||0)+1;
      if(!await this.saveLocal(false)){this.world.regions=previous;this.world.terrainEpoch++;return false;}
      this.showStatus('saved');return true;
    }catch(error){this.world.regions=previous;this.showStatus('saveError',true);console.error(error);return false;}
  }

  async enableRegionalCaves() {
    const previous=this.world.regions;
    if(!this.index||!previous||!previous.reliefVersion||!previous.geologyVersion||previous.cavesVersion||this.world.type==='lava'||this.world.terrainVersion!==TERRAIN_HYBRID_V112)return false;
    if(this.index.worlds.length>=50){this.showStatus('worldLimit',true);return false;}
    if(!await this.saveLocal(false))return false;
    const current=this.currentWorld();
    if(!current)return false;
    try{
      const before=this.createSnapshot(),bounds=protectedRegionalBounds(before,[...this.world.chunkIndex.keys()]);
      const regions=validateRegionProfile({...previous,cavesVersion:1,cavesProtectedBounds:bounds},invalidFile);
      await this.addSlot(current.name+' (backup 15.4)',before,false);
      this.world.regions=regions;
      this.world.terrainEpoch=(this.world.terrainEpoch||0)+1;
      if(!await this.saveLocal(false)){this.world.regions=previous;this.world.terrainEpoch++;return false;}
      this.showStatus('saved');return true;
    }catch(error){this.world.regions=previous;this.showStatus('saveError',true);console.error(error);return false;}
  }

  async enableRegionalGeology() {
    const previous=this.world.regions;
    if(!this.index||!previous||!previous.reliefVersion||previous.geologyVersion||this.world.type==='lava'||this.world.terrainVersion!==TERRAIN_HYBRID_V112)return false;
    if(this.index.worlds.length>=50){this.showStatus('worldLimit',true);return false;}
    if(!await this.saveLocal(false))return false;
    const current=this.currentWorld();
    if(!current)return false;
    try{
      const before=this.createSnapshot(),bounds=protectedRegionalBounds(before,[...this.world.chunkIndex.keys()]);
      const regions=validateRegionProfile({...previous,geologyVersion:1,geologyProtectedBounds:bounds},invalidFile);
      await this.addSlot(current.name+' (backup 15.3)',before,false);
      this.world.regions=regions;
      this.world.terrainEpoch=(this.world.terrainEpoch||0)+1;
      if(!await this.saveLocal(false)){this.world.regions=previous;this.world.terrainEpoch++;return false;}
      this.showStatus('saved');return true;
    }catch(error){this.world.regions=previous;this.showStatus('saveError',true);console.error(error);return false;}
  }

  async enableRegionalRelief() {
    const previous=this.world.regions;
    if(!this.index||!previous||previous.reliefVersion||this.world.type==='lava'||this.world.terrainVersion!==TERRAIN_HYBRID_V112)return false;
    if(this.index.worlds.length>=50){this.showStatus('worldLimit',true);return false;}
    if(!await this.saveLocal(false))return false;
    const current=this.currentWorld();
    if(!current)return false;
    try{
      const before=this.createSnapshot(),bounds=protectedRegionalBounds(before,[...this.world.chunkIndex.keys()]);
      const regions=validateRegionProfile({...previous,reliefVersion:1,reliefProtectedBounds:bounds},invalidFile);
      await this.addSlot(current.name+' (backup 15.2)',before,false);
      this.world.regions=regions;
      this.world.terrainEpoch=(this.world.terrainEpoch||0)+1;
      if(!await this.saveLocal(false)){this.world.regions=previous;this.world.terrainEpoch++;return false;}
      this.showStatus('saved');return true;
    }catch(error){this.world.regions=previous;this.showStatus('saveError',true);console.error(error);return false;}
  }

  async expandRegionalWorld(profile) {
    if(!this.index||this.world.regions||this.world.terrainVersion!==TERRAIN_HYBRID_V112||this.world.type==='lava')return false;
    if(this.index.worlds.length>=50){this.showStatus('worldLimit',true);return false;}
    if(!await this.saveLocal(false))return false;
    const current=this.currentWorld();
    if(!current)return false;
    try{
      const before=this.createSnapshot();
      const regions=validateRegionProfile({...profile,reliefVersion:1,geologyVersion:1,cavesVersion:1,volcanoVersion:1,protectedBounds:protectedRegionalBounds(before,[...this.world.chunkIndex.keys()])},invalidFile);
      // The backup retains every field, including exploration and playtime.
      await this.addSlot(current.name+' (backup 15)',before,false);
      this.world.regions=regions;
      this.world.terrainEpoch=(this.world.terrainEpoch||0)+1;
      if(!await this.saveLocal(false)){this.world.regions=null;this.world.terrainEpoch++;return false;}
      this.showStatus('saved');return true;
    }catch(error){this.world.regions=null;this.showStatus('saveError',true);console.error(error);return false;}
  }

  async renameWorld(id,name) {
    if (!this.index || !this.index.worlds.some(w => w.id === id)) return false;
    try {
      await this.writeIndex({ ...this.index, worlds: this.index.worlds.map(w => w.id === id
        ? { ...w, name: worldName(name,w.name) } : w) });
      return true;
    } catch { this.showStatus(this.lastSaveError||'saveError',true); return false; }
  }

  async duplicateWorld(id) {
    if (!this.index || !this.index.worlds.some(w => w.id === id)) return false;
    if (id === this.index.activeId && !await this.saveLocal(false)) { this.showStatus(this.lastSaveError||'saveError',true); return false; }
    try {
      const source = this.index.worlds.find(w => w.id === id);
      const snapshot = JSON.parse(await this.store.getItem(this.slotKey(id)));
      this.decode(snapshot);
      const copy = clone(snapshot);
      copy.savedAt = new Date().toISOString();
      copy.playtime = emptyPlaytime(); // Duplicate the construction, not the other world's time log.
      copy.dayNight = freshDayNight();
      copy.progress = freshProgress();
      copy.exploration = freshExploration();
      copy.achievements = freshAchievements();
      await this.addSlot(`${source.name} (${t('copy')})`,copy,false);
      this.showStatus('worldDuplicated');
      return true;
    } catch (error) { console.error(error); this.showStatus(this.lastSaveError||'saveError',true); return false; }
  }

  async deleteWorld(id) {
    if (!this.index || this.index.worlds.length < 2 || !this.index.worlds.some(w => w.id === id)) return false;
    try {
      const nextActive = this.index.activeId === id
        ? this.index.worlds.find(w => w.id !== id).id : this.index.activeId;
      const normalized = nextActive !== this.index.activeId
        ? await this.prepareStoredSlot(nextActive,JSON.parse(await this.store.getItem(this.slotKey(nextActive)))) : null;
      const next={...this.index,activeId:nextActive,worlds:this.index.worlds.filter(w=>w.id!==id)};
      if(normalized){
        const previous=this.index.activeId;
        try{this.apply(normalized);await this.store.commit([[INDEX_KEY,JSON.stringify(next)]],[this.slotKey(id)]);}
        catch(error){const old=await this.store.getItem(this.slotKey(previous));if(old)this.apply(this.decode(JSON.parse(old)));throw error;}
      }else await this.store.commit([[INDEX_KEY,JSON.stringify(next)]],[this.slotKey(id)]);
      this.index=next;this.sizes.delete(id);
      this.notifyWorlds();
      this.showStatus('worldDeleted');
      return true;
    } catch (error) { console.error(error); this.showStatus(this.lastSaveError||'saveError',true); return false; }
  }

  async exportFile(id=this.index?.activeId) {
    try {
      const metadata=this.index?.worlds.find(w=>w.id===id);
      const snapshot=id&&id!==this.index?.activeId?JSON.parse(await this.store.getItem(this.slotKey(id))):this.createSnapshot();
      if(!snapshot)throw new SaveFileError('noSave');
      snapshot.name = metadata?.name || this.currentWorld()?.name || t('worldDefault');
      const blob = new Blob([JSON.stringify(snapshot)],{type:'application/json;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const cleanName = snapshot.name.replace(/[^a-z0-9-_áéíóúüñ ]/gi,'').trim().replace(/\s+/g,'-') || 'world';
      link.download = `${cleanName}-${new Date().toISOString().slice(0,10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url),1500);
      this.showStatus('exported');
    } catch (error) { console.error(error); this.showStatus('exportError',true); }
  }

  async importFile(file) {
    if (!file) return false;
    if (file.size > MAX_FILE_BYTES) { this.showStatus('fileTooLarge',true); return false; }
    try {
      const raw = JSON.parse(await file.text());
      const normalized = this.decode(raw);
      if (!this.index && !await this.initialize()) return false;
      if (!await this.saveLocal(false)) { this.showStatus(this.lastSaveError||'saveError',true); return false; }
      const name = worldName(raw.name, file.name?.replace(/\.json$/i,'') || t('worldDefault'));
      const snapshot = clone(raw);
      // Canonicalize old saves to the new schema (inventory + newly supported block types).
      snapshot.format = SAVE_FORMAT;
      snapshot.version = SAVE_VERSION;
      snapshot.world.type = normalized.world.type;
      const prepared=this.decode(snapshot);
      snapshot.world.terrainVersion = prepared.world.terrainVersion;
      if(prepared.world.hybrid)snapshot.world.hybrid=prepared.world.hybrid;
      else delete snapshot.world.hybrid;
      if (normalized.player) snapshot.player.inventory = normalized.player.inventory;
      snapshot.playtime = normalized.playtime;
      snapshot.dayNight = normalized.dayNight;
      snapshot.progress = normalized.progress;
      snapshot.exploration = normalized.exploration;
      snapshot.achievements = normalized.achievements;
      snapshot.world.landmarksEnabled = normalized.world.landmarksEnabled;
      const previous=this.index.activeId;
      const created=await this.addSlot(name,snapshot,false);
      try{this.apply(prepared);await this.writeIndex({...this.index,activeId:created.id});}
      catch(error){const old=await this.store.getItem(this.slotKey(previous));if(old)this.apply(this.decode(JSON.parse(old)));throw error;}
      this.showStatus('imported');
      return true;
    } catch (error) {
      console.error('Cannot import:',error);
      this.showStatus(storageErrorKey(error,'importError'),true);
      return false;
    }
  }
}
