import { chromium } from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('audit-results',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const results=[];
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const safe=async(fn)=>{try{return await fn();}catch(e){return {error:String(e).slice(0,400)}}};
const report=(step,data)=>{const entry={step,...data};results.push(entry);console.log('AUDIT '+JSON.stringify(entry));};
try{
 for(let n=0;n<50;n++){try{if((await fetch('http://127.0.0.1:4173/')).ok)break;}catch{}await pause(250);}
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 const page=await ctx.newPage();page.setDefaultTimeout(12000);
 const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGEERROR '+e);});page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE '+m.text().slice(0,350));});
 await page.addInitScript(()=>{window.auditFrames=[];let previous=performance.now();function frame(t){window.auditFrames.push(t-previous);if(window.auditFrames.length>400)window.auditFrames.shift();previous=t;requestAnimationFrame(frame);}requestAnimationFrame(frame);});
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded',timeout:30000});
 const hud=()=>page.evaluate(()=>({total:document.querySelector('#timer-total')?.textContent,session:document.querySelector('#timer-session')?.textContent,time:document.querySelector('#game-time')?.textContent,day:document.querySelector('#game-day')?.textContent,menu:!document.querySelector('#overlay')?.hidden,touch:!document.querySelector('#touch-controls')?.hidden,active:document.querySelector('#active-world-name')?.textContent,usage:document.querySelector('#world-storage-usage')?.textContent}));
 report('initial',await safe(async()=>{await page.locator('#touch-controls').waitFor({state:'attached'});await page.waitForTimeout(1500);return {title:await page.title(),hud:await hud(),errors:[...errors]};}));
 report('mobile play',await safe(async()=>{await page.locator('#start-game').tap();await page.waitForTimeout(1000);const before=await hud();await page.waitForTimeout(6500);const after=await hud();const frames=await page.evaluate(()=>{const a=window.auditFrames.slice(-120).sort((x,y)=>x-y);return {samples:a.length,median:a[Math.floor(a.length/2)],p95:a[Math.floor(a.length*.95)],max:a.at(-1)};});return {before,after,frames};}));
 report('touch actions',await safe(async()=>{for(const action of ['jump','tool','use','action']){await page.locator('[data-touch="'+action+'"]').tap();}await page.locator('[data-touch="inventory"]').tap();const inventory=await page.locator('#inventory-overlay').isVisible();await page.locator('#inventory-resume').tap();await page.locator('[data-touch="menu"]').tap();return {inventory,hud:await hud()};}));
 for(const type of ['lava','ocean','snow','desert','jungle','classic']){
  report('create '+type,await safe(async()=>{await page.locator('#new-world-name').fill('Audit '+type);await page.locator('#new-world-type').selectOption(type);await page.locator('#new-world-seed').fill('1234');await page.locator('#create-world').tap();await page.waitForFunction(()=>!document.querySelector('#create-world').disabled,{},{timeout:20000});const status=await page.locator('#create-world-result').textContent();const save=await page.evaluate(()=>{const i=JSON.parse(localStorage.getItem('minecraftjs_worlds_v2'));const s=JSON.parse(localStorage.getItem('minecraftjs_slot_'+i.activeId));return {count:i.worlds.length,type:s.world.type,seed:s.world.params.seed,position:s.player.position,hydrologyBytes:JSON.stringify(s.world.hydrology).length};});return {status,save,hud:await hud()};}));
 }
 report('quota protection',await safe(async()=>{await page.evaluate(()=>{const original=Storage.prototype.setItem;const idx=JSON.parse(localStorage.getItem('minecraftjs_worlds_v2'));Storage.prototype.setItem=function(k,v){if(k.startsWith('minecraftjs_slot_')&&k!=='minecraftjs_slot_'+idx.activeId)throw new DOMException('Audit full','QuotaExceededError');return original.call(this,k,v);};});await page.locator('#new-world-type').selectOption('lava');await page.locator('#create-world').tap();await page.waitForFunction(()=>!document.querySelector('#create-world').disabled,{},{timeout:20000});return {status:await page.locator('#create-world-result').textContent(),hud:await hud()};}));
 report('page errors',{errors});await safe(()=>page.screenshot({path:'audit-results/mobile-menu.png',timeout:10000}));await ctx.close();
}finally{await writeFile('audit-results/results.json',JSON.stringify(results,null,2));await browser.close();}
