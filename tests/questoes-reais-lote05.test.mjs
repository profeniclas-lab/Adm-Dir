import assert from 'node:assert/strict';
import './questoes-reais-lote05-estrutura.test.mjs';
import {REAL_LOTE_05} from '../js/data/administracao/questoes-reais-lote05.js';
import {REAL_LOTE_03} from '../js/data/administracao/questoes-reais-lote03.js';
import {REAL_LOTE_02} from '../js/data/administracao/questoes-reais-lote02.js';
import {REAL_LOTE_01} from '../js/data/administracao/questoes-reais-lote01.js';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {createInitialState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,nextBankQuestion,renderQuestionBank,closeBankSession} from '../js/features/banco-questoes.js';
assert.equal(REAL_LOTE_01.length,53);assert.equal(REAL_LOTE_02.length,39);assert.equal(REAL_LOTE_03.length,61);
assert.equal(QUESTIONS.filter(q=>q.tipo==='AUTORAL').length,757);
assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
assert.ok(QUESTIONS.length>=949+REAL_LOTE_05.length);
const normalize = q => (q.stem + ' ' + q.options.join(' ')).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
const previous = new Set(QUESTIONS.filter(q=>!REAL_LOTE_05.includes(q)).map(normalize));
for(const q of REAL_LOTE_05){
 assert.ok(!previous.has(normalize(q)), 'Duplicidade de texto: '+q.id);
 assert.ok(QUESTIONS.includes(q));assert.ok(MODULES.some(m=>m.id===q.moduleId&&m.subtopics.some(t=>t.id===q.subtopicId)),q.id);
}
const s=createInitialState(), main={innerHTML:''};
assert.ok(updateBankFilter(s,'origem','real'));assert.ok(startBankSession(s));
const ss=s.progress.questionBank.session, lookup=new Map(REAL_LOTE_05.map(q=>[q.id,q]));
assert.ok(REAL_LOTE_05.every(q=>ss.ids.includes(q.id)));
for(let i=0;i<ss.ids.length;i++){
 const q=QUESTIONS.find(x=>x.id===ss.ids[i]);
 assert.deepEqual([...ss.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,j)=>j));
 renderQuestionBank(main,s);assert.ok(answerBankQuestion(s,q.id,q.answer));assert.ok(assessBankQuestion(s,q.id,'seguro'));
 if(lookup.has(q.id)){renderQuestionBank(main,s);assert.match(main.innerHTML,/Você acertou!/);assert.ok(main.innerHTML.includes('alternativa original '+q.gabaritoOriginal));}
 if(i<ss.ids.length-1)assert.ok(nextBankQuestion(s));
}
assert.ok(validateStateForSaving(s));assert.ok(closeBankSession(s));
console.log('Lote 05: integração, classificação, gabaritos, alternativas e persistência aprovados.');
