import test from 'node:test';
import assert from 'node:assert/strict';
import {evolveSoil} from '../scripts/soilEvolution.js';
import {moistureSupported,moistureTint,moistureStage,soilTransition} from '../scripts/soilMoisture.js';
import {setInstanceTint,copyInstanceTint,growInstanceTint} from '../scripts/soilInstanceTint.js';
test('four quantized moisture stages and cold rock remains less dark than soil',()=>{
 assert.deepEqual([.1,.4,.7,.95].map(moistureStage),[0,1,2,3]);
 assert.ok(moistureTint(2,.95)<moistureTint(61,.95));
 assert.equal(moistureTint(2,.4),moistureTint(2,.5));
 assert.equal(moistureSupported(15),false);
 assert.equal(moistureSupported(61),true);
});
test('rain wets soil; dry gravel loses moisture faster than clay; snow protects it',()=>{
 const weather={hour:12,rain:0},initial={moisture:.8,growth:0,dry:0};
 const clay=evolveSoil(initial,weather,8,{id:55}),gravel=evolveSoil(initial,weather,8,{id:56});
 assert.ok(gravel.moisture<clay.moisture);
 assert.equal(evolveSoil(initial,weather,8,{id:55,covered:true}).moisture,.8);
 assert.ok(evolveSoil({moisture:.15},{hour:12,rain:1},8,{id:2}).moisture>.15);
});
test('material transitions require saturation or sustained drying; rocks never turn into soil',()=>{
 assert.equal(soilTransition(2,{moisture:.95},{rain:1}),54);
 assert.equal(soilTransition(2,{moisture:.95},{rain:1,covered:true}),2);
 assert.equal(soilTransition(54,{dry:31},{}),2);
 assert.equal(soilTransition(54,{dry:29},{}),54);
 assert.equal(soilTransition(57,{growth:1,dry:240,moisture:1},{wet:true}),57);
 assert.equal(soilTransition(2,{growth:1,moisture:.5},{jungle:true}),14);
});
const attr=array=>({array,updateRange:{offset:0,count:-1},needsUpdate:false});
test('tint buffer is lazy, does not upload unchanged values, survives swapping and growth',()=>{
 const mesh={count:3,instanceMatrix:{count:4},instanceColor:null};
 assert.equal(setInstanceTint(mesh,0,1,attr),false);assert.equal(mesh.instanceColor,null);
 assert.equal(setInstanceTint(mesh,2,.75,attr),true);
 assert.equal(mesh.instanceColor.array[0],1);
 assert.equal(setInstanceTint(mesh,2,.75,attr),false);
 copyInstanceTint(mesh,0,2,attr);assert.equal(mesh.instanceColor.array[0],.75);
 const grown={count:3,instanceMatrix:{count:8}};
 growInstanceTint(mesh,grown,attr);assert.equal(grown.instanceColor.array[0],.75);assert.equal(grown.instanceColor.array[21],1);
 setInstanceTint(grown,0,1,attr);assert.equal(grown.instanceColor.array[0],1);
});

test('RGB heat tint preserves all channels across instance swaps, growth and cooling',()=>{
 const mesh={count:3,instanceMatrix:{count:4},instanceColor:null};
 assert.equal(setInstanceTint(mesh,0,[1,1,1],attr),false);
 const hot=[1,.5,.25];assert.equal(setInstanceTint(mesh,2,hot,attr),true);
 assert.equal(setInstanceTint(mesh,2,hot,attr),false);
 copyInstanceTint(mesh,0,2,attr);assert.deepEqual([...mesh.instanceColor.array.slice(0,3)],hot);
 const grown={count:3,instanceMatrix:{count:8}};growInstanceTint(mesh,grown,attr);
 assert.deepEqual([...grown.instanceColor.array.slice(0,3)],hot);
 setInstanceTint(grown,0,[1,1,1],attr);assert.deepEqual([...grown.instanceColor.array.slice(0,3)],[1,1,1]);
 assert.deepEqual([...grown.instanceColor.array.slice(6,9)],hot);
});
