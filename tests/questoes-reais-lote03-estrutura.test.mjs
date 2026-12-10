import assert from 'node:assert/strict';
import {REAL_LOTE_03} from '../js/data/administracao/questoes-reais-lote03.js';
const expected = {
  "Q-REAL-ADM-07-FAFIPA-2026-021": {
    "answer": "C",
    "sub": "ADM-07-005",
    "options": 5
  },
  "Q-REAL-DA-17-FAFIPA-2026-022": {
    "answer": "B",
    "sub": "DA-17-004",
    "options": 5
  },
  "Q-REAL-ADM-01-FAFIPA-2026-023": {
    "answer": "D",
    "sub": "ADM-01-004",
    "options": 5
  },
  "Q-REAL-ADM-02-FAFIPA-2026-024": {
    "answer": "A",
    "sub": "ADM-02-004",
    "options": 5
  },
  "Q-REAL-DA-19-FAFIPA-2026-025": {
    "answer": "A",
    "sub": "DA-19-002",
    "options": 5
  },
  "Q-REAL-ADM-08-FAFIPA-2026-026": {
    "answer": "A",
    "sub": "ADM-08-001",
    "options": 5
  },
  "Q-REAL-ADM-08-FAFIPA-2026-027": {
    "answer": "D",
    "sub": "ADM-08-001",
    "options": 5
  },
  "Q-REAL-DA-17-FAFIPA-2026-028": {
    "answer": "A",
    "sub": "DA-17-004",
    "options": 5
  },
  "Q-REAL-ADM-04-FAFIPA-2026-029": {
    "answer": "D",
    "sub": "ADM-04-003",
    "options": 5
  },
  "Q-REAL-ADM-04-FAFIPA-2026-030": {
    "answer": "D",
    "sub": "ADM-04-003",
    "options": 5
  },
  "Q-REAL-DA-19-FAFIPA-2026-031": {
    "answer": "E",
    "sub": "DA-19-005",
    "options": 5
  },
  "Q-REAL-ADM-09-FAFIPA-2026-032": {
    "answer": "B",
    "sub": "ADM-09-002",
    "options": 5
  },
  "Q-REAL-ADM-09-FAFIPA-2026-033": {
    "answer": "C",
    "sub": "ADM-09-003",
    "options": 5
  },
  "Q-REAL-ADM-09-FAFIPA-2026-034": {
    "answer": "B",
    "sub": "ADM-09-001",
    "options": 5
  },
  "Q-REAL-ADM-03-FAFIPA-2026-035": {
    "answer": "C",
    "sub": "ADM-03-001",
    "options": 5
  },
  "Q-REAL-ADM-03-FAFIPA-2026-036": {
    "answer": "C",
    "sub": "ADM-03-001",
    "options": 5
  },
  "Q-REAL-ADM-03-FAFIPA-2026-037": {
    "answer": "D",
    "sub": "ADM-03-001",
    "options": 5
  },
  "Q-REAL-ADM-03-FAFIPA-2026-038": {
    "answer": "C",
    "sub": "ADM-03-004",
    "options": 5
  },
  "Q-REAL-DA-23-FAFIPA-2026-041": {
    "answer": "C",
    "sub": "DA-23-003",
    "options": 5
  },
  "Q-REAL-DA-15-FAFIPA-2026-042": {
    "answer": "B",
    "sub": "DA-15-003",
    "options": 5
  },
  "Q-REAL-DA-18-FAFIPA-2026-043": {
    "answer": "B",
    "sub": "DA-18-001",
    "options": 5
  },
  "Q-REAL-DA-15-FAFIPA-2026-044": {
    "answer": "C",
    "sub": "DA-15-002",
    "options": 5
  },
  "Q-REAL-DA-15-FAFIPA-2026-045": {
    "answer": "E",
    "sub": "DA-15-002",
    "options": 5
  },
  "Q-REAL-DA-18-FAFIPA-2026-046": {
    "answer": "D",
    "sub": "DA-18-005",
    "options": 5
  },
  "Q-REAL-DA-23-FAFIPA-2026-047": {
    "answer": "E",
    "sub": "DA-23-001",
    "options": 5
  },
  "Q-REAL-DA-22-FAFIPA-2026-048": {
    "answer": "B",
    "sub": "DA-22-002",
    "options": 5
  },
  "Q-REAL-DA-22-FAFIPA-2026-049": {
    "answer": "A",
    "sub": "DA-22-005",
    "options": 5
  },
  "Q-REAL-DA-16-UNIFAP-2026-017": {
    "answer": "C",
    "sub": "DA-16-002",
    "options": 5
  },
  "Q-REAL-DA-19-UNIFAP-2026-018": {
    "answer": "E",
    "sub": "DA-19-003",
    "options": 5
  },
  "Q-REAL-DA-18-UNIFAP-2026-019": {
    "answer": "D",
    "sub": "DA-18-002",
    "options": 5
  },
  "Q-REAL-DA-17-UNIFAP-2026-020": {
    "answer": "C",
    "sub": "DA-17-001",
    "options": 5
  },
  "Q-REAL-DA-23-UNIFAP-2026-021": {
    "answer": "C",
    "sub": "DA-23-001",
    "options": 5
  },
  "Q-REAL-DA-20-UNIFAP-2026-022": {
    "answer": "B",
    "sub": "DA-20-001",
    "options": 5
  },
  "Q-REAL-DA-25-UNIFAP-2026-023": {
    "answer": "C",
    "sub": "DA-25-002",
    "options": 5
  },
  "Q-REAL-ADM-08-UNIFAP-2026-044": {
    "answer": "C",
    "sub": "ADM-08-005",
    "options": 5
  },
  "Q-REAL-DA-21-UNIFAP-2026-046": {
    "answer": "A",
    "sub": "DA-21-001",
    "options": 5
  },
  "Q-REAL-ADM-02-UNIFAP-2026-047": {
    "answer": "D",
    "sub": "ADM-02-004",
    "options": 5
  },
  "Q-REAL-ADM-03-UNIFAP-2026-048": {
    "answer": "E",
    "sub": "ADM-03-004",
    "options": 5
  },
  "Q-REAL-AP-14-UNIFAP-2026-049": {
    "answer": "C",
    "sub": "AP-14-002",
    "options": 5
  },
  "Q-REAL-ADM-05-UNIFAP-2026-051": {
    "answer": "A",
    "sub": "ADM-05-005",
    "options": 5
  },
  "Q-REAL-DA-21-UNIFAP-2026-052": {
    "answer": "A",
    "sub": "DA-21-001",
    "options": 5
  },
  "Q-REAL-DA-25-UNIFAP-2026-053": {
    "answer": "E",
    "sub": "DA-25-004",
    "options": 5
  },
  "Q-REAL-ADM-05-UNIFAP-2026-055": {
    "answer": "D",
    "sub": "ADM-05-005",
    "options": 5
  },
  "Q-REAL-DA-21-UNIFAP-2026-057": {
    "answer": "E",
    "sub": "DA-21-005",
    "options": 5
  },
  "Q-REAL-ADM-06-UNIFAP-2026-058": {
    "answer": "E",
    "sub": "ADM-06-001",
    "options": 5
  },
  "Q-REAL-DA-25-UNIFAP-2026-059": {
    "answer": "D",
    "sub": "DA-25-004",
    "options": 5
  },
  "Q-REAL-DA-25-UNIFAP-2026-060": {
    "answer": "C",
    "sub": "DA-25-005",
    "options": 5
  },
  "Q-REAL-ADM-04-UNIFAP-2026-062": {
    "answer": "B",
    "sub": "ADM-04-001",
    "options": 5
  },
  "Q-REAL-AP-14-UNIFAP-2026-064": {
    "answer": "C",
    "sub": "AP-14-003",
    "options": 5
  },
  "Q-REAL-ADM-03-UNIFAP-2026-065": {
    "answer": "D",
    "sub": "ADM-03-004",
    "options": 5
  },
  "Q-REAL-ADM-05-UNIFAP-2026-066": {
    "answer": "A",
    "sub": "ADM-05-006",
    "options": 5
  },
  "Q-REAL-DA-21-UNIFAP-2026-069": {
    "answer": "C",
    "sub": "DA-21-001",
    "options": 5
  },
  "Q-REAL-DA-16-UNIFAE-2026-021": {
    "answer": "B",
    "sub": "DA-16-001",
    "options": 4
  },
  "Q-REAL-DA-15-UNIFAE-2026-025": {
    "answer": "C",
    "sub": "DA-15-003",
    "options": 4
  },
  "Q-REAL-DA-25-UNIFAE-2026-026": {
    "answer": "D",
    "sub": "DA-25-003",
    "options": 4
  },
  "Q-REAL-DA-24-UNIFAE-2026-027": {
    "answer": "D",
    "sub": "DA-24-002",
    "options": 4
  },
  "Q-REAL-DA-21-UNIFAE-2026-028": {
    "answer": "D",
    "sub": "DA-21-004",
    "options": 4
  },
  "Q-REAL-DA-18-UNIFAE-2026-029": {
    "answer": "B",
    "sub": "DA-18-004",
    "options": 4
  },
  "Q-REAL-DA-22-UNIFAE-2026-030": {
    "answer": "C",
    "sub": "DA-22-002",
    "options": 4
  },
  "Q-REAL-DA-18-UNIFAE-2026-031": {
    "answer": "B",
    "sub": "DA-18-005",
    "options": 4
  },
  "Q-REAL-DA-19-UNIFAE-2026-034": {
    "answer": "A",
    "sub": "DA-19-004",
    "options": 4
  }
};
assert.equal(REAL_LOTE_03.length,Object.keys(expected).length);
assert.equal(new Set(REAL_LOTE_03.map(q=>q.id)).size,REAL_LOTE_03.length);
for(const q of REAL_LOTE_03){
 const e=expected[q.id]; assert.ok(e,q.id);
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
 assert.equal(q.subtopicId,e.sub);assert.equal(q.moduleId,e.sub.slice(0,-4));
 assert.equal(q.options.length,e.options);assert.equal(new Set(q.options).size,q.options.length);
 assert.equal(q.gabaritoOriginal,e.answer);assert.equal(q.answer,e.answer.charCodeAt(0)-65);
 assert.ok(q.answer>=0&&q.answer<q.options.length);
 assert.ok(q.stem&&q.explanation&&q.concept&&q.examTip&&q.fonte.arquivo&&q.fonte.gabarito&&q.fonte.transcricao&&q.fonte.pagina);
 assert.ok(['DEFINITIVO','NÃO INFORMADO'].includes(q.situacaoGabarito));
 assert.equal(q.fonte.situacao,q.situacaoGabarito);
 assert.equal(q.situacaoGabarito,q.banca==='DEPSEC/UNIFAP'?'NÃO INFORMADO':'DEFINITIVO');
}
console.log('Lote 03: '+REAL_LOTE_03.length+' questões passaram na validação estrutural.');
