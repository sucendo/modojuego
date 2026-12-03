import { toggleFullscreen, fullscreenSupported, isFullscreen } from './fullscreen.js';
import { getLanguage, setLanguage, t, onLanguageChange } from './i18n.js';
import {setupRegionalMenu} from './regionalMenu.js';

export function setupMenu(player, saves) {
  const select = document.getElementById('language-select');
  select.value = getLanguage();
  const list = document.getElementById('world-list');
  const nameInput = document.getElementById('new-world-name');
  const seedInput = document.getElementById('new-world-seed');
  const activeName = document.getElementById('active-world-name');
  const heroWorld = document.getElementById('menu-current-world');
  const typeSelect = document.getElementById('new-world-type');
  const modeSelect = document.getElementById('new-world-mode');
  const starterSelect = document.getElementById('new-world-starter');
  const typeHelp = document.getElementById('world-type-help');
  const updateTypeHelp = () => { typeHelp.textContent=typeSelect.value==='regional'?'Regiones deterministas; los porcentajes son objetivos de distribución.':t(`typeHelp_${typeSelect.value}`); };
  typeSelect.addEventListener('change',updateTypeHelp);
  modeSelect.addEventListener('change',()=>{ starterSelect.disabled=modeSelect.value==='creative'; });
  starterSelect.disabled=true;

  const run=(name,...args)=>saves.run(name,...args);
  const regional=setupRegionalMenu(saves,run,typeSelect,seedInput);
  const persistButton=document.getElementById('persist-world-storage');
  const storageState=document.getElementById('world-storage-state');
  const health=document.getElementById('world-save-health');
  const renderHealth=()=>{const failure=saves.lastSaveFailure;health.dataset.error=String(!!failure);health.textContent=failure?`${t(failure.key)} · ${failure.name}: ${failure.message}`:saves.lastSaveSuccess?`${t('lastSuccessfulSave')}: ${new Date(saves.lastSaveSuccess).toLocaleString(getLanguage())}`:t('savePending');};
  saves.onSaveHealthChange=renderHealth;renderHealth();
  const refreshStorage=async()=>{
    try{const api=navigator.storage;if(!api)return;const estimate=await api.estimate?.();const persistent=await api.persisted?.();storageState.textContent=(persistent?t('storagePersistent'):t('storageNotPersistent'))+(estimate?.quota?` · ${t('storageQuotaEstimate')}: ${Math.round(estimate.quota/1048576)} MiB`: '');persistButton.hidden=!!persistent||!api.persist;}
    catch{persistButton.hidden=true;}
  };
  persistButton.addEventListener('click',async()=>{try{await navigator.storage.persist();}catch{}await refreshStorage();});
  void refreshStorage();
  function action(label, callback, isDanger = false) {
    const button = document.createElement('button');
    button.textContent = t(label);
    button.type = 'button';
    button.className = `small-button${isDanger ? ' danger' : ''}`;
    button.addEventListener('click',callback);
    return button;
  }
  function renderWorlds() {
    list.replaceChildren();
    const items = saves.listWorlds();regional.refresh();
    const usage=saves.storageUsage();
    document.getElementById('world-storage-usage').textContent=usage===null?t('storageUnavailable'):`IndexedDB · ${t('worldStorageUsage')}: ${(usage/1048576).toFixed(2)} MiB · ${items.length}/50`;
    for (const world of items) {
      const row = document.createElement('article');
      row.className = `world-row${world.active ? ' active' : ''}`;
      const details = document.createElement('div'); details.className = 'world-details';
      const title = document.createElement('strong'); title.textContent = world.name;
      const info = document.createElement('small');
      const time = new Date(world.savedAt);
      const date = Number.isNaN(time.getTime()) ? '-' : time.toLocaleString(getLanguage());
      info.textContent = `${t('worldType')}: ${t(`type${world.type || 'classic'}`)} · ${t('seed')}: ${world.seed} · ${t(world.terrainVersion===6?'terrainHybridV112':world.terrainVersion===5?'terrainV112':world.terrainVersion===4?'terrainV11':world.terrainVersion===3?'terrainHybrid':world.terrainVersion===2?'terrainV10':'terrainLegacy')} · ${date}`;
      details.append(title,info);
      const actions = document.createElement('div'); actions.className = 'world-actions';
      if (world.active) {
        const badge = document.createElement('span');
        badge.className = 'current-badge'; badge.textContent = t('activeWorld'); actions.append(badge);
      } else {
        actions.append(action('openWorld', () => run('switchWorld',world.id)));
      }
      actions.append(action('renameWorld',() => {
        const name = window.prompt(t('renamePrompt'),world.name);
        if (name !== null && name.trim()) run('renameWorld',world.id,name);
      }));
      actions.append(action('duplicateWorld',() => run('duplicateWorld',world.id)));
      actions.append(action('export',()=>run('exportFile',world.id)));
      const evolve=document.createElement('button');evolve.type='button';evolve.className='small-button';evolve.textContent='Evolucionar sistemas';
      evolve.addEventListener('click',async()=>{
        const state=await saves.inspectEvolution(world.id);if(!state)return;
        const description=Object.entries(state.systems).map(([k,v])=>k+': '+v).join(' · ');
        const dialog=document.createElement('dialog');dialog.className='evolution-dialog';
        const heading=document.createElement('h3');heading.textContent='Evolución de '+world.name;
        const info=document.createElement('p');info.textContent=description;
        const note=document.createElement('p');note.textContent=state.available?'Disponible: procesos naturales 15.6.4 (en validación). La actualización conserva el territorio conocido y crea una copia completa.':'Sistemas regionales instalados, todavía en validación. Puedes probar la regeneración integral en una copia.';
        const controls=document.createElement('div');controls.className='world-actions';
        const choice=(text,callback)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',async()=>{b.disabled=true;try{await callback();}finally{dialog.close();dialog.remove();}});controls.append(b);};
        if(state.available)choice('Actualizar territorio nuevo',()=>run('evolveWorld',world.id));
        choice('Crear copia experimental integral',()=>run('evolveWorld',world.id,{experimental:true}));
        if(state.backupId)choice('Restaurar copia anterior',()=>run('restoreEvolution',world.id));
        choice('Cancelar',async()=>{});dialog.append(heading,info,note,controls);document.body.append(dialog);dialog.addEventListener('cancel',()=>dialog.remove());dialog.showModal();
      });actions.append(evolve);
      if (items.length > 1) actions.append(action('deleteWorld',() => {
        if (window.confirm(t('confirmDeleteWorld').replace('{name}',world.name))) run('deleteWorld',world.id);
      },true));
      row.append(details,actions); list.append(row);
    }
    const currentWorldLabel = `${t('activeWorld')}: ${saves.currentWorld()?.name || '-'}`;
    activeName.textContent = currentWorldLabel;
    heroWorld.textContent = currentWorldLabel;
  }
  saves.onWorldsChange = renderWorlds;
  onLanguageChange(() => {
    nameInput.placeholder = t('worldNamePlaceholder');
    updateTypeHelp();renderWorlds();renderHealth();
  });
  setLanguage(getLanguage());
  select.addEventListener('change', () => setLanguage(select.value));
  seedInput.value = String(Math.floor(Math.random() * 10001));
  const createButton=document.getElementById('create-world');
  const result=document.getElementById('create-world-result');
  let creating=false;
  createButton.addEventListener('click',()=>{
    if(creating||saves.busy)return;
    const seed=Number(seedInput.value);
    if(seedInput.value.trim()===''||!Number.isInteger(seed)||seed<0||seed>10000){
      saves.showStatus('invalidSeed',true);result.textContent=t('invalidSeed');result.dataset.error='true';return;
    }
    let profile;try{profile=regional.profile();}catch{result.textContent='Selecciona regiones con un total de 100 %.';result.dataset.error='true';return;}
    creating=true;createButton.disabled=true;result.dataset.error='false';result.textContent=t('worldCreating');
    const args=[nameInput.value.trim()||t('worldDefault'),seed,profile?'classic':typeSelect.value,modeSelect.value,starterSelect.checked,profile];
    // Yield one paint to show progress before generating the new world.
    setTimeout(async()=>{
      try{
        const ok=await run('createWorld',...args);
        result.textContent=t(saves.lastStatusKey||(ok?'worldCreated':'worldCreateError'));
        result.dataset.error=String(!ok||saves.lastStatusError);
        if(ok){
          nameInput.value='';seedInput.value=String(Math.floor(Math.random()*10001));
          typeSelect.value='regional';regional.reset();modeSelect.value='creative';starterSelect.checked=true;starterSelect.disabled=true;updateTypeHelp();
        }
      }catch(error){console.error(error);result.textContent=t('worldCreateError');result.dataset.error='true';}
      finally{creating=false;createButton.disabled=false;renderWorlds();}
    },50);
  });

  const fullscreenButton=document.getElementById('fullscreen-game');
  fullscreenButton.hidden=!fullscreenSupported();
  fullscreenButton.addEventListener('click',()=>{void toggleFullscreen();});
  const reflectFullscreen=()=>fullscreenButton.setAttribute('aria-pressed',String(isFullscreen()));
  document.addEventListener('fullscreenchange',reflectFullscreen);
  document.addEventListener('webkitfullscreenchange',reflectFullscreen);
  reflectFullscreen();

  const start = () => { if(saves.busy||creating||!saves.index)return;player.debugCamera = false; player.controls.lock(); };
  document.getElementById('start-game').addEventListener('click',start);
  document.getElementById('save-game').addEventListener('click',() => run('saveLocal'));
  document.getElementById('load-game').addEventListener('click',() => run('loadLocal'));
  document.getElementById('export-game').addEventListener('click',() => run('exportFile'));
  const input = document.getElementById('save-file-input');
  document.getElementById('import-game').addEventListener('click',() => input.click());
  input.addEventListener('change',async () => {
    const file = input.files?.[0]; input.value = '';
    await run('importFile',file);
  });
  document.addEventListener('keydown',event => {
    if (event.code === 'F1' || event.code === 'F2') {
      event.preventDefault();
      if (event.repeat) return;
      if (event.code === 'F1') run('saveLocal'); else run('loadLocal');
      return;
    }
    if (!player.controls.isLocked && !player.inventoryVisible && event.code === 'Enter' &&
        !['INPUT','TEXTAREA','SELECT','BUTTON'].includes(event.target?.tagName)) {
      event.preventDefault(); start();
    }
  });
  renderWorlds();updateTypeHelp();
}
