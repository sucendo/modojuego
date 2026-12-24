// 21.8.7.1: reproducible characterization of the existing regional motor.
// Nothing in this executable is imported by the game. Synthetic geometry
// supplies block queries; the actual production runtime supplies and moves
// the lava. A fixed budget clock removes CPU speed from the experiments.
import {pathToFileURL} from 'node:url';
import {RegionalLavaRuntime,validateRegionalLava,validateLavaMemory,LAVA_DEPTH,lavaTransfer} from '../scripts/regionalLavaRuntime.js';
import {validateLavaTerrain} from '../scripts/regionalLavaTerrain.js';
import {lavaTemperature,mobility,thermalBand,SOLIDUS} from '../scripts/lavaThermal.js';
import {volcanoSite} from '../scripts/regionalRelief.js';
import {regionalVolcanoAt} from '../scripts/regionalVolcanism.js';
import {makeRegionProfile} from '../scripts/worldRegions.js';
import {transitVolume} from '../scripts/magmaTransit.js';
import {WaterEnvironment} from '../scripts/waterEnvironment.js';
import {buildRegionalLavaSurface} from '../scripts/lavaSurfaceGeometry.js';

const seed=42,regions=makeRegionProfile('custom',seed,[{id:'volcanic',weight:100}]);
const rawSite=volcanoSite(-336,112,seed);
const site=regionalVolcanoAt(regions,seed,rawSite.x,rawSite.z);
if(site?.state!=='active')throw Error('audit needs a deterministic active site');
const X=Math.round(site.x),Z=Math.round(site.z),id=X+','+Z;
const position={x:X+10,y:40,z:Z+10};
const clockAt=seconds=>({day:Math.floor(seconds/1200)+1,timeMs:(seconds%1200)*1000});
const startAt=phase=>((phase-site.activity*3+1)%1)*9600;
const sum=(values,fn)=>[...values].reduce((n,v)=>n+fn(v),0);

