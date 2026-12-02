import test from 'node:test';
import assert from 'node:assert/strict';
import {stepBasinWater} from '../scripts/basinHydrology.js';
import {LAVA_PROFILE,WATER_PROFILE} from '../scripts/liquidProfiles.js';
import {HydrologyEngine} from '../scripts/hydrologyEngine.js';
import {staticLavaColumn,playerTouchesLava} from '../scripts/lavaContact.js';
const node=(x,z,bottom,roof,volume,outdoor=true)=>({x,z,bottom,roof,volume,outdoor,kind:'lava',permeability:.0012});
const total=m=>[...m.values()].reduce((s,c)=>s+c.volume,0);
const run=(m,n)=>{let supply=0;for(let i=0;i<n;i++){const r=stepBasinWater(m,.1,{profile:LAVA_PROFILE,evaporation:.1,infiltration:1});assert.equal(r.evaporated,0);assert.equal(r.infiltrated,0);supply+=r.supplied;}return supply;};
test('same gradient: viscous lava transfers much less than water and conserves volume',()=>{
 const make=()=>new Map([['a',node(0,0,2.5,10.5,2)],['b',node(1,0,.5,10.5,0)]]);
 const a=make(),b=make();const w=stepBasinWater(a,.1,{profile:WATER_PROFILE}),l=stepBasinWater(b,.1,{profile:LAVA_PROFILE});
 assert.ok(l.transferred>0&&l.transferred<w.transferred/5);assert.ok(Math.abs(total(b)-2)<1e-10);
});
test('lava cannot leak through porous rock or evaporate; connected lower gallery receives it',()=>{
 const a=node(0,0,5.5,12.5,2),b=node(0,0,.5,4.5,0,false);a.seepTo=b.bottom;a.seepRate=.03;
 const m=new Map([['a',a],['b',b]]);run(m,300);assert.equal(b.volume,0);assert.equal(a.volume,2);
 const c=node(1,0,.5,8.5,0,false);m.set('c',c);run(m,500);
 assert.ok(c.volume>.1&&b.volume>.1);assert.ok(Math.abs(total(m)-2)<1e-9);
});
test('blocked old reach drains downhill while alternate lower channel receives supplied lava',()=>{
 const source=node(0,0,4.5,12.5,1);source.sourceRate=.04;source.sourceHead=6.5;
 const old=node(2,0,4.5,12.5,.4),out=node(3,0,.5,12.5,0),branch=node(0,1,.5,12.5,0);
 const m=new Map([['source',source],['old',old],['out',out],['branch',branch]]);
 const before=total(m),early=run(m,1000),remaining=old.volume;
 assert.ok(remaining<.02&&remaining>0,'thin residual film drains slowly, without deletion');
 const s=early+run(m,5000);assert.ok(old.volume<.001&&old.volume<remaining);assert.ok(out.volume>.39);assert.ok(branch.volume>1);assert.ok(Math.abs(total(m)-before-s)<1e-8);
});
function fixture(){
 const width=4,height=16,blocks=new Map(),chunks=new Map();
 for(let x=0;x<8;x++)for(let z=0;z<4;z++)for(let y=0;y<3;y++)blocks.set([x,y,z].join(','),19);
 for(let cx=0;cx<2;cx++){
  const c={loaded:true,position:{x:cx*width,z:0},waterColumns:Array(16).fill(null),hydrologyGround:new Float32Array(16).fill(2.5),refreshWater(){}};chunks.set(cx+',0',c);
 }
 const first=chunks.get('0,0');first.waterColumns[5]=staticLavaColumn(2.5,4.5);
 const world={type:'lava',chunkSize:{width,height},params:{seed:1,terrain:{waterOffset:5}},getChunk:(x,z)=>chunks.get(x+','+z),getBlockId:(x,y,z)=>blocks.get([x,y,z].join(','))||0};
 for(const c of chunks.values()){c.naturalWaterColumns=c.waterColumns.map(v=>v?{...v}:null);c.naturalWaterGround=c.hydrologyGround.slice();}
 world.hydrology=new HydrologyEngine(world);return {world,blocks,chunks,e:world.hydrology};
}
test('real engine activates lava on approach and persists finite volume even across unloaded chunks',()=>{
 const f=fixture(),e=f.e;for(let i=0;i<100;i++)e.update(.1,{x:1,z:1});
 assert.ok(e.basins.columns.has('1,1'));assert.ok([...e.basins.nodes.values()].some(n=>n.x!==1&&n.volume>.001));
 assert.ok([...e.basins.nodes.values()].every(n=>n.kind==='lava'));assert.equal(e.basins.ledger.supplied,0);
 const v=e.basins.total();f.chunks.get('0,0').loaded=false;e.update(.1,{x:5,z:1});
 const raw=JSON.parse(JSON.stringify(e.snapshot())),g=fixture();g.e.restore(raw);for(const c of g.chunks.values())g.e.reconcileChunk(c);
 assert.ok(Math.abs(g.e.basins.total()-v)<1e-8);assert.ok(Math.abs(g.e.basins.balanceError())<1e-8);
});
test('published cave lava is lethal only when touched',()=>{
 const f=fixture(),chunk=f.chunks.get('0,0'),env=f.e.environment;
 env.columns.set('1,1',{chunk,cavities:[{kind:'lava',bottom:3.5,roof:6.5}]});env.water.set('1,1,3.5',1);
 chunk.waterColumns[5]=null;
 const player=y=>({position:{x:1,y,z:1},height:1.75,radius:.5});
 assert.equal(playerTouchesLava(f.world,player(5.5)),true);assert.equal(playerTouchesLava(f.world,player(7)),false);
});

