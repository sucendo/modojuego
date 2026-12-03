import test from 'node:test';
import assert from 'node:assert/strict';
import {RegionalLavaRuntime,validateRegionalLava} from '../scripts/regionalLavaRuntime.js';
import {regionalLavaGeometry} from '../scripts/regionalVolcanism.js';
import {makeRegionProfile,validateRegionProfile} from '../scripts/worldRegions.js';
function fixture(){
 const chunks=new Map(),edits=new Map();let changed=0,rebuilt=0;
 for(let cx=0;cx<2;cx++)chunks.set(cx+',0',{loaded:true,position:{x:cx*32,z:0},hydrologyGround:new Float32Array(1024).fill(10.5),naturalWaterGround:new Float32Array(1024).fill(10.5),waterColumns:Array(1024).fill(null),refreshRegionalLava(){rebuilt++;}});
 const world={type:'classic',regions:validateRegionProfile({...makeRegionProfile('custom',42,[{id:'volcanic',weight:100}]),hydrologyVersion:1,processVersion:2}),params:{seed:42},chunkSize:{width:32,height:80},hybridProtectedSet:new Set(),chunkIndex:chunks,
 getChunk:(x,z)=>chunks.get(x+','+z),getBlockId:(x,y,z)=>edits.get([x,y,z].join(','))??(y<=10?19:0),addBlock(x,y,z,id){if(this.getBlockId(x,y,z)!==0)return false;edits.set([x,y,z].join(','),id);return true;},replaceBlock(x,y,z,id){edits.set([x,y,z].join(','),id);}};
 const runtime=new RegionalLavaRuntime({world,onChange(){changed++;},environment:{takeSurface:()=>0}});runtime.supply=()=>{};
 return {world,chunks,runtime,edits,metrics:()=>({changed,rebuilt})};
}
const total=r=>[...r.cells.values()].reduce((s,c)=>s+c.volume,0);
test('finite lava crosses a chunk boundary beneath a bridge and survives parking and JSON reload',()=>{
 const {world,chunks,runtime:r,edits}=fixture();edits.set('32,14,16',16);
 r.add(31,16,10.5,2);r.ledger.initial=2;
 for(let i=0;i<8;i++)r.update(.5,{x:31,y:16,z:16},{day:1,timeMs:0});
 assert.ok([...r.cells.values()].some(c=>c.x>=32&&c.volume>0));assert.ok(Math.abs(total(r)+r.ledger.solidified-2)<1e-9);
 chunks.get('1,0').loaded=false;
 for(let i=0;i<4;i++)r.update(.5,{x:0,y:16,z:16},{day:1,timeMs:0});
 const raw=JSON.parse(JSON.stringify(r.snapshot())),copy=new RegionalLavaRuntime({world,onChange(){},environment:{takeSurface:()=>0}});copy.supply=()=>{};copy.restore(validateRegionalLava(raw));
 assert.deepEqual(copy.snapshot(),raw);assert.ok(Math.abs(total(copy)-total(r))<1e-10);
 chunks.get('1,0').loaded=true;copy.update(.5,{x:31,y:16,z:16},{day:1,timeMs:0});
 assert.ok(chunks.get('1,0').dynamicRegionalLavaColumns.size>0);
});
test('a solid dam stops lava and detailed updates obey the mesh budget',()=>{
 const {runtime:r,edits,metrics}=fixture();
 for(let z=0;z<32;z++)for(let y=11;y<17;y++)edits.set([32,y,z].join(','),16);
 r.add(31,16,10.5,2);
 for(let i=0;i<10;i++){const before=metrics().rebuilt;r.update(.5,{x:31,y:16,z:16},{day:1,timeMs:0});assert.ok(metrics().rebuilt-before<=2);}
 assert.equal([...r.cells.values()].some(c=>c.x>=32),false);assert.ok(Math.abs(total(r)+r.ledger.solidified-2)<1e-9);
});
test('separate lava layers at one coordinate roundtrip without reseeding',()=>{
 const {runtime:r}=fixture(),rows=[[5,5,4.5,2,0],[5,5,10.5,1,0]];
 r.restore(validateRegionalLava(rows));assert.equal(r.cells.size,2);assert.deepEqual(r.snapshot(),rows);assert.equal(r.ledger.initial,3);
 assert.throws(()=>validateRegionalLava([...rows,rows[0]]));
});
test('cascade curtains add continuous geometry and respect solid bridge occlusion',()=>{
 const cells=new Map([[0,{bottom:4.5,top:5.5,fallTop:10.5,kind:'lava'}]]);
 const geometry=regionalLavaGeometry(cells,1,()=>0,()=>null);
 assert.ok(geometry.some(v=>v===10.5));
 const clipped=regionalLavaGeometry(cells,1,(x,y,z)=>y===8?16:0,()=>null);
 assert.ok(clipped.length>0&&clipped.length!==geometry.length);
 const {runtime:r}=fixture();r.restore([[1,1,4.5,1,0,10.5]]);assert.deepEqual(r.snapshot(),[[1,1,4.5,1,0,10.5]]);
});