function deterministic(fn){
 const descriptor=Object.getOwnPropertyDescriptor(performance,'now');
 Object.defineProperty(performance,'now',{value:()=>0,configurable:true});
 try{return fn();}finally{if(descriptor)Object.defineProperty(performance,'now',descriptor);else delete performance.now;}
}
function fixture(groundAt,blockAt,env={}){
 const chunks=new Map(),edits=new Map(),placed=new Map();
 for(let cz=Math.floor((Z-12)/32);cz<=Math.floor((Z+12)/32);cz++)
 for(let cx=Math.floor((X-12)/32);cx<=Math.floor((X+12)/32);cx++){
  const ground=new Float32Array(1024);
  for(let z=0;z<32;z++)for(let x=0;x<32;x++)ground[z*32+x]=groundAt(cx*32+x,cz*32+z)+.5;
  chunks.set(cx+','+cz,{loaded:true,position:{x:cx*32,z:cz*32},regionalLavaRuntimeOwned:true,hydrologyGround:ground,naturalWaterGround:ground.slice(),waterColumns:Array(1024).fill(null),magmaticInitialColumns:new Map(),regionalLavaColumns:new Map()});
 }
 function chunkAt(x,z){return chunks.get(Math.floor(x/32)+','+Math.floor(z/32));}
 const index=(c,x,z)=>(z-c.position.z)*32+x-c.position.x;
 let runtime;
 const world={type:'classic',regions,params:{seed},chunkSize:{width:32,height:80},hybridProtectedSet:new Set(),chunkIndex:chunks,
  getChunk:(cx,cz)=>chunks.get(cx+','+cz),
  getBlockId:(x,y,z)=>edits.get([x,y,z].join(','))??(blockAt?.(x,y,z)??(y<=groundAt(x,z)?19:0)),
  dataStore:{get:(cx,cz,lx,y,lz)=>edits.get([cx+lx,y,cz+lz].join(','))},
  addBlock(x,y,z,block){if(this.getBlockId(x,y,z)!==0)return false;const k=[x,y,z].join(',');edits.set(k,block);placed.set(k,block);const c=chunkAt(x,z),i=index(c,x,z);c.hydrologyGround[i]=Math.max(c.hydrologyGround[i],y+.5);runtime.onBlockEdit(x,y,z);return true;},
  removeBlock(x,y,z){if(!this.getBlockId(x,y,z))return false;edits.set([x,y,z].join(','),0);runtime.onBlockEdit(x,y,z);return true;},
  replaceBlock(x,y,z,block){edits.set([x,y,z].join(','),block);return true;}
 };
 const engine={world,onChange(){},environment:env};
 runtime=new RegionalLavaRuntime(engine);
 for(const k of chunks.keys())runtime.seededChunks.add(k);
 return {r:runtime,world,chunks,edits,placed,chunkAt,index,engine};
}
const phaseMass=r=>({
 liquid:sum(r.cells.values(),c=>lavaTemperature(c)>SOLIDUS?c.volume:0),
 coldCells:sum(r.cells.values(),c=>lavaTemperature(c)<=SOLIDUS?c.volume:0),
 skin:sum(r.skins.values(),s=>s.volume),
 transit:sum(r.transit.values(),transitVolume),
 pending:sum(r.sources.values(),s=>s.pending||0),
 reserve:sum(r.sources.values(),s=>s.remaining),
});
const cellsMass=r=>sum(r.cells.values(),c=>c.volume);
const maxTop=r=>Math.max(0,...[...r.cells.values()].map(c=>c.bottom+c.volume));
function measure(r,f){
 const mass=phaseMass(r);
 return {...mass,allMaterial:sum(Object.values(mass),v=>v)+f.placed.size,storedTotal:r.total(),accountedSolidified:r.ledger.solidified,formedVoxels:f.placed.size,ledgerError:r.balanceError(),deepGenerated:r.ledger.deepGenerated,supplied:r.ledger.supplied,cells:r.cells.size,maxTop:maxTop(r)};
}
function basin(lipHeight){
 // A one-column depression with exactly one exit at a known sill.
 // 1200 C ambient deliberately isolates geometry and capacity from freezing.
 const ground=(x,z)=>z===Z&&x===X?20:z===Z&&x>X&&x<=X+8?(x===X+1?lipHeight:20):36;
 const f=fixture(ground),{r}=f,c=f.chunkAt(X,Z);
 c.regionalLavaColumns.set(f.index(c,X,Z),{bottom:20.5,top:21.5,kind:'lava'});
 r.supply=(_,clock,dt)=>r.legacyCraterSupply(id,site,r.sources.get(id),position,(clock.day-1)*1200+clock.timeMs/1000,dt);
 const start=startAt(.84),samples=[];let delivered=0,maxError=0;
 for(let i=1;i<=360;i++){
  const elapsed=i*.5;r.update(.5,position,clockAt(start+elapsed),{temperature:1200});
  delivered+=r.sources.get(id)?.outflow??0;maxError=Math.max(maxError,Math.abs(r.balanceError()));
  if(i%60===0)samples.push({seconds:elapsed,delivered,visibleVolume:cellsMass(r)+sum(r.skins.values(),s=>s.volume),pending:r.sources.get(id)?.pending??0,centerTop:20.5+(r.cells.get(id+',20.5')?.volume??0),beyondSill:sum(r.cells.values(),c=>c.x>X?c.volume:0)});
 }
 const state=measure(r,f),s=r.sources.get(id);
 return {lipBottom:lipHeight+.5,elapsed:180,delivered,maxError,outletBlocked:s?.blocked??null,final:state,samples};
}
function connected(){
 const f=fixture(()=>30,(x,y,z)=>x===X&&z===Z?(y<=7||y===29||y===30?19:0):y<=30?19:0);
 const {r}=f,c=f.chunkAt(X,Z);
 c.magmaticInitialColumns.set(f.index(c,X,Z),{bottom:7.5,top:10.5,kind:'lava'});
 r.add(X,Z,7.5,5);r.ledger.initial+=5;
 const initial=r.total(),start=startAt(.795);let delivered=0,admitted=0,maxError=0,firstDelivery=null;
 const samples=[];let snapshotAt60=null;
 for(let i=1;i<=360;i++){
  const elapsed=i*.5;r.update(.5,position,clockAt(start+elapsed),{temperature:15});
  const s=r.sources.get(id);delivered+=s?.outflow??0;admitted+=s?.admitted??0;
  if(firstDelivery===null&&delivered>0)firstDelivery=elapsed;
  maxError=Math.max(maxError,Math.abs(r.balanceError()));
  if(i%60===0)samples.push({seconds:elapsed,delivered,admitted,surface:sum(r.cells.values(),c=>c.bottom>=28?c.volume:0),transit:phaseMass(r).transit,pressure:s?.pressure??0,deepGenerated:r.ledger.deepGenerated});
  if(i===120)snapshotAt60=roundTrip(r,f);
 }
 return {initial,firstDelivery,delivered,admitted,maxError,final:measure(r,f),surfaceVolume:sum(r.cells.values(),c=>c.bottom>=28?c.volume:0),samples,reload:snapshotAt60};
}
// Exercise the production runtime's validators/restore methods using the
// existing hydrology save layout. The lifetime ledger is not persisted.
function roundTrip(r,f){
 const raw=JSON.parse(JSON.stringify({
  regionalLava:r.snapshot(),regionalLavaSkins:r.skinSnapshot(),regionalLavaSkinTemperatures:r.skinTemperatureSnapshot(),regionalMagmaTransit:r.transitSnapshot(),
  regionalVolcanicCycles:r.cycleSnapshot(),regionalLavaRockHeat:r.rockHeatSnapshot(),regionalLavaBasalHeat:r.basalSnapshot(),regionalLavaSeeds:[...r.seededChunks],regionalLavaSources:[...r.sources].map(([k,s])=>[...k.split(',').map(Number),s.remaining,s.pending||0,s.lastTime??null,...(s.connected?[1]:[])]),regionalMagmaPorts:[...r.sources].filter(([,s])=>Number.isFinite(s.portBottom)).map(([k,s])=>[...k.split(',').map(Number),s.portBottom]),terrain:r.terrain.snapshot()
 }));
 const m=validateLavaMemory(raw),copy=new RegionalLavaRuntime(f.engine);
 copy.restore(validateRegionalLava(raw.regionalLava));copy.restoreSkins(m.regionalLavaSkins,m.regionalLavaSkinTemperatures);
 copy.restoreTransit(m.regionalMagmaTransit);copy.restoreCycles(m.regionalVolcanicCycles);copy.restoreThermal(m.regionalLavaRockHeat,m.regionalLavaBasalHeat);
 copy.terrain.restore(validateLavaTerrain(raw.terrain));copy.seededChunks=new Set(m.regionalLavaSeeds);
 for(const [x,z,remaining,pending,lastTime,connected] of m.regionalLavaSources){copy.sources.set(x+','+z,{remaining,pending,lastTime,connected:connected===1});copy.ledger.initial+=pending+(connected===1?remaining:0);}
 for(const [x,z,bottom] of m.regionalMagmaPorts??[]){const s=copy.sources.get(x+','+z);if(s?.connected)s.portBottom=bottom;}
 return {volumeBefore:r.total(),volumeAfter:copy.total(),ledgerError:copy.balanceError(),transitBefore:phaseMass(r).transit,transitAfter:phaseMass(copy).transit,solidifiedBefore:r.ledger.solidified,solidifiedAfter:copy.ledger.solidified};
}
function unsupportedSkin(){
 const f=fixture(()=>20),{r,world,edits}=f;
 r.supply=()=>{};edits.set([X+1,23,Z].join(','),19);
 r.add(X,Z,20.5,2.4,5,950);r.ledger.initial=2.4;
 const core=r.cells.get(id+',20.5');
 const formed=r.formSkin(core,r.column(X,Z,true,20.5));
 const before=measure(r,f),thickness=r.skins.get(id)?.volume??0;
 world.removeBlock(X+1,23,Z);
 return {formed,thickness,before,after:measure(r,f),sameCoreVolume:core.volume===before.liquid};
}
function solidification(){
 const f=fixture((x,z)=>x===X&&z===Z?20:36),{r}=f;
 r.supply=()=>{};r.add(X,Z,20.5,2.4,5,85);r.ledger.initial=2.4;
 for(let i=0;i<4;i++)r.update(.5,position,clockAt(i*.5),{temperature:15});
 return {...measure(r,f),placed:[...f.placed.values()],reload:roundTrip(r,f)};
}
function basalGrowth(){
 const f=fixture((x,z)=>x===X&&z===Z?20:36),{r}=f;
 r.supply=()=>{};r.add(X,Z,20.5,2,5,1100);r.ledger.initial=2;
 r.cells.get(id+',20.5').baseT=650;
 r.update(.5,position,clockAt(.5),{temperature:15});
 const upper=r.cells.get(id+',21.5');
 return {...measure(r,f),placed:[...f.placed.values()],upperVolume:upper?.volume??0,upperTemperature:upper?lavaTemperature(upper):null};
}
function coolingUnderLoad(count){
 // Separate small pools on a checkerboard of solid barriers. Same 10
 // simulated seconds, no interaction or inflow; only work-list size varies.
 const positions=[];
 for(let z=Z-10;z<=Z+12;z+=2)for(let x=X-10;x<=X+12;x+=2)positions.push([x,z]);
 const selected=positions.slice(0,count),open=new Set(selected.map(([x,z])=>x+','+z));
 const f=fixture((x,z)=>open.has(x+','+z)?20:36),{r}=f;
 r.supply=()=>{};for(const [x,z] of selected)r.add(x,z,20.5,.4,5,1200);
 r.ledger.initial=.4*selected.length;
 const temperatures=[];
 for(let i=0;i<20;i++)r.update(.5,position,clockAt(i*.5),{temperature:15});
 for(const c of r.cells.values())temperatures.push(lavaTemperature(c));
 return {cells:count,seconds:10,min:Math.min(...temperatures),max:Math.max(...temperatures),mean:sum(temperatures,v=>v)/temperatures.length,lastVisited:r.lastNearCells,ledgerError:r.balanceError()};
}

