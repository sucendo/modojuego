import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const names=["basalt_side_v15612.svg","basalt_top_v15612.svg","obsidian_v15612.svg","magma_rock_v15612.svg"];
test('new volcanic pixel art is packaged identically for both launch modes and covers all pixels',()=>{
 const images=new Set();for(const name of names){const a=readFileSync(new URL('../public/textures/'+name,import.meta.url),'utf8'),b=readFileSync(new URL('../textures/'+name,import.meta.url),'utf8');assert.equal(a,b);assert.match(a,/width="32" height="32"/);let count=0;const covered=new Uint8Array(1024);for(const m of a.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="1" fill="#[0-9a-f]{6}"\/>/g)){const x=+m[1],y=+m[2],w=+m[3];assert.ok(x+w<=32&&y<32);for(let i=x;i<x+w;i++)covered[y*32+i]++;count+=w;}assert.equal(count,1024);assert.ok(covered.every(n=>n===1));images.add(a);}assert.equal(images.size,names.length);
});
