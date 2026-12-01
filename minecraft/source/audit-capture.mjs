import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
try {
 for(const mobile of [false,true]){
  const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:960,height:540},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1,acceptDownloads:true});
  const page=await context.newPage();page.setDefaultTimeout(45000);
  const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGEERROR '+e);});
  await page.goto('http://127.0.0.1:4173/minecraft/source/dist/',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#world-list')?.children.length===1);
  await page.locator('#open-performance').click();
  await page.locator('#capture-duration').selectOption('15');
  await page.locator('#capture-start').click();
  assert.ok(await page.locator('#capture-hud').isVisible());
  if(mobile)await page.locator('#start-game').tap();else await page.locator('#start-game').click();
  await page.waitForFunction(()=>document.querySelector('#overlay').hidden);
  await page.waitForTimeout(6000);
  if(mobile)await page.locator('[data-touch="menu"]').tap();else await page.evaluate(()=>document.exitPointerLock());
  await page.waitForFunction(()=>!document.querySelector('#overlay').hidden);
  await page.locator('#open-performance').click();
  if(await page.locator('#capture-stop').isEnabled())await page.locator('#capture-stop').click();
  const download=page.waitForEvent('download');await page.locator('#capture-export').click();const file=await download;
  const r=JSON.parse(await readFile(await file.path(),'utf8'));
  assert.equal(r.format,'minecraftjs-performance');assert.equal(r.gameVersion,'11.9.3');assert.ok(r.frames.length>0);assert.ok(r.summary.zones.length>0);assert.ok(r.summary.sections.renderSubmit.count>0);
  assert.ok(r.samples[0].water);assert.ok(r.samples[0].device);assert.equal(r.events.filter(e=>e.type==='diagnostic-context-error').length,0);
  assert.deepEqual(errors,[]);
  console.log('AUDIT '+JSON.stringify({mobile,frames:r.frames.length,activeMs:r.activeMs,sections:Object.keys(r.summary.sections),samples:r.samples.length,export:file.suggestedFilename()}));
  await context.close();
 }
}finally{await browser.close();}