function waterQuench(){
 const f=fixture((x,z)=>x===X&&z===Z?20:36),{r,world}=f;
 const environment=new WaterEnvironment(world);f.engine.environment=environment;
 environment.columns.set(id,{cavities:[{x:X,z:Z,bottom:20.5,roof:24.5}]});
 environment.water.set(id+',20.5',1.5);environment.ledger.initial=1.5;
 r.supply=()=>{};r.add(X,Z,20.5,1.2,5,720);r.ledger.initial=1.2;
 r.update(.5,position,clockAt(.5),{temperature:15});
 return {...measure(r,f),waterBefore:1.5,waterRemaining:environment.water.get(id+',20.5'),waterVaporized:r.ledger.vaporized,waterLedgerError:environment.balanceError(),steam:r.steam.length,placed:[...f.placed.values()]};
}
function remoteCrossing(known){
 const f=fixture((x,z)=>z===Z&&(x===X||x===X+1)?20:36),{r}=f;
 r.supply=()=>{};r.column(X,Z);
 if(known)r.column(X+1,Z);
 r.add(X,Z,20.5,2);r.ledger.initial=2;
 f.chunkAt(X,Z).loaded=false;f.chunkAt(X+1,Z).loaded=false;
 let maxError=0;
 for(let i=0;i<20;i++){r.update(.5,position,clockAt(i*.5),{temperature:15});maxError=Math.max(maxError,Math.abs(r.balanceError()));}
 return {known,acrossBoundary:sum(r.cells.values(),c=>c.x===X+1?c.volume:0),maxError,remoteVisited:r.lastRemoteCells,final:measure(r,f),reload:roundTrip(r,f)};
}
function conflictedAdoption(){
 // An original generated pool is not yet runtime-owned. A saved conduit
 // intersects that pool. This intentionally creates a conflict, not a
 // claim that Samuland contains one. Compare original and admitted amounts.
 const f=fixture(()=>20),{r}=f,c=f.chunkAt(X,Z),chunkId=Math.floor(X/32)+','+Math.floor(Z/32);
 c.regionalLavaRuntimeOwned=false;r.seededChunks.delete(chunkId);
 c.regionalLavaColumns.set(f.index(c,X,Z),{bottom:20.5,top:22.5,kind:'lava'});
 r.restoreTransit([[X,Z,[X+1,22,Z],[[X,22,Z,.2,1200]]]]);
 const adopted=r.seedChunk(c,chunkId);
 const recordedPool=r.cells.get(id+',20.5')?.volume??0;
 return {initialPool:2,recordedPool,adopted,runtimeOwned:c.regionalLavaRuntimeOwned,transit:phaseMass(r).transit,ledgerError:r.balanceError()};
}

