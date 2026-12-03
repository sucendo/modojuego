// Regional schema v1: deterministic surface provinces, immutable after creation.
export const REGION_PRESETS=Object.freeze([["snowMountain","Alta montaña nevada","cold","alpine","granite","Tundra"],["tundra","Tundra","polar","plain","mixed","Tundra"],["taiga","Taiga","coldWet","hills","mixed","Tundra"],["dryMountain","Montaña árida","arid","mountain","sandstone","Desert"],["temperate","Bosque templado","temperateWet","hills","limestone","Temperate"],["prairie","Pradera","temperate","plain","sedimentary","Temperate"],["steppe","Estepa","continentalDry","plateau","sedimentary","Temperate"],["mediterranean","Bosque mediterráneo","mediterranean","hills","limestone","Temperate"],["desert","Desierto","hotArid","plain","sandstone","Desert"],["canyon","Cañones","arid","canyon","sandstone","Desert"],["savanna","Sabana","tropicalDry","plain","mixed","Temperate"],["jungle","Selva","tropicalWet","hills","mixed","Jungle"],["swamp","Pantano","temperateWet","lowland","clay","Temperate"],["islands","Archipiélago","temperate","islands","mixed","Temperate"],["volcanic","Región volcánica","variable","volcanic","volcanic","Volcanic"],["glacier","Glaciar","polar","alpine","granite","Tundra"]].map(([id,label,climate,relief,geology,biome])=>Object.freeze({id,label,climate,relief,geology,biome})));
const catalog=new Map(REGION_PRESETS.map(r=>[r.id,r]));
const bad=()=>{throw new Error('invalidRegionalProfile');};
const hash=(seed,x,z)=>{let n=Math.imul(x|0,73856093)^Math.imul(z|0,19349663)^Math.imul(seed|0,83492791);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;};
export const SAMULAND_REGIONS=Object.freeze([{id:'snowMountain',weight:60},{id:'volcanic',weight:20},{id:'temperate',weight:20}].map(Object.freeze));
export function validateRegionProfile(raw,invalid=bad,depth=0){
 if(depth>4)return invalid();
 if(raw==null)return null;
 if(typeof raw!=='object'||raw.version!==1||!['all','random','custom'].includes(raw.mode)||!Array.isArray(raw.regions)||!raw.regions.length||raw.regions.length>REGION_PRESETS.length)return invalid();
 const seen=new Set(),regions=[];let total=0;
 for(const r of raw.regions){if(!r||!catalog.has(r.id)||seen.has(r.id)||!Number.isInteger(r.weight)||r.weight<1||r.weight>100)return invalid();seen.add(r.id);total+=r.weight;regions.push({id:r.id,weight:r.weight});}
 if(total!==100)return invalid();
 let protectedBounds=null;
 if(raw.protectedBounds!=null){const b=raw.protectedBounds;if(!Array.isArray(b)||b.length!==4||!b.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=1000200)||b[0]>b[2]||b[1]>b[3])return invalid();protectedBounds=[...b];}
 if(raw.reliefVersion!==undefined&&raw.reliefVersion!==1)return invalid();
 let reliefProtectedBounds=null;
 if(raw.reliefProtectedBounds!=null){
  const b=raw.reliefProtectedBounds;
  if(raw.reliefVersion!==1||!Array.isArray(b)||b.length!==4||!b.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=1000200)||b[0]>b[2]||b[1]>b[3])return invalid();
  reliefProtectedBounds=[...b];
 }
 if(raw.geologyVersion!==undefined&&raw.geologyVersion!==1)return invalid();
 let geologyProtectedBounds=null;
 if(raw.geologyProtectedBounds!=null){
  const b=raw.geologyProtectedBounds;
  if(raw.geologyVersion!==1||!Array.isArray(b)||b.length!==4||!b.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=1000200)||b[0]>b[2]||b[1]>b[3])return invalid();
  geologyProtectedBounds=[...b];
 }
 if(raw.cavesVersion!==undefined&&(raw.cavesVersion!==1||raw.geologyVersion!==1||raw.reliefVersion!==1))return invalid();
 let cavesProtectedBounds=null;
 if(raw.cavesProtectedBounds!=null){
  const b=raw.cavesProtectedBounds;
  if(raw.cavesVersion!==1||!Array.isArray(b)||b.length!==4||!b.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=1000200)||b[0]>b[2]||b[1]>b[3])return invalid();
  cavesProtectedBounds=[...b];
 }
 if(raw.volcanoVersion!==undefined&&(raw.volcanoVersion!==1||raw.cavesVersion!==1))return invalid();
 let volcanoProtectedBounds=null;
 if(raw.volcanoProtectedBounds!=null){
  const b=raw.volcanoProtectedBounds;
  if(raw.volcanoVersion!==1||!Array.isArray(b)||b.length!==4||!b.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=1000200)||b[0]>b[2]||b[1]>b[3])return invalid();
  volcanoProtectedBounds=[...b];
 }
 if(raw.hydrologyVersion!==undefined&&(raw.hydrologyVersion!==1||raw.reliefVersion!==1))return invalid();
 let evolution={};
 if(raw.evolutionBounds!==undefined){
  const b=raw.evolutionBounds;
  if(!Array.isArray(b)||b.length!==4||!b.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=1000200)||b[0]>b[2]||b[1]>b[3]||!Object.hasOwn(raw,'previousProfile')||raw.previousProfile===undefined)return invalid();
  evolution={evolutionBounds:[...b],previousProfile:validateRegionProfile(raw.previousProfile,invalid,depth+1)};
 }else if(raw.previousProfile!==undefined)return invalid();
 if(raw.watershedVersion!==undefined&&(raw.watershedVersion!==1||raw.hydrologyVersion!==1))return invalid();
 if(raw.processVersion!==undefined&&(![2,3].includes(raw.processVersion)||raw.processVersion===3&&raw.watershedVersion!==1||raw.hydrologyVersion!==1||raw.volcanoVersion!==1))return invalid();
 return {...evolution,...(raw.watershedVersion===1?{watershedVersion:1}:{}),...(raw.processVersion?{processVersion:raw.processVersion}:{}),version:1,mode:raw.mode,regions,protectedBounds,...(raw.hydrologyVersion===1?{hydrologyVersion:1}:{}),...(raw.reliefVersion===1?{reliefVersion:1,reliefProtectedBounds}:{}),...(raw.geologyVersion===1?{geologyVersion:1,geologyProtectedBounds}:{}),...(raw.cavesVersion===1?{cavesVersion:1,cavesProtectedBounds}:{}),...(raw.volcanoVersion===1?{volcanoVersion:1,volcanoProtectedBounds}:{})};
}
export function makeRegionProfile(mode,seed,selected=SAMULAND_REGIONS){
 let regions;
 if(mode==='custom')regions=selected;
 else if(mode==='all'){const n=REGION_PRESETS.length;regions=REGION_PRESETS.map((r,i)=>({id:r.id,weight:Math.floor(100/n)+(i<100%n?1:0)}));}
 else if(mode==='random'){
  const count=3+Math.floor(hash(seed,7,9)*5);
  const picks=[...REGION_PRESETS].sort((a,b)=>hash(seed,REGION_PRESETS.indexOf(a),11)-hash(seed,REGION_PRESETS.indexOf(b),11)).slice(0,count);
  let remaining=100;regions=picks.map((r,i)=>{const left=count-i-1,weight=left?Math.max(1,Math.min(remaining-left,Math.floor(remaining/(left+1)*(.6+hash(seed,i,31)*.8)))):remaining;remaining-=weight;return {id:r.id,weight};});
 }else return bad();
 return validateRegionProfile({version:1,mode,regions,protectedBounds:null,reliefVersion:1,geologyVersion:1,cavesVersion:1,volcanoVersion:1});
}
// Bounding rectangle intentionally protects even unexplored holes, plus a
// four-chunk margin. Edits use block-origin coordinates, exploration uses
// chunk indices. Never reinterpret or rewrite the existing hybrid generator.
export function protectedRegionalBounds(snapshot,visible=[]){
 let minX=Infinity,minZ=Infinity,maxX=-Infinity,maxZ=-Infinity;
 const add=(x,z)=>{if(!Number.isFinite(x)||!Number.isFinite(z))return;minX=Math.min(minX,x);minZ=Math.min(minZ,z);maxX=Math.max(maxX,x);maxZ=Math.max(maxZ,z);};
 const chunk=k=>{const [x,z]=k.split(',').map(Number);add(x*32,z*32);add(x*32+31,z*32+31);};
 for(const k of [...(snapshot.exploration?.explored||[]),...visible])chunk(k);
 for(const k of Object.keys(snapshot.world.blocks||{})){const [x,z,lx,,lz]=k.split(',').map(Number);add(x+lx,z+lz);}
 for(const k of Object.keys(snapshot.world.stations||{})){const [x,,z]=k.split(',').map(Number);add(x,z);}
 for(const p of [snapshot.player?.position,snapshot.player?.respawnPoint])if(p)add(p[0],p[2]);
 for(const m of snapshot.exploration?.markers||[])add(m.x,m.z);
 for(const k of snapshot.exploration?.visitedPois||[]){const [,x,z]=k.split(':');chunk(x+','+z);}
 const h=snapshot.world.hydrology||{};
 for(const rows of [h.cells,h.flows,h.suppressed,h.pressure,h.pressureInlets,h.pressureDrains,h.environment?.water,h.environment?.snow,h.environment?.soil,h.environment?.ash,h.environment?.aquifer,h.regionalLava,h.regionalLavaTerrain,h.regionalLavaSources,h.basins?.columns,h.basins?.displaced,h.basins?.continuity,h.basins?.riverFrontier,h.basins?.cooling])for(const r of rows||[]){add(r[0],r[1]);}
 for(const r of h.pressureDrains||[])add(r[2],r[3]);
 if(h.basins?.focus)add(...h.basins.focus);
 if(!Number.isFinite(minX))add(32,32);
 return [Math.floor(minX/32)*32-128,Math.floor(minZ/32)*32-128,Math.floor(maxX/32)*32+159,Math.floor(maxZ/32)*32+159];
}
const smooth01=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
const REGIONAL_PERIOD=8192;
function regionalPosition(profile,seed,x,z){
 const b=profile.protectedBounds,rows=profile.regions;
 let start=0;if(b){const i=rows.findIndex(r=>r.id==='temperate');if(i>=0)start=i;}
 const origin=b?b[3]+97:0;
 const warp=190*Math.sin(x/260+seed*.013)+100*Math.sin(x/93+seed*.037);
 return {start,p:((z-origin+warp)%REGIONAL_PERIOD+REGIONAL_PERIOD)%REGIONAL_PERIOD};
}
export function regionAt(profile,seed,x,z){
 profile=naturalProfileAt(profile,x,z);
 if(!profile)return null;
 const b=profile.protectedBounds;
 if(b){
  const d=Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]);
  if(d<=0||d<96&&hash(seed,x,z)>=d/96)return null;
 }
 // Broad curved provinces, repeatable in both directions. Target fractions
 // apply to a full period, not the explored map. The southern expansion
 // starts with temperate when present. No mutable RNG or global cache.
 const rows=profile.regions,{start,p:position}=regionalPosition(profile,seed,x,z);
 const period=REGIONAL_PERIOD;
 let p=(position/period*100+(hash(seed,x,z)-.5)*96/period*100+100)%100;
 for(let j=0;j<rows.length;j++){const r=rows[(j+start)%rows.length];if(p<r.weight)return catalog.get(r.id);p-=r.weight;}
 return catalog.get(rows[start].id);
}
export function regionalBiome(profile,seed,x,z,legacy){return regionAt(profile,seed,x,z)?.biome??legacy;}

