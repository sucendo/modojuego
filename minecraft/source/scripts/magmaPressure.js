// Aggregate pressure transport through a VERIFIED voxel conduit. The actual
// chamber cells, outlet cells and finite deep reserve share one mass ledger.
// Gameplay units, not a thermodynamic or compressible-fluid CFD model.
export const DEEP_MAGMA_RESERVE=256;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function magmaPressure(volume,capacity,activity=0){
 if(!(capacity>0))return 0;
 return clamp(volume/capacity,0,1)*clamp(activity,0,1);
}
export function magmaRecharge(remaining,pending,free,elapsed){
 const quota=Math.max(0,Math.min(free,Math.max(0,elapsed)*.035));
 const buffered=Math.min(pending,quota),deep=Math.min(remaining,quota-buffered);
 return {buffered,deep,volume:buffered+deep};
}
export function magmaDischarge({volume,capacity,activity,head,requiredHead,free,elapsed,eruptionIntegral,pressureOverride}){
 const pressure=Number.isFinite(pressureOverride)?clamp(pressureOverride,0,1):magmaPressure(volume,capacity,activity);
 const lift=pressure*Math.max(0,head);
 if(lift<=requiredHead||!(eruptionIntegral>0))return 0;
 return Math.max(0,Math.min(volume,free,Math.max(0,elapsed)*.65,eruptionIntegral*.65,(lift-requiredHead)*.035*Math.max(0,elapsed)));
}

// Bounded external input from deep geological melting (gameplay rates).
export function deepMagmaRefill(site,remaining,pending,elapsed){
 const rate=site.state==='active'?.025:site.state==='dormant'?.003:0;
 return Math.max(0,Math.min(DEEP_MAGMA_RESERVE-remaining-pending,rate*Math.max(0,elapsed)));
}
export function craterFeedQuota(site,elapsed,eruptionIntegral){
 return site.state==='extinct'?0:(site.state==='active'?.008:0)*Math.max(0,elapsed)+.35*Math.max(0,eruptionIntegral);
}

// A chamber is a connected group of real liquid-bearing spans, not just
// the central port. Reserve is separate; empty capacity stores no magma.
export function chamberState(spans){
 let capacity=0,volume=0,molten=0,energy=0;
 for(const c of spans){const cap=Math.max(0,c.capacity),v=clamp(c.volume,0,cap),t=clamp(c.temperature,0,1200);capacity+=cap;volume+=v;energy+=v*t;if(t>700)molten+=v;}
 return {capacity,volume,molten,temperature:volume>0?energy/volume:0,fill:capacity>0?volume/capacity:0};
}
