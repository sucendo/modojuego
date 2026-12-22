// A fixed-size pool. Retain the identity of each selected emitter; fade
// before moving a light to another emitter. No extra lights during swaps.
export const lightDistance2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2;
export function activationFade(distance,activation,margin=8){
 const t=Math.max(0,Math.min(1,(activation-distance)/margin));return t*t*(3-2*t);
}
export const LIGHT_FADE_IN_MS=850,LIGHT_FADE_OUT_MS=1100;
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
export class StableLightPool{
 constructor(lights){this.lights=lights;this.slots=lights.map(()=>({current:null,wanted:null,fade:0}));this.last=null;}
 clear(){
  this.last=null;
  for(let i=0;i<this.slots.length;i++){
   this.slots[i]={current:null,wanted:null,fade:0};this.lights[i].visible=false;this.lights[i].intensity=0;
  }
 }
 keys(){return new Set(this.slots.flatMap(s=>s.wanted?[s.wanted.key]:[]));}
 select(targets,limit=this.slots.length){
  const wanted=new Map(targets.slice(0,limit).map(t=>[t.key,t]));
  for(let i=0;i<this.slots.length;i++){
   const s=this.slots[i];
   if(i>=limit){this.slots[i]={current:null,wanted:null,fade:0};this.lights[i].visible=false;this.lights[i].intensity=0;continue;}
   const t=wanted.get(s.current?.key)??wanted.get(s.wanted?.key);
   s.wanted=t??null;if(t)wanted.delete(t.key);
  }
  for(const t of wanted.values()){
   const free=this.slots.slice(0,limit).find(s=>!s.wanted&&!s.current)??this.slots.slice(0,limit).find(s=>!s.wanted);
   if(free)free.wanted=t;
  }
 }
 tick(now,pulse=()=>1,isValid=()=>true){
  const dt=this.last===null?16:Math.max(0,Math.min(250,now-this.last));this.last=now;
  let invalidated=false;
  for(let i=0;i<this.slots.length;i++){
   const s=this.slots[i],l=this.lights[i];
   // Physical invalidation is unlike a ranking change: never fade an absent or
   // occluded emitter. Keep a different valid replacement in its slot.
   const samePoint=s.current&&s.wanted&&s.current.key===s.wanted.key&&
    s.current.x===s.wanted.x&&s.current.y===s.wanted.y&&s.current.z===s.wanted.z;
   const wantedValid=!s.wanted||isValid(s.wanted);
   const currentValid=!s.current||(samePoint?wantedValid:isValid(s.current));
   if(!wantedValid){s.wanted=null;invalidated=true;}
   if(!currentValid){s.current=null;s.fade=0;invalidated=true;}
   if(s.current&&s.current.key!==s.wanted?.key){
    s.fade=Math.max(0,s.fade-dt/LIGHT_FADE_OUT_MS);
    if(s.fade===0)s.current=null;
   }
   if(!s.current&&s.wanted){s.current={...s.wanted};s.fade=0;}
   if(s.current&&s.current.key===s.wanted?.key){
    const a=1-Math.exp(-dt/420),p=s.current,t=s.wanted;
    const oldX=p.x,oldY=p.y,oldZ=p.z;
    for(const k of ['x','y','z','range','intensity','activationWeight']){
     const v=t[k]??1;p[k]=mix(p[k]??v,v,a);
    }
    p.color=t.color;
    // A moving source must not interpolate through an opaque voxel.
    if((p.x!==oldX||p.y!==oldY||p.z!==oldZ)&&!isValid(p)){
     s.current={...t};s.fade=0;
    }
    s.fade=Math.min(1,s.fade+dt/LIGHT_FADE_IN_MS);
   }
   const p=s.current;
   l.visible=!!p&&s.fade>.001;l.intensity=0;
   if(p&&l.visible){
    l.position.set(p.x,p.y,p.z);l.color.setHex(p.color);l.distance=p.range;
    l.intensity=p.intensity*ease(s.fade)*(p.activationWeight??1)*pulse(p,now);
   }
  }
  return invalidated;
 }
}
