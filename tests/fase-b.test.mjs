import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as identity from '../js/config/identity.js';
import {DRIVE_OAUTH_CONFIG} from '../js/config/google-drive-oauth.js';
import {createInitialState} from '../js/core/state.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {normalizeRecoveryInput,protectCurrentProgress} from '../js/core/progress-recovery-guard.js';
import {inspectStoredProgress} from '../js/core/storage-safety.js';
import {loadState,saveState} from '../js/core/storage.js';
import {executeProgressReset} from '../js/core/reset-progress.js';
import {configured,isOwnedDriveItem,selectOwnedDriveItem} from '../js/core/google-drive-backup.js';
import {renderAbout} from '../js/features/about.js';
const {APP_ID,APP_NAME,APP_SUBTITLE,STORAGE_KEY,THEME_KEY,RECOVERY_KEY,BACKUP_FORMAT}=identity;
assert.equal(APP_ID,'adm-dir');
assert.equal(APP_NAME,'ADM-DIR');
assert.equal(STORAGE_KEY,'admDir.v1.state');
assert.equal(THEME_KEY,'admDir.ui.theme');
assert.equal(RECOVERY_KEY,STORAGE_KEY+'.preRestoreRecovery');
assert.equal(BACKUP_FORMAT,'adm-dir-progress-backup');
const foreignKeys=['admEstudo.v2.state','dirConstitucional.v1.state','estudoDemo.v1.state','estudoDemo.ui.theme','dirConstitucional.ui.theme','admEstudo.ui.theme','ptEstudo.v1.state','infoEstudo.v1.state','matRaclogEstudo.v1.state'];
const data=new Map(foreignKeys.map(k=>[k,'preservar:'+k]));
const touched=[];
const storage={getItem(k){touched.push(k);return data.get(k)??null},setItem(k,v){touched.push(k);data.set(k,String(v))},removeItem(k){touched.push(k);data.delete(k)}};
globalThis.window={localStorage:storage};globalThis.localStorage=storage;
let state=loadState();
assert.equal(state.appId,APP_ID);
state.progress.modules['ADM-01']={started:true};
assert.equal(saveState(state).ok,true);
assert.equal(loadState().progress.modules['ADM-01'].started,true);
const envelope={format:BACKUP_FORMAT,backupVersion:1,storageKey:STORAGE_KEY,createdAt:new Date().toISOString(),schemaVersion:identity.STATE_SCHEMA_VERSION,state};
assert.equal(validateProgressBackup(envelope).valid,true);
for(const other of ['adm-estudo','dir-adm','dir-constitucional','estudo-demo','pt-estudo','info-estudo','mat-raclog-estudo']){
 assert.equal(validateProgressBackup({...envelope,state:{...state,appId:other}}).valid,false);
 assert.equal(normalizeRecoveryInput({...state,appId:other}).ok,false);
}
for(const k of foreignKeys)assert.equal(validateProgressBackup({...envelope,storageKey:k}).valid,false);
for(const prefix of ['CONST','POR','INF']){
 const candidate=structuredClone(state);candidate.progress.modules[prefix+'-01']={started:true};
 assert.equal(validateProgressBackup({...envelope,state:candidate}).valid,false);
}
const before=storage.getItem(STORAGE_KEY);
assert.equal(protectCurrentProgress(before,JSON.stringify(createInitialState()),storage).ok,true);
assert.equal(storage.getItem(RECOVERY_KEY),before);
assert.equal(executeProgressReset({confirmed:true},storage).ok,true);
assert.equal(inspectStoredProgress(storage).ok,true);
for(const key of foreignKeys)assert.equal(data.get(key),'preservar:'+key);
assert.ok(touched.every(key=>[STORAGE_KEY,RECOVERY_KEY].includes(key)),JSON.stringify(touched));
assert.equal(configured(),DRIVE_OAUTH_CONFIG.enabled===true&&/^\d+-[a-z0-9_-]+\.apps\.googleusercontent\.com$/i.test(DRIVE_OAUTH_CONFIG.clientId));
assert.equal(DRIVE_OAUTH_CONFIG.folderName,APP_NAME);
assert.equal(DRIVE_OAUTH_CONFIG.fileName,APP_NAME+'-progresso.json');
assert.deepEqual(DRIVE_OAUTH_CONFIG.appProperties,{appId:APP_ID});
const item={id:'fake',name:DRIVE_OAUTH_CONFIG.fileName,mimeType:'application/json',appProperties:{appId:APP_ID}};
assert.equal(isOwnedDriveItem(item,item.name,item.mimeType),true);
for(const appId of ['adm-estudo','dir-constitucional','estudo-demo']){
 const foreign={...item,appProperties:{appId}};
 assert.equal(isOwnedDriveItem(foreign,item.name,item.mimeType),false);
 assert.throws(()=>selectOwnedDriveItem({files:[foreign]},item.name,item.mimeType));
}
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes(APP_NAME)&&html.includes(APP_SUBTITLE)&&html.includes(THEME_KEY));
const main={innerHTML:''};renderAbout(main);
assert.ok(main.innerHTML.includes(APP_NAME)&&main.innerHTML.includes('profeniclas-lab/Adm-Dir'));
console.log('Fase B: identidade, persistência isolada, rejeição de backups externos, recuperação, reinício, configuração e isolamento do Drive e rótulos OK.');
