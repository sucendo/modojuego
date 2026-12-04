import {DAY_MS} from './dayNight.js';
import {sampleWeather} from './weather.js';
import {surfaceTemperature} from './snowEvolution.js';
import {regionalClimateWeights} from './worldRegions.js';
import {volcanicPlumeStrength} from './lavaVisuals.js';
import {volcanicWeather,regionalVolcanoAt} from './regionalVolcanism.js';
// Temperatures are game-scale Celsius at reference height 12 before
// diurnal and altitude adjustment. Humidity is a normalized relative index.
export const REGIONAL_CLIMATES=Object.freeze({
 polar:{base:-15,humidity:.35,amplitude:10},
 cold:{base:-6,humidity:.56,amplitude:14},
 coldWet:{base:1,humidity:.74,amplitude:12},
 arid:{base:12,humidity:.22,amplitude:24},
 temperateWet:{base:13,humidity:.72,amplitude:13},
 temperate:{base:12,humidity:.55,amplitude:16},
 continentalDry:{base:9,humidity:.32,amplitude:23},
 mediterranean:{base:19,humidity:.43,amplitude:17},
 hotArid:{base:29,humidity:.14,amplitude:26},
 tropicalDry:{base:26,humidity:.53,amplitude:12},
 tropicalWet:{base:25,humidity:.86,amplitude:8},
 variable:{base:17,humidity:.38,amplitude:17}
});
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const fields=['cloudCover','rain','snow','ash','dust','storm','windX','windZ','lightning'];
const legacyHumidity={classic:.55,snow:.55,ocean:.75,jungle:.85,desert:.18,lava:.12};
export function climateTemperature(climate,hour,height=12,cloudCover=0){
 const c=REGIONAL_CLIMATES[climate];
 if(!c)return 0;
 const sun=Math.max(0,Math.sin((hour-6)*Math.PI/12));
 return c.base+(sun-.5)*c.amplitude*(1-.45*clamp(cloudCover))-Math.max(0,height-12)*.18;
}
function disabled(w){return {...w,kind:'clear',rain:0,snow:0,dust:0,ash:0,storm:0,cloudCover:.35,lightning:0};}
function kindFor(w){
 if(w.storm>.42&&w.rain>.20)return 'storm';
 const precip=Math.max(w.rain,w.snow,w.ash,w.dust);
 return precip>.14?['rain','snow','ash','dust'].reduce((a,b)=>w[a]>=w[b]?a:b):w.cloudCover>.45?'cloudy':'clear';
}
// One sampler per atmosphere update. Forecasts are evaluated lazily once
// per climate and shared by HUD and the fixed-budget surface simulation.
export function createClimateSampler(world,clock){
 const seed=world.params.seed,type=world.type,profile=world.regions,enabled=world.weatherEnabled!==false;
 const hour=Number.isFinite(clock?.hour)?clock.hour:(Number.isFinite(clock?.timeMs)?clock.timeMs:DAY_MS/3)/DAY_MS*24;
 const instant={day:clock?.day,timeMs:clock?.timeMs},forecasts=new Map();
 const raw=sampleWeather(seed,type,instant),legacy={...(enabled?raw:disabled(raw)),hour};
 const getForecast=id=>{
  if(!forecasts.has(id)){const w=sampleWeather(seed,id,instant);forecasts.set(id,enabled?w:disabled(w));}
  return forecasts.get(id);
 };
 return (x,z,height=12)=>{
  if(!profile)return legacy;
  if(profile.protectedBounds&&world.hybridProtectedSet?.has(Math.floor(x/32)+','+Math.floor(z/32)))return legacy;
  const weights=regionalClimateWeights(profile,seed,x,z);
  if(weights.length===1&&!weights[0].region)return legacy;
  const out={hour,temperature:0,humidity:0};for(const k of fields)out[k]=0;
  let regional=0,strongest=null,strength=0,localRain=0,localSnow=0,localStorm=0,localLightning=0;
  for(const {region,weight} of weights){
   const c=region?REGIONAL_CLIMATES[region.climate]:null,w=c?getForecast(region.climate):legacy;
   for(const k of fields)out[k]+=weight*w[k];
   out.temperature+=weight*(c?climateTemperature(region.climate,hour,height,w.cloudCover):surfaceTemperature(type,w,height));
   out.humidity+=weight*(c?c.humidity:legacyHumidity[type]??.55);
   if(c){regional+=weight;localRain+=weight*w.rain;localSnow+=weight*w.snow;localStorm+=weight*w.storm;localLightning+=weight*w.lightning;if(weight>strength){strongest=region;strength=weight;}}
  }
  // Repartition only the regional contribution, preserving the original
  // forecast continuously at the edge of a protected legacy area.
  const volcano=strongest?.id==='volcanic'?volcanicWeather(profile,seed,x,z,height,instant):null;
  if(volcano){
   let heat=volcano.heat,ash=volcano.ash;
   const site=regionalVolcanoAt(profile,seed,x,z),runtime=world.hydrology?.regionalLava,id=site?Math.round(site.x)+','+Math.round(site.z):null,cycle=id?runtime?.cycles?.get(id):null,source=id?runtime?.sources?.get(id):null;
   if(site&&cycle){const weight=1-smooth(site.distance/site.radius),emission=source?.blocked?0:volcanicPlumeStrength(cycle,source?.outflow??0);ash=weight*emission;heat+=weight*cycle.gas*7;out.volcanoStage=cycle.stage;}
   out.temperature+=heat;out.volcanicHeat=heat;out.volcanoState=volcano.state;if(enabled)out.ash=Math.max(out.ash,ash);
  }
  const precipitation=localRain+localSnow,snowShare=1-smooth((out.temperature+1)/2);
  out.snow=out.snow-localSnow+precipitation*snowShare;
  out.rain=out.rain-localRain+precipitation*(1-snowShare);
  out.storm-=localStorm*snowShare;out.lightning=Math.min(out.storm,out.lightning-localLightning*snowShare);
  for(const k of ['cloudCover','rain','snow','ash','dust','storm','lightning'])out[k]=clamp(out[k]);
  out.humidity=clamp(out.humidity+(1-out.humidity)*clamp(out.rain+out.snow)*.45);
  out.regionalWeight=regional;out.climate=strongest?.climate;
  if(strength>=.5){out.regionId=strongest.id;out.biome=strongest.biome;}
  out.kind=enabled?kindFor(out):'clear';
  return out;
 };
}
