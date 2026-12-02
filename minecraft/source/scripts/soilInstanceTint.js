// Lazy RGB instance buffer. White is neutral; no new material or draw call.
export function setInstanceTint(mesh,index,tint,makeAttribute){
 if(!mesh||index<0||index>=mesh.instanceMatrix.count)return false;
 if(!mesh.instanceColor){
  if(tint===1)return false;
  mesh.instanceColor=makeAttribute(new Float32Array(mesh.instanceMatrix.count*3).fill(1));
 }
 const attr=mesh.instanceColor,a=attr.array,i=index*3;
 if(Math.abs(a[i]-tint)<1e-6&&Math.abs(a[i+1]-tint)<1e-6&&Math.abs(a[i+2]-tint)<1e-6)return false;
 a[i]=a[i+1]=a[i+2]=tint;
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
 return setInstanceTint(mesh,to,mesh.instanceColor.array[from*3],makeAttribute);
}
export function growInstanceTint(oldMesh,newMesh,makeAttribute){
 if(!oldMesh.instanceColor)return;
 const data=new Float32Array(newMesh.instanceMatrix.count*3).fill(1);
 data.set(oldMesh.instanceColor.array.subarray(0,oldMesh.count*3));
 newMesh.instanceColor=makeAttribute(data);
}
