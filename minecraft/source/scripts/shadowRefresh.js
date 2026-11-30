// Retain the full-resolution shadow map until a caster or the sun changes.
// Only moving animals require periodic refresh when all other inputs are stable.
const intervals={high:83,medium:125,low:167};
export class ShadowRefresh {
  constructor(){this.last=-Infinity;this.signature=null;this.active=false;this.updates=0;}
  update({now,enabled,revision,light,target,casters=0,animated=false,quality='high',force=false}){
    if(!enabled){this.active=false;return false;}
    const signature=[revision,casters,light.x,light.y,light.z,target.x,target.y,target.z].join('|');
    const due=force||!this.active||signature!==this.signature||
      (animated&&now-this.last>=(intervals[quality]??intervals.high));
    this.active=true;
    if(!due)return false;
    this.signature=signature;this.last=now;this.updates++;return true;
  }
}
