// Stable block IDs. All coefficients are gameplay parameters, not SI units.
export const NATURAL_MATERIALS=Object.freeze({
 1:Object.freeze({"name":"grass","soil":"dirt","seepage":0.009,"permeability":0.00035,"fertility":0.8,"retention":0.6,"hardness":0.2,"harvest":0,"heat":0}),
 2:Object.freeze({"name":"dirt","soil":"dirt","seepage":0.009,"permeability":0.00035,"fertility":0.8,"retention":0.6,"hardness":0.2,"harvest":0,"heat":0}),
 3:Object.freeze({"name":"stone","soil":"rock","seepage":0,"permeability":0,"fertility":0.02,"retention":0.05,"hardness":0.6,"harvest":1,"heat":0}),
 4:Object.freeze({"name":"coalOre","soil":"rock","seepage":0,"permeability":0,"fertility":0,"retention":0.05,"hardness":0.6,"harvest":1,"heat":0}),
 5:Object.freeze({"name":"ironOre","soil":"rock","seepage":0,"permeability":0,"fertility":0,"retention":0.05,"hardness":0.7,"harvest":2,"heat":0}),
 8:Object.freeze({"name":"sand","soil":"sand","seepage":0.035,"permeability":0.0012,"fertility":0.12,"retention":0.15,"hardness":0.2,"harvest":0,"heat":0}),
 10:Object.freeze({"name":"snowCoveredSoil","soil":"dirt","seepage":0.009,"permeability":0.00035,"fertility":0.8,"retention":0.6,"hardness":0.2,"harvest":0,"heat":0}),
 14:Object.freeze({"name":"jungleGrass","soil":"dirt","seepage":0.009,"permeability":0.00035,"fertility":0.85,"retention":0.7,"hardness":0.2,"harvest":0,"heat":0}),
 19:Object.freeze({"name":"basalt","soil":"rock","seepage":0,"permeability":0,"fertility":0.02,"retention":0.05,"hardness":0.8,"harvest":1,"heat":0}),
 27:Object.freeze({"name":"deepslate","soil":"impermeable","seepage":0,"permeability":0,"fertility":0.02,"retention":0.05,"hardness":0.85,"harvest":1,"heat":0}),
 29:Object.freeze({"name":"goldOre","soil":"rock","seepage":0,"permeability":0,"fertility":0,"retention":0.05,"hardness":0.7,"harvest":2,"heat":0}),
 30:Object.freeze({"name":"emeraldOre","soil":"rock","seepage":0,"permeability":0,"fertility":0,"retention":0.05,"hardness":0.8,"harvest":3,"heat":0}),
 31:Object.freeze({"name":"diamondOre","soil":"rock","seepage":0,"permeability":0,"fertility":0,"retention":0.05,"hardness":0.9,"harvest":3,"heat":0}),
 54:Object.freeze({"name":"mud","soil":"clay","seepage":0.003,"permeability":0.0001,"fertility":0.55,"retention":0.8,"hardness":0.25,"harvest":0,"heat":0}),
 55:Object.freeze({"name":"clay","soil":"clay","seepage":0.0005,"permeability":0.00004,"fertility":0.25,"retention":0.9,"hardness":0.4,"harvest":0,"heat":0}),
 56:Object.freeze({"name":"gravel","soil":"gravel","seepage":0.05,"permeability":0.002,"fertility":0.15,"retention":0.2,"hardness":0.3,"harvest":0,"heat":0}),
 57:Object.freeze({"name":"granite","soil":"rock","seepage":0,"permeability":0,"fertility":0.03,"retention":0.05,"hardness":0.9,"harvest":2,"heat":0}),
 58:Object.freeze({"name":"limestone","soil":"rock","seepage":0.004,"permeability":0.0002,"fertility":0.12,"retention":0.15,"hardness":0.55,"harvest":1,"heat":0}),
 59:Object.freeze({"name":"sandstone","soil":"sand","seepage":0.015,"permeability":0.0006,"fertility":0.08,"retention":0.2,"hardness":0.45,"harvest":1,"heat":0}),
 60:Object.freeze({"name":"obsidian","soil":"impermeable","seepage":0,"permeability":0,"fertility":0,"retention":0,"hardness":1,"harvest":3,"heat":0}),
 61:Object.freeze({"name":"magmaRock","soil":"rock","seepage":0,"permeability":0,"fertility":0,"retention":0.03,"hardness":0.8,"harvest":2,"heat":0.8}),
 62:Object.freeze({"name":"copperOre","soil":"rock","seepage":0,"permeability":0,"fertility":0,"retention":0.05,"hardness":0.7,"harvest":2,"heat":0})
});
export const NEW_NATURAL_IDS=Object.freeze([54,55,56,57,58,59,60,61,62]);
export const naturalMaterial=id=>NATURAL_MATERIALS[id]??null;
export const materialSeepage=id=>NATURAL_MATERIALS[id]?.seepage??0;
export const materialPermeability=id=>NATURAL_MATERIALS[id]?.permeability??0;
