import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const base='http://127.0.0.1:4173/minecraft/';
const samples=[];
async function run(version,url,mobile){
 const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:960,height:540},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
 const page=await context.newPage();page.setDefaultTimeout(25000);
 const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGEERROR '+e);});
 await page.addInitScript(()=>{window.frameTimes=[];let last=performance.now();const tick=t=>{window.frameTimes.push(t-last);last=t;requestAnimationFrame(tick);};requestAnimationFrame(tick);});
 await page.goto(url,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('#world-list')?.children.length===1);
 await page.locator('#open-performance').click();await page.waitForTimeout(500);
 const before=await page.locator('.performance-readout').textContent();
 await page.locator('#performance-panel > button').click();
 await page.evaluate(()=>window.frameTimes=[]);
 if(mobile)await page.locator('#start-game').tap();else await page.locator('#start-game').click();
 await page.waitForFunction(()=>document.querySelector('#overlay').hidden);
 if(!mobile)await page.keyboard.press('F3');
 await page.waitForTimeout(10000);
 const frames=await page.evaluate(()=>{const a=window.frameTimes.slice(1).sort((a,b)=>a-b);return {samples:a.length,median:a[Math.floor(a.length*.5)],p95:a[Math.floor(a.length*.95)],max:a.at(-1),hitches:a.filter(v=>v>=100).length};});
 const clocks=await page.evaluate(()=>({time:document.querySelector('#game-time').textContent,session:document.querySelector('#timer-session').textContent}));
 let diagnostics=await page.locator('.performance-readout').textContent();
 if(mobile)await page.locator('[data-touch="menu"]').tap();else {await page.evaluate(()=>document.exitPointerLock());await page.waitForFunction(()=>!document.querySelector('#overlay').hidden);}
 if(!await page.locator('#performance-panel').isHidden())await page.locator('#performance-panel > button').click();
 await page.locator('#new-world-type').selectOption('lava');await page.locator('#new-world-name').fill('Perf lava');await page.locator('#create-world').click();await page.waitForFunction(()=>!document.querySelector('#create-world').disabled);
 const result=await page.locator('#create-world-result').textContent();assert.match(result,/New world created|Nuevo mundo creado|Monde créé/);
 assert.equal(await page.locator('#world-list').locator('.world-row').count(),2);assert.deepEqual(errors,[]);
 console.log('AUDIT '+JSON.stringify({version,mobile,frames,clocks,before,diagnostics,result}));samples.push({version,mobile,frames});await context.close();
}
try{
 await run('11.10.0',base,false);await run('11.10.1',base+'source/dist/',false);await run('11.10.1',base+'source/dist/',true);
 console.log('AUDIT summary '+JSON.stringify(samples));
}finally{await browser.close();}
