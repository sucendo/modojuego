import {advancedSurfaceHeight,V10_HEIGHT} from './terrainV10.js';
import {regionalReliefHeight} from './regionalRelief.js';
import {freezeColumn} from './hydrologyV112.js';
// One outgoing edge per vertex. Every edge strictly decreases (height, rank),
// so tributaries share their downstream path without discovery-order joins.
export const DRAINAGE_GRID=24,DRAINAGE_CACHE=8192;
const DIRS=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],nets=new Map();
const key=(x,z)=>x+','+z;
const hash=(x,z,seed)=>{let n=Math.imul(x,73856093)^Math.imul(z,19349663)^seed;n=Math.imul(n^(n>>>16),0x45d9f3b);return (n^(n>>>16))>>>0;};
const lower=(a,b)=>a.height<b.height||a.height===b.height&&(a.rank<b.rank||a.rank===b.rank&&(a.gx<b.gx||a.gx===b.gx&&a.gz<b.gz));
export class RegionalDrainage{
 constructor(heightAt,sea=4,seed=0){this.heightAt=heightAt;this.sea=sea;this.seed=seed;this.nodes=new Map();this.areas=new Map();}
 node(gx,gz){
  const id=key(gx,gz);if(this.nodes.has(id))return this.nodes.get(id);
  if(this.nodes.size>=DRAINAGE_CACHE){this.nodes.clear();this.areas.clear();}
  const x=gx*DRAINAGE_GRID+12,z=gz*DRAINAGE_GRID+12,n={id,gx,gz,x,z,height:this.heightAt(x,z),rank:hash(gx,gz,this.seed)};
  this.nodes.set(id,n);return n;
 }
 at(x,z){return this.node(Math.floor(x/DRAINAGE_GRID),Math.floor(z/DRAINAGE_GRID));}
 outlet(n){
  if(n.height<=this.sea+1)return null;
  if(n.down!==undefined)return n.down?this.node(...n.down):null;
  let best=null;
  for(const [dx,dz] of DIRS){const b=this.node(n.gx+dx,n.gz+dz);if(lower(b,n)&&(!best||lower(b,best)))best=b;}
  n.down=best?[best.gx,best.gz]:null;return best;
 }
 incoming(n){return DIRS.map(([dx,dz])=>this.node(n.gx+dx,n.gz+dz)).filter(a=>this.outlet(a)?.id===n.id);}
 area(n,depth=8){
  if(depth===0)return 1;
  const id=n.id+':'+depth;if(this.areas.has(id))return this.areas.get(id);
  const area=Math.min(512,1+this.incoming(n).reduce((sum,a)=>sum+this.area(a,depth-1),0));
  if(this.areas.size>=32768)this.areas.clear();this.areas.set(id,area);return area;
 }
 sample(x,z,base,seed=this.seed,type='classic'){
  const dry={height:base,waterY:null,kind:null,bank:false,ice:false,stable:true,source:false};
  if(type==='lava'||Math.hypot(x-32,z-32)<48)return dry;
  const center=this.at(x,z);let winner=null;
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   const n=this.node(center.gx+dx,center.gz+dz),area=this.area(n);if(area<6||n.height<=this.sea+1)continue;
   const down=this.outlet(n),width=down?Math.min(6,1.3+Math.log2(area)*.65):Math.min(10,3+Math.sqrt(area)*1.3);
   const vx=down?down.x-n.x:0,vz=down?down.z-n.z:0,length=vx*vx+vz*vz;
   const t=length?Math.max(0,Math.min(1,((x-n.x)*vx+(z-n.z)*vz)/length)):0;
   const distance=Math.hypot(x-n.x-vx*t,z-n.z-vz*t),score=distance-width;
   if(score>10||winner&&(score>winner.score||score===winner.score&&n.id>winner.n.id))continue;
   winner={n,down,width,t,distance,score};
  }
  if(!winner)return dry;
  const {n,down,width,t,distance}=winner,top=Math.round(n.height+(down?down.height-n.height:0)*t-1)+.5;
  const bed=Math.max(1,Math.floor(top-1.5)),blend=Math.max(0,Math.min(1,(distance-width)/10));
  const height=Math.min(base,Math.round(bed+(base-bed)*blend*blend*(3-2*blend)));
  if(distance>width||top<=height+.5)return {...dry,height,bank:true};
  const kind=down?'river':'lake',waterY=top-.25;
  return {height,waterY,kind,bank:true,stable:true,source:Math.hypot(x-n.x,z-n.z)<.75&&!this.incoming(n).some(a=>this.area(a)>=6),
   ice:freezeColumn(type,seed,x,z,waterY,kind),flowX:down?down.x-n.x:0,flowZ:down?down.z-n.z:0,waterfall:!!down&&n.height-down.height>=2,watershed:n.id};
 }
}
export function drainageFor(simplex,params,type,profile){
 const id=JSON.stringify([params.seed,params.terrain,type,profile]);if(nets.has(id))return nets.get(id);
 if(nets.size>=3)nets.delete(nets.keys().next().value);
 const at=(x,z)=>{const base=advancedSurfaceHeight(simplex,params,type,x,z,V10_HEIGHT);return regionalReliefHeight(simplex,params,type,x,z,base,profile,V10_HEIGHT);};
 const net=new RegionalDrainage(at,params.terrain.waterOffset,params.seed);nets.set(id,net);return net;
}
