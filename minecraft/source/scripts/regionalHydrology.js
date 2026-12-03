// Version 1: static climate/relief coefficients for NEW regional watersheds.
// They are generation parameters, not a second water simulation or rainfall budget.
import {regionalClimateWeights} from './worldRegions.js';
const regimes=Object.freeze({
 snowMountain:[.70,1.10,1.0,1.05,5],glacier:[.52,.90,.70,1.05,5],
 tundra:[.36,.80,.60,.90,4],taiga:[.70,1.15,1.0,1.15,4],
 dryMountain:[.23,.72,.50,.75,5],temperate:[.68,1.12,1,1.15,4],
 prairie:[.48,.95,.75,1,4],steppe:[.26,.78,.50,.80,5],
 mediterranean:[.35,.86,.65,.90,5],desert:[.09,.62,.20,.65,6],
 canyon:[.22,.75,.45,.75,5],savanna:[.41,.94,.70,1,4],
 jungle:[.76,1.35,1.10,1.30,4],swamp:[.65,1.30,.90,1.45,2],
 islands:[.44,.85,.65,1.05,4],volcanic:[.24,.75,.40,.80,5]
});
const legacy=[.60,1,1,1,5];
export function regionalRiverRegime(profile,seed,x,z){
 const result=[0,0,0,0,0];
 for(const {region,weight} of regionalClimateWeights(profile,seed,x,z)){
  const values=regimes[region?.id]??legacy;
  for(let i=0;i<result.length;i++)result[i]+=values[i]*weight;
 }
 const [sourceChance,widthScale,tributaryScale,lakeScale,minHead]=result;
 return {sourceChance,widthScale,tributaryScale,lakeScale,minHead};
}

 
// Long-term regional runoff index: a bounded deterministic seasonal signal,
// plus a short history of the same weather generator used by the sky.
// This is a boundary rate, not a second physical volume.
import {sampleWeather} from './weather.js';
import {DAY_MS} from './dayNight.js';
const arid=new Set(['arid','hotArid','continentalDry','mediterranean']);
const cold=new Set(['polar','cold','coldWet']);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function regionalRunoff(profile,seed,x,z,clock){
 if(profile?.hydrologyVersion!==1||!clock)return 1;
 const day=Math.max(1,clock.day||1),time=clock.timeMs||0;
 const spring=.5+.5*Math.sin(2*Math.PI*(day-6)/48);
 let runoff=0;
 for(const {region,weight} of regionalClimateWeights(profile,seed,x,z)){
  if(!region){runoff+=weight;continue;}
  let rain=0,snow=0;
  for(let i=0;i<4;i++){
   const w=sampleWeather(seed,region.climate,{day:Math.max(1,day-i),timeMs:time});
   rain+=w.rain/4;snow+=w.snow/4;
  }
  const base=arid.has(region.climate)?.38:cold.has(region.climate)?.58:.78;
  runoff+=weight*clamp(base+rain*.85+snow*spring*.45+(cold.has(region.climate)?spring*.35:0),.18,1.65);
 }
 return clamp(runoff,.18,1.65);
}
export const AQUIFER_CAP=2;
export function aquiferRecharge(stored,{rain=0,melt=0,conductance=0,dt=0}={}){
 const incoming=Math.max(0,rain)*Math.min(8,Math.max(0,dt))*.012+Math.max(0,melt)*.25;
 const admitted=Math.min(Math.max(0,AQUIFER_CAP-stored),incoming*clamp(conductance/.009,0,1));
 return {volume:stored+admitted,admitted};
}
export function aquiferRelease(stored,capacity,conductance,dt){
 return Math.max(0,Math.min(stored,capacity,Math.max(0,conductance)*Math.sqrt(Math.max(0,stored))*Math.max(0,dt)));
}
