// Compact hydraulic observations, independent of chunks, voxels and meshes.
// Unknown terrain stays closed. A cached wet column cannot donate fresh water.
export const LAVA_TERRAIN_LIMIT=16384;
const key=(x,z,bottom)=>[x,z,bottom].join(',');
export function validateLavaTerrain(rows,invalid=()=>{throw Error('invalidRegionalLavaTerrain');}){
 if(rows===undefined)return [];
 if(!Array.isArray(rows)||rows.length>LAVA_TERRAIN_LIMIT)return invalid();
 const seen=new Set();return rows.map(r=>{
  if(!Array.isArray(r)||![8,9].includes(r.length)||r.slice(0,2).some(v=>!Number.isSafeInteger(v)||Math.abs(v)>100000)||
   r.slice(2,7).some(v=>!Number.isFinite(v))||r[2]<.5||r[2]>75.5||r[2]%1!==.5||!Number.isInteger(r[3])||r[3]<0||r[3]>5||r[2]+r[3]>79.5||
   r.slice(4,6).some(v=>v<-.5||v>79.5||v%1!==.5)||!Number.isInteger(r[6])||r[6]<0||r[6]>255||typeof r[7]!=='boolean'||(r.length===9&&(!Number.isFinite(r[8])||r[8]<r[2]+r[3]||r[8]>79.5)))return invalid();
  const id=key(...r);if(seen.has(id))return invalid();seen.add(id);return [...r];
 });
}
export class RegionalLavaTerrain{
 constructor(){this.rows=new Map();this.surfaces=new Map();this.byColumn=new Map();this.misses=0;this.limitHits=0;}
 observe(x,z,bottom,cap,ground,naturalGround,floorId,wet,openTop=null){
  const id=key(x,z,bottom),row=[x,z,bottom,cap,ground,naturalGround,floorId,wet];
  if(!this.rows.has(id)&&this.rows.size>=LAVA_TERRAIN_LIMIT){this.limitHits++;return false;}
  const old=this.rows.get(id);
  const verified=Math.max(bottom+cap,openTop??0,old?.[8]??0);
  if(verified>bottom+cap)row.push(verified);
  this.rows.set(id,row);
  const column=x+','+z;if(!this.byColumn.has(column))this.byColumn.set(column,new Set());this.byColumn.get(column).add(id);
  if(bottom===ground)this.surfaces.set(x+','+z,id);
  return !old||row.some((v,i)=>v!==old[i]);
 }
 read(x,z,bottom=null){
  const row=this.rows.get(bottom===null?this.surfaces.get(x+','+z):key(x,z,bottom));
  if(!row){this.misses++;return null;}
  const [,,floor,cap,ground,naturalGround,floorId,wet]=row;
  return {bottom:floor,cap,ground,naturalGround,floorId,wet,openTop:row[8]??floor+cap,chunk:null,remote:true};
 }
 openingAt(x,z,low,high){
  for(const id of this.byColumn.get(x+','+z)??[]){
   const row=this.rows.get(id),top=row[8]??row[2]+row[3];
   if(row[3]>0&&row[6]&&!row[7]&&Math.min(high,top)>Math.max(low,row[2])+.001)return this.read(x,z,row[2]);
  }
  this.misses++;return null;
 }
 extendOpening(x,z,bottom,top){
  const row=this.rows.get(key(x,z,bottom));
  if(!row||top<=(row[8]??bottom+row[3]))return false;
  row[8]=Math.min(79.5,top);return true;
 }
 invalidate(x,z){
  const column=x+','+z;for(const id of this.byColumn.get(column)??[])this.rows.delete(id);
  this.byColumn.delete(column);this.surfaces.delete(column);
 }
 snapshot(){return [...this.rows.values()].map(r=>[...r]);}
 restore(rows){for(const r of rows??[])this.observe(...r);}
}
