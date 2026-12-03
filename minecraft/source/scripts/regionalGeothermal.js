import {regionalVolcanoAt,eruptionPhase} from './regionalVolcanism.js';
import {naturalProfileAt,regionalProcessEnabled} from './worldRegions.js';
// A geyser is a discharge of stored groundwater, never a new water source.
export function geothermalDischarge(stored,{heat=0,pressure=0,dt=0,capacity=0}={}){
 return Math.max(0,Math.min(stored,capacity,Math.max(0,dt)*Math.max(0,heat)*(.002+Math.max(0,pressure)*.008)));
}
export function geothermalAt(world,x,z,clock){
 if(!regionalProcessEnabled(world.regions,x,z)||!(naturalProfileAt(world.regions,x,z)?.processVersion>=2))return null;
 const site=regionalVolcanoAt(world.regions,world.params.seed,x,z);
 if(!site||site.state==='extinct'||site.distance>site.radius*.7)return null;
 // A sparse, deterministic vent field avoids one source per surface block.
 const h=(Math.imul(x,73856093)^Math.imul(z,19349663)^world.params.seed)>>>0;
 if(h%67!==0)return null;
 const cycle=eruptionPhase(site,clock),heat=(1-site.distance/site.radius)*(site.state==='active'?1:.45);
 return {heat,pressure:cycle.pressure,geyser:cycle.stage==='pressure'&&cycle.pressure>.8};
}
