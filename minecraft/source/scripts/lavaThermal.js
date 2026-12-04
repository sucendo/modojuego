// Calibrated gameplay thermal model (accelerated time, not geological CFD).
export const MAGMA_T=1200,SOLIDUS=700,SKIN_T=1000,EXTRACTION_T=100;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const lavaTemperature=c=>Number.isFinite(c.temperature)?c.temperature:clamp(MAGMA_T-20*(c.cool||0),0,MAGMA_T);
export const coolingIndex=t=>clamp((MAGMA_T-t)/20,0,60);
export const mobility=t=>t<=SOLIDUS?0:Math.pow(clamp((t-SOLIDUS)/(MAGMA_T-SOLIDUS),0,1),2);
export function mixTemperature(a,av,b,bv){return av+bv>0?(a*av+b*bv)/(av+bv):MAGMA_T;}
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

// Quantized reversible tints preserve the original pixel texture. These
// are gameplay visual bands, not material-specific melting temperatures.
export function rockHeatTint(t){
 if(t>=1000)return [1,.38,.16];
 if(t>=800)return [1,.46,.25];
 if(t>=550)return [1,.60,.42];
 if(t>=350)return [1,.76,.65];
 if(t>=100)return [1,.91,.85];
 return [1,1,1];
}
export function thermalSteamStrength(t,water){
 return clamp((t-100)/1000,0,1)*clamp(water*8,0,1);
}
