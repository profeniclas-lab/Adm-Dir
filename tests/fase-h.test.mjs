import assert from 'node:assert/strict';
import {MODULES} from '../js/data/modules.js';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {createInitialState} from '../js/core/state.js';
import {moduleAchievement,bankAchievementEvidence} from '../js/features/module-achievement.js';
import {dashboardSummary,dashboardPendingModules,renderDashboard} from '../js/features/dashboard.js';
import {renderModules} from '../js/features/modules.js';
import {saveDiagnosticAnswer} from '../js/features/diagnostic.js';
import {saveLessonProgress} from '../js/features/lessons.js';
import {createExerciseSession,answerExercise,assessExercise,nextExercise} from '../js/features/exercises.js';
import {renderQuestionBank,updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,closeBankSession} from '../js/features/banco-questoes.js';
import {renderFlashcards} from '../js/features/flashcards.js';
import {collectStudyStats,renderStatistics} from '../js/features/estatisticas.js';
import {renderReviewList} from '../js/features/review-errors.js';
import {recordJourneyEvent,journeySummary} from '../js/core/study-journey.js';
import {renderJourneyPage} from '../js/features/jornada.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {planProgressReset} from '../js/core/reset-progress.js';
import {STORAGE_KEY,RECOVERY_KEY} from '../js/config/identity.js';
import {loadState,saveState} from '../js/core/storage.js';
import {buildDriveBackup,configured} from '../js/core/google-drive-backup.js';
const main={innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]};
const fresh=createInitialState();assert.ok(configured());
renderQuestionBank(main,fresh);assert.match(main.innerHTML,new RegExp(QUESTIONS.length+" questões nesta sessão"));assert.doesNotMatch(main.innerHTML,/questãoões/);
renderFlashcards(main,fresh);for(const [key,label] of [['area','Área'],['module','Módulo'],['mode','Situação']])assert.ok(main.innerHTML.includes(label+'<select data-flash-filter="'+key+'"'));
const qMap=new Map(QUESTIONS.map(q=>[q.id,q]));
const mem=new Map([['admEstudo.v2.state','preservar'],['dirConstitucional.v1.state','preservar']]);
const storage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)};
globalThis.window={localStorage:storage};globalThis.localStorage=storage;
let s=loadState();const m=MODULES[0];const other=MODULES.find(x=>x.area!==m.area);
for(const t of m.subtopics){
 assert.ok(saveDiagnosticAnswer(s,m.id,t.id,'sei'));
 assert.ok(saveLessonProgress(s,t.id,'complete'));assert.ok(saveLessonProgress(s,t.id,'rating','sei'));
}
assert.equal(moduleAchievement(s,m).earnedWeightedPoints,50);
assert.ok(dashboardPendingModules(dashboardSummary(s)).some(x=>x.module.id===m.id));
assert.ok(createExerciseSession(s,m.id));let session=s.progress.exercises[m.id];
for(let i=0;i<session.ids.length;i++){
 const q=qMap.get(session.ids[i]);assert.ok(answerExercise(s,m.id,q.id,q.answer));assert.ok(assessExercise(s,m.id,q.id,'seguro'));
 if(i<session.ids.length-1)assert.ok(nextExercise(s,m.id));
}
assert.equal(moduleAchievement(s,m).earnedWeightedPoints,80);
assert.ok(!dashboardPendingModules(dashboardSummary(s)).some(x=>x.module.id===m.id));
assert.ok(dashboardSummary(s).completed.some(x=>x.module.id===m.id));
renderModules(main,s);assert.ok(main.innerHTML.includes('data-module-id="'+m.id+'"'));
assert.ok(updateBankFilter(s,'area',m.area));assert.ok(updateBankFilter(s,'moduleId',m.id));assert.ok(startBankSession(s));
let q=qMap.get(s.progress.questionBank.session.ids[0]);assert.ok(answerBankQuestion(s,q.id,q.answer));assert.ok(assessBankQuestion(s,q.id,'seguro'));closeBankSession(s);
assert.equal(moduleAchievement(s,m).earnedWeightedPoints,100);
assert.equal(bankAchievementEvidence(s,m).correct,1);assert.equal(bankAchievementEvidence(s,m).answered,1);
// Alterações da última tentativa de outra origem não apagam a evidência separada do banco.
s.progress.questionHistory[q.id].lastAnswer=(q.answer+1)%q.options.length;
assert.equal(bankAchievementEvidence(s,m).correct,1);
assert.equal(moduleAchievement(s,m).earnedWeightedPoints,100);
recordJourneyEvent(s,{type:'question',itemId:q.id,source:'banco'});assert.ok(journeySummary(s));
for(const render of [renderDashboard,renderStatistics,renderJourneyPage]){render(main,s);assert.ok(main.innerHTML.length>100);}
for(const route of ['revisao','erros']){renderReviewList(main,s,route);assert.ok(main.innerHTML.length>100);}
assert.ok(collectStudyStats(s).completed.some(x=>x.id===m.id||x.module?.id===m.id));
assert.ok(validateStateForSaving(s));assert.equal(saveState(s).ok,true);
const raw=mem.get(STORAGE_KEY);s=loadState();assert.equal(moduleAchievement(s,m).earnedWeightedPoints,100);
assert.ok(buildDriveBackup(raw).validation.valid);
s.progress.modules[other.id]={started:true};const plan=planProgressReset(s,'modulo',m.id);assert.ok(plan.ok);
assert.equal(moduleAchievement(plan.state,m).hasData,false);assert.ok(plan.state.progress.modules[other.id].started);
assert.equal(mem.get(STORAGE_KEY),raw);assert.equal(mem.get(RECOVERY_KEY),undefined);assert.equal(mem.get('admEstudo.v2.state'),'preservar');assert.equal(mem.get('dirConstitucional.v1.state'),'preservar');
console.log('Fase H: rótulos, 50→80→100 pontos, meta 75, acesso a módulo concluído, evidência do banco independente, estatísticas, jornada, revisão, persistência e reset isolado aprovados.');