test('lava discovered after the first focus scan is activated without further player movement',()=>{
 const f=fixture(),chunk=f.chunks.get('0,0');chunk.loaded=false;
 f.e.update(.1,{x:1,z:1});assert.equal(f.e.basins.columns.size,0);
 chunk.loaded=true;f.e.reconcileChunk(chunk);for(let i=0;i<20;i++)f.e.update(.1,{x:1,z:1});
 assert.ok(f.e.basins.columns.has('1,1'));assert.ok(f.e.basins.total()>0);assert.ok(Math.abs(f.e.basins.balanceError())<1e-8);
});

test('cooling preserves mass and turns only a complete lava voxel into real basalt',()=>{
 const f=fixture(),b=f.e.basins,chunk=f.chunks.get('0,0');
 f.world.addBlock=(x,y,z,id,physical)=>{assert.equal(physical,false);const key=[x,y,z].join(',');if(f.blocks.has(key))return false;f.blocks.set(key,id);return true;};
 const col=b.seedColumn(1,1),c=col.nodes.find(n=>n.outdoor);
 assert.equal(c.volume,2);
 for(let i=0;i<30;i++)b.updateLavaCooling(1);
 assert.equal(c.coolingStage,1);assert.equal(c.volume,2);
 const raw=JSON.parse(JSON.stringify(f.e.snapshot())),g=fixture();g.e.restore(raw);for(const chunk of g.chunks.values())g.e.reconcileChunk(chunk);
 assert.equal(g.e.basins.nodes.get('1,1,2.5').coolingStage,1);
 b.updateLavaCooling(200,{x:1,y:5,z:1});assert.equal(c.volume,2,'player protected from solidification');
 b.updateLavaCooling(1,{x:8,y:5,z:1});
 assert.equal(f.blocks.get('1,3,1'),19);assert.equal(b.ledger.solidified,1);
 assert.ok(Math.abs(b.total()-1)<1e-8);assert.ok(Math.abs(b.balanceError())<1e-8);
 assert.equal(b.columns.get('1,1').nodes.find(n=>n.outdoor).bottom,3.5);
 b.publish();
 assert.equal(chunk.waterColumns[5].bed,3.5);
 const saved=JSON.parse(JSON.stringify(f.e.snapshot())),h=fixture();h.blocks.set('1,3,1',19);h.e.restore(saved);for(const chunk of h.chunks.values())h.e.reconcileChunk(chunk);
 assert.equal(h.e.basins.total(),1);
});
test('thin cooled films remain liquid, and moving or supplied lava reheats',()=>{
 const f=fixture(),b=f.e.basins,c=b.seedColumn(1,1).nodes.find(n=>n.outdoor);
 c.volume=.2;b.ledger.initial=.2;
 f.world.addBlock=()=>{throw Error('must not manufacture a full block from a film');};
 b.updateLavaCooling(100);assert.equal(c.coolingStage,3);assert.equal(c.volume,.2);
 c.thermalPeak=.05;b.updateLavaCooling(20);assert.equal(c.coolingStage,1);
 c.sourceRate=.04;b.updateLavaCooling(20);assert.equal(c.coolingStage,0);assert.equal(b.total(),.2);
});
