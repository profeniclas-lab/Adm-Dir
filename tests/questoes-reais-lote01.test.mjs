import assert from 'node:assert/strict';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {REAL_LOTE_01} from '../js/data/administracao/questoes-reais-lote01.js';
import {createInitialState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,nextBankQuestion,renderQuestionBank,closeBankSession} from '../js/features/banco-questoes.js';
const expected = {
  "Q-REAL-DA-24-UFT-2026-021": "C",
  "Q-REAL-DA-24-UFT-2026-022": "A",
  "Q-REAL-DA-24-UFT-2026-023": "E",
  "Q-REAL-DA-25-UFT-2026-024": "C",
  "Q-REAL-DA-25-UFT-2026-025": "B",
  "Q-REAL-DA-23-UFT-2026-026": "C",
  "Q-REAL-DA-23-UFT-2026-027": "D",
  "Q-REAL-DA-23-UFT-2026-028": "B",
  "Q-REAL-DA-23-UFT-2026-029": "D",
  "Q-REAL-DA-23-UFT-2026-030": "A",
  "Q-REAL-ADM-09-UFT-2026-032": "A",
  "Q-REAL-ADM-11-UFT-2026-033": "C",
  "Q-REAL-ADM-12-UFT-2026-037": "D",
  "Q-REAL-ADM-08-UFT-2026-038": "E",
  "Q-REAL-ADM-10-UFT-2026-040": "B",
  "Q-REAL-ADM-01-UFT-2026-041": "B",
  "Q-REAL-ADM-06-UFT-2026-042": "C",
  "Q-REAL-ADM-11-UFT-2026-043": "E",
  "Q-REAL-ADM-11-UFT-2026-044": "A",
  "Q-REAL-AP-14-UFT-2026-045": "D",
  "Q-REAL-DA-21-UFT-2026-048": "C",
  "Q-REAL-ADM-04-UFT-2026-049": "B",
  "Q-REAL-ADM-11-UFT-2026-050": "E",
  "Q-REAL-DA-21-UFAC-2026-021": "B",
  "Q-REAL-DA-17-UFAC-2026-023": "C",
  "Q-REAL-DA-22-UFAC-2026-024": "E",
  "Q-REAL-DA-16-UFAC-2026-025": "B",
  "Q-REAL-DA-15-UFAC-2026-026": "E",
  "Q-REAL-DA-25-UFAC-2026-027": "E",
  "Q-REAL-DA-23-UFAC-2026-028": "E",
  "Q-REAL-DA-23-UFAC-2026-029": "B",
  "Q-REAL-ADM-07-UFAC-2026-032": "E",
  "Q-REAL-ADM-10-UFAC-2026-033": "C",
  "Q-REAL-DA-21-UFAC-2026-034": "A",
  "Q-REAL-ADM-10-UFAC-2026-036": "C",
  "Q-REAL-DA-15-UFAC-2026-038": "C",
  "Q-REAL-AP-14-UFAC-2026-039": "D",
  "Q-REAL-ADM-07-UFAC-2026-040": "D",
  "Q-REAL-ADM-10-UFAC-2026-041": "A",
  "Q-REAL-ADM-02-UFAC-2026-042": "D",
  "Q-REAL-DA-20-UFAC-2026-044": "B",
  "Q-REAL-ADM-08-UFAC-2026-046": "B",
  "Q-REAL-AP-14-UFAC-2026-048": "C",
  "Q-REAL-ADM-06-UFAC-2026-049": "E",
  "Q-REAL-ADM-01-UFAC-2026-052": "E",
  "Q-REAL-ADM-06-UFAC-2026-053": "B",
  "Q-REAL-ADM-07-UFAC-2026-054": "C",
  "Q-REAL-ADM-07-UFAC-2026-055": "C",
  "Q-REAL-ADM-01-UFAC-2026-056": "A",
  "Q-REAL-ADM-03-UFAC-2026-057": "E",
  "Q-REAL-ADM-11-UFAC-2026-058": "A",
  "Q-REAL-DA-20-UFAC-2026-059": "E",
  "Q-REAL-ADM-10-UFAC-2026-060": "E"
};
assert.equal(REAL_LOTE_01.length,53);
assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
assert.equal(QUESTIONS.filter(q=>q.tipo==='AUTORAL').length,757);
const lookup=new Map(REAL_LOTE_01.map(q=>[q.id,q]));
for(const q of REAL_LOTE_01){
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
 assert.equal(q.options.length,5);assert.equal(q.gabaritoOriginal,expected[q.id]);
 assert.equal(q.answer,expected[q.id].charCodeAt(0)-65);
 assert.ok(MODULES.some(m=>m.id===q.moduleId&&m.subtopics.some(t=>t.id===q.subtopicId)));
 assert.ok(['PRELIMINAR','PROVISÓRIO'].includes(q.situacaoGabarito));
}
const s=createInitialState();const main={innerHTML:''};
assert.ok(updateBankFilter(s,'origem','real'));assert.ok(startBankSession(s));
const ss=s.progress.questionBank.session;
assert.ok(REAL_LOTE_01.every(q=>ss.ids.includes(q.id)));
for(let i=0;i<ss.ids.length;i++){
 const q=lookup.get(ss.ids[i]);
 // Future lots may also participate in this session.
 const full=QUESTIONS.find(x=>x.id===ss.ids[i]);
 assert.deepEqual([...ss.orders[full.id]].sort((a,b)=>a-b),full.options.map((_,j)=>j));
 renderQuestionBank(main,s);
 if(q){assert.match(main.innerHTML,/Gabarito (preliminar|provisório)/);}
 assert.ok(answerBankQuestion(s,full.id,full.answer));
 assert.ok(assessBankQuestion(s,full.id,'seguro'));
 if(q){renderQuestionBank(main,s);assert.match(main.innerHTML,/Você acertou!/);assert.ok(main.innerHTML.includes('alternativa original '+q.gabaritoOriginal));}
 if(i<ss.ids.length-1)assert.ok(nextBankQuestion(s));
}
assert.ok(validateStateForSaving(s));assert.ok(closeBankSession(s));
console.log('Lote real 01: 53 gabaritos originais, módulos, alternativas embaralhadas, correção, autoavaliação e persistência aprovados.');
