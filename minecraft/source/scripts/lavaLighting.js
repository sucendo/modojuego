import * as THREE from 'three';
export class LavaLighting{
 constructor(scene,world){
  this.world=world;this.next=0;
  this.lights=Array.from({length:2},()=>{const l=new THREE.PointLight(0xff691e,1.8,9,2);l.castShadow=false;l.visible=false;scene.add(l);return l;});
 }
 update(position,now,quality){
  if(quality==='low'){for(const l of this.lights)l.visible=false;this.next=0;return;}
  if(now<this.next)return;this.next=now+750;
  const w=this.world,limit=quality==='medium'?1:2,nearest=[];
  if(w.type!=='lava'&&!w.regions?.regions?.some(r=>r.id==='volcanic')){for(const l of this.lights)l.visible=false;return;}
  const consider=(x,y,z,band)=>{
   if(band<2)return;
   const d=(x-position.x)**2+(y-position.y)**2+(z-position.z)**2;if(d>100||nearest.length>=32&&d>=nearest[nearest.length-1].d)return;
   // Maintain a bounded list even in a huge lake.
   nearest.push({x,y,z,d,band});nearest.sort((a,b)=>a.d-b.d);if(nearest.length>32)nearest.pop();
  };
  const n=w.chunkSize.width,cx=Math.floor(position.x/n),cz=Math.floor(position.z/n);
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
   const chunk=w.getChunk(cx+dx,cz+dz);if(!chunk?.loaded)continue;
   for(const cells of [chunk.regionalLavaRuntimeOwned?null:chunk.regionalLavaColumns,...(chunk.dynamicRegionalLavaLayers??[chunk.dynamicRegionalLavaColumns])]){
    for(const [i,c] of cells??[])if(!c.crust&&c.top-c.bottom>.025)consider(chunk.position.x+i%n,c.top+.15,chunk.position.z+Math.floor(i/n),c.thermalBand??3);
   }
   if(w.type==='lava')for(let i=0;i<(chunk.waterColumns?.length??0);i++){const c=chunk.waterColumns[i];if(c?.kind==='lava'&&c.depth>.025&&(c.coolingStage??0)<2)consider(chunk.position.x+i%n,c.y+.40,chunk.position.z+Math.floor(i/n),3);}
  }
  const picked=[];
  for(const p of nearest){if(picked.every(q=>(q.x-p.x)**2+(q.y-p.y)**2+(q.z-p.z)**2>9))picked.push(p);if(picked.length>=limit)break;}
  this.lights.forEach((l,i)=>{const p=picked[i];l.visible=!!p;if(p){l.position.set(p.x,p.y,p.z);l.intensity=p.band===3?1.8:1.05;}});
 }
}
