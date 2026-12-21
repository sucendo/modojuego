import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseBovine} from '../scripts/animals.js';
import {REGION_PRESETS} from '../scripts/worldRegions.js';

const expected={
 snowMountain:['yak','highland'],tundra:['yak','highland'],taiga:['highland','yak'],
 dryMountain:['zebu'],temperate:['brown','spotted','aurochs'],
 prairie:['brown','spotted','white'],steppe:['brown','white','black_bull'],
 mediterranean:['brown','white','black_bull','aurochs'],savanna:['zebu','white'],
 jungle:['zebu'],swamp:['spotted','brown'],islands:['brown','spotted'],
 desert:[],canyon:[],volcanic:[],glacier:[]
};
test('all regional habitats allow exactly the intended bovines',()=>{
 const all=new Set();
 for(const {id} of REGION_PRESETS){
  const found=new Set();
  for(let i=0;i<1000;i++){
   const variant=chooseBovine(id,i/1000);
   if(variant){found.add(variant.id);all.add(variant.id);}
  }
  assert.deepEqual([...found].sort(),expected[id].slice().sort(),id);
 }
 assert.equal(all.size,8);
});
test('legacy habitats and deterministic selection',()=>{
 for(const id of ['Temperate','Tundra','Jungle','Desert','Volcanic']){
  for(let i=0;i<100;i++)assert.equal(chooseBovine(id,i/100),chooseBovine(id,i/100));
 }
 assert.equal(chooseBovine('Desert',.5),null);
 assert.equal(chooseBovine('Volcanic',.5),null);
 assert.equal(chooseBovine('Jungle',.5).id,'zebu');
});
test('aurochs are rare in temperate regions',()=>{
 let count=0;
 for(let i=0;i<10000;i++)if(chooseBovine('temperate',i/10000)?.id==='aurochs')count++;
 assert.ok(count>0&&count<500);
});
