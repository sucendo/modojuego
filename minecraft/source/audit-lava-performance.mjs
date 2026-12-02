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
for(const [width,layers] of [[32,2],[64,2],[64,4]]){
 const water=fixture(width,layers,true),lava=fixture(width,layers,true);
 lava.world.type='lava';for(const c of lava.nodes.values())c.kind='lava';
 const a=[],b=[];
 for(let i=0;i<125;i++){
  const run=(model,times)=>{const t=performance.now();model.update(.1);if(i>=25)times.push(performance.now()-t);};
  if(i%2){run(water,a);run(lava,b);}else{run(lava,b);run(water,a);}
 }
 console.log('AUDIT_LAVA',JSON.stringify({nodes:width*width*layers,water:stats(a),lava:stats(b),lavaError:lava.balanceError(),lavaLoss:lava.ledger.evaporated+lava.ledger.infiltrated}));
 if(Math.abs(lava.balanceError())>1e-7||lava.ledger.evaporated||lava.ledger.infiltrated)throw Error('lava ledger');
}
