// Explicit, bounded local diagnostic. No network, storage writes or GPU readback.
const MAX_FRAMES=20000,MAX_EVENTS=500,MAX_SECTIONS=20000,MAX_ZONES=512;
const round=n=>Math.round(n*100)/100;
function stats(values){
 if(!values.length)return {count:0};
 const sorted=values.slice().sort((a,b)=>a-b),sum=values.reduce((a,b)=>a+b,0);
 return {count:values.length,totalMs:round(sum),meanMs:round(sum/values.length),p50Ms:round(sorted[Math.floor((sorted.length-1)*.5)]),p95Ms:round(sorted[Math.floor((sorted.length-1)*.95)]),maxMs:round(sorted.at(-1))};
}
export class PerformanceCapture{
 constructor({clock=()=>performance.now(),context=()=>({}),onState=()=>{},gameVersion='unknown'}={}){this.gameVersion=gameVersion;this.clock=clock;this.context=context;this.onState=onState;this.session=null;this.frame=null;this.running=false;this.sequence=0;}
 start(seconds=30){
  if(this.running)return false;
  const duration=[15,30,60].includes(Number(seconds))?Number(seconds):30;
  this.session={format:'minecraftjs-performance',schema:1,gameVersion:this.gameVersion,startedAt:new Date().toISOString(),durationSeconds:duration,activeMs:0,frames:[],sections:{},outsideGameplaySections:{},events:[],samples:[],zones:{},dropped:{frames:0,events:0,sections:0,zones:0}};
  this.sequence++;this.running=true;this.frame=null;this.wasActive=false;this.nextSample=0;this.captureContext('start');this.onState();return true;
 }
 captureContext(reason){
  if(!this.session)return;
  const begin=this.clock();
  try{const data=this.context();this.session.samples.push({atActiveMs:round(this.session.activeMs),reason,...data,collectionMs:round(this.clock()-begin)});}catch(error){this.event('diagnostic-context-error',{message:String(error?.message||error).slice(0,200)});}
 }
 beginFrame(dt,active,position,width=32){
  if(!this.running)return;
  if(!active){this.wasActive=false;this.frame=null;return;}
  const ms=this.wasActive&&Number.isFinite(dt)&&dt>0?dt*1000:0;
  this.wasActive=true;
  this.frame={atActiveMs:round(this.session.activeMs),frameMs:round(ms),chunk:[Math.floor(position.x/width),Math.floor(position.z/width)],position:[round(position.x),round(position.y),round(position.z)],cpu:{}};
 }
 pause(){this.wasActive=false;this.frame=null;}
 begin(){return this.running?{time:this.clock(),sequence:this.sequence,frame:this.frame}:null;}
 end(name,token,detail=null){
  if(!token||!this.running||token.sequence!==this.sequence)return;
  const ms=round(Math.max(0,this.clock()-token.time));
  const target=token.frame?this.session.sections:this.session.outsideGameplaySections;
  const values=target[name]??(target[name]=[]);
  if(values.length<MAX_SECTIONS)values.push(ms);else this.session.dropped.sections++;
  if(token.frame&&token.frame===this.frame)this.frame.cpu[name]=round((this.frame.cpu[name]||0)+ms);
  if(detail)this.event(name,{durationMs:ms,...detail});
 }
 event(type,detail={}){
  if(!this.running)return;
  if(this.session.events.length>=MAX_EVENTS){this.session.dropped.events++;return;}
  this.session.events.push({type,atActiveMs:round(this.session.activeMs),...detail});
 }
 finishFrame(){
  if(!this.running||!this.frame)return;
  const frame=this.frame;this.frame=null;const s=this.session;
  if(frame.frameMs>0){
   s.activeMs+=frame.frameMs;
   if(s.frames.length<MAX_FRAMES)s.frames.push(frame);else s.dropped.frames++;
   const key=frame.chunk.join(',');let z=s.zones[key];
   if(!z&&Object.keys(s.zones).length<MAX_ZONES)z=s.zones[key]={chunk:frame.chunk,frames:0,totalMs:0,maxMs:0,hitches:0};
   if(z){z.frames++;z.totalMs+=frame.frameMs;z.maxMs=Math.max(z.maxMs,frame.frameMs);if(frame.frameMs>=100)z.hitches++;}else s.dropped.zones++;
  }
  if(s.activeMs>=this.nextSample){this.nextSample=s.activeMs+2000;this.captureContext('periodic');this.onState();}
  if(s.activeMs>=s.durationSeconds*1000)this.stop('duration');
 }
 stop(reason='manual'){
  if(!this.running)return false;
  this.captureContext('end');this.running=false;this.frame=null;this.wasActive=false;this.session.endedAt=new Date().toISOString();this.session.stopReason=reason;this.onState();return true;
 }
 report(){
  if(!this.session)return null;
  const s=this.session,frameStats=stats(s.frames.map(f=>f.frameMs));
  const sections=Object.fromEntries(Object.entries(s.sections).map(([k,v])=>[k,stats(v)]));
  const outsideGameplaySections=Object.fromEntries(Object.entries(s.outsideGameplaySections).map(([k,v])=>[k,stats(v)]));
  const zones=Object.values(s.zones).map(z=>({...z,totalMs:round(z.totalMs),fps:round(z.frames*1000/z.totalMs),meanMs:round(z.totalMs/z.frames)}));
  return {...s,activeMs:round(s.activeMs),summary:{frames:frameStats,averageFps:frameStats.totalMs>0?round(frameStats.count*1000/frameStats.totalMs):null,hitches:s.frames.filter(f=>f.frameMs>=100).length,sections,outsideGameplaySections,zones},notes:['Frame intervals are elapsed wall time since the preceding active frame; CPU timings refer to the current frame. Menu/hidden intervals excluded. Outside-gameplay timings are reported separately.','Section timings are CPU wall time; nested sections overlap and must not be added. renderSubmit is not GPU execution time.','Saved/parked hydraulic records are not necessarily active simulation. Diagnostic is local; no automatic upload.']};
 }
}
