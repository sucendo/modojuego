import {t,onLanguageChange} from './i18n.js';
export function setupCaptureUI(capture){
 const panel=document.getElementById('performance-panel');
 const section=document.createElement('section');section.className='capture-controls';
 const title=document.createElement('strong'),help=document.createElement('small'),status=document.createElement('p');
 status.id='capture-status';status.setAttribute('role','status');
 const duration=document.createElement('select');duration.id='capture-duration';duration.setAttribute('aria-label','Duration');
 for(const n of [15,30,60]){const opt=document.createElement('option');opt.value=String(n);opt.textContent=n+' s';duration.append(opt);}duration.value='30';
 const start=document.createElement('button'),stop=document.createElement('button'),save=document.createElement('button');
 for(const [button,id] of [[start,'capture-start'],[stop,'capture-stop'],[save,'capture-export']]){button.type='button';button.id=id;button.className='game-button';}
 const hud=document.createElement('div');hud.id='capture-hud';hud.hidden=true;document.body.append(hud);
 section.append(title,help,duration,start,stop,save,status);panel.insertBefore(section,panel.querySelector('.performance-readout'));
 let hudTimeout;
 const refresh=()=>{
  const s=capture.session,elapsed=Math.floor((s?.activeMs||0)/1000);
  title.textContent=t('captureTitle');help.textContent=t('captureHelp');
  start.textContent=t('captureStart');stop.textContent=t('captureStop');save.textContent=t('captureExport');
  duration.setAttribute('aria-label',t('captureDuration'));
  start.disabled=capture.running;duration.disabled=capture.running;stop.disabled=!capture.running;save.disabled=!s||capture.running;
  status.textContent=capture.running?t('captureRunning')+' '+elapsed+'/'+s.durationSeconds+' s':s?t('captureReady')+' ('+s.frames.length+' frames)':t('captureIdle');
  clearTimeout(hudTimeout);hud.hidden=!s;hud.textContent=(capture.running?'● ':'✓ ')+status.textContent;
  if(s&&!capture.running)hudTimeout=setTimeout(()=>{hud.hidden=true;},5000);
 };
 capture.onState=refresh;onLanguageChange(refresh);refresh();
 start.addEventListener('click',()=>{capture.start(Number(duration.value));panel.hidden=true;});
 stop.addEventListener('click',()=>capture.stop());
 save.addEventListener('click',()=>{
  const report=capture.report();if(!report)return;
  const blob=new Blob([JSON.stringify(report)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='minecraft-diagnostico-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
 window.addEventListener('error',e=>capture.event('javascript-error',{message:String(e.message||'Error').slice(0,300),stack:String(e.error?.stack||'').slice(0,2000),line:e.lineno,column:e.colno,source:String(e.filename||'').slice(0,300)}));
 window.addEventListener('unhandledrejection',e=>capture.event('unhandled-rejection',{message:String(e.reason?.message||e.reason||'Error').slice(0,300),stack:String(e.reason?.stack||'').slice(0,2000)}));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)capture.pause();});
}
