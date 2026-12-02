// Gameplay cooling time, not a thermodynamic temperature in Celsius.
export const LAVA_COOLING_MAX=90;
export const lavaCrustStage=cold=>cold>=90?3:cold>=45?2:cold>=15?1:0;
export function coolLava(cold,dt,{volume,outdoor,sourceRate=0,throughput=0,full=false}){
 if(volume<=.001)return 0;
 // Any significant renewal of molten material or active magma source
 // reheats the surface. Thick reservoirs and covered galleries cool slower.
 if(sourceRate>0||throughput>=.005)return Math.max(0,cold-dt*3);
 if(full)return cold;
 return Math.min(LAVA_COOLING_MAX,cold+dt*(outdoor?1:.5)/Math.max(1,Math.sqrt(volume)));
}
export function solidificationY(node,cold){
 if(cold<LAVA_COOLING_MAX||node.sourceRate>0||node.volume<1||node.roof-node.bottom<1)return null;
 const y=node.bottom+.5;
 return Number.isInteger(y)?y:null;
}
