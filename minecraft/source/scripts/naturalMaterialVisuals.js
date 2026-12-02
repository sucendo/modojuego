// Pure visual rules. No simulation, new block IDs or extra draw calls.
export const FACED_NATURAL_IDS=Object.freeze([54,58,59]);
export const hasNaturalFaceAtlas=id=>FACED_NATURAL_IDS.includes(id);
export function naturalFaceUV(face,u,v){
 // Three.js BoxGeometry face order: +X,-X,+Y,-Y,+Z,-Z.
 // The right tile is horizontal; inset by half a pixel to prevent atlas bleed.
 const horizontal=face===2||face===3;
 return [(horizontal?32:0)/64+(0.5+31*u)/64,(0.5+31*v)/32];
}
export function naturalBlockQuarterTurn(id,x,y,z){
 if(id<54||id>62)return 0;
 let h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791)^Math.imul(id,1597334677);
 h=Math.imul(h^(h>>>16),0x45d9f3b);
 return (h^(h>>>16))&3;
}
