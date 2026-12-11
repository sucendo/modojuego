// Calibrated gameplay thermal model (accelerated time, not geological CFD).
export const MAGMA_T=1200,SOLIDUS=700,SKIN_T=1000,EXTRACTION_T=100;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const lavaTemperature=c=>Number.isFinite(c.temperature)?c.temperature:clamp(MAGMA_T-20*(c.cool||0),0,MAGMA_T);
export const coolingIndex=t=>clamp((MAGMA_T-t)/20,0,60);
export const mobility=t=>t<=SOLIDUS?0:Math.pow(clamp((t-SOLIDUS)/(MAGMA_T-SOLIDUS),0,1),2);
export function mixTemperature(a,av,b,bv){return av+bv>0?clamp((a*av+b*bv)/(av+bv),0,MAGMA_T):MAGMA_T;}
export function thermalStep(t,dt,{volume=1,ambient=15,rain=0,wet=false,covered=false,hot=false,insulated=false}={}){
 if(hot&&!wet)return Math.min(MAGMA_T,t+40*dt);
 const exposure=(wet?100:20*(1+clamp(rain,0,1))*(covered?.5:1)*(insulated?.45:1));
 const gradient=wet?1:clamp((t-ambient)/1185,.05,1.3);
 return Math.max(Math.min(t,ambient),t-dt*exposure*gradient/Math.max(1,Math.sqrt(volume)));
}
export const thermalBand=t=>t>=1100?3:t>=950?2:t>=800?1:0;
export function skinThickness(top,volume){
 // Keep each skin within one voxel, avoiding two independent collision boxes.
 const y=Math.ceil(top-.5-1e-8),bottom=y-.5;
 return Math.max(0,Math.min(.16,top-bottom,volume*.15));
}

// Surface temperature is a gameplay approximation. Thin exposed films lose
// heat faster than the interior; the skin then has its own stored temperature.
export function surfaceTemperature(core,{covered=false,wet=false,rain=0}={}){
 return Math.max(0,core-(wet?400:covered?120:300+50*clamp(rain,0,1)));
}
export function skinThermalStep(t,core,dt,weather={}){
 const cooled=thermalStep(t,dt,{...weather,volume:.15,hot:false,insulated:false});
 return Number.isFinite(core)?clamp(cooled+(core-cooled)*Math.min(1,dt*.22),0,MAGMA_T):cooled;
}
export const extractable=t=>Number.isFinite(t)&&t<EXTRACTION_T;

// Approximate basal thermal layer: heat exchange with the substrate and
// overlying liquid, faster for a thin flow. No independent liquid volume.
export function basalThermalStep(base,core,floor,dt,volume,wet=false){
 const loss=(base-floor)*Math.min(.4,dt*(wet?.34:.12));
 const gain=(core-base)*Math.min(.5,dt*.13/Math.max(1,volume));
 return clamp(base+gain-loss,0,MAGMA_T);
}
export function rockThermalStep(temperature,ambient,dt,neighborHeat=0){
 const target=Math.max(ambient,neighborHeat);return clamp(temperature+(target-temperature)*Math.min(.25,dt*.045),0,MAGMA_T);
}

// Pure, quantized visual states; the original rock texture remains visible.
// No new block types, shader, mesh or persisted fields.
const ROCK_HEAT_TINTS=[[1,1,1],[1,.91,.85],[1,.76,.65],[1,.60,.42],[1,.46,.25],[1,.38,.16]];
export function rockHeatTint(t){
 return ROCK_HEAT_TINTS[t>=1000?5:t>=800?4:t>=550?3:t>=350?2:t>=100?1:0];
}

// Relative gameplay coefficients, not measured SI material constants.
// Capacity slows temperature change; conductivity controls face coupling.
// Only full mineral/soil voxels are enabled in this phase.
const terrainProfile=(conductivity,capacity,rock=false)=>Object.freeze({conductivity,capacity,rock});
const STONE=terrainProfile(1,1,true),ORE=terrainProfile(.95,1.15,true),SOIL=terrainProfile(.42,.85),BASALT=terrainProfile(1,1.15,true);
const TERRAIN_THERMAL=new Map([
 [1,SOIL],[2,SOIL],[3,STONE],[4,ORE],[5,ORE],
 [8,terrainProfile(.22,.7)],[16,terrainProfile(.7,1,true)],[19,BASALT],
 [27,terrainProfile(.9,1.25,true)],[29,ORE],[30,ORE],[31,ORE],
 [54,terrainProfile(.48,1.3)],[55,terrainProfile(.6,1.1)],[56,terrainProfile(.53,.85)],
 [57,terrainProfile(1.1,1,true)],[58,terrainProfile(.85,1.05,true)],
 [59,terrainProfile(.68,.95,true)],[60,terrainProfile(.5,1.3,true)],
 [61,terrainProfile(.9,1.45,true)],[62,ORE]
]);
export const terrainThermalMaterial=id=>TERRAIN_THERMAL.get(id)??null;
export function terrainFaceHeat(temperature,from,to){
 if(!from||!to||!Number.isFinite(temperature))return 0;
 return clamp(temperature,0,MAGMA_T)*Math.min(.9,.8*Math.min(from.conductivity,to.conductivity));
}
export function terrainThermalStep(temperature,ambient,dt,neighborHeat,material){
 const p=material??STONE;
 const target=Math.max(ambient,neighborHeat);
 const rate=(target>temperature?p.conductivity:1)/p.capacity;
 return rockThermalStep(temperature,ambient,dt*rate,neighborHeat);
}
