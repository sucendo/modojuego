import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export async function inspectRelease(dir,version){
 const index=await readFile(resolve(dir,'index.html'));
 const html=index.toString('utf8');
 // Validate the actual menu version, not a version mentioned in a comment.
 const edition=html.match(/<span\b[^>]*class=["'][^"']*\bmenu-edition\b[^"']*["'][^>]*>\s*([^<]+?)\s*<\/span>/i)?.[1];
 if(edition!=='v'+version||html.includes('__GAME_VERSION__'))throw Error('Incorrect or unresolved Minecraft menu version: '+edition);
 const assets=[...new Set([...html.matchAll(/\b(?:src|href)=["']\.\/(assets\/[a-zA-Z0-9._-]+)["']/g)].map(m=>m[1]))];
 if(!assets.some(a=>a.endsWith('.js')))throw Error('Missing compiled JavaScript entry');
 const files=new Map([['index.html',sha(index)]]);
 for(const asset of assets)files.set(asset,sha(await readFile(resolve(dir,asset))));
 return files;
}
export async function verifyRemoteRelease(files,base,{fetcher=fetch,attempts=12,interval=5000}={}){
 const root=new URL(base.endsWith('/')?base:base+'/');
 if(root.protocol!=='https:'&&root.protocol!=='http:')throw Error('Invalid Pages URL');
 let error;
 for(let i=0;i<attempts;i++){
  try{
   for(const [name,expected] of files){
    const url=new URL(name,root);url.searchParams.set('release',expected.slice(0,20));
    const response=await fetcher(url,{cache:'no-store',signal:AbortSignal.timeout(15000),headers:{'Cache-Control':'no-cache'}});
    if(!response.ok)throw Error(name+' HTTP '+response.status);
    if(sha(Buffer.from(await response.arrayBuffer()))!==expected)throw Error(name+' does not match the verified build');
   }
   return;
  }catch(e){error=e;if(i+1<attempts)await delay(interval);}
 }
 throw Error('Published release verification failed: '+error?.message);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [dir,version,url]=process.argv.slice(2);
 if(!dir||!version)throw Error('Usage: node verifyPublishedRelease.mjs <build> <version> [pages-url]');
 const files=await inspectRelease(dir,version);
 console.log('Verified local Minecraft v'+version+' ('+files.size+' entry files)');
 if(url){await verifyRemoteRelease(files,url);console.log('Verified published Minecraft v'+version+' at '+url);}
}
