import assert from 'node:assert/strict';
import {REAL_LOTE_04} from '../js/data/administracao/questoes-reais-lote04.js';
const expected = {
  "Q-REAL-DA-17-CEFET-MG-2026-012": {
    "answer": "B",
    "sub": "DA-17-003",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-DA-17-CEFET-MG-2026-013": {
    "answer": "D",
    "sub": "DA-17-004",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-AP-14-CEFET-MG-2026-026": {
    "answer": "A",
    "sub": "AP-14-004",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-AP-14-CEFET-MG-2026-027": {
    "answer": "C",
    "sub": "AP-14-004",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-AP-14-CEFET-MG-2026-028": {
    "answer": "E",
    "sub": "AP-14-003",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-AP-14-CEFET-MG-2026-029": {
    "answer": "D",
    "sub": "AP-14-005",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-AP-14-CEFET-MG-2026-030": {
    "answer": "E",
    "sub": "AP-14-003",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-AP-14-CEFET-MG-2026-031": {
    "answer": "A",
    "sub": "AP-14-002",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-AP-14-CEFET-MG-2026-033": {
    "answer": "C",
    "sub": "AP-14-004",
    "options": 5,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-DA-16-CRA-MG-2026-025": {
    "answer": "A",
    "sub": "DA-16-002",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-ADM-11-CRA-MG-2026-032": {
    "answer": "B",
    "sub": "ADM-11-001",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-ADM-08-CRA-MG-2026-033": {
    "answer": "B",
    "sub": "ADM-08-005",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-ADM-05-CRA-MG-2026-035": {
    "answer": "B",
    "sub": "ADM-05-004",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-ADM-06-CRA-MG-2026-036": {
    "answer": "C",
    "sub": "ADM-06-001",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-ADM-05-CRA-MG-2026-037": {
    "answer": "D",
    "sub": "ADM-05-002",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-ADM-11-CRA-MG-2026-039": {
    "answer": "A",
    "sub": "ADM-11-001",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-ADM-03-CRA-MG-2026-040": {
    "answer": "D",
    "sub": "ADM-03-001",
    "options": 4,
    "status": "NÃO INFORMADO"
  },
  "Q-REAL-DA-17-UFAM-2026-011": {
    "answer": "D",
    "sub": "DA-17-003",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-17-UFAM-2026-013": {
    "answer": "E",
    "sub": "DA-17-004",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-17-UFAM-2026-014": {
    "answer": "C",
    "sub": "DA-17-003",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-17-UFAM-2026-015": {
    "answer": "C",
    "sub": "DA-17-004",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-24-UFAM-2026-017": {
    "answer": "C",
    "sub": "DA-24-002",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-24-UFAM-2026-018": {
    "answer": "A",
    "sub": "DA-24-004",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-04-UFAM-2026-021": {
    "answer": "B",
    "sub": "ADM-04-005",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-06-UFAM-2026-022": {
    "answer": "C",
    "sub": "ADM-06-001",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-07-UFAM-2026-023": {
    "answer": "A",
    "sub": "ADM-07-005",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-03-UFAM-2026-027": {
    "answer": "B",
    "sub": "ADM-03-004",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-15-UFAM-2026-028": {
    "answer": "E",
    "sub": "DA-15-001",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-16-UFAM-2026-029": {
    "answer": "A",
    "sub": "DA-16-005",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-12-UFAM-2026-031": {
    "answer": "B",
    "sub": "ADM-12-004",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-08-UFAM-2026-032": {
    "answer": "D",
    "sub": "ADM-08-002",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-08-UFAM-2026-033": {
    "answer": "A",
    "sub": "ADM-08-005",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-23-UFAM-2026-034": {
    "answer": "C",
    "sub": "DA-23-001",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-23-UFAM-2026-035": {
    "answer": "A",
    "sub": "DA-23-003",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-16-UFAM-2026-037": {
    "answer": "B",
    "sub": "DA-16-002",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-19-UFAM-2026-038": {
    "answer": "E",
    "sub": "DA-19-005",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-25-UFAM-2026-039": {
    "answer": "C",
    "sub": "DA-25-005",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-DA-21-UFAM-2026-040": {
    "answer": "B",
    "sub": "DA-21-005",
    "options": 5,
    "status": "DEFINITIVO"
  },
  "Q-REAL-ADM-11-UFAM-2026-045": {
    "answer": "E",
    "sub": "ADM-11-001",
    "options": 5,
    "status": "DEFINITIVO"
  }
};
assert.equal(REAL_LOTE_04.length,Object.keys(expected).length);
assert.equal(new Set(REAL_LOTE_04.map(q=>q.id)).size,REAL_LOTE_04.length);
for(const q of REAL_LOTE_04){
 const e=expected[q.id];assert.ok(e,q.id);assert.equal(q.moduleId,e.sub.slice(0,-4));assert.equal(q.subtopicId,e.sub);
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');assert.equal(q.options.length,e.options);assert.equal(new Set(q.options).size,q.options.length);
 assert.equal(q.gabaritoOriginal,e.answer);assert.equal(q.answer,e.answer.charCodeAt(0)-65);assert.ok(q.answer>=0&&q.answer<q.options.length);
 assert.equal(q.situacaoGabarito,e.status);assert.equal(q.fonte.situacao,e.status);
 assert.ok(q.stem&&q.explanation&&q.examTip&&q.concept&&q.options.every(Boolean)&&q.fonte.arquivo&&q.fonte.gabarito&&q.fonte.pagina&&q.fonte.transcricao);
}
console.log('Lote 04: '+REAL_LOTE_04.length+' questões — estrutura aprovada.');
