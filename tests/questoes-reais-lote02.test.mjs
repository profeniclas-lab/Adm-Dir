import assert from 'node:assert/strict';
import {REAL_LOTE_02} from '../js/data/administracao/questoes-reais-lote02.js';
import {REAL_LOTE_01} from '../js/data/administracao/questoes-reais-lote01.js';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {createInitialState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,nextBankQuestion,renderQuestionBank,closeBankSession} from '../js/features/banco-questoes.js';
const expected = {
  "Q-REAL-DA-15-CRA-PR-2026-022": "C",
  "Q-REAL-DA-19-CRA-PR-2026-023": "D",
  "Q-REAL-DA-16-CRA-PR-2026-024": "C",
  "Q-REAL-DA-24-CRA-PR-2026-025": "D",
  "Q-REAL-DA-17-CRA-PR-2026-038": "D",
  "Q-REAL-DA-18-CRA-PR-2026-040": "B",
  "Q-REAL-DA-20-CRA-PR-2026-042": "D",
  "Q-REAL-ADM-04-CRA-PR-2026-043": "B",
  "Q-REAL-ADM-03-CRA-PR-2026-044": "B",
  "Q-REAL-ADM-07-CRA-PR-2026-045": "D",
  "Q-REAL-ADM-10-CRA-PR-2026-046": "A",
  "Q-REAL-ADM-10-CRA-PR-2026-047": "C",
  "Q-REAL-ADM-10-CRA-PR-2026-048": "C",
  "Q-REAL-ADM-12-CRA-PR-2026-050": "C",
  "Q-REAL-DA-21-UFPR-2026-026": "C",
  "Q-REAL-DA-17-UFPR-2026-028": "D",
  "Q-REAL-DA-25-UFPR-2026-030": "C",
  "Q-REAL-ADM-10-UFPR-2026-032": "E",
  "Q-REAL-AP-14-UFPR-2026-034": "B",
  "Q-REAL-DA-17-UFPR-2026-035": "C",
  "Q-REAL-DA-25-UFPR-2026-036": "D",
  "Q-REAL-DA-16-UFPR-2026-037": "C",
  "Q-REAL-ADM-01-UFPR-2026-038": "D",
  "Q-REAL-DA-21-IFPI-2026-023": "B",
  "Q-REAL-DA-15-IFPI-2026-026": "A",
  "Q-REAL-ADM-01-IFPI-2026-029": "C",
  "Q-REAL-ADM-03-IFPI-2026-030": "D",
  "Q-REAL-ADM-08-IFPI-2026-031": "E",
  "Q-REAL-ADM-07-IFPI-2026-032": "A",
  "Q-REAL-DA-21-IFPI-2026-033": "C",
  "Q-REAL-DA-21-IFPI-2026-034": "C",
  "Q-REAL-DA-15-IFPI-2026-038": "A",
  "Q-REAL-ADM-12-IFPI-2026-040": "B",
  "Q-REAL-ADM-07-IFPI-2026-043": "B",
  "Q-REAL-ADM-08-IFPI-2026-045": "E",
  "Q-REAL-ADM-11-IFPI-2026-047": "D",
  "Q-REAL-ADM-09-IFPI-2026-048": "C",
  "Q-REAL-ADM-10-IFPI-2026-049": "D",
  "Q-REAL-ADM-07-IFPI-2026-050": "B"
};
assert.equal(REAL_LOTE_02.length,Object.keys(expected).length);
assert.equal(REAL_LOTE_01.length,53);
assert.equal(QUESTIONS.filter(q=>q.tipo==='AUTORAL').length,757);
assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
assert.ok(QUESTIONS.length>=810+REAL_LOTE_02.length); // Lotes posteriores são incrementais.
for(const q of REAL_LOTE_02){
 assert.equal(q.tipo,'REAL'); assert.equal(q.origem,'REAL');
 assert.ok([4,5].includes(q.options.length));
 assert.equal(q.gabaritoOriginal,expected[q.id]);
 assert.equal(q.answer,q.gabaritoOriginal.charCodeAt(0)-65);
 assert.ok(MODULES.some(m=>m.id===q.moduleId&&m.subtopics.some(t=>t.id===q.subtopicId)));
 assert.ok(QUESTIONS.includes(q));
 assert.ok(q.explanation&&q.examTip&&q.fonte.transcricao);
}
const s=createInitialState();const main={innerHTML:''};
assert.ok(updateBankFilter(s,'origem','real'));assert.ok(startBankSession(s));
const ss=s.progress.questionBank.session;const lookup=new Map(REAL_LOTE_02.map(q=>[q.id,q]));
assert.ok(REAL_LOTE_02.every(q=>ss.ids.includes(q.id)));
for(let i=0;i<ss.ids.length;i++){
 const q=QUESTIONS.find(x=>x.id===ss.ids[i]);
 assert.deepEqual([...ss.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,j)=>j));
 renderQuestionBank(main,s);
 assert.ok(answerBankQuestion(s,q.id,q.answer));assert.ok(assessBankQuestion(s,q.id,'seguro'));
 if(lookup.has(q.id)){renderQuestionBank(main,s);assert.match(main.innerHTML,/Você acertou!/);assert.ok(main.innerHTML.includes('alternativa original '+q.gabaritoOriginal));}
 if(i<ss.ids.length-1)assert.ok(nextBankQuestion(s));
}
assert.ok(validateStateForSaving(s));assert.ok(closeBankSession(s));
console.log('Lote 02: integração, gabaritos, alternativas e persistência aprovados.');
