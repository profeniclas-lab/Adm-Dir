import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES} from '../js/data/modules.js';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {createInitialState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {summarizeRecordedActivity,validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {BACKUP_FORMAT,STORAGE_KEY,STATE_SCHEMA_VERSION} from '../js/config/identity.js';
import {createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,nextBankQuestion,closeBankSession,renderQuestionBank} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const lookup=new Map(QUESTIONS.map(q=>[q.id,q]));
const main={innerHTML:''};
assert.equal(lookup.size,QUESTIONS.length);
const authorials=QUESTIONS.filter(q=>q.tipo==="AUTORAL");assert.equal(authorials.length,757);
assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,584);
assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_REFERENCIADA').length,173);
assert.ok(authorials.every(q=>q.tipo==='AUTORAL'&&!q.id.startsWith('Q-REAL-')));
const hash=createHash('sha256').update(JSON.stringify([...authorials].sort((a,b)=>a.id.localeCompare(b.id)))).digest('hex');
assert.equal(hash,'b0e482cbd31cdcbc1eb1bcdc5343e95a29f262bd0820e96133a9347629295dab');
const checkState=s=>{
  const v=JSON.parse(JSON.stringify(s));
  assert.ok(validateStateForSaving(v),JSON.stringify(inspectProgressIdentity(v)));
  assert.ok(validateProgressBackup({format:BACKUP_FORMAT,storageKey:STORAGE_KEY,schemaVersion:STATE_SCHEMA_VERSION,backupVersion:1,createdAt:new Date().toISOString(),state:v}).valid);
};
for(const m of MODULES){
 const pool=questionsForModule(m.id).filter(q=>q.tipo==="AUTORAL"),s=createInitialState();
 for(const t of m.subtopics){
  const qs=pool.filter(q=>q.subtopicId===t.id);
  assert.ok(qs.filter(q=>q.difficulty==='media').length>=2&&qs.filter(q=>q.difficulty==='media'&&q.type==='ce').length>=1&&qs.filter(q=>q.difficulty==='dificil').length>=2);
 }
 assert.ok(createExerciseSession(s,m.id));const a=s.progress.exercises[m.id];
 assert.equal(a.ids.length,pool.filter(q=>q.difficulty==='media').length+6);
 assert.equal(new Set(a.ids).size,a.ids.length);
 for(let i=0;i<a.ids.length;i++){
  const q=lookup.get(a.ids[i]);const correct=i!==0;
  assert.ok(answerExercise(s,m.id,q.id,correct?q.answer:(q.answer+1)%q.options.length));
  assert.ok(assessExercise(s,m.id,q.id,correct?'seguro':'desconhecimento'));
  if(i===0){renderExercises(main,m.id,s);assert.match(main.innerHTML,/Resposta incorreta/);}
  if(i<a.ids.length-1)assert.ok(nextExercise(s,m.id));
 }
 assert.equal(exerciseSummary(s,m.id).finished,true);checkState(s);
}
const all=createInitialState();assert.ok(updateBankFilter(all,'origem','real'));assert.equal(startBankSession(all),true);assert.equal(all.progress.questionBank.session.ids.length,QUESTIONS.length-757);closeBankSession(all);
assert.ok(updateBankFilter(all,'origem','autoral'));assert.ok(updateBankFilter(all,'situation','nao-respondidas'));assert.ok(startBankSession(all));
assert.equal(all.progress.questionBank.session.ids.length,757);closeBankSession(all);
for(const [area,count] of [['ADM',343],['AP',39],['DA',375]]){
 const s=createInitialState();assert.ok(updateBankFilter(s,'area',area));assert.ok(updateBankFilter(s,'origem','autoral'));assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.equal(session.ids.length,count);assert.ok(session.ids.every(id=>lookup.get(id).moduleId.startsWith(area+'-')));
 for(let i=0;i<2;i++){
  const id=session.ids[i],q=lookup.get(id);
  assert.ok(answerBankQuestion(s,id,i?q.answer:(q.answer+1)%q.options.length));
  assert.ok(assessBankQuestion(s,id,i?'seguro':'pegadinha'));
  renderQuestionBank(main,s);assert.match(main.innerHTML,/Questão AUTORAL/);
  assert.ok(nextBankQuestion(s));
 }
 checkState(s);closeBankSession(s);
 assert.ok(updateBankFilter(s,'situation','nao-respondidas'));assert.ok(startBankSession(s));assert.equal(s.progress.questionBank.session.ids.length,count-2);checkState(s);
}
for(const area of ['todas','ADM','AP','DA']){
 const s=createInitialState();assert.ok(startSimulado(s,area,20).ok);
 const active=s.progress.simulados.active;
 assert.equal(new Set(active.ids).size,20);
 for(const id of active.ids){const q=lookup.get(id);assert.ok(area==='todas'||q.moduleId.startsWith(area+'-'));assert.ok(answerSimulado(s,id,q.answer));}
 assert.ok(finishSimulado(s));assert.equal(active.correct,20);renderSimulados(main,s);checkState(s);
}
for(const q of QUESTIONS){
 const s=createInitialState();s.progress.questionHistory[q.id]={lastAnswer:q.answer};
 assert.deepEqual(summarizeRecordedActivity(s.progress).moduleIds,[q.moduleId]);
 checkState(s);
}
for(const id of ['Q-F25-L99-NAO-EXISTE','Q-POR-01-001','Q-CONST-01-001']){
 const s=createInitialState();s.progress.questionHistory[id]={lastAnswer:0};assert.equal(validateStateForSaving(s),false);
}
console.log('Fase E: 757 autorais preservadas, hash integral, 146 subtópicos, 27 exercícios concluídos, banco/filtros/autoavaliação, 4 simulados de 20 questões e IDs aceitos em backups. Isolamento mantido.');
