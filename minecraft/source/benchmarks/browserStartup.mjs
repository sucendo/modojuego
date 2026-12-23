import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile,stat } from 'node:fs/promises';
import { resolve,extname,sep } from 'node:path';
import assert from 'node:assert/strict';
const candidate=resolve('dist');
const expectedVersion='v'+JSON.parse(await readFile('package.json','utf8')).version.replace('-patch.','.');
const previous=process.env.MINECRAFT_PREVIOUS_DIST;
let root=candidate;
const mount='/modojuego/minecraft/';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.ttf':'font/ttf','.bin':'application/octet-stream'};
const server=createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(!pathname.startsWith(mount)){res.writeHead(404);return res.end();}
  let path=resolve(root,pathname.slice(mount.length));
  res.setHeader('cache-control','no-store');
  if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);return res.end();}
  if((await stat(path)).isDirectory())path=resolve(path,'index.html');
  res.setHeader('content-type',types[extname(path)]||'application/octet-stream');
  res.end(await readFile(path));
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:600}});
 const url='http://127.0.0.1:'+server.address().port+mount;
 page.setDefaultTimeout(120000);
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.stack);});
 page.on('console',m=>{if(m.type()==='error')console.error('BROWSER',m.text());});
 page.on('response',r=>{if(r.status()>=400&&r.url().endsWith('.js'))errors.push('Script HTTP '+r.status()+': '+r.url());});
 await page.goto(url,{waitUntil:'domcontentloaded'});
 await page.locator('.world-row.active').waitFor();
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('Initial world restored:',await page.locator('#active-world-name').innerText());
 await page.locator('#new-world-name').fill('Browser smoke');
 await page.locator('#new-world-seed').fill('2397');
 await page.locator('#create-world').click();
 await page.waitForFunction(()=>document.querySelector('#active-world-name')?.textContent.includes('Browser smoke'),{},{timeout:120000});
 assert.equal(errors.length,0,errors.join('\n'));
 await page.reload({waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('#active-world-name')?.textContent.includes('Browser smoke'),{},{timeout:120000});
 await page.locator('#start-game').click();
 await page.waitForFunction(()=>document.querySelector('#overlay')?.hidden===true,{},{timeout:30000});
 await page.keyboard.down('w');
 await page.waitForTimeout(1000);
 await page.keyboard.up('w');
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('World creation, reload, gameplay startup and keyboard input passed');
 // Exercise the experimental shader on a separate profile; normal startup above stays unchanged.
 const preview=await browser.newPage({viewport:{width:960,height:600}});
 const previewErrors=[];
 preview.on('pageerror',e=>previewErrors.push(e.message));
 preview.on('console',m=>{if(/THREE\.WebGLProgram|shader error|VALIDATE_STATUS/i.test(m.text()))previewErrors.push(m.text());});
 await preview.goto(url+'?voxelLight=1',{waitUntil:'domcontentloaded'});
 await preview.locator('.world-row.active').waitFor({timeout:120000});
 await preview.waitForTimeout(1500);
 assert.equal(previewErrors.length,0,previewErrors.join('\n'));
 console.log('Opt-in voxel terrain smooth preview startup and shader compilation passed');
 await preview.goto(url+'?voxelLight=1&voxelLightFlat=1',{waitUntil:'domcontentloaded'});
 await preview.locator('.world-row.active').waitFor({timeout:120000});
 await preview.waitForTimeout(1500);
 assert.equal(previewErrors.length,0,previewErrors.join('\n'));
 await preview.close();
 console.log('Opt-in flat fallback startup and shader compilation passed');
 if(previous){
  // Separate synthetic profile, same origin and IndexedDB across both releases.
  const migration=await browser.newPage({viewport:{width:960,height:600}});
  migration.setDefaultTimeout(120000);
  const failures=[];
  migration.on('pageerror',e=>{failures.push(e.message);console.error('MIGRATION PAGE ERROR',e.stack);});
  migration.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.error('MIGRATION BROWSER',m.text());});
  migration.on('response',r=>{if(r.status()>=400&&/\.(js|css)$/.test(r.url()))failures.push('HTTP '+r.status()+': '+r.url());});
  const healthy=()=>assert.equal(failures.length,0,failures.join('\n'));
  const active=async name=>migration.waitForFunction(n=>document.querySelector('#active-world-name')?.textContent.includes(n),name,{timeout:120000});
  const read=()=>migration.evaluate(async()=>{
   const db=await new Promise((ok,no)=>{const r=indexedDB.open('minecraftjs_world_storage',1);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
   try{
    const get=key=>new Promise((ok,no)=>{const r=db.transaction('records','readonly').objectStore('records').get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
    const index=JSON.parse(await get('minecraftjs_worlds_v2'));
    const worlds={};for(const w of index.worlds)worlds[w.name]=JSON.parse(await get('minecraftjs_slot_'+w.id));
    return {index,worlds};
   }finally{db.close();}
  });
  const create=async(name,type)=>{
   await migration.locator('#regional-mode').selectOption(type==='custom'?'custom':'all');
   if(type!=='custom')await migration.locator('#new-world-type').selectOption(type);
   await migration.locator('#new-world-name').fill(name);
   await migration.locator('#new-world-seed').fill('2397');
   // Old menu silently ignores clicks during a save. Retry only when the
   // click did not start creation; actual creation errors are fatal.
   const button=migration.locator('#create-world'),result=migration.locator('#create-world-result');
   for(let attempt=0;attempt<8;attempt++){
    await result.evaluate(e=>{e.textContent='';e.dataset.error='false';});
    await button.click();
    const started=await migration.evaluate(()=>document.getElementById('create-world').disabled||!!document.getElementById('create-world-result').textContent);
    if(started){await migration.waitForFunction(()=>!document.getElementById('create-world').disabled);if(await result.getAttribute('data-error')==='true')throw Error('Create '+name+': '+await result.innerText());await active(name);healthy();return;}
    await migration.waitForTimeout(1000);
   }
   throw Error('Create '+name+' did not start; storage busy or menu unavailable');
  };
  const play=async()=>{
   // The pointer-lock request completes asynchronously in Chromium. A
   // delayed success can hide the menu between attempts. Never click it
   // again once gameplay has started, and verify real pointer lock.
   const playing=()=>migration.evaluate(()=>!!document.pointerLockElement&&document.querySelector('#overlay')?.hidden===true);
   for(let attempt=0;attempt<5;attempt++){
    if(await playing())break;
    try{
     if(await migration.locator('#start-game').isVisible())await migration.locator('#start-game').click({timeout:3000});
     await migration.waitForFunction(()=>!!document.pointerLockElement&&document.querySelector('#overlay')?.hidden===true,{},{timeout:15000});
     break;
    }catch(e){if(await playing())break;if(attempt===4)throw e;}
   }
   assert.ok(await playing(),'gameplay must have pointer lock and a hidden menu');
   const elapsed=await migration.locator('#timer-session').innerText();
   await migration.keyboard.down('w');
   await migration.waitForFunction(t=>document.querySelector('#timer-session')?.textContent!==t,elapsed,{timeout:60000});
   await migration.keyboard.up('w');
   await migration.evaluate(()=>document.exitPointerLock());
   await migration.waitForFunction(()=>!document.querySelector('#overlay')?.hidden);
   healthy();
  };
  const status=()=>migration.locator('#status').innerText();
  const busy=/A save operation is in progress|Hay una operación de guardado en curso|Une sauvegarde est en cours/;
  // A click can coincide with the 15-second autosave. Retry only the explicit
  // transient busy response, never a validation, storage or loading error.
  const action=async(label,click,success)=>{
   for(let attempt=0;attempt<5;attempt++){
    await migration.locator('#status').evaluate(e=>{e.textContent='';e.classList.remove('error');});
    await click();
    const outcome=await migration.waitForFunction(({name,saved})=>{
     const node=document.querySelector('#status'),text=node?.textContent||'';
     if(node?.classList.contains('error')&&text)return {error:text};
     if(name&&document.querySelector('#active-world-name')?.textContent.includes(name))return {ok:true};
     if(saved&&/Game saved in this browser|Partida guardada en este navegador|Partie sauvegardée dans ce navigateur/.test(text))return {ok:true};
     return false;
    },success,{timeout:120000}).then(h=>h.jsonValue()).catch(async e=>{
     console.error('TIMEOUT',label,'status:',await status(),'health:',await migration.locator('#world-save-health').innerText());
     throw e;
    });
    if(outcome.ok){healthy();console.log(label,'passed');return;}
    console.error(label,'attempt',attempt+1,outcome.error);
    if(!busy.test(outcome.error))throw Error(label+': '+outcome.error);
    await migration.waitForTimeout(1200);
   }
   throw Error(label+': storage remained busy after bounded retries');
  };
  const save=()=>action('Explicit save',()=>migration.locator('#save-game').click(),{saved:true});
  const switchTo=async name=>{
   const row=migration.locator('.world-row').filter({has:migration.locator('strong',{hasText:name})});
   if(!await row.evaluate(e=>e.classList.contains('active')))await action('Switch to '+name,()=>row.locator('.world-actions button').first().click(),{name});
   await active(name);healthy();
  };
  await page.close();
  root=resolve(previous);
  await migration.goto(url,{waitUntil:'domcontentloaded'});
  await migration.locator('.world-row.active').waitFor();
  assert.match(await migration.locator('.menu-edition').innerText(),/15\.6\.12\.1$/);
  await create('Regional 12 fixture','custom');
  await play();
  await create('Lava 12 fixture','lava');
  await switchTo('Regional 12 fixture');
  const before=await read();
  assert.equal(before.worlds['Regional 12 fixture'].world.regions.volcanoVersion,1);
  assert.equal(before.worlds['Lava 12 fixture'].world.type,'lava');
  // Simulate the exact invalid continuity class reported in the user's
  // console, in a synthetic save only. Keep the original stored volumes.
  await migration.evaluate(async()=>{
   const db=await new Promise((ok,no)=>{const r=indexedDB.open('minecraftjs_world_storage',1);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
   try{
    const get=key=>new Promise((ok,no)=>{const r=db.transaction('records','readonly').objectStore('records').get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
    const index=JSON.parse(await get('minecraftjs_worlds_v2')),key='minecraftjs_slot_'+index.activeId,raw=JSON.parse(await get(key));
    const b=raw.world.hydrology.basins??={columns:[],displaced:[],continuity:[]};
    b.continuity??=[];
    const row=b.continuity.find(r=>r[2].length>0);
    if(row){row[2][0][4]=row[2][0][0];row[2][0][5]=.003;}
    else {const x=90000,z=90000;b.columns.push([x,z,[[5.5,1,'river']]]);b.continuity.push([x,z,[[5.5,9.5,false,0,5.5,.003,null,null,[]]]]);}
    await new Promise((ok,no)=>{const tx=db.transaction('records','readwrite');tx.objectStore('records').put(JSON.stringify(raw),key);tx.oncomplete=ok;tx.onerror=()=>no(tx.error);tx.onabort=()=>no(tx.error);});
   }finally{db.close();}
  });
  const damaged=await read();
  root=candidate;
  await migration.reload({waitUntil:'domcontentloaded'});await active('Regional 12 fixture');
  assert.equal((await migration.locator('.menu-edition').innerText()).trim(),expectedVersion);
  const restored=await read();
  assert.deepEqual(restored.worlds['Regional 12 fixture'].world.hydrology,damaged.worlds['Regional 12 fixture'].world.hydrology,'startup must not overwrite original raw save');
  await play();
  await switchTo('Lava 12 fixture');await play();
  await switchTo('Regional 12 fixture');
  const after=await read();
  for(const name of ['Regional 12 fixture','Lava 12 fixture']){
   assert.equal(after.worlds[name].world.params.seed,before.worlds[name].world.params.seed);
   assert.deepEqual(after.worlds[name].world.regions,before.worlds[name].world.regions);
   assert.deepEqual(after.worlds[name].world.blocks,before.worlds[name].world.blocks);
  }
  console.log('12.1 -> candidate same-origin IndexedDB migration, regional and lava worlds, clock and controls passed');
  await save();
  root=resolve(previous);
  await migration.reload({waitUntil:'domcontentloaded'});await active('Regional 12 fixture');
  console.log('Rollback opened regional world; verifying switch to lava');
  await play();await switchTo('Lava 12 fixture');await play();
  console.log('candidate -> 12.1 rollback with the same saves passed');healthy();
  await migration.close();
 }
}finally{
 await browser?.close();
 await new Promise(r=>server.close(r));
}
