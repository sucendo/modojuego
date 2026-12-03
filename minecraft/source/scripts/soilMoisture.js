// Visual moisture is a quantized multiplier, not a second water simulation.
import {naturalMaterial} from './terrainMaterials.js';
export const moistureSupported=id=>id!==10&&naturalMaterial(id)!==null;
export function defaultMoisture(id){return id===54?.65:id===1||id===14?.4:.15;}
export function moistureStage(m){return m>=.82?3:m>=.55?2:m>=.28?1:0;}
export function moistureTint(id,m){
 const stage=moistureStage(m),material=naturalMaterial(id);
 if(!material||id===10)return 1;
 const strength=material.soil==='dirt'||id===54?.36:material.soil==='rock'||material.soil==='impermeable'?.16:.26;
 return 1-strength*stage/3;
}
export function soilTransition(id,next,{covered=false,wet=false,rain=0,jungle=false,scorching=false}={}){
 if(covered)return id;
 if(!wet&&scorching&&(id===1||id===14)&&next.dry>=30)return 2;
 if(id===2&&next.moisture>=.92&&(wet||rain>=.65))return 54;
 if(id===54&&!wet&&next.dry>=30)return 2;
 if(id===2&&!scorching&&!wet&&next.growth>=1)return jungle?14:1;
 if((id===1||id===14)&&next.dry>=180)return 2;
 return id;
}
