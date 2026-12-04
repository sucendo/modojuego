// Lazy RGB instance buffer. White is neutral; no new material or draw call.
export function setInstanceTint(mesh,index,tint,makeAttribute){
 if(!mesh||index<0||index>=mesh.instanceMatrix.count)return false;
 const rgb=Array.isArray(tint)?tint:[tint,tint,tint];
 if(!mesh.instanceColor){
  if(rgb.every(v=>v===1))return false;
  mesh.instanceColor=makeAttribute(new Float32Array(mesh.instanceMatrix.count*3).fill(1));
 }
 const attr=mesh.instanceColor,a=attr.array,i=index*3;
 if(rgb.every((v,j)=>Math.abs(a[i+j]-v)<1e-6))return false;
 a[i]=rgb[0];a[i+1]=rgb[1];a[i+2]=rgb[2];
 const range=attr.updateRange;
 if(range){
  if(range.count<0){range.offset=i;range.count=3;}
  else{const end=Math.max(range.offset+range.count,i+3);range.offset=Math.min(range.offset,i);range.count=end-range.offset;}
 }
 attr.needsUpdate=true;
 return true;
}
export function copyInstanceTint(mesh,to,from,makeAttribute){
 if(!mesh.instanceColor)return false;
 return setInstanceTint(mesh,to,Array.from(mesh.instanceColor.array.subarray(from*3,from*3+3)),makeAttribute);
}
export function growInstanceTint(oldMesh,newMesh,makeAttribute){
 if(!oldMesh.instanceColor)return;
 const data=new Float32Array(newMesh.instanceMatrix.count*3).fill(1);
 data.set(oldMesh.instanceColor.array.subarray(0,oldMesh.count*3));
 newMesh.instanceColor=makeAttribute(data);
}
