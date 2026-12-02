import {performance} from 'node:perf_hooks';
import {BasinHydrology} from './scripts/basinHydrology.js';
import {impactEmitter,particlePosition,particleCount} from './scripts/waterImpact.js';
const quant=(a,p)=>{const s=[...a].sort((a,b)=>a-b);return +s[Math.floor((s.length-1)*p)].toFixed(3);};
const stats=a=>({mean:+(a.reduce((s,n)=>s+n,0)/a.length).toFixed(3),p50:quant(a,.5),p95:quant(a,.95),max:quant(a,1)});
function fixture(width,layers,wet){
 const world={chunkSize:{width:32,height:80},getChunk:()=>null,getBlockId:()=>3};
 const engine={world,environment:{columns:new Map(),water:new Map(),revision:0},onChange(){}};
 const b=new BasinHydrology(engine);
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
 const b=fixture(width,layers,wet);
 const a=[];
 for(let i=0;i<125;i++){const t=performance.now();b.update(.1);if(i>=25)a.push(performance.now()-t);}
 console.log('AUDIT_BASIN',JSON.stringify({columns:width*width,nodes:width*width*layers,wet,ms:stats(a),balanceError:b.balanceError(),edgeCount:b.topology.edges.length}));
}
const emitters=Array.from({length:28},(_,i)=>impactEmitter(i%7,Math.floor(i/7),.5,6,.06,true,true));const a=[];let count=0;
for(let i=0;i<2000;i++){
 const start=performance.now();for(const e of emitters)for(let k=0;k<particleCount(e);k++){if(particlePosition(e,k,i/60))count++;}
 if(i>=100)a.push(performance.now()-start);
}
console.log('AUDIT_PARTICLES',JSON.stringify({emitters:28,attempts:280,ms:stats(a),count}));
