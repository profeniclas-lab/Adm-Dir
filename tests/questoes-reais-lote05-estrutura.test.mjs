import assert from 'node:assert/strict';
import {REAL_LOTE_05} from '../js/data/administracao/questoes-reais-lote05.js';
const expected = {
  "Q-REAL-DA-18-CRT-RS-2026-022": [
    "B",
    "DA-18-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-CRT-RS-2026-027": [
    "C",
    "DA-24-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-17-CRT-RS-2026-035": [
    "B",
    "DA-17-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-17-IFC-2026-018": [
    "E",
    "DA-17-004",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-IFC-2026-022": [
    "C",
    "ADM-10-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-IFC-2026-023": [
    "B",
    "DA-24-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-IFC-2026-025": [
    "B",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-21-IFC-2026-028": [
    "A",
    "DA-21-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-IFC-2026-030": [
    "D",
    "DA-24-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-IFC-2026-031": [
    "E",
    "DA-24-001",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-19-IFC-2026-032": [
    "D",
    "DA-19-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-IFC-2026-033": [
    "C",
    "DA-15-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-21-IFC-2026-034": [
    "E",
    "DA-21-005",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-IFC-2026-035": [
    "D",
    "ADM-10-006",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-IFC-2026-036": [
    "B",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-IFC-2026-038": [
    "C",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-21-IFC-2026-040": [
    "E",
    "DA-21-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-21-IFC-2026-042": [
    "A",
    "DA-21-002",
    "DEFINITIVO"
  ],
  "Q-REAL-AP-14-IFC-2026-044": [
    "C",
    "AP-14-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-IFC-2026-045": [
    "C",
    "DA-15-001",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-19-IFC-2026-046": [
    "B",
    "DA-19-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-19-IFC-2026-047": [
    "E",
    "DA-19-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-19-IFC-2026-048": [
    "A",
    "DA-19-006",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-21-IFC-2026-049": [
    "A",
    "DA-21-005",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-18-IFC-2026-050": [
    "E",
    "DA-18-003",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-IFC-2026-051": [
    "B",
    "ADM-08-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-IFC-2026-052": [
    "E",
    "ADM-08-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-IFC-2026-053": [
    "C",
    "ADM-10-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-IFC-2026-054": [
    "B",
    "ADM-10-004",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-03-IFC-2026-057": [
    "A",
    "ADM-03-001",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-21-IFC-2026-058": [
    "A",
    "DA-21-001",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-21-IFC-2026-059": [
    "D",
    "DA-21-003",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-IFC-2026-060": [
    "A",
    "ADM-10-005",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-UFSC-2026-026": [
    "A",
    "DA-15-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-25-UFSC-2026-027": [
    "E",
    "DA-25-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-15-UFSC-2026-028": [
    "D",
    "DA-15-005",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-21-UFSC-2026-033": [
    "E",
    "DA-21-002",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-01-UFSC-2026-038": [
    "B",
    "ADM-01-004",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-07-UFSC-2026-040": [
    "C",
    "ADM-07-006",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-05-UFSC-2026-041": [
    "D",
    "ADM-05-006",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-05-UFSC-2026-042": [
    "B",
    "ADM-05-002",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-08-UFSC-2026-043": [
    "E",
    "ADM-08-005",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-12-UFSC-2026-044": [
    "A",
    "ADM-12-001",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-15-UFSC-2026-046": [
    "E",
    "DA-15-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-17-UFSC-2026-048": [
    "D",
    "DA-17-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-17-UFSC-2026-049": [
    "C",
    "DA-17-004",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-17-UFSC-2026-050": [
    "E",
    "DA-17-006",
    "NÃO INFORMADO"
  ]
};
assert.equal(REAL_LOTE_05.length,Object.keys(expected).length);
assert.equal(new Set(REAL_LOTE_05.map(q=>q.id)).size,REAL_LOTE_05.length);
for(const q of REAL_LOTE_05){
 assert.deepEqual([q.gabaritoOriginal,q.subtopicId,q.situacaoGabarito],expected[q.id]);
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
 assert.equal(q.moduleId,q.subtopicId.slice(0,q.subtopicId.lastIndexOf('-')));
 assert.equal(q.options.length,5); assert.ok(q.options.every(x=>x.trim()));
 assert.equal(q.answer,q.gabaritoOriginal.charCodeAt(0)-65);
 assert.ok(q.stem&&q.explanation&&q.examTip&&q.fonte.transcricao);
}
console.log('Lote 05: estrutura e gabaritos aprovados:',REAL_LOTE_05.length);
