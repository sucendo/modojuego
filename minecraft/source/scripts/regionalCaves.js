// Regional cave v1. Additive cavities preserve the original cave network.
// All horizontal fields are sampled once per column. Inside the voxel loop
// only small integer interval tests are needed. No new voxel IDs or meshes.
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const distance=(b,x,z)=>b?Math.max(b[0]-x,0,x-b[2],b[1]-z,0,z-b[3]):96;
export const CAVE_LABELS=Object.freeze({limestone:'Galerías kársticas y cámaras',granite:'Fracturas y simas',sandstone:'Galerías estratificadas',sedimentary:'Galerías entre estratos',clay:'Cavidades reducidas',volcanic:'Tubos volcánicos secos',mixed:'Cavidades mixtas'});
export function regionalCaveColumn(simplex,params,x,z,surface,regions,rock,{water=false,bank=false,mix=1,type='classic'}={}){
 if(!regions||regions.cavesVersion!==1||!rock||water||bank||mix<1||type==='lava'||surface<13)return null;
 // Leave the entire original roof, the bottom strata and protected
 // rectangles unchanged. Existing water columns and banks keep old caves.
 const d=Math.min(distance(regions.protectedBounds,x,z),distance(regions.geologyProtectedBounds,x,z),distance(regions.cavesProtectedBounds,x,z));
 if(d<=0)return null;
 const blend=smooth(d/96);
 const cover=Math.hypot(x-32,z-32);
 if(cover<64)return null;
 const amp=blend*smooth((cover-64)/32);
 if(amp<=0)return null;
 const ranges=[];
 const n=(a,b,sx,sz=sx)=>simplex.noise((x+a)/sx,(z+b)/sz);
 const bend=n(83,-219,67),fold=rock.fold??0;
 // Absolute elevations, independent of chunk boundaries and surface
 // height. The roof limit is applied only after computing the passage.
 const tube=(axis,center,width,radius)=>{
  if(Math.abs(axis)>=width*amp)return;
  const r=radius*amp*Math.sqrt(Math.max(0,1-(axis/(width*amp))**2));
  if(r<.75)return;
  const lo=Math.max(4,Math.ceil(center-r)),hi=Math.min(surface-5,Math.floor(center+r));
  if(hi-lo>=1)ranges.push([lo,hi]);
 };
 const h1=n(431,-137,34,52),h2=n(-192,341,56,31);
 switch(rock.rock){
 case 'limestone':{
  tube(h1,12+5*bend,.18,3.8);
  tube(h2,25+6*fold,.14,3.2);
  // Larger rounded dissolution chambers along the gallery system.
  const chamber=n(61,177,28,33);
  if(chamber>.38){
   const radius=7.5*smooth((chamber-.38)/.44);
   tube(h1,15+4*bend,.30,radius);
  }
  // Narrow roof/floor teeth carved out of the new chamber envelope,
  // using coherent voxel columns of the original rock, not new meshes.
  if(ranges.length&&n(173,291,3.5)>.54){
   for(const r of ranges)if(r[1]-r[0]>=5){
    const length=1+Math.floor(clamp((n(-311,57,6)+1)*.5)*2);
    if(n(-47,211,4)>0)r[1]-=length;else r[0]+=length;
   }
  }
  break;
 }
 case 'granite':
  // Vertical fractures (narrow plan-view cuts, taller voids).
  tube(h1,18+6*bend,.105,10);
  tube(h2,10+4*fold,.11,4);
  break;
 case 'volcanic':
  // Elongated, low, dry lava-tube geometry. No hot blocks or lava.
  tube(n(417,87,86,19),11+3*bend,.22,2.7);
  tube(n(-93,-217,26,93),22+4*fold,.15,2.5);
  break;
 case 'sandstone':
  tube(h1,11+3*fold,.18,2.4);tube(h2,23+3*fold,.12,2.1);break;
 case 'sedimentary':
  tube(h1,13+2*fold,.17,2.1);tube(h2,29+2*fold,.11,1.9);break;
 case 'clay':
  if(n(91,53,26)>.50)tube(h1,10+2*bend,.14,2);break;
 default:break;
 }
 return ranges.length?ranges:null;
}
export function regionalCaveAt(ranges,y){
 if(!ranges)return false;
 for(const [lo,hi] of ranges)if(y>=lo&&y<=hi)return true;
 return false;
}
