import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FACED_NATURAL_IDS,naturalFaceUV,naturalBlockQuarterTurn} from '../scripts/naturalMaterialVisuals.js';
import {naturalMaterial} from '../scripts/terrainMaterials.js';
const source=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('horizontal and lateral atlas faces stay inside their own tile',()=>{
 assert.deepEqual(FACED_NATURAL_IDS,[54,58,59]);
 for(let f=0;f<6;f++)for(const u of [0,1])for(const v of [0,1]){
  const [a,b]=naturalFaceUV(f,u,v);
  assert.ok(b>0&&b<1);
  assert.ok(f===2||f===3?a>.5&&a<1:a>0&&a<.5);
 }
 for(const name of ['mud','limestone','sandstone']){
  const svg=source('public/textures/'+name+'_faces.svg');
  assert.match(svg,/width="64" height="32"/);
  assert.match(svg,/x="32" y="0" width="32" height="32"/);
 }
});
test('natural rotations are deterministic, diverse and never rotate other blocks',()=>{
 for(let id=54;id<=62;id++){
  const turns=new Set();
  for(let x=-32;x<32;x++){const q=naturalBlockQuarterTurn(id,x,11,7);assert.equal(q,naturalBlockQuarterTurn(id,x,11,7));turns.add(q);}
  assert.deepEqual([...turns].sort(),[0,1,2,3]);
 }
 for(const id of [1,2,28,33,43,53,63])assert.equal(naturalBlockQuarterTurn(id,8,2,9),0);
});
test('placeable volcanic rock is cold and its original block ID is retained',()=>{
 assert.equal(naturalMaterial(61).heat,0);
 assert.equal(naturalMaterial(61).name,'magmaRock');
 assert.doesNotMatch(source('public/textures/magma_rock.svg'),/#(?:be4315|ff9e22)/i);
 assert.doesNotMatch(source('scripts/blocks.js'),/id===61\?\{emissive/);
 assert.match(source('scripts/i18n.js'),/block61:"Roca volcánica fría"/);
});
