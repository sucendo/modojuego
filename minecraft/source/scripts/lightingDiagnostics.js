export function lightingSnapshot(lava,torch){
 const rows=[];
 for(const [kind,pool] of [['lava',lava],['torch',torch]]){
  for(let i=0;i<pool.slots.length;i++){
   const s=pool.slots[i],l=pool.lights[i],p=s.current;
   if(!p&&!s.wanted)continue;
   rows.push({kind,slot:i,key:p?.key??null,wanted:s.wanted?.key??null,
    x:l.position.x,y:l.position.y,z:l.position.z,range:l.distance,
    intensity:l.intensity,visible:l.visible,fade:s.fade,
    state:!p?'waiting':p.key!==s.wanted?.key?'fading out':s.fade<1?'fading in':'stable'});
  }
 }
 return rows;
}
export class LightingDiagnostics{
 constructor(lava,torch){
  this.lava=lava;this.torch=torch;this.enabled=false;this.next=0;
  this.button=document.createElement('button');this.button.textContent='Luces';
  this.button.style.cssText='position:fixed;right:8px;top:45%;z-index:1000;font:12px monospace;padding:6px;opacity:.8';
  this.panel=document.createElement('pre');
  this.panel.style.cssText='position:fixed;right:8px;top:calc(45% + 32px);max-width:90vw;max-height:45vh;overflow:auto;z-index:1000;background:#111e;color:#fff;padding:8px;font:11px monospace;pointer-events:none;white-space:pre-wrap';
  this.panel.hidden=true;document.body.append(this.button,this.panel);
  this.button.addEventListener('click',()=>{this.enabled=!this.enabled;this.panel.hidden=!this.enabled;this.next=0;});
 }
 update(now,position){
  if(!this.enabled||now<this.next)return;
  this.next=now+200;
  const rows=lightingSnapshot(this.lava.lightPool,this.torch.stable);
  const f=n=>Number(n).toFixed(2);
  this.panel.textContent='Diagnóstico de luces | '+rows.length+' slots\n'+rows.map(r=>
   r.kind+' #'+r.slot+' '+r.state+' '+(r.visible?'ON':'OFF')+'\n'+
   'Origen: '+(r.key??'-')+' → '+(r.wanted??'-')+'\n'+
   'XYZ: '+[r.x,r.y,r.z].map(f).join(', ')+' | d: '+f(Math.hypot(r.x-position.x,r.y-position.y,r.z-position.z))+'\n'+
   'Alcance: '+f(r.range)+' | I: '+f(r.intensity)+' | fade: '+f(r.fade)).join('\n\n');
 }
}
