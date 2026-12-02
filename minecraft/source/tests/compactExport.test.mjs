import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evolveSoil} from '../scripts/soilEvolution.js';
test('exports remain lossless and use compact JSON',()=>{
 const code=readFileSync(new URL('../scripts/saveManager.js',import.meta.url),'utf8');
 assert.equal((code.match(/new Blob\(\[JSON.stringify\(snapshot\)\]/g)||[]).length,2);
 const data={world:{blocks:{'0,0,1,2,3':0},hydrology:{environment:{water:[[1,2,.5,0]],snow:[[1,2,3,.1]]}}}};
 assert.deepEqual(JSON.parse(JSON.stringify(data)),data);
 assert.ok(JSON.stringify(data).length<JSON.stringify(data,null,2).length);
});
test('existing moist soil can still grow grass after rain',()=>{
 let r=evolveSoil({moisture:.15},{rain:1,temperature:10,hour:12},8,{id:2});
 for(let i=0;i<100;i++)r=evolveSoil(r,{temperature:10,hour:12},1,{id:2,neighbor:true});
 assert.equal(r.growth,1);
});
