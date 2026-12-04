import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile,stat } from 'node:fs/promises';
import { resolve,extname,sep } from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('dist');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.ttf':'font/ttf','.bin':'application/octet-stream'};
const server=createServer(async(req,res)=>{
 try{
  let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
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
 page.setDefaultTimeout(120000);
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.stack);});
 page.on('console',m=>{if(m.type()==='error')console.error('BROWSER',m.text());});
 page.on('response',r=>{if(r.status()>=400&&r.url().endsWith('.js'))errors.push('Script HTTP '+r.status()+': '+r.url());});
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});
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
}finally{
 await browser?.close();
 await new Promise(r=>server.close(r));
}
