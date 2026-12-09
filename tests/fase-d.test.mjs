import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,AREAS,validateCatalog} from '../js/data/modules.js';
import {DIAGNOSTICS,getDiagnosticCards} from '../js/data/diagnostics.js';
import {LESSONS,getLesson} from '../js/data/lessons.js';
import {QUESTIONS} from '../js/data/questions.js';
import {createInitialState,normalizeState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {saveDiagnosticAnswer,getDiagnosticSummary,renderDiagnostic} from '../js/features/diagnostic.js';
import {saveLessonProgress,lessonStats,renderLesson} from '../js/features/lessons.js';
import {changeFlashFilter,startFlashStudy,flipFlashStudy,rateFlashStudy} from '../js/features/flashcards.js';
import {renderModuleDetail} from '../js/features/module-detail.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {loadState,saveState,STORAGE_KEY} from '../js/core/storage.js';
const hash=x=>createHash('sha256').update(JSON.stringify(Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b))))).digest('hex');
assert.equal(hash(DIAGNOSTICS),'50138612105244a01ac805a276b7c242b305b03e0a6a30ebfce43e22c22bfa2b');
assert.equal(hash(LESSONS),'b8445e8b427090eeeb623581b64bc13ffa939632fe59aa5f056a447ccd06b27c');
assert.deepEqual(validateCatalog(),[]);
assert.equal(MODULES.length,27);
assert.deepEqual(Object.keys(AREAS),['ADM','AP','DA']);
assert.equal(Object.keys(LESSONS).length,146);
assert.equal(Object.values(DIAGNOSTICS).flat().length,146);
assert.equal(QUESTIONS.filter(q=>q.tipo==="AUTORAL").length,757);
const state=createInitialState();
const main={innerHTML:''};
for(const m of MODULES){
 const cards=getDiagnosticCards(m);
 assert.equal(cards.length,m.subtopics.length);
 renderDiagnostic(main,m.id,state,{flipped:true});
 assert.ok(main.innerHTML.includes('diagnostic'));
 for(const t of m.subtopics){
  const card=cards.find(c=>c.subtopicId===t.id);
  assert.ok(card.question.trim()&&card.answer.trim());
  const lesson=getLesson(t.id);
  assert.equal(lesson.id,t.id);
  for(const field of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(typeof lesson[field]==='string'&&lesson[field].trim(),t.id+' '+field);
  renderLesson(main,m.id,t.id,state,{showAnswer:true});
  assert.ok(main.innerHTML.includes('Objetivo da aula')&&main.innerHTML.includes('Recuperação ativa'));
  assert.equal(saveDiagnosticAnswer(state,m.id,t.id,'sei'),true);
  assert.equal(saveLessonProgress(state,t.id,'complete'),true);
  assert.equal(saveLessonProgress(state,t.id,'rating','sei'),true);
 }
 assert.equal(getDiagnosticSummary(state,m.id).score,100);
 assert.equal(lessonStats(state,m).completed,m.subtopics.length);
 assert.equal(moduleAchievement(state,m).earnedWeightedPoints,50);
 renderModuleDetail(main,m.id,state);
 assert.ok(main.innerHTML.includes('Rever diagnóstico')&&main.innerHTML.includes('Rever aula'));
 assert.ok(main.innerHTML.includes('data-action="exercise-open"'));
}
assert.ok(validateStateForSaving(state));
for(const [area,count] of [['ADM',67],['AP',9],['DA',70]]){
 const f=createInitialState();
 assert.equal(changeFlashFilter(f,'area',area),true);
 assert.equal(startFlashStudy(f),true);
 assert.equal(f.progress.flashcardStudy.session.ids.length,count);
 assert.equal(f.progress.flashcardStudy.session.ids.every(id=>id.startsWith(area+'-')),true);
 assert.equal(flipFlashStudy(f),true);assert.equal(rateFlashStudy(f,'sei'),true);
 assert.ok(validateStateForSaving(f));
}
const demo=createInitialState();demo.progress.modules['DEMO-01']={started:true};demo.progress.lessons['DEMO-01-001']={completed:true};
const original=JSON.stringify(demo);
const memory=new Map([[STORAGE_KEY,original]]);
globalThis.window={localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)}};
const loaded=loadState();
assert.equal(memory.get(STORAGE_KEY),original); // load alone never writes
assert.deepEqual(loaded.progress.modules,{});
assert.equal(loaded.metadata.phaseDDemoArchive,original);
loaded.progress.modules['ADM-01']={started:true};
assert.equal(saveState(loaded).ok,true);
const reloaded=loadState();
assert.equal(reloaded.metadata.phaseDDemoArchive,original);
assert.equal(reloaded.progress.modules['ADM-01'].started,true);
assert.deepEqual(normalizeState(state).progress,state.progress);
console.log('Fase D: conteúdo integral por hash; 146 aulas e cartões renderizados/validados; 27 módulos, escore parcial 50, flashcards por área, preservação do DEMO e persistência OK.');
