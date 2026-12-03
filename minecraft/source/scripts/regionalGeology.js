import {regionalClimateWeights} from './worldRegions.js';
export const GEOLOGY_LABELS=Object.freeze({granite:'Granítica',limestone:'Caliza',sandstone:'Arenisca',sedimentary:'Sedimentaria',clay:'Arcillosa',mixed:'Mixta',volcanic:'Volcánica'});
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const distance=(b,x,z)=>b?Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]):96;
// Column profile only once per generated column, not per frame or voxel.
// A coherent noise field mixes the geology of neighboring regions and
// grades into old stone without changing any protected voxel.
export function regionalGeologyColumn(simplex,params,x,z,profile,{water=false,bank=false,mix=1,type='classic'}={}){
 if(!profile||profile.geologyVersion!==1||type==='lava'||water||bank||mix<1)return null;
 const protection=Math.min(distance(profile.protectedBounds,x,z),distance(profile.geologyProtectedBounds,x,z));
 if(protection<=0)return null;
 const blend=smooth(protection/96);
 const field=clamp(.5+.5*simplex.noise((x+231)/29,(z-77)/29),0,.999999);
 const weights=regionalClimateWeights(profile,params.seed,x,z);
 let roll=field;
 let rock=null;
 for(const {region,weight} of weights){
  if(!region)continue;
  const w=weight*blend;
  if(roll<w){rock=region.geology;break;}
  roll-=w;
 }
 if(!rock)return null;
 const fold=simplex.noise((x-89)/65,(z+137)/65);
 const deposit=simplex.noise((x+62)/24,(z-193)/24);
 const intrusion=simplex.noise((x-111)/110,(z+311)/110);
 const copper= simplex.noise((x+391)/37,(z-61)/37);
 // Mixed regions contain broad local rock bodies, not random single cubes.
 if(rock==='mixed')rock=intrusion<-.22?'granite':intrusion>.22?'limestone':'sedimentary';
 return {rock,fold,deposit,intrusion,copper};
}
// Preserve bedrock, all preexisting ore IDs, air and construction. Only
// replace naturally generated solid material. Layer boundaries undulate.
export function regionalUndergroundBlock(simplex,x,y,z,surface,id,p){
 if(!p||y<=2||y>=surface||![2,3,8,27].includes(id))return id;
 const depth=surface-y,fold=Math.round(p.fold*5);
 if(id===2||id===8){
  if(depth===1)return id;
  if(p.rock==='clay'&&p.deposit>-.45)return 55;
  if(p.rock==='sedimentary'&&p.deposit>.30)return depth<=3?55:56;
  if(p.rock==='sandstone'&&depth>=3)return p.deposit>.35?56:59;
  if(p.rock==='granite'&&p.deposit>.43)return 56;
  if(p.rock==='volcanic'&&depth>=2)return 61;
  return id;
 }
 // Copper is a coherent, relatively shallow vein; never overwrites an
 // existing coal, iron, gold, emerald or diamond deposit.
 if(y>=7&&y<=35&&depth>=5&&p.copper>.04&&
   simplex.noise3d((x+129)/11,(y-37)/5,(z-113)/11)>(p.rock==='granite'||p.rock==='volcanic'?.68:.79))return 62;
 if(id===27&&y<9+fold)return id;
 switch(p.rock){
  case 'granite':return 57;
  case 'limestone':return depth<9+fold&&p.deposit>.30?59:depth>24+fold&&p.intrusion<-.25?57:58;
  case 'sandstone':return depth<9+fold&&p.deposit>.35?56:depth>22+fold&&p.intrusion>.15?58:59;
  case 'sedimentary':{const band=((depth+fold)%22+22)%22;return band<4?55:band<7?56:band<15?59:58;}
  case 'clay':return depth<10+fold?55:depth<15+fold?56:58;
  case 'volcanic':{const band=((depth+fold)%19+19)%19;return band<2&&p.deposit>.05?60:band<8?61:19;}
  default:return id;
 }
}
