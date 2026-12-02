import {performance} from 'node:perf_hooks';
import {BasinHydrology,stepBasinWater} from './scripts/basinHydrology.js';
import {BasinHydrology as Baseline,stepBasinWater as oldStep} from './scripts/basinHydrologyBaseline.js';
import {impactEmitter,particlePosition,particleCount} from './scripts/waterImpact.js';
const quant=(a,p)=>{const s=[...a].sort((a,b)=>a-b);return +s[Math.floor((s.length-1)*p)].toFixed(3);};
const stats=a=>({mean:+(a.reduce((s,n)=>s+n,0)/a.length).toFixed(3),p50:quant(a,.5),p95:quant(a,.95),max:quant(a,1)});
function fixture(width,layers,wet,Constructor=BasinHydrology){
 const world={chunkSize:{width:32,height:80},getChunk:()=>null,getBlockId:()=>3};
 const engine={world,environment:{columns:new Map(),water:new Map(),revision:0},onChange(){}};
 const b=new Constructor(engine);
 for(let z=0;z<width;z++)for(let x=0;x<width;x++){
  const column={x,z,chunk:null,nodes:[]};
  for(let i=0;i<layers;i++){
   const bottom=.5+5*i,roof=bottom+4;
   const n={x,z,bottom,roof,outdoor:i===layers-1,kind:'river',volume:wet?(1+((x*13+z*7+i*3)%11)/10):0,finite:true,permeability:0,
    ...(wet&&x===0&&z===0&&i===layers-1?{springHead:bottom+3}:{}),
    ...(i>0?{seepTo:bottom-5,seepRate:.009}:{}),backgroundInlets:[]};
   b.nodes.set([x,z,bottom].join(','),n);column.nodes.push(n);
  }
  b.columns.set([x,z].join(','),column);
 }
 b.savedNodes=b.nodes.size;b.ledger.initial=b.total();
 return b;
}
console.log('AUDIT_ENV',JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,cpus:(await import('node:os')).cpus()[0]?.model}));
for(const [width,layers,wet] of [[16,1,true],[32,1,true],[32,2,true],[64,2,true],[64,4,true],[64,4,false]]){
 const old=fixture(width,layers,wet,Baseline),b=fixture(width,layers,wet),timesOld=[],timesNew=[];
 for(let i=0;i<125;i++){
  // Alternate which solver executes first to reduce order/GC bias.
  const run=(model,times)=>{const t=performance.now();model.update(.1);if(i>=25)times.push(performance.now()-t);};
  if(i%2){run(old,timesOld);run(b,timesNew);}else{run(b,timesNew);run(old,timesOld);}
 }
 let maxDifference=0;
 for(const [k,c] of b.nodes){const prev=old.nodes.get(k);maxDifference=Math.max(maxDifference,Math.abs(c.volume-prev.volume),Math.abs(c.flowX-prev.flowX),Math.abs(c.flowZ-prev.flowZ),Math.abs(c.fallRate-prev.fallRate));}
 if(maxDifference>1e-8||Math.abs(b.balanceError())>1e-7)throw Error('physics divergence '+maxDifference);
 console.log('AUDIT_COMPARE',JSON.stringify({columns:width*width,nodes:width*width*layers,wet,baseline:stats(timesOld),optimized:stats(timesNew),maxDifference,balanceError:b.balanceError()}));
}
// Additional deterministic mixed flooded/roofed/lake/seepage scenario.
const mixed=fixture(8,3,true),other=fixture(8,3,true,Baseline);
for(const model of [mixed,other])for(const c of model.nodes.values()){
 if(c.x%3===0)c.kind='lake';
 if(!c.outdoor&&c.z%3===0)c.volume=c.roof-c.bottom;
 if(c.x%4===0)c.permeability=.0012;
 if(c.x===7&&c.outdoor)c.oceanHead=c.bottom+.8;
}
for(let t=0;t<200;t++){
 const a=oldStep(other.nodes,.1,{evaporation:.00008,infiltration:1}),b=stepBasinWater(mixed.nodes,.1,{evaporation:.00008,infiltration:1});
 for(const k of Object.keys(a))if(Math.abs(a[k]-b[k])>1e-8)throw Error('ledger mismatch '+k);
 for(const [k,c] of mixed.nodes){const old=other.nodes.get(k);if(Math.abs(c.volume-old.volume)>1e-8||Math.abs(c.fallRate-old.fallRate)>1e-8||c.kind!==old.kind||JSON.stringify(c.visualIncomingFalls)!==JSON.stringify(old.visualIncomingFalls))throw Error('mixed mismatch '+k);}
}
console.log('AUDIT_EQUIVALENCE mixed 192 nodes, 200 steps passed');
const emitters=Array.from({length:28},(_,i)=>impactEmitter(i%7,Math.floor(i/7),.5,6,.06,true,true));const a=[];let count=0;
for(let i=0;i<2000;i++){
 const start=performance.now();for(const e of emitters)for(let k=0;k<particleCount(e);k++){if(particlePosition(e,k,i/60))count++;}
 if(i>=100)a.push(performance.now()-start);
}
console.log('AUDIT_PARTICLES',JSON.stringify({emitters:28,attempts:280,ms:stats(a),count}));
