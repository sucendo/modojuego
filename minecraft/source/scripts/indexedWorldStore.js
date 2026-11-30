// Versioned database scoped to this origin. Legacy localStorage is read only and never deleted.
const DB='minecraftjs_world_storage';
const INDEX='minecraftjs_worlds_v2';
const SLOT='minecraftjs_slot_';
const MARK='migration_complete_v1';
const OLD=['minecraftjs_save_v1','minecraft_params','minecraft_data'];
const result=request=>new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
const done=tx=>new Promise((resolve,reject)=>{tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error||new Error('IndexedDB transaction aborted'));tx.onerror=()=>{};});
export class IndexedWorldStore {
  constructor({factory=globalThis.indexedDB,legacy=()=>globalThis.localStorage}={}){this.factory=factory;this.legacy=legacy;this.db=null;}
  async open(){if(this.db)return; if(!this.factory)throw new DOMException('IndexedDB unavailable','SecurityError');
    const request=this.factory.open(DB,1);request.onupgradeneeded=()=>request.result.createObjectStore('records');
    this.db=await new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);request.onblocked=()=>reject(new DOMException('Database blocked','InvalidStateError'));});
    const db=this.db;db.onversionchange=()=>{db.close();if(this.db===db)this.db=null;};
    db.onclose=()=>{if(this.db===db)this.db=null;};
  }
  async retry(operation){try{return await operation();}catch(error){if(!['InvalidStateError','TransactionInactiveError','AbortError','UnknownError'].includes(error?.name))throw error;this.db?.close();this.db=null;await this.open();return operation();}}
  async getItem(key){return this.retry(async()=>{await this.open();const tx=this.db.transaction('records','readonly');return (await result(tx.objectStore('records').get(key)))??null;});}
  async commit(entries,deletes=[]){return this.retry(()=>this.write(entries,deletes));}
  async write(entries,deletes=[]){await this.open();const tx=this.db.transaction('records','readwrite');const completion=done(tx);const store=tx.objectStore('records');try{for(const [k,v] of entries)store.put(v,k);for(const k of deletes)store.delete(k);}catch(error){tx.abort();await completion.catch(()=>{});throw error;}await completion;}
  setItem(k,v){return this.commit([[k,v]]);}
  removeItem(k){return this.commit([],[k]);}
  async sizes(ids){const map=new Map();for(const id of ids){const v=await this.getItem(SLOT+id);map.set(id,typeof v==='string'?v.length*2:0);}return map;}
  async migrateLegacy(validate,validateIndex){
    if(await this.getItem(MARK))return;
    const legacy=this.legacy();const entries=[];const raw=legacy.getItem(INDEX);
    if(raw!==null){const index=validateIndex(raw);for(const w of index.worlds){const json=legacy.getItem(SLOT+w.id);if(json===null)throw new Error('Missing legacy world: '+w.id);validate(JSON.parse(json));entries.push([SLOT+w.id,json]);}entries.push([INDEX,raw]);}
    else for(const key of OLD){const value=legacy.getItem(key);if(value!==null)entries.push([key,value]);}
    // Compare inside the same transaction so simultaneous startup cannot overwrite a migrated database.
    await this.open();const tx=this.db.transaction('records','readwrite'),completion=done(tx),store=tx.objectStore('records');
    const check=store.get(MARK);check.onsuccess=()=>{if(!check.result){for(const [k,v] of entries)store.put(v,k);store.put(true,MARK);}};await completion;
  }
}
