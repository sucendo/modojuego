// Render-only work queue. Adjacent dirty sectors publish atomically so a
// connected sheet never displays two different generations at a shared edge.
export function connectedDirty(dirty,position={x:0,z:0}){
 const remaining=new Set(dirty),groups=[];
 while(remaining.size){
  const first=remaining.values().next().value,group=[first];remaining.delete(first);
  for(const id of group){
   const [x,z]=id.split(',').map(Number);
   for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
    const n=(x+dx)+','+(z+dz);if(remaining.delete(n))group.push(n);
   }
  }
  groups.push(group);
 }
 const distance=id=>{const [x,z]=id.split(',').map(Number);return Math.hypot(x*16+8-position.x,z*16+8-position.z);};
 for(const group of groups)group.sort((a,b)=>distance(a)-distance(b));
 return groups.sort((a,b)=>distance(a[0])-distance(b[0]));
}
export class VisualWorkQueue{
 constructor(){this.jobs=[];this.completed=0;this.maxSliceMs=0;this.lastSliceMs=0;}
 get pending(){return this.jobs.reduce((n,j)=>n+j.ids.length,0);}
 enqueue(kind,groups,make,publish){for(const ids of groups)this.jobs.push({kind,ids,make,publish,index:0,prepared:[],iterator:null});}
 cancel(predicate=()=>true){const pending={water:new Set(),snow:new Set()},keep=[];for(const j of this.jobs){if(!predicate(j)){keep.push(j);continue;}j.iterator?.return?.();for(const id of j.ids)pending[j.kind].add(id);}this.jobs=keep;return pending;}
 has(kind){return this.jobs.some(j=>j.kind===kind);}
 pump(budget=4,clock=()=>performance.now(),measure=(_,fn)=>fn()){
  const start=clock();
  // Round-robin after a generator step so snow cannot starve behind water.
  while(this.jobs.length){
   const j=this.jobs.shift();
   if(j.index>=j.ids.length){measure(j.kind,()=>j.publish(j.prepared));this.completed++;}
   else{
    if(!j.iterator)j.iterator=j.make(j.ids[j.index]);
    const step=measure(j.kind,()=>j.iterator.next());
    if(step.done){j.prepared.push([j.ids[j.index],step.value]);j.iterator=null;j.index++;}
    this.jobs.push(j);
   }
   if(clock()-start>=budget)break;
  }
  this.lastSliceMs=clock()-start;this.maxSliceMs=Math.max(this.maxSliceMs,this.lastSliceMs);
 }
}
