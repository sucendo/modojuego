// Bounded, separate surface lava domain. Water solver never receives lava.
// Remote volumes are parked, and are restored by chunk without reseeding.
import {regionalVolcanoAt,eruptionPhase} from './regionalVolcanism.js';
import {volcanoSite} from './regionalRelief.js';
import {naturalProfileAt,regionalProcessEnabled} from './worldRegions.js';
import {surfaceWater} from './waterEnvironment.js';
export const REGIONAL_LAVA_LIMIT=4096, LAVA_DEPTH=5;
const SIDE=[[1,0],[-1,0],[0,1],[0,-1]],key=(x,z)=>x+','+z;
const coords=k=>k.split(',').map(Number);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function lavaTransfer(a,b,dt){
 const head=a.bottom+a.volume,other=b.bottom+b.volume;
 if(head<=other+.025||a.volume<=0)return 0;
 return Math.max(0,Math.min(a.volume*.25,(b.cap??2.5)-b.volume,(head-other)*.12*dt));
}
export function validateRegionalLava(rows,invalid=()=>{throw Error('invalidRegionalLava');}){
 if(rows===undefined)return [];
 if(!Array.isArray(rows)||rows.length>REGIONAL_LAVA_LIMIT)return invalid();
 const seen=new Set();
 return rows.map(r=>{
  if(!Array.isArray(r)||![5,6].includes(r.length)||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||
   !r.slice(2).every(Number.isFinite)||r[2]<.5||r[2]>75.5||r[2]%1!==.5||r[3]<=0||r[3]>LAVA_DEPTH||r[4]<0||r[4]>60||(r.length===6&&(r[5]<r[2]||r[5]>80)))return invalid();
  const k=key(r[0],r[1])+','+r[2];if(seen.has(k))return invalid();seen.add(k);return [...r];
 });
}
export class RegionalLavaRuntime{
 constructor(engine){this.engine=engine;this.clear();}
 clear(){this.seededChunks=new Set();this.sources=new Map();this.steam=[];this.cells=new Map();this.dirty=new Set();this.presented=new Map();this.simulationSeconds=0;this.elapsed=0;this.cursor=0;this.lastSupplied=0;this.ledger={initial:0,supplied:0,solidified:0,vaporized:0};}
 total(){let volume=0;for(const c of this.cells.values())volume+=c.volume;return volume;}
 balanceError(){return this.total()-this.ledger.initial-this.ledger.supplied+this.ledger.solidified;}
 get world(){return this.engine.world;}
 enabled(){const w=this.world;return w?.type!=='lava'&&w?.regions?.hydrologyVersion===1&&w.regions.volcanoVersion===1&&w.regions.regions.some(r=>r.id==='volcanic');}
 snapshot(){return [...this.cells.values()].map(c=>[c.x,c.z,c.bottom,c.volume,c.cool,...(Number.isFinite(c.fallTop)?[c.fallTop]:[])]);}
 restore(rows){for(const [x,z,bottom,volume,cool,fallTop] of rows??[]){this.cells.set(key(x,z)+','+bottom,{x,z,bottom,volume,cool,...(Number.isFinite(fallTop)?{fallTop,fallUntil:1.5}:{})});this.ledger.initial+=volume;this.mark(x,z);}}
 mark(x,z){this.dirty.add(key(Math.floor(x/32),Math.floor(z/32)));}
 column(x,z,allowWet=false,preferredBottom=null){
  const w=this.world,cx=Math.floor(x/32),cz=Math.floor(z/32);
  if(w.hybridProtectedSet?.has(key(cx,cz))||!regionalProcessEnabled(w.regions,x,z))return null;
  const chunk=w.getChunk?.(cx,cz);if(!chunk?.loaded)return null;
  const i=(z-chunk.position.z)*32+x-chunk.position.x,bottom=preferredBottom??chunk.hydrologyGround?.[i];
  if(!Number.isFinite(bottom)||bottom<.5||bottom>75.5||bottom%1!==.5||(preferredBottom===null&&!chunk.regionalLavaRuntimeOwned&&chunk.regionalLavaColumns?.has(i)))return null;
  const water=surfaceWater(w,x,z);if(water&&!allowWet)return null;
  // Actual solid blocks determine free capacity, including roofs/dikes.
  let cap=0;for(let y=Math.floor(bottom+.5);y<w.chunkSize.height&&cap<LAVA_DEPTH;y++){
   if(w.getBlockId(x,y,z)!==0)break;cap++;
  }
  cap=Math.min(cap,LAVA_DEPTH);if(!cap)return null;
  return {chunk,i,bottom,cap,water};
 }
 add(x,z,bottom,volume,cap=LAVA_DEPTH){
  if(volume<=0||cap<=0)return 0;
  const k=key(x,z)+','+bottom;let c=this.cells.get(k);
  if(!c){if(this.cells.size>=REGIONAL_LAVA_LIMIT)return 0;c={x,z,bottom,volume:0,cool:0};this.cells.set(k,c);}
  if(c.bottom!==bottom)return 0;
  const accepted=Math.max(0,Math.min(volume,cap-c.volume));
  if(accepted>0){c.volume+=accepted;if(accepted>.01||c.cool>=25)c.cool=0;this.mark(x,z);}
  return accepted;
 }
  seedChambers(position){
    const w=this.world;
    for(const chunk of w.chunkIndex?.values()??[]){
      if(!chunk.loaded||naturalProfileAt(w.regions,chunk.position.x+16,chunk.position.z+16)?.processVersion!==2||(!chunk.magmaticInitialColumns?.size&&!chunk.regionalLavaColumns?.size))continue;
      if(Math.hypot(chunk.position.x+16-position.x,chunk.position.z+16-position.z)>96)continue;
      const id=key(Math.floor(chunk.position.x/32),Math.floor(chunk.position.z/32));
      if(this.seededChunks.has(id)){
        if(!chunk.regionalLavaRuntimeOwned){chunk.regionalLavaRuntimeOwned=true;this.dirty.add(id);}
        continue;
      }
      if(this.seededChunks.size>=4096)continue;
      const initial=[...(chunk.magmaticInitialColumns??[]),...(chunk.regionalLavaColumns??[])];
      // Retry under memory pressure; never mark an incomplete chunk as seeded.
      if(this.cells.size+initial.length>REGIONAL_LAVA_LIMIT)continue;
      for(const [i,c] of initial){
        const x=chunk.position.x+i%32,z=chunk.position.z+Math.floor(i/32),col=this.column(x,z,false,c.bottom);
        if(!col||c.top<=c.bottom)continue;
        const admitted=this.add(x,z,c.bottom,Math.min(LAVA_DEPTH,c.top-c.bottom),col.cap);this.ledger.initial+=admitted;
      }
      chunk.regionalLavaRuntimeOwned=true;this.seededChunks.add(id);this.dirty.add(id);this.engine.onChange();break;
    }
  }
  supply(position,clock,dt){
  const w=this.world,seed=w.params.seed,profile=w.regions;
  const gx=Math.floor(position.x/224),gz=Math.floor(position.z/224);
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   const raw=volcanoSite((gx+dx+.5)*224,(gz+dz+.5)*224,seed);
   const site=regionalVolcanoAt(profile,seed,raw.x,raw.z);if(!site)continue;
   const phase=eruptionPhase(site,clock);if(phase.output<=0)continue;
   // A secondary flank fissure, not a teleport from the crater pool.
   const angle=site.activity*2*Math.PI,x=Math.round(site.x+Math.cos(angle)*site.radius*.36),z=Math.round(site.z+Math.sin(angle)*site.radius*.36);
   if(Math.hypot(x-position.x,z-position.z)>96||!regionalVolcanoAt(profile,seed,x,z))continue;
   const col=this.column(x,z);if(!col||col.chunk.naturalWaterGround?.[col.i]!==col.bottom)continue;
   if(![19,61,60].includes(w.getBlockId(x,Math.floor(col.bottom-.5),z)))continue;
   const id=key(Math.round(site.x),Math.round(site.z));
   let source=this.sources.get(id);
   if(!source){if(this.sources.size>=1024)continue;source={remaining:256};this.sources.set(id,source);}
   const supplied=this.add(x,z,col.bottom,Math.min(source.remaining,phase.output*.65*dt),col.cap);source.remaining-=supplied;
   this.ledger.supplied+=supplied;
  }
 }
 update(dt,position,clock,weather={}){
  if(!this.enabled()||!position)return;
  this.elapsed=Math.min(1,this.elapsed+Math.max(0,dt));if(this.elapsed<.5)return;this.elapsed-=.5;
  const started=performance.now();
  const step=.5,w=this.world;this.simulationSeconds=(this.simulationSeconds||0)+step;this.steam=this.steam.filter(e=>(e.life-=step)>0);this.seedChambers(position);this.supply(position,clock,step);
  const local=[...this.cells.values()].filter(c=>Math.hypot(c.x-position.x,c.z-position.z)<=96);
  const n=Math.min(96,local.length),start=local.length?this.cursor%local.length:0;
  let changed=false,conversions=0,visited=0;
  for(let j=0;j<n;j++){
   if(j>0&&performance.now()-started>=2)break;visited++;
   const c=local[(start+j)%local.length],col=this.column(c.x,c.z,true,c.bottom);if(!col||col.bottom!==c.bottom)continue;
   if(Number.isFinite(c.fallTop)&&c.fallUntil!==undefined&&c.fallUntil<this.simulationSeconds){delete c.fallTop;this.mark(c.x,c.z);changed=true;}
   if(c.cool>=25&&c.volume<1)continue; // retained, non-hazardous solid crust
   if(c.volume>col.cap+.001)continue; // displaced by edits: preserve volume, don't teleport
   let moved=0,water=col.water;
   for(const [dx,dz] of SIDE){
    const x=c.x+dx,z=c.z+dz,neighbor=surfaceWater(w,x,z);
    if(neighbor&&neighbor.top>=c.bottom&&neighbor.bottom<=c.bottom+c.volume){water??=neighbor;continue;}
    let dest=this.column(x,z);
    if(c.bottom<col.chunk.hydrologyGround[col.i]-2){
      // A chamber can communicate only through an actual open voxel.
      dest=this.column(x,z,false,c.bottom);
      if(w.getBlockId(x,Math.floor(c.bottom-.5),z)===0)dest=null;
    }
    if(!dest)continue;
    const target=this.cells.get(key(x,z)+','+dest.bottom)??{bottom:dest.bottom,volume:0};
    if(target.bottom!==dest.bottom)continue;
    if(Math.min(c.bottom+c.volume,dest.bottom+dest.cap)<=Math.max(c.bottom,dest.bottom)+.001&&dest.bottom>=c.bottom)continue;
    const amount=lavaTransfer(c,{...target,cap:dest.cap},step);
    if(amount>.0005){const accepted=this.add(x,z,dest.bottom,amount,dest.cap);c.volume-=accepted;moved+=accepted;
     const receiver=this.cells.get(key(x,z)+','+dest.bottom);
     if(receiver&&c.bottom>dest.bottom+.6&&accepted>.0005){receiver.fallTop=c.bottom+c.volume;receiver.fallUntil=(this.simulationSeconds||0)+1.5;this.mark(x,z);}}
   }
   if(moved>0){this.mark(c.x,c.z);changed=true;}
   if(moved>.01)c.cool=0;
   else if(c.volume>0){
    const before=c.cool;c.cool=clamp(c.cool+step*(water?5:1+(weather.rain||0)),0,60);changed||=c.cool!==before;
    if(before<25&&c.cool>=25)this.mark(c.x,c.z);
    if(c.cool>=25&&c.volume>=1&&c.bottom<=74.5&&conversions<2){
     const y=Math.floor(c.bottom+.5),near=Math.abs(c.x-position.x)<1.5&&Math.abs(c.z-position.z)<1.5&&Math.abs(y-position.y)<3;
     if(!near&&w.getBlockId(c.x,y,c.z)===0){
      // Game rule: contact with a supplied water column produces obsidian.
      // Debit finite water through the existing conservative water API.
      const wet=water?this.engine.environment.takeSurface(water,.15):0;
      if(wet>0){this.ledger.vaporized+=wet;if(this.steam.length<128)this.steam.push({x:c.x,y:y+1,z:c.z,life:3,strength:wet});}
      if(w.addBlock(c.x,y,c.z,wet>0?60:19)){
       this.cells.delete(key(c.x,c.z)+','+c.bottom);c.volume-=1;this.ledger.solidified++;c.bottom+=1;this.cells.set(key(c.x,c.z)+','+c.bottom,c);c.cool=0;conversions++;this.mark(c.x,c.z);changed=true;
      }
     }
    }
   }
   if(c.volume<=1e-10){this.cells.delete(key(c.x,c.z)+','+c.bottom);this.mark(c.x,c.z);}
  }
  this.cursor=start+visited;
  // A reloaded chunk receives the saved dynamic cells, even if it is now cold.
  for(const c of this.cells.values()){
   const id=key(Math.floor(c.x/32),Math.floor(c.z/32)),[cx,cz]=coords(id),chunk=w.getChunk?.(cx,cz);
   if(chunk?.loaded&&this.presented.get(id)!==chunk)this.dirty.add(id);
  }
  for(const [id,chunk] of this.presented){const [cx,cz]=coords(id);if(w.getChunk?.(cx,cz)!==chunk)this.presented.delete(id);}
  let budget=2;
  for(const id of this.dirty){
   const [cx,cz]=coords(id),chunk=w.getChunk?.(cx,cz);if(!chunk?.loaded){this.dirty.delete(id);continue;}
   if(budget--<=0)break;
   const layers=[new Map()];for(const c of this.cells.values())if(Math.floor(c.x/32)===cx&&Math.floor(c.z/32)===cz){
    const idx=(c.z-chunk.position.z)*32+c.x-chunk.position.x;
    if(this.column(c.x,c.z,true,c.bottom)){
      let layer=layers.find(m=>!m.has(idx));if(!layer){layer=new Map();layers.push(layer);}
      layer.set(idx,{bottom:c.bottom,top:c.bottom+c.volume,kind:'lava',crust:c.cool>=25&&c.volume<1,fallTop:c.fallTop});
    }
   }
   chunk.dynamicRegionalLavaLayers=layers;chunk.dynamicRegionalLavaColumns=layers[0];chunk.refreshRegionalLava?.();this.presented.set(id,chunk);this.dirty.delete(id);
  }
  this.lastUpdateMs=performance.now()-started;this.maxUpdateMs=Math.max(this.maxUpdateMs||0,this.lastUpdateMs);
  if(changed||this.ledger.supplied!==this.lastSupplied){this.lastSupplied=this.ledger.supplied;this.engine.onChange();}
 }
}

export function validateLavaMemory(raw,invalid=()=>{throw Error('invalidRegionalLava');}){
 const result={};
 if(raw.regionalLavaSeeds!==undefined){
  const rows=raw.regionalLavaSeeds;
  if(!Array.isArray(rows)||rows.length>4096||new Set(rows).size!==rows.length||rows.some(k=>typeof k!=='string'||! /^-?\d+,-?\d+$/.test(k)||k.split(',').some(v=>!Number.isSafeInteger(Number(v))||Math.abs(Number(v))>100000)))return invalid();
  result.regionalLavaSeeds=[...rows];
 }
 if(raw.regionalLavaSources!==undefined){
  const rows=raw.regionalLavaSources,seen=new Set();if(!Array.isArray(rows)||rows.length>1024)return invalid();
  result.regionalLavaSources=rows.map(r=>{
   if(!Array.isArray(r)||r.length!==3||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||!Number.isFinite(r[2])||r[2]<0||r[2]>256||seen.has(r.slice(0,2).join(',')))return invalid();
   seen.add(r.slice(0,2).join(','));return [...r];
  });
 }
 return result;
}
