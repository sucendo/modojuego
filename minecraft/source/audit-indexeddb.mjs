import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
page.setDefaultTimeout(30000);
const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGEERROR '+e);});
const url='http://127.0.0.1:4173/minecraft/';
const create=async(type,name)=>{await page.locator('#new-world-name').fill(name);await page.locator('#new-world-type').selectOption(type);await page.locator('#create-world').tap();await page.waitForFunction(()=>!document.querySelector('#create-world').disabled);assert.match(await page.locator('#create-world-result').textContent(),/New world created|Nuevo mundo creado|Monde créé/);};
const idb=()=>page.evaluate(async()=>{const req=indexedDB.open('minecraftjs_world_storage',1);const db=await new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});const tx=db.transaction('records','readonly'),store=tx.objectStore('records');const read=k=>new Promise((resolve,reject)=>{const r=store.get(k);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});const index=JSON.parse(await read('minecraftjs_worlds_v2'));const slot=JSON.parse(await read('minecraftjs_slot_'+index.activeId));const marker=await read('migration_complete_v1');db.close();return {index,slot,marker};});
try{
 await page.goto(url,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#world-list')?.children.length===1);await create('snow','Legacy snow');
 const old=await page.evaluate(()=>localStorage.getItem('minecraftjs_worlds_v2'));assert.equal(JSON.parse(old).worlds.length,2);
 await page.goto(url+'source/dist/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#world-list')?.children.length===2);
 let saved=await idb();assert.equal(saved.index.worlds.length,2);assert.equal(saved.slot.world.type,'snow');assert.equal(saved.marker,true);
 assert.equal(await page.evaluate(()=>localStorage.getItem('minecraftjs_worlds_v2')),old);
 console.log('AUDIT migration of two real legacy worlds passed');
 await create('lava','Indexed lava');saved=await idb();assert.equal(saved.index.worlds.length,3);assert.equal(saved.slot.world.type,'lava');assert.ok(saved.slot.player.position[1]<72);const lava=saved.index.activeId;
 await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#world-list')?.children.length===3);
 saved=await idb();assert.equal(saved.index.activeId,lava);assert.equal(saved.slot.world.type,'lava');
 console.log('AUDIT creation and reload in IndexedDB passed');
 await page.locator('#start-game').tap();await page.waitForTimeout(3000);await page.locator('[data-touch="menu"]').tap();
 await page.locator('#save-game').tap();await page.waitForTimeout(1000);
 saved=await idb();assert.ok(saved.slot.playtime.totalMs>0);
 console.log('AUDIT mobile play and async save passed');
 assert.equal(await page.evaluate(()=>localStorage.getItem('minecraftjs_worlds_v2')),old);
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
