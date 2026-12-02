export const WATER_PROFILE=Object.freeze({id:'water',flow:.16,opening:1.6,infiltration:1,evaporation:1,sourceRate:.25});
export const LAVA_PROFILE=Object.freeze({id:'lava',flow:.025,opening:.22,infiltration:0,evaporation:0,sourceRate:.04});
export const liquidProfile=type=>type==='lava'?LAVA_PROFILE:WATER_PROFILE;
