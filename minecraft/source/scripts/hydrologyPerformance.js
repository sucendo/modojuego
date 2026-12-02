// Per-pass caches: never retain world or mutable hydraulic state across ticks.
export function memoizePass(fn,key=(...args)=>args.join(',')){
 const cache=new Map();
 return (...args)=>{const k=key(...args);if(!cache.has(k))cache.set(k,fn(...args));return cache.get(k);};
}
export function columnWaterRecords(water,id){
 if(!water.byColumn)return null;
 const keys=water.byColumn.get(id);
 return keys?Array.from(keys,k=>[k,water.get(k)]):[];
}
export const SNOW_VISUAL_INTERVAL=.45;
export function shouldPlanSnow({position,urgent,changed,elapsed,waterPlanned}){
 return urgent||changed&&(!position||elapsed>=SNOW_VISUAL_INTERVAL&&(!waterPlanned||elapsed>=.9));
}
