import test from 'node:test';
import assert from 'node:assert/strict';
import {runRegionalLavaAudit} from '../benchmarks/regionalLavaAudit.mjs';

const audit=runRegionalLavaAudit();
const near=(a,b,tolerance=1e-8)=>assert.ok(Math.abs(a-b)<=tolerance, a+' != '+b);

test('audit: continuous supply enlarges a basin with a low spillway',()=>{
 const b=audit.openBasin;
 assert.ok(b.final.liquid>20&&b.final.cells>1);
 assert.ok(b.samples.every((s,i)=>i===0||s.visibleVolume>b.samples[i-1].visibleVolume));
 assert.ok(b.samples.at(-1).beyondSill>0);
 near(b.final.liquid,b.delivered);
 near(b.final.liquid+b.final.pending,b.final.supplied);
 near(b.final.allMaterial,256+b.final.deepGenerated);
 assert.ok(b.maxError<1e-8);
});
test('audit: a saturated legacy outlet retains pending supply instead of creating or deleting magma',()=>{
 const b=audit.highBasin;
 assert.ok(b.final.pending>50,'fixture must overload the outlet');
 near(b.final.allMaterial,256+b.final.deepGenerated);
 near(b.final.liquid+b.final.pending,b.final.supplied);
 assert.ok(b.maxError<1e-8);
});
test('audit: actual active connected source supplies and grows a surface reservoir',()=>{
 const c=audit.connected;
 assert.ok(c.firstDelivery>0&&c.firstDelivery<60,'real route must deliver after finite travel');
 assert.ok(c.surfaceVolume>10&&c.delivered>c.surfaceVolume);
 assert.ok(c.samples.every((s,i)=>i===0||s.surface>c.samples[i-1].surface));
 near(c.admitted-c.delivered,c.final.transit);
 near(c.final.allMaterial,256+c.initial+c.final.deepGenerated);
 assert.ok(c.maxError<1e-8);
});
test('audit: current save validators and restores preserve reserve, transit and stored volume',()=>{
 for(const r of [audit.connected.reload,audit.knownRemote.reload,audit.unknownRemote.reload,audit.solidification.reload]){
  near(r.volumeBefore,r.volumeAfter);near(r.transitBefore,r.transitAfter);near(r.ledgerError,0);
 }
});
test('audit: verified unloaded terrain continues transferring across a chunk boundary, unknown does not',()=>{
 const a=audit.knownRemote,b=audit.unknownRemote;
 assert.ok(a.acrossBoundary>.5&&a.remoteVisited>0);
 near(a.final.allMaterial,2);
 near(b.acrossBoundary,0);near(b.final.allMaterial,2);
 near(a.maxError,0);near(b.maxError,0);
});
test('audit: thermal mobility falls continuously, solidity stops flow',()=>{
 const m=audit.visualAndMobility.states;
 for(let i=1;i<m.length;i++)assert.ok(m[i].transfer<=m[i-1].transfer);
 near(m[0].transfer,.125);near(m.find(s=>s.temperature===800).transfer,.005);
 assert.ok(m.find(s=>s.temperature===701).transfer>0);
 near(m.find(s=>s.temperature===700).transfer,0);
 assert.equal(m.find(s=>s.temperature===700).crust,true);
});
test('audit: cold material becomes real basalt voxel(s), retaining the fractional remainder',()=>{
 const s=audit.solidification;
 near(s.allMaterial,2.4);near(s.coldCells,.4);
 assert.equal(s.formedVoxels,2);assert.deepEqual(s.placed,[19,19]);
 near(s.accountedSolidified,2);near(s.ledgerError,0);
});
test('audit: basal solidification raises the physical floor while molten material remains above',()=>{
 const s=audit.basalGrowth;
 near(s.allMaterial,2);near(s.upperVolume,1);
 assert.deepEqual(s.placed,[61]);assert.ok(s.upperTemperature>700);
 near(s.ledgerError,0);
});
test('audit: quench consumes finite water, emits steam and converts lava to obsidian',()=>{
 const q=audit.waterQuench;
 near(q.allMaterial,1.2);near(q.coldCells,.2);assert.deepEqual(q.placed,[60]);
 assert.ok(q.waterVaporized>0&&q.steam>0);
 near(q.waterRemaining+q.waterVaporized,q.waterBefore);
 near(q.waterLedgerError,0);near(q.ledgerError,0);
});
test('audit: the real transfer produces a finite downhill fall in published mesh data',()=>{
 const f=audit.visualAndMobility.fall;
 assert.ok(f.receiverVolume>0&&f.publishedFallTop>f.physicalTop&&f.downwardVertices>0);
 near(f.balanceError,0);
});

// These are executable desired contracts, intentionally TODO because the
// audit discovered real defects in the reference implementation. A passing
// CI run does NOT mean these requirements have been met. Fix them and remove
// the TODO markers in the follow-up physical correction.
test('audit: high spillway should overflow when excess supply is available', {todo:'5 m3 per-column cap prevents head rising above the 5 m sill'},()=>{
 const b=audit.highBasin;
 assert.ok(b.samples.at(-1).beyondSill>0,'lava remains at the cap while reserve accumulates');
});
test('audit: saturated outlet should advertise physical backpressure',{todo:'legacy source.blocked tests geometry only'},()=>{
 assert.equal(audit.highBasin.outletBlocked,true);
});
test('audit: unsupported skin should remain material, not disappear into a ledger counter',{todo:'onBlockEdit deletes unsupported skin without depositing material'},()=>{
 const s=audit.unsupportedSkin;assert.ok(s.formed&&s.thickness>0);
 near(s.after.allMaterial,s.before.allMaterial);
});
test('audit: conflict during initial adoption must preserve unadmitted pool or defer ownership',{todo:'seedChunk can mark whole pool adopted after accepting only a fraction'},()=>{
 const c=audit.conflictedAdoption;
 assert.ok(!c.runtimeOwned||c.recordedPool>=c.initialPool,'unadmitted static volume hidden');
});

test('audit: thermal elapsed time should not depend on active-cell count',{todo:'fixed .5 s per visited cell under a 96-cell work budget loses elapsed cooling time'},()=>{
 near(audit.singleCooling.mean,audit.loadedCooling.mean,.5);
});
