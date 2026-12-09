import assert from 'node:assert/strict';
import {mkdtemp,cp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
// Teste isolado: copia módulos para diretório temporário e usa credencial fictícia.
// Nunca faz requisições reais, usa localStorage simulado, não toca no Google Drive.
const tmp=await mkdtemp(join(tmpdir(),'adm-dir-fase-f-'));
try {
 await cp(fileURLToPath(new URL('../js',import.meta.url)),join(tmp,'js'),{recursive:true});
 const configPath=join(tmp,'js/config/google-drive-oauth.js');
 const configText=await readFile(configPath,'utf8');
 await writeFile(configPath,configText.replace(/clientId:\s*'[^']*'/,"clientId: '123456-teste-ficticio.apps.googleusercontent.com'"));
 const imp=p=>import(pathToFileURL(join(tmp,'js',p)));
 const {createInitialState}=await imp('core/state.js');
 const {STORAGE_KEY,RECOVERY_KEY}=await imp('config/identity.js');
 const {configured,installDriveBackupUI,buildDriveBackup,samePedagogicalProgress,driveLookupQuery}=await imp('core/google-drive-backup.js');
 const {loadState,saveState}=await imp('core/storage.js');
 assert.equal(configured(),true);
 const scope='https://www.googleapis.com/auth/drive.file';
 assert.throws(()=>driveLookupQuery('DIR-CONSTITUCIONAL-progresso.json'));
 const memory=new Map([['admEstudo.v2.state','intacto'],['dirConstitucional.v1.state','intacto']]);
 const storage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)};
 let granted=false,confirmAnswer=true,tokenRevoked=false,reloaded=0,downloads=0,changeOnMetadata=false,unauthorized=false,copyInvalid=false;
 let oauthConfig; let requests=[];
 const oauth2={initTokenClient(c){oauthConfig=c;return{requestAccessToken:()=>c.callback({access_token:'token-ficticio',expires_in:3600,scope:granted?scope:''})}},hasGrantedAllScopes:(r,s)=>r.scope===s,revoke:(t,cb)=>{tokenRevoked=true;cb();}};
 globalThis.window={localStorage:storage,google:{accounts:{oauth2}},confirm:()=>confirmAnswer,alert:()=>{},location:{reload:()=>reloaded++}};
 globalThis.localStorage=storage;
 globalThis.document={createElement:()=>({click:()=>downloads++,remove:()=>{}}),body:{appendChild:()=>{}}};
 const node=()=>({disabled:true,textContent:'',listeners:{},addEventListener(k,f){this.listeners[k]=f;},click(){assert.equal(this.disabled,false);this.listeners.click();}});
 const controls=Object.fromEntries(['[data-drive-connect]','[data-drive-save]','[data-drive-restore]','[data-drive-disconnect]','#drive-backup-status'].map(k=>[k,node()]));
 const panel={isConnected:true,querySelector:k=>controls[k]};
 const root={querySelector:()=>panel};
 const status=controls['#drive-backup-status'];
 const connect=controls['[data-drive-connect]'],save=controls['[data-drive-save]'],restore=controls['[data-drive-restore]'],disconnect=controls['[data-drive-disconnect]'];
 const waitFor=async pred=>{for(let i=0;i<200;i++){if(pred())return;await new Promise(r=>setTimeout(r,2))}throw Error('Timeout: '+status.textContent);};
 const click=async(button,pattern)=>{button.click();await waitFor(()=>pattern.test(status.textContent));};
 const files=new Map();let serial=0;
 const owner={appId:'adm-dir'};
 const meta=(v)=>{const {raw,...m}=v;return m;};
 const make=(m,raw)=>{const item={...m,id:'id-'+(++serial),version:'1',modifiedTime:'2026-12-09T00:00:00Z',trashed:false,raw};files.set(item.id,item);return item;};
 const json=(obj,code=200)=>new Response(JSON.stringify(obj),{status:code,headers:{'Content-Type':'application/json'}});
 globalThis.fetch=async(url,opts)=>{
  const u=new URL(url),method=opts.method;
  assert.equal(u.hostname,'www.googleapis.com');assert.equal(opts.headers.Authorization,'Bearer token-ficticio');
  requests.push({method,path:u.pathname,q:u.searchParams.get('q')});
  if(unauthorized){unauthorized=false;return json({error:{message:'invalid token'}},401)}
  const parts=u.pathname.split('/');const id=parts[parts.indexOf('files')+1];const item=files.get(id);
  if(method==='GET'&&!id){
   const q=u.searchParams.get('q');
   const name=/name = '([^']+)'/.exec(q)[1],parent=/'([^']+)' in parents/.exec(q)?.[1],mime=/mimeType = '([^']+)'/.exec(q)?.[1];
   return json({files:[...files.values()].filter(f=>f.name===name&&f.mimeType===mime&&(!parent||f.parents?.includes(parent))).map(meta)});
  }
  if(method==='POST'&&!id&&!u.pathname.startsWith('/upload'))return json(meta(make(JSON.parse(opts.body))));
  if(method==='POST'&&!id){
   const t=await opts.body.text(),chunks=t.split('\r\n\r\n');
   const m=JSON.parse(chunks[1].split('\r\n--')[0]);const raw=chunks[2].split('\r\n--')[0];
   return json(meta(make(m,raw)));
  }
  assert.ok(item,'item mock inexistente '+id);
  if(method==='GET'&&u.searchParams.get('alt')==='media')return new Response(item.raw);
  if(method==='GET'){
   if(changeOnMetadata){item.version=String(Number(item.version)+1);changeOnMetadata=false;}
   return json(meta(item));
  }
  if(method==='POST'&&u.pathname.endsWith('/copy')){
   if(copyInvalid)return json({id:'invalid'});
   return json(meta(make({...meta(item),...JSON.parse(opts.body)},item.raw)));
  }
  if(method==='PATCH'){
   item.raw=opts.body;item.version=String(Number(item.version)+1);return json(meta(item));
  }
  throw Error('Requisição inesperada: '+method+' '+url);
 };
 installDriveBackupUI(root);await waitFor(()=>!connect.disabled);
 assert.equal(save.disabled,true);assert.equal(restore.disabled,true);
 await click(connect,/não concluída/);assert.equal(save.disabled,true);assert.equal(requests.length,0);
 granted=true;await click(connect,/Conta autorizada/);
 assert.equal(oauthConfig.scope,scope);assert.equal(oauthConfig.include_granted_scopes,false);
 assert.equal(save.disabled,false);
 let s=loadState();s.progress.modules['ADM-01']={started:true};assert.equal(saveState(s).ok,true);
 const initialRaw=memory.get(STORAGE_KEY);
 confirmAnswer=false;await click(save,/Envio cancelado/);assert.equal(files.size,0);
 confirmAnswer=true;await click(save,/Primeiro backup salvo/);assert.equal(files.size,2);
 const folder=[...files.values()].find(v=>v.name==='ADM-DIR');
 const main=[...files.values()].find(v=>v.name==='ADM-DIR-progresso.json');
 assert.deepEqual(folder.appProperties,owner);assert.deepEqual(main.parents,[folder.id]);assert.deepEqual(main.appProperties,owner);
 assert.equal(JSON.parse(main.raw).state.progress.modules['ADM-01'].started,true);
 assert.equal(memory.get(STORAGE_KEY),initialRaw);
 const writes=()=>requests.filter(q=>q.method!=='GET').length;
 let w=writes();await click(save,/já está salvo/);assert.equal(writes(),w);
 s=loadState();s.progress.modules['AP-13']={started:true};assert.equal(saveState(s).ok,true);
 let secondRaw=memory.get(STORAGE_KEY);
 changeOnMetadata=true;await click(save,/modificado por outro dispositivo/);assert.equal(writes(),w);
 copyInvalid=true;await click(save,/Cópia remota anterior não confirmada/);assert.equal(JSON.parse(main.raw).state.progress.modules['AP-13'],undefined);
 copyInvalid=false;await click(save,/atualizado e verificado/);
 assert.ok(JSON.parse(main.raw).state.progress.modules['AP-13']);let archive=[...files.values()].find(v=>v.name.startsWith('ADM-DIR-progresso-anterior-'));
 assert.ok(archive);assert.equal(JSON.parse(archive.raw).state.progress.modules['AP-13'],undefined);assert.equal(memory.get(STORAGE_KEY),secondRaw);
 s=loadState();s.progress.modules['DA-15']={started:true};assert.equal(saveState(s).ok,true);
 const beforeRestore=memory.get(STORAGE_KEY);
 confirmAnswer=false;await click(restore,/Restauração cancelada/);assert.equal(memory.get(STORAGE_KEY),beforeRestore);
 confirmAnswer=true;changeOnMetadata=true;await click(restore,/alterado durante a confirmação/);assert.equal(memory.get(STORAGE_KEY),beforeRestore);
 const oldTimeout=globalThis.setTimeout; globalThis.setTimeout=(f,ms,...a)=>{const t=oldTimeout(f,ms,...a);if(ms>=30000)t.unref();return t;};
 await click(restore,/Progresso restaurado/);
 assert.equal(JSON.parse(memory.get(STORAGE_KEY)).progress.modules['DA-15'],undefined);assert.equal(memory.get(RECOVERY_KEY),beforeRestore);assert.equal(downloads,1);assert.equal(reloaded,1);
 globalThis.setTimeout=oldTimeout;
 const other=make({name:'ADM-DIR-progresso.json',mimeType:'application/json',parents:[folder.id],appProperties:{appId:'dir-constitucional'}},'{}');
 let saved=memory.get(STORAGE_KEY);w=writes();await click(save,/Itens ambíguos/);assert.equal(writes(),w);assert.equal(memory.get(STORAGE_KEY),saved);
 files.delete(other.id);
 const originalProps=main.appProperties;main.appProperties={appId:'dir-constitucional'};
 await click(restore,/sem identidade exclusiva/);assert.equal(memory.get(STORAGE_KEY),saved);main.appProperties=originalProps;
 const good=main.raw;main.raw=JSON.stringify({...JSON.parse(good),format:'outro-app'});
 await click(restore,/outro aplicativo/);assert.equal(memory.get(STORAGE_KEY),saved);main.raw=good;
 unauthorized=true;await click(save,/Autorização Google expirada/);assert.equal(connect.disabled,false);assert.equal(save.disabled,true);
 await click(connect,/Conta autorizada/);await click(disconnect,/Conta desconectada/);assert.equal(tokenRevoked,false);assert.equal(save.disabled,true);
 assert.equal(memory.get('admEstudo.v2.state'),'intacto');assert.equal(memory.get('dirConstitucional.v1.state'),'intacto');
 assert.ok(samePedagogicalProgress(buildDriveBackup(saved).payload,JSON.parse(good)));
 assert.throws(()=>buildDriveBackup(JSON.stringify({...createInitialState(),appId:'dir-constitucional'})));
 assert.ok([...memory.values()].every(v=>!v.includes('token-ficticio')));
 console.log('Fase F: autorização granular, cancelamento, criação, idempotência, arquivamento, conflito, restauração com recuperação, isolamento, 401 e desconexão validados (Drive simulado).');
}finally{await rm(tmp,{recursive:true,force:true});}