function visualAndMobility(){
 const temperatures=[1200,1100,950,800,701,700,85],b={bottom:20.5,volume:0,cap:5};
 const states=temperatures.map(t=>({temperature:t,mobility:mobility(t),transfer:lavaTransfer({bottom:20.5,volume:2,temperature:t},b,.5),band:thermalBand(t),crust:t<=SOLIDUS}));
 // Compare simulation publication and actual mesh attributes for a gravity fall.
 const f=fixture((x,z)=>x===X&&z===Z?25:x===X+1&&z===Z?20:36),{r}=f;
 r.supply=()=>{};r.add(X,Z,25.5,2,5,1200);r.ledger.initial=2;
 // Audit fixture edits open the receiving shaft above the bounded 5-m store.
 for(let i=0;i<2;i++)r.update(.5,position,clockAt(i*.5),{temperature:1200});
 const receiver=r.cells.get((X+1)+','+Z+',20.5');
 const chunk=f.chunkAt(X+1,Z),i=f.index(chunk,X+1,Z);const layers=chunk.dynamicRegionalLavaLayers??[];
 const published=layers.map(m=>m.get(i)).filter(Boolean);
 const mesh=buildRegionalLavaSurface(layers,32,(x,y,z)=>f.world.getBlockId(chunk.position.x+x,y,chunk.position.z+z),()=>null);
 return {states,fall:{receiverVolume:receiver?.volume??0,physicalTop:receiver?receiver.bottom+receiver.volume:null,publishedFallTop:published.find(c=>Number.isFinite(c.fallTop))?.fallTop??null,downwardVertices:mesh.motions.filter((v,i)=>i%3===2&&v===1).length,balanceError:r.balanceError()}};
}

export function runRegionalLavaAudit(){
 return deterministic(()=>({base:'93b29b3f61884762762a1cbe0ad71d8bcaf22c87',site:{x:X,z:Z,activity:site.activity},columnLimit:LAVA_DEPTH,openBasin:basin(22),highBasin:basin(25),connected:connected(),unsupportedSkin:unsupportedSkin(),solidification:solidification(),basalGrowth:basalGrowth(),waterQuench:waterQuench(),singleCooling:coolingUnderLoad(1),loadedCooling:coolingUnderLoad(144),knownRemote:remoteCrossing(true),unknownRemote:remoteCrossing(false),conflictedAdoption:conflictedAdoption(),visualAndMobility:visualAndMobility()}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(runRegionalLavaAudit(),null,2));
