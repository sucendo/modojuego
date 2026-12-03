// Calibrated gameplay thermal model (accelerated time, not geological CFD).
export const MAGMA_T=1200,SOLIDUS=700,SKIN_T=1000;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const lavaTemperature=c=>Number.isFinite(c.temperature)?c.temperature:clamp(MAGMA_T-20*(c.cool||0),0,MAGMA_T);
export const coolingIndex=t=>clamp((MAGMA_T-t)/20,0,60);
export const mobility=t=>clamp(Math.pow(clamp((t-SOLIDUS)/(MAGMA_T-SOLIDUS),0,1),2),.04,1);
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
