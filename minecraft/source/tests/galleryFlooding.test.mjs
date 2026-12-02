import test from 'node:test';
import assert from 'node:assert/strict';
import {stepBasinWater,connectGallerySeepage,BasinHydrology} from '../scripts/basinHydrology.js';
const cell=(x,bottom,roof,volume,outdoor=false)=>({x,z:0,bottom,roof,volume,outdoor,kind:'lake',permeability:0});
const sum=nodes=>[...nodes.values()].reduce((a,c)=>a+c.volume,0);
const run=(nodes,n,options={})=>{let supplied=0,loss=0;for(let i=0;i<n;i++){const r=stepBasinWater(nodes,.1,options);supplied+=r.supplied;loss+=r.infiltrated+r.evaporated+r.discharged;for(const c of nodes.values())assert.ok(c.volume>=0&&c.volume<=c.roof-c.bottom+1e-7);}return {supplied,loss};};
test('real porous roof links stacked spans but stone and mixed sealed layers do not',()=>{
 for(const id of [3,26,2,8]){
  const lower=cell(0,.5,3.5,0),upper=cell(0,4.5,12.5,2,true);
  connectGallerySeepage([lower,upper],()=>id);
  const nodes=new Map([['lower',lower],['upper',upper]]);
  const r=run(nodes,300,{infiltration:1});
  assert.ok(Math.abs(sum(nodes)+r.loss-2)<1e-9);
  if(id===2||id===8){assert.ok(lower.volume>.1);assert.ok(upper.volume<2);assert.ok(lower.visualIncomingFalls?.some(f=>f.vertical));}
  else assert.equal(lower.volume,0);
 }
 const lower=cell(0,.5,3.5,0),upper=cell(0,5.5,12.5,2,true);
 connectGallerySeepage([lower,upper],y=>y===4?2:3);assert.equal(upper.seepTo,undefined);
});
test('a saturated gallery stops accepting ceiling water and resumes after drainage',()=>{
 const lower=cell(0,.5,1.5,.9),upper=cell(0,2.5,12.5,3,true);upper.permeability=.0012;
 connectGallerySeepage([lower,upper],()=>8);const nodes=new Map([['lower',lower],['upper',upper]]);
 const r=run(nodes,200,{infiltration:1});assert.ok(Math.abs(lower.volume-1)<1e-8);assert.ok(Math.abs(sum(nodes)-3.9)<1e-9);assert.equal(r.loss,0);assert.ok(!lower.visualIncomingFalls?.length);
 const out=cell(1,.5,1.5,0);nodes.set('out',out);run(nodes,600,{infiltration:1});assert.ok(out.volume>.9);assert.ok(upper.volume<2.9);assert.ok(Math.abs(sum(nodes)-3.9)<1e-8);
});
test('closed gallery fills from a higher reservoir and drains after opening a lower route',()=>{
 const source=cell(0,3.5,20.5,3,true);source.sourceRate=.25;source.sourceHead=7;
 const nodes=new Map([['source',source]]);
 for(let x=1;x<=5;x++)nodes.set('g'+x,cell(x,.5,4.5,0));
 const initial=sum(nodes),r=run(nodes,2400);assert.ok(nodes.get('g5').volume>3.9,'far end becomes fully flooded');
 assert.ok(Math.abs(sum(nodes)-initial-r.supplied)<1e-7);
 source.sourceRate=0;const before=sum(nodes),galleryBefore=[...nodes.values()].filter(c=>!c.outdoor).reduce((a,c)=>a+c.volume,0);
 // A lower, open receiving basin provides room to drain; no magic sink.
 for(let x=6;x<16;x++)nodes.set('d'+x,cell(x,-2.5,20.5,0,true));
 run(nodes,2400);assert.ok(nodes.get('d10').volume>0);
 const galleryAfter=[...nodes.values()].filter(c=>!c.outdoor).reduce((a,c)=>a+c.volume,0);
 assert.ok(galleryAfter<galleryBefore*.7);assert.ok(Math.abs(sum(nodes)-before)<1e-7);
});
test('real voxel roof changes rebuild seepage routes and stop leakage',()=>{
 const blocks=new Map([[4,8]]);const world={chunkSize:{height:12,width:32},getBlockId:(x,y,z)=>y===0?3:blocks.get(y)||0};
 const b=new BasinHydrology({world});
 const first=b.readSpans(0,0).spans;assert.equal(first.length,2);assert.equal(first[1].seepTo,first[0].bottom);assert.ok(first[1].seepRate>0);
 blocks.set(4,3);const sealed=b.readSpans(0,0).spans;assert.equal(sealed[1].seepTo,undefined);
 blocks.delete(4);assert.equal(b.readSpans(0,0).spans.length,1);
});

test('seepage increases with water head and decreases with roof thickness',async()=>{
 const {roofConductance,seepageRate}=await import('../scripts/caveSeepage.js');
 const thin=roofConductance(3.5,4.5,()=>8),thick=roofConductance(3.5,8.5,()=>8),soil=roofConductance(3.5,4.5,()=>2);
 assert.ok(thin>soil&&thin>thick);
 assert.equal(roofConductance(3.5,5.5,y=>y===4?8:3),0);
 assert.equal(seepageRate(thin,0),0);
 assert.ok(seepageRate(thin,.01)<seepageRate(thin,1));
 assert.ok(seepageRate(thin,9)>seepageRate(thin,1));
 assert.ok(seepageRate(thin,1000)<=.09);
});
test('a slight leak leaves a small puddle, sustained intense leaks feed a descending underground stream',()=>{
 const build=strong=>{
  const lower=cell(0,2.5,5.5,0),upper=cell(0,6.5,20.5,strong?9:.01,true);
  connectGallerySeepage([lower,upper],()=>strong?8:2);
  const nodes=new Map([['lower',lower],['upper',upper]]);
  if(strong){upper.sourceRate=.25;upper.sourceHead=16.5;
   for(let x=1;x<=4;x++)nodes.set('stream'+x,cell(x,2.5-x*.5,5.5,0));
   nodes.get('stream4').oceanHead=.65;
  }
  return {nodes,lower,upper};
 };
 const weak=build(false),before=sum(weak.nodes),w=run(weak.nodes,300,{infiltration:1});
 assert.ok(weak.lower.volume>0&&weak.lower.volume<=.01);
 assert.ok(Math.abs(sum(weak.nodes)+w.loss-before)<1e-8);
 const strong=build(true),initial=sum(strong.nodes),r=run(strong.nodes,1200,{infiltration:1});
 assert.ok(strong.nodes.get('stream4').volume>.05,'water travels along the lower gallery');
 assert.ok(r.supplied>1&&r.loss>0);
 assert.ok(Math.abs(sum(strong.nodes)+r.loss-initial-r.supplied)<1e-7);
 strong.upper.sourceRate=0;strong.upper.volume=0;
 run(strong.nodes,30,{infiltration:1});assert.ok(!strong.lower.visualIncomingFalls?.length);
});
test('covered pools evaporate more slowly than exposed water, sealed full chambers do not evaporate',()=>{
 const nodes=new Map([['open',cell(0,.5,5.5,.1,true)],['cave',cell(5,.5,5.5,.1)],['full',cell(10,.5,1.5,1)]]);
 const initial=sum(nodes),r=run(nodes,300,{evaporation:.00008,infiltration:1});
 assert.ok(nodes.get('open').volume<nodes.get('cave').volume);
 assert.ok(nodes.get('cave').volume<.1);assert.equal(nodes.get('full').volume,1);
 assert.ok(Math.abs(sum(nodes)+r.loss-initial)<1e-8);
});
