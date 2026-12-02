import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {NEW_NATURAL_IDS,NATURAL_MATERIALS,naturalMaterial,materialPermeability} from '../scripts/terrainMaterials.js';
import {ITEM_BY_ID} from '../scripts/inventory.js';
import {requiredHarvestLevel} from '../scripts/toolProfiles.js';
import {porousConductance,roofConductance} from '../scripts/caveSeepage.js';
import {soilForBlock} from '../scripts/hydrologyEngine.js';
import {liquidOccluder} from '../scripts/liquidShell.js';
import {isWaterBlockingBlock} from '../scripts/waterVoxelsV1134.js';
import {frozenTerrainSurface} from '../scripts/snowEvolution.js';
test('all nine new natural materials have stable IDs, physical properties, textures and inventory entries',()=>{
 assert.equal(NEW_NATURAL_IDS.length,9);assert.equal(new Set(NEW_NATURAL_IDS).size,9);
 for(const id of NEW_NATURAL_IDS){
  const m=naturalMaterial(id),item=ITEM_BY_ID[id];assert.ok(m&&item&&item.blockId===id);
  assert.ok(existsSync(new URL('../public/textures/'+item.icon,import.meta.url)));
  assert.equal(soilForBlock(id),m.soil);assert.equal(requiredHarvestLevel(id),m.harvest);
  assert.equal(liquidOccluder(id),true);assert.equal(isWaterBlockingBlock(id),true);
  assert.equal(frozenTerrainSurface(id,{depth:.07,ice:.06}),true);
 }
});
test('gravel drains faster than sand; clay and mud retain moisture; obsidian seals galleries',()=>{
 assert.ok(materialPermeability(56)>materialPermeability(8));
 assert.ok(materialPermeability(55)<materialPermeability(2));
 assert.ok(materialPermeability(54)<materialPermeability(2));
 assert.ok(porousConductance(59)>porousConductance(58));
 assert.equal(roofConductance(2.5,4.5,y=>y===3?60:56),0);
 assert.equal(roofConductance(2.5,3.5,()=>56),.03);
 assert.equal(materialPermeability(60),0);
 assert.equal(requiredHarvestLevel(60),3);
});
test('existing terrain hydraulic coefficients are unchanged',()=>{
 assert.equal(porousConductance(8),.035);assert.equal(porousConductance(2),.009);
 assert.equal(materialPermeability(8),.0012);assert.equal(materialPermeability(2),.00035);
 assert.equal(porousConductance(3),0);
});
