import {surfaceTemperature} from './snowEvolution.js';
import {naturalMaterial} from './terrainMaterials.js';
import {defaultMoisture} from './soilMoisture.js';
export function evolveSoil(record={},weather={},dt=0,{type='classic',height=12,covered=false,wet=false,neighbor=false,id=2}={}){
 dt=Math.min(8,Math.max(0,dt));
 const temperature=surfaceTemperature(type,weather,height),hour=weather.hour??12,sun=Math.max(0,Math.sin((hour-6)*Math.PI/12));
 const material=naturalMaterial(id),retention=material?.retention??.6;
 const scorching=!covered&&!wet&&(weather.volcanicHeat||0)>15&&(weather.ash||0)>.3;
 const rain=covered?0:Math.max(0,weather.rain||0);
 const input=wet?.1:rain*(.035+.012*retention);
 // A tiny base drying rate avoids permanently wet stone at night; freezing
 // and snow cover suppress evaporation. Loose soils drain sooner.
 const drainage=material?.soil==='gravel'?.012:material?.soil==='sand'?.007:0;
 // Retain the established soil/grass drying rates (existing save evolution).
 const legacySoil=id===1||id===2||id===14;
 const evaporation=covered||temperature<=0?0:legacySoil?temperature*sun*.00012:(.0015+temperature*sun*.00022)*(1.5-retention)+drainage;
 let moisture=record.moisture??defaultMoisture(id),growth=record.growth||0,dry=record.dry||0;
 moisture=Math.max(0,Math.min(1,moisture+(input-evaporation*(Number.isFinite(weather.humidity)?1-.45*weather.humidity*(weather.regionalWeight??1):1))*dt));
 const fertile=(material?.fertility??0)>=.5;
 if(id===2&&fertile&&!scorching&&!covered&&!wet&&sun>.2&&temperature>0&&moisture>.28&&moisture<.9)
  growth=Math.min(1,growth+dt*(material.fertility/.8)/(neighbor?75:240));
 else growth=Math.max(0,growth-dt/150);
 const drying=id===54?moisture<.22&&temperature>0&&!covered&&!wet:moisture<.04&&temperature>22&&!covered&&!wet;
 if(scorching)moisture=Math.max(0,moisture-dt*.012*(weather.ash||0));
 dry=drying||scorching?Math.min(240,dry+dt):0;
 return {moisture,growth,dry};
}
