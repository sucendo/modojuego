import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inspectRelease,verifyRemoteRelease} from '../scripts/verifyPublishedRelease.mjs';
test('release gate checks visible version, real entry asset and remote byte identity',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'minecraft-release-'));
 try{
  await mkdir(join(dir,'assets'));
  const html='<script type="module" src="./assets/index-test.js"></script><span class="menu-edition">v11.9.9.15.6.17</span>';
  await writeFile(join(dir,'index.html'),html);
  await assert.rejects(inspectRelease(dir,'11.9.9.15.6.18'),/Incorrect/);
  await assert.rejects(inspectRelease(dir,'11.9.9.15.6.17'),/ENOENT/);
  await writeFile(join(dir,'assets','index-test.js'),'new game');
  const files=await inspectRelease(dir,'11.9.9.15.6.17');
  assert.equal(files.size,2);
  const remote=async url=>new Response(await readFile(join(dir,url.pathname.replace('/minecraft/',''))));
  await verifyRemoteRelease(files,'https://example.test/minecraft/',{fetcher:remote,attempts:1});
  await assert.rejects(verifyRemoteRelease(files,'https://example.test/minecraft/',{fetcher:async url=>url.pathname.endsWith('.js')?new Response('old game'):remote(url),attempts:1}),/does not match/);
  await assert.rejects(verifyRemoteRelease(files,'https://example.test/minecraft/',{fetcher:async()=>new Response('not found',{status:404}),attempts:1}),/404/);
 }finally{await rm(dir,{recursive:true,force:true});}
});
