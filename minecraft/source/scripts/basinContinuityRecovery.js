// Hydraulic continuity is a cache of geometry and inlets. The authoritative
// liquid volume lives in columns/displaced and is never edited here.
const number=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
export function recoverBasinContinuity(columns,rows,maxColumns=4096,maxNodes=16384){
 const byColumn=new Map(columns.map(c=>[c.slice(0,2).join(','),c[2]])),seen=new Set(),out=[];
 let total=0;
 for(const row of rows){
  if(out.length>=maxColumns)break;
  if(!Array.isArray(row)||row.length!==3||!Array.isArray(row[2]))continue;
  const [x,z,spans]=row,id=[x,z].join(','),records=byColumn.get(id);
  if(!Number.isSafeInteger(x)||!Number.isSafeInteger(z)||seen.has(id)||!records||records.length!==spans.length||total+spans.length>maxNodes)continue;
  const floors=new Map(records.map(r=>[r[0],r[1]])),checked=new Set(),safe=[];
  for(const n of spans){
   if(!Array.isArray(n)||n.length!==9)break;
   let [bottom,roof,outdoor,perm,seepTo,seepRate,oceanHead,springHead,links]=n;
   // Do not guess missing physical geometry: park the whole column and let
   // the actual terrain rebuild its spans when loaded.
   if(!floors.has(bottom)||checked.has(bottom)||!number(roof,bottom,255)||roof<=bottom||roof-bottom+1e-8<floors.get(bottom)||typeof outdoor!=='boolean'||!number(perm,0,.002))break;
   checked.add(bottom);
   if(!number(seepRate,0,.03)||!(seepTo===null||floors.has(seepTo)&&seepTo<bottom)){seepTo=null;seepRate=0;}
   if(seepTo===null)seepRate=0;
   if(!number(oceanHead,bottom,255))oceanHead=null;
   if(!number(springHead,bottom,256))springHead=null;
   const safeLinks=[],sides=new Set();
   if(Array.isArray(links))for(const link of links){
    if(safeLinks.length>=4)break;
    if(!Array.isArray(link)||link.length!==3||!Number.isInteger(link[0])||!Number.isInteger(link[1])||Math.abs(link[0])+Math.abs(link[1])!==1||!number(link[2],bottom,255))continue;
    const side=link.slice(0,2).join(',');if(sides.has(side))continue;
    sides.add(side);safeLinks.push([...link]);
   }
   safe.push([bottom,roof,outdoor,perm,seepTo,seepRate,oceanHead,springHead,safeLinks]);
  }
  if(safe.length!==records.length)continue;
  seen.add(id);total+=safe.length;out.push([x,z,safe]);
 }
 return out;
}
