import {REGION_PRESETS,SAMULAND_REGIONS,makeRegionProfile,validateRegionProfile} from './worldRegions.js';
import {REGIONAL_CLIMATES} from './regionalClimate.js';
import {RELIEF_LABELS} from './regionalRelief.js';
import {GEOLOGY_LABELS} from './regionalGeology.js';
import {CAVE_LABELS} from './regionalCaves.js';
import {t} from './i18n.js';
export function setupRegionalMenu(saves,run,type,seed){
 const mode=document.getElementById('regional-mode'),panel=document.getElementById('regional-config'),legacy=document.getElementById('legacy-preset-field'),expand=document.getElementById('expand-regional-world');
 const reliefButton=document.getElementById('enable-regional-relief');
 const geologyButton=document.getElementById('enable-regional-geology');
 const cavesButton=document.getElementById('enable-regional-caves');
 const volcanoButton=document.getElementById('enable-regional-volcanoes');
 const selected=new Map(SAMULAND_REGIONS.map(r=>[r.id,r.weight]));
 const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;};
 const refresh=()=>{
  panel.hidden=mode.value==='all'&&type.value!=='regional';legacy.hidden=mode.value!=='all';
  expand.hidden=mode.value!=='custom'||!saves.currentWorld?.()||!!saves.world.regions||saves.world.terrainVersion!==6||saves.world.type==='lava';
  reliefButton.hidden=!saves.currentWorld?.()||!saves.world.regions||!!saves.world.regions.reliefVersion||saves.world.terrainVersion!==6||saves.world.type==='lava';
  geologyButton.hidden=!saves.currentWorld?.()||!saves.world.regions?.reliefVersion||!!saves.world.regions.geologyVersion||saves.world.terrainVersion!==6||saves.world.type==='lava';
  cavesButton.hidden=!saves.currentWorld?.()||!saves.world.regions?.geologyVersion||!saves.world.regions?.reliefVersion||!!saves.world.regions.cavesVersion||saves.world.terrainVersion!==6||saves.world.type==='lava';
  volcanoButton.hidden=!saves.currentWorld?.()||!saves.world.regions?.cavesVersion||!!saves.world.regions.volcanoVersion||!saves.world.regions.regions.some(r=>r.id==='volcanic')||saves.world.terrainVersion!==6||saves.world.type==='lava';
  panel.replaceChildren();
  if(panel.hidden)return;
  const custom=mode.value==='custom';
  let rows;
  if(custom)rows=[...selected].map(([id,weight])=>({id,weight}));
  else rows=makeRegionProfile(mode.value,Number(seed.value)||0).regions;
  const total=rows.reduce((n,r)=>n+r.weight,0),heading=el('strong',custom?'Selecciona regiones y porcentajes':mode.value==='random'?'Composición aleatoria según semilla':'Composición de todos los biomas');
  const status=el('div',total+' / 100 %','regional-total');status.dataset.error=String(total!==100);panel.append(heading,status);
  const bar=el('div','','regional-bar');for(const r of rows){const segment=el('span');segment.style.flex=String(r.weight);segment.title=REGION_PRESETS.find(p=>p.id===r.id).label+' '+r.weight+'%';segment.style.background='hsl('+((REGION_PRESETS.findIndex(p=>p.id===r.id)*47+96)%360)+' 45% 48%)';bar.append(segment);}panel.append(bar);
  if(custom){
   const chips=el('div','','regional-chips');for(const p of REGION_PRESETS){const b=el('button',p.label,'small-button');b.type='button';b.setAttribute('aria-pressed',String(selected.has(p.id)));b.addEventListener('click',()=>{if(selected.has(p.id))selected.delete(p.id);else selected.set(p.id,10);refresh();});chips.append(b);}panel.append(chips);
  }
  const list=el('div','','regional-rows');
  for(const r of rows){const p=REGION_PRESETS.find(p=>p.id===r.id),row=el('div','','regional-row'),details=el('div');details.append(el('strong',p.label),el('small',t('climate_'+p.climate)+' · '+REGIONAL_CLIMATES[p.climate].base+' °C base · '+t('regionalHumidity')+' '+Math.round(REGIONAL_CLIMATES[p.climate].humidity*100)+' % · '+RELIEF_LABELS[p.relief]+' · '+GEOLOGY_LABELS[p.geology]+' · '+CAVE_LABELS[p.geology]));row.append(details);
   if(custom){const input=el('input');input.type='number';input.min='1';input.max='100';input.step='1';input.value=String(r.weight);input.setAttribute('aria-label',p.label+' %');input.addEventListener('change',()=>{selected.set(r.id,Math.max(1,Math.min(100,Math.round(Number(input.value)||1))));refresh();});row.append(input,el('span','%'));}
   else row.append(el('span',r.weight+'%'));
   list.append(row);
  }
  panel.append(list,el('small','Fase 15.6.5 en validación: drenaje compartido, cuencas y acuíferos con balances finitos, cámaras líquidas y coladas finitas. Evoluciona cada partida voluntariamente desde su lista de mundos.'));
  expand.disabled=total!==100;
 };
 reliefButton.addEventListener('click',async()=>{
  if(saves.busy||!confirm('¿Activar el nuevo relieve solo fuera de las zonas ya conocidas? Se guardará una copia de seguridad completa.'))return;
  if(await run('enableRegionalRelief')){refresh();alert('Relieve regional activado en territorio nuevo.');}else alert('No se pudo activar el relieve. Comprueba el guardado.');
 });
 geologyButton.addEventListener('click',async()=>{
  if(saves.busy||!confirm('¿Activar nuevos estratos solo fuera de las zonas ya conocidas? Se guardará una copia de seguridad completa.'))return;
  if(await run('enableRegionalGeology')){refresh();alert('Geología regional activada en territorio nuevo.');}else alert('No se pudo activar la geología. Comprueba el guardado.');
 });
 cavesButton.addEventListener('click',async()=>{
  if(saves.busy||!confirm('¿Activar las nuevas cuevas exclusivamente fuera de las zonas ya conocidas? Se guardará una copia de seguridad completa.'))return;
  if(await run('enableRegionalCaves')){refresh();alert('Cuevas regionales activadas en territorio nuevo.');}else alert('No se pudieron activar las cuevas. Comprueba el guardado.');
 });
 volcanoButton.addEventListener('click',async()=>{
  if(saves.busy||!confirm('¿Activar el vulcanismo solo fuera del territorio conocido? Se guardará una copia de seguridad completa.'))return;
  if(await run('enableRegionalVolcanoes')){refresh();alert('Vulcanismo activado en territorio nuevo.');}else alert('No se pudo activar el vulcanismo. Comprueba el guardado.');
 });
 const profile=()=>mode.value==='all'&&type.value!=='regional'?null:validateRegionProfile({...makeRegionProfile(mode.value,Number(seed.value)||0,[...selected].map(([id,weight])=>({id,weight}))),hydrologyVersion:1,processVersion:3,watershedVersion:1});
 mode.addEventListener('change',refresh);type.addEventListener('change',refresh);seed.addEventListener('change',refresh);
 expand.addEventListener('click',async()=>{
  if(saves.busy||!confirm('¿Ampliar el mundo activo únicamente fuera del territorio protegido? Se guardará una copia de seguridad completa. La distribución no podrá cambiarse después.'))return;
  try{const p=profile();if(p){delete p.hydrologyVersion;delete p.processVersion;delete p.watershedVersion;}if(await run('expandRegionalWorld',p)){refresh();alert('Regiones configuradas. La partida anterior se conserva como copia de seguridad.');}else alert('No se pudo aplicar la configuración. Comprueba el guardado.');}catch{alert('La suma de porcentajes debe ser 100 %.');}
 });
 return {refresh,profile,reset(){mode.value='all';selected.clear();for(const r of SAMULAND_REGIONS)selected.set(r.id,r.weight);refresh();}};
}
