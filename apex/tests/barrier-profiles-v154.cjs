'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const core=fs.readFileSync('apex/parts/part-024.txt','utf8'),gl=fs.readFileSync('apex/parts/part-025.txt','utf8');
const start=core.indexOf('function apexBarrierJointNormals('),end=core.indexOf('function apexSvgConcreteFenceInward(',start);
assert.ok(start>=0&&end>start);
const c={Math,Number};vm.createContext(c);vm.runInContext(core.slice(start,end),c);
const n=c.apexBarrierJointNormals([[0,0],[4,0],[4,3]]);
assert.ok(Math.abs(n[1][0]+1)<1e-9&&Math.abs(n[1][1]-1)<1e-9);
const sg={q:[[0,0,0],[4,1,0],[4,2,0],[0,1,0]],n0:n[0],n1:n[1],station:0,first:true,last:false};
const counts={};
for(const kind of ['CONCRETE','TECPRO','SAFER','TYRE','GUARDRAIL','PIT_WALL']){
 const f=c.apexBarrierVisualFaces(sg,{barrierKind:kind,width:.8});
 assert.ok(f.length>2,kind);
 assert.ok(f.every(x=>x.q.length===4&&x.q.flat().every(Number.isFinite)),kind+' finite');
 counts[kind]=f.length;
}
assert.ok(counts.GUARDRAIL>counts.PIT_WALL);
assert.ok(counts.TYRE>counts.PIT_WALL);
assert.equal(c.apexBarrierVisualFaces({...sg,q:[sg.q[0],sg.q[0],sg.q[3],sg.q[3]]},{width:.8}).length,0);
assert.match(core,/sg\.visualFaces=apexBarrierVisualFaces\(sg,it\)/);
assert.match(gl,/sg\.visualFaces=apexBarrierVisualFaces\(sg,it\)/);
console.log(JSON.stringify({ok:true,counts}));