// Smooth compact kernel across the same province boundaries as regionAt.
// Tiny provinces and the periodic wrap retain normalized climate weights.
export function regionalClimateWeights(profile,seed,x,z){
 profile=naturalProfileAt(profile,x,z);
 if(!profile)return [{region:null,weight:1}];
 const b=profile.protectedBounds;
 const distance=b?Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]):96;
 if(distance<=0)return [{region:null,weight:1}];
 const regional=smooth01(distance/96),rows=profile.regions,{start,p}=regionalPosition(profile,seed,x,z),half=48;
 const weights=[];if(regional<1)weights.push({region:null,weight:1-regional});
 const cdf=d=>smooth01((d+half)/(2*half));
 let left=0;
 for(let j=0;j<rows.length;j++){
  const r=rows[(j+start)%rows.length],right=left+r.weight/100*REGIONAL_PERIOD;
  let w=0;
  for(const shift of [-REGIONAL_PERIOD,0,REGIONAL_PERIOD])w+=cdf(right+shift-p)-cdf(left+shift-p);
  if(w>1e-10)weights.push({region:catalog.get(r.id),weight:w*regional});
  left=right;
 }
 return weights;
}

// A frozen generation profile belongs to this world, including after export.
export function evolutionDistance(profile,x,z){
 const b=profile?.evolutionBounds;
 return b?Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]):Infinity;
}
export function naturalProfileAt(profile,x,z){
 while(profile?.evolutionBounds&&evolutionDistance(profile,x,z)<=0)profile=profile.previousProfile;
 return profile;
}
export function regionalProcessEnabled(profile,x,z){
 const selected=naturalProfileAt(profile,x,z);
 return selected?.hydrologyVersion===1&&(!selected.evolutionBounds||evolutionDistance(selected,x,z)>=96);
}
