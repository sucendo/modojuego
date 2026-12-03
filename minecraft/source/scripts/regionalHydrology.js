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
