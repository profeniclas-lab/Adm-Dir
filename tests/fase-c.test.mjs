import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {AREAS,MODULES,PENDING_MODULES,ALL_PLANNED_MODULES,validateCatalog,getModuleById} from '../js/data/modules.js';
import {CONTENT_AREAS, APP_ID, STORAGE_KEY, BACKUP_FORMAT,STATE_SCHEMA_VERSION} from '../js/config/identity.js';
import {createInitialState} from '../js/core/state.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup,summarizeRecordedActivity} from '../js/core/progress-backup-validator.js';
import {renderModules} from '../js/features/modules.js';
import {updateBankFilter,startBankSession} from '../js/features/banco-questoes.js';
import {changeFlashFilter} from '../js/features/flashcards.js';
import {simulationScope} from '../js/core/simulado-config.js';
import {startSimulado} from '../js/features/simulados.js';
assert.deepEqual(Object.keys(CONTENT_AREAS),['ADM','AP','DA']);
assert.deepEqual(Object.keys(AREAS),['ADM','AP','DA']);
const real=ALL_PLANNED_MODULES.filter(m=>m.area!=='DEMO');
assert.equal(real.length,27);
assert.equal(real.reduce((n,m)=>n+m.subtopics.length,0),146);
assert.deepEqual(Object.keys(CONTENT_AREAS).map(a=>real.filter(m=>m.area===a).length),[12,2,13]);
assert.deepEqual(real.map(m=>m.id),[...Array.from({length:12},(_,i)=>'ADM-'+String(i+1).padStart(2,'0')),'AP-13','AP-14',...Array.from({length:13},(_,i)=>'DA-'+(i+15))]);
const projection=real.map(({id,area,title,priority,subtopics})=>({id,area,title,priority,subtopics}));
assert.equal(createHash('sha256').update(JSON.stringify(projection)).digest('hex'),'9d1898311602b180b8b83b51b167953386942936199346cd0f033c4afcbfcf44');
assert.deepEqual(validateCatalog(),[]);
assert.equal(PENDING_MODULES.length,0);
assert.ok(real.every(m=>m.status==='disponivel'&&getModuleById(m.id)===m));
assert.equal(MODULES.length,27);
for(const mutate of [
 x=>x[0].area='AP',
 x=>x[0].id='CONST-01',
 x=>x[0].subtopics[0].id='AP-13-001',
 x=>x[0].subtopics=[],
 x=>x[1].id=x[0].id,
 x=>{x[0].prerequisites=[x[1].id];x[1].prerequisites=[x[0].id];},
 x=>x[0].prerequisites=['ADM-99']
]){
 const copy=structuredClone(ALL_PLANNED_MODULES);mutate(copy);assert.ok(validateCatalog(copy).length);
}
const s=createInitialState();
const pool=[];
for(const id of ['ADM-01','AP-13','DA-15']){
 const area=id.split('-')[0],topic=id+'-001',qid='Q-'+topic+'-01',realId='Q-REAL-'+id+'-001';
 s.progress.modules[id]={started:true};
 s.progress.lessons[topic]={completed:true};
 s.progress.questionHistory[qid]={lastAnswer:0};
 s.progress.questionHistory[realId]={lastAnswer:1};
 pool.push({moduleId:id,area,id:qid});
 assert.equal(simulationScope(pool,area).length,1);
 assert.equal(simulationScope(pool,'modulo:'+id).length,1);
 const filters=createInitialState();
 assert.equal(updateBankFilter(filters,'area',area),true);
 assert.equal(startBankSession(filters),false);
 assert.equal(startSimulado(filters,area,5).ok,false);
 assert.equal(changeFlashFilter(filters,'area',area),true);
}
s.progress.reviewQueue=[{questionId:'Q-REAL-AP-13-001',moduleId:'AP-13'}];
s.progress.simulados={active:null,history:[{area:'DA',id:'SIM-123'}]};
s.progress.questionBank={filter:{area:'ADM',moduleId:'ADM-01',subtopicId:'ADM-01-001'}};
s.navigation.selectedModuleId='DA-15';
assert.equal(inspectProgressIdentity(s).ok,true,JSON.stringify(inspectProgressIdentity(s)));
const envelope={format:BACKUP_FORMAT,backupVersion:1,storageKey:STORAGE_KEY,createdAt:new Date().toISOString(),schemaVersion:STATE_SCHEMA_VERSION,state:s};
assert.equal(validateProgressBackup(envelope).valid,true);
assert.deepEqual(summarizeRecordedActivity(s.progress).moduleIds,['ADM-01','AP-13','DA-15']);
for(const id of ['adm-estudo','dir-adm','dir-constitucional','pt-estudo','estudo-demo']){
 assert.equal(validateProgressBackup({...envelope,state:{...s,appId:id}}).valid,false);
}
for(const bad of ['CONST-01','POR-01','INF-01','ADM-X']){
 const copy=structuredClone(s);copy.progress.modules[bad]={started:true};
 assert.equal(inspectProgressIdentity(copy).ok,false);
}
const main={innerHTML:''};renderModules(main,createInitialState());
assert.match(main.innerHTML,/27 módulos administrativos · 27 disponíveis · 0 em preparação/);
assert.match(main.innerHTML,/Administração Geral \(12\)/);
assert.match(main.innerHTML,/Administração Pública \(2\)/);
assert.match(main.innerHTML,/Direito Administrativo \(13\)/);
assert.equal((main.innerHTML.match(/data-module-id=/g)||[]).length,27);
assert.equal((main.innerHTML.match(/<span class="badge-pill">Em preparação<\/span>/g)||[]).length,0);
console.log('Fase C: fidelidade ao catálogo original (27 módulos, 146 subtópicos), três áreas, filtros, escopos, identidade e backups OK.');
