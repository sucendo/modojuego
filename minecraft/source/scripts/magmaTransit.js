// Finite-volume transport along a verified, face-connected voxel path.
// One hop per simulation step, no teleportation or same-step cascade.
// Occupied segments retain their mass when the route becomes unavailable.
export const MAX_TRANSIT_PATH=128,MAX_TRANSIT_SOURCES=1024,MAX_TRANSIT_SEGMENTS=8192;
export const transitVolume=route=>route?.segments.reduce((n,s)=>n+s.volume,0)??0;
// Conservative contact heat exchange (equal specific heat). A frozen plug
// may thaw through contact with hot magma; no new mass or free heat.
export function exchangeMagmaHeat(a,b,dt){
 if(!(a.volume>0&&b.volume>0&&dt>0))return false;
 const q=(a.temperature-b.temperature)*Math.min(.25,dt*.08)*Math.min(a.volume,b.volume);
 if(Math.abs(q)<1e-10)return false;
 a.temperature-=q/a.volume;b.temperature+=q/b.volume;return true;
}
export function advanceMagmaTransit(route,{open,capacity,deliver,mix,cool,mobility,dt,canMove=()=>true}){
 let out=0,changed=false;
 const segments=route.segments;
 for(let i=1;i<segments.length;i++){const a=segments[i-1],b=segments[i];if(open(a.x,a.y,a.z)&&open(b.x,b.y,b.z))changed=exchangeMagmaHeat(a,b,dt)||changed;}
 // Move downstream first, so a newly admitted parcel cannot reach the end
 // in the same step. Cooling happens even while a loaded conduit is blocked.
 for(let i=segments.length-1;i>=0;i--){
  const s=segments[i];if(s.volume<=0||!open(s.x,s.y,s.z))continue;
  const before=s.temperature;s.temperature=cool(s,dt);changed||=before!==s.temperature;
  if(s.temperature<=700)continue;
  const target=i===segments.length-1?route.outlet:segments[i+1];
  if(!open(target.x,target.y,target.z)||!canMove(s,target))continue;
  const amount=Math.min(s.volume,.65*dt*mobility(s.temperature));
  if(amount<=1e-10)continue;
  let accepted=0;
  if(i===segments.length-1){accepted=deliver(route.outlet,amount,s.temperature);out+=accepted;}
  else {
   const free=target.volume>0&&target.temperature<=700?0:Math.max(0,capacity(target)-target.volume);
   accepted=Math.min(free,amount);
   if(accepted>0){target.temperature=mix(target.temperature,target.volume,s.temperature,accepted);target.volume+=accepted;}
  }
  s.volume=Math.max(0,s.volume-accepted);changed||=accepted>0;
 }
 return {out,changed};
}
export function admitMagmaTransit(route,volume,temperature,capacity,mix){
 const s=route.segments[0];if(!s)return 0;
 const accepted=s.volume>0&&s.temperature<=700?0:Math.max(0,Math.min(volume,capacity(s)-s.volume));
 if(accepted>0){s.temperature=mix(s.temperature,s.volume,temperature,accepted);s.volume+=accepted;}
 return accepted;
}
// Strict structural validation for mass-bearing data. Existing saves simply
// omit the field. Never silently discard malformed positive magma volumes.
export function validateMagmaTransit(rows,invalid=()=>{throw Error('invalidMagmaTransit');}){
 if(rows===undefined)return [];
 if(!Array.isArray(rows)||rows.length>MAX_TRANSIT_SOURCES)return invalid();
 const sources=new Set(),occupied=new Set();let count=0;
 const point=(x,y,z)=>Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&Number.isSafeInteger(z)&&Math.abs(x)<=100000&&Math.abs(z)<=100000&&y>=1&&y<80;
 const adjacent=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])===1;
 return rows.map(row=>{
  if(!Array.isArray(row)||![4,5].includes(row.length))return invalid();
  const [sx,sz,outlet,segments,cache]=row,id=sx+','+sz;
  if(!Number.isSafeInteger(sx)||!Number.isSafeInteger(sz)||Math.abs(sx)>100000||Math.abs(sz)>100000||sources.has(id)||!Array.isArray(outlet)||outlet.length!==3||!point(...outlet)||outlet[1]>76||!Array.isArray(segments)||!segments.length||segments.length>MAX_TRANSIT_PATH||(count+=segments.length)>MAX_TRANSIT_SEGMENTS)return invalid();
  sources.add(id);const seen=new Set();let last=null;
  for(const s of segments){
   if(!Array.isArray(s)||s.length!==5||!point(...s.slice(0,3))||!Number.isFinite(s[3])||s[3]<0||s[3]>1||!Number.isFinite(s[4])||s[4]<0||s[4]>1200||last&&!adjacent(last,s))return invalid();
   const k=s.slice(0,3).join(',');if(seen.has(k)||occupied.has(k))return invalid();seen.add(k);occupied.add(k);last=s;
  }
  if(!adjacent(last,outlet)||seen.has(outlet.join(',')))return invalid();
  const result=[sx,sz,[...outlet],segments.map(s=>[...s])];
  // Route cache is optional geometry metadata, not mass. Invalid cache
  // disables remote advancement without rejecting a valid liquid record.
  if(Array.isArray(cache)&&cache.length===2){
   const [prefix,closed]=cache;
   if(Array.isArray(prefix)&&prefix.length>0&&prefix.length+segments.length<=MAX_TRANSIT_PATH&&Array.isArray(closed)&&closed.length<=MAX_TRANSIT_PATH+1&&prefix.every(p=>Array.isArray(p)&&p.length===3&&point(...p))&&prefix.every((p,i)=>i===0||adjacent(prefix[i-1],p))&&adjacent(prefix.at(-1),segments[0])){
    const full=[...prefix,...segments.map(s=>s.slice(0,3)),outlet],keys=new Set(full.map(p=>p.join(',')));
    if(keys.size===full.length&&closed.every(p=>Array.isArray(p)&&p.length===3&&keys.has(p.join(',')))&&new Set(closed.map(p=>p.join(','))).size===closed.length)result.push([prefix.map(p=>[...p]),closed.map(p=>[...p])]);
   }
  }
  return result;
 });
}
