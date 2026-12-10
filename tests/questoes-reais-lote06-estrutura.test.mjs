import assert from 'node:assert/strict';
import {REAL_LOTE_06} from '../js/data/administracao/questoes-reais-lote06.js';
const expected = {
  "Q-REAL-DA-15-CRMV-RN-2026-041": [
    "ERRADO",
    "DA-15-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-CRMV-RN-2026-042": [
    "CERTO",
    "DA-15-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-CRMV-RN-2026-043": [
    "CERTO",
    "DA-15-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-16-CRMV-RN-2026-044": [
    "CERTO",
    "DA-16-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-CRMV-RN-2026-045": [
    "ERRADO",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-CRMV-RN-2026-046": [
    "ERRADO",
    "DA-24-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-CRMV-RN-2026-047": [
    "CERTO",
    "DA-24-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-CRMV-RN-2026-048": [
    "ERRADO",
    "DA-24-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-CRMV-RN-2026-049": [
    "CERTO",
    "DA-24-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-CRMV-RN-2026-050": [
    "ERRADO",
    "DA-24-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-24-CRMV-RN-2026-051": [
    "ERRADO",
    "DA-24-004",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-25-CRMV-RN-2026-054": [
    "ERRADO",
    "DA-25-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-25-CRMV-RN-2026-055": [
    "CERTO",
    "DA-25-005",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-25-CRMV-RN-2026-056": [
    "ERRADO",
    "DA-25-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-25-CRMV-RN-2026-057": [
    "CERTO",
    "DA-25-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-25-CRMV-RN-2026-058": [
    "CERTO",
    "DA-25-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-CRMV-RN-2026-059": [
    "ERRADO",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-CRMV-RN-2026-060": [
    "CERTO",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-CRMV-RN-2026-061": [
    "ERRADO",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-CRMV-RN-2026-062": [
    "ERRADO",
    "DA-15-003",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-03-CRMV-RN-2026-071": [
    "CERTO",
    "ADM-03-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-04-CRMV-RN-2026-072": [
    "CERTO",
    "ADM-04-006",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-07-CRMV-RN-2026-074": [
    "ERRADO",
    "ADM-07-004",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-CRMV-RN-2026-075": [
    "CERTO",
    "ADM-10-004",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-11-CRMV-RN-2026-076": [
    "CERTO",
    "ADM-11-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-04-CRMV-RN-2026-077": [
    "ERRADO",
    "ADM-04-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-04-CRMV-RN-2026-078": [
    "ERRADO",
    "ADM-04-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-CRMV-RN-2026-079": [
    "ERRADO",
    "ADM-10-005",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-CRMV-RN-2026-080": [
    "CERTO",
    "ADM-10-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-04-CRMV-RN-2026-081": [
    "CERTO",
    "ADM-04-006",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-05-CRMV-RN-2026-082": [
    "CERTO",
    "ADM-05-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-CRMV-RN-2026-083": [
    "ERRADO",
    "ADM-08-004",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-CRMV-RN-2026-085": [
    "ERRADO",
    "ADM-08-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-CRMV-RN-2026-086": [
    "CERTO",
    "ADM-08-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-12-CRMV-RN-2026-096": [
    "ERRADO",
    "ADM-12-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-12-CRMV-RN-2026-097": [
    "CERTO",
    "ADM-12-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-12-CRMV-RN-2026-098": [
    "CERTO",
    "ADM-12-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-12-CRMV-RN-2026-099": [
    "CERTO",
    "ADM-12-003",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-12-CRMV-RN-2026-100": [
    "ERRADO",
    "ADM-12-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-05-CRMV-RN-2026-101": [
    "ERRADO",
    "ADM-05-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-CRMV-RN-2026-102": [
    "ERRADO",
    "ADM-08-005",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-CRMV-RN-2026-103": [
    "CERTO",
    "ADM-08-004",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-08-CRMV-RN-2026-104": [
    "ERRADO",
    "ADM-08-003",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-12-CRMV-RN-2026-105": [
    "CERTO",
    "ADM-12-005",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-16-CRMV-RN-2026-112": [
    "ERRADO",
    "DA-16-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-19-PROCON-RJ-2026-036": [
    "D",
    "DA-19-003",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-15-PROCON-RJ-2026-038": [
    "B",
    "DA-15-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-25-PROCON-RJ-2026-039": [
    "E",
    "DA-25-005",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-17-PROCON-RJ-2026-040": [
    "C",
    "DA-17-004",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-12-PROCON-RJ-2026-046": [
    "B",
    "ADM-12-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-07-PROCON-RJ-2026-053": [
    "C",
    "ADM-07-001",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-07-PROCON-RJ-2026-054": [
    "B",
    "ADM-07-003",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-07-PROCON-RJ-2026-055": [
    "A",
    "ADM-07-003",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-07-PROCON-RJ-2026-056": [
    "D",
    "ADM-07-006",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-PROCON-RJ-2026-057": [
    "E",
    "ADM-10-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-PROCON-RJ-2026-058": [
    "A",
    "ADM-10-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-PROCON-RJ-2026-059": [
    "C",
    "ADM-10-002",
    "DEFINITIVO"
  ],
  "Q-REAL-ADM-10-PROCON-RJ-2026-060": [
    "A",
    "ADM-10-002",
    "DEFINITIVO"
  ],
  "Q-REAL-DA-17-UFRJ-2026-001": [
    "B",
    "DA-17-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-17-UFRJ-2026-002": [
    "C",
    "DA-17-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-17-UFRJ-2026-003": [
    "C",
    "DA-17-005",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-17-UFRJ-2026-005": [
    "B",
    "DA-17-005",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-17-UFRJ-2026-006": [
    "A",
    "DA-17-006",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-25-UFRJ-2026-007": [
    "D",
    "DA-25-004",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-25-UFRJ-2026-008": [
    "A",
    "DA-25-005",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-15-UFRJ-2026-013": [
    "C",
    "DA-15-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-15-UFRJ-2026-014": [
    "D",
    "DA-15-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-21-UFRJ-2026-016": [
    "E",
    "DA-21-006",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-03-UFRJ-2026-031": [
    "C",
    "ADM-03-002",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-04-UFRJ-2026-032": [
    "D",
    "ADM-04-001",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-05-UFRJ-2026-033": [
    "A",
    "ADM-05-006",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-05-UFRJ-2026-035": [
    "A",
    "ADM-05-006",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-07-UFRJ-2026-036": [
    "D",
    "ADM-07-006",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-21-UFRJ-2026-040": [
    "E",
    "DA-21-002",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-21-UFRJ-2026-041": [
    "E",
    "DA-21-002",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-23-UFRJ-2026-042": [
    "B",
    "DA-23-001",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-07-UFRJ-2026-043": [
    "C",
    "ADM-07-002",
    "NÃO INFORMADO"
  ],
  "Q-REAL-DA-15-UFRJ-2026-047": [
    "B",
    "DA-15-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-12-UFRJ-2026-048": [
    "A",
    "ADM-12-003",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-10-UFRJ-2026-049": [
    "E",
    "ADM-10-005",
    "NÃO INFORMADO"
  ],
  "Q-REAL-ADM-10-UFRJ-2026-050": [
    "D",
    "ADM-10-002",
    "NÃO INFORMADO"
  ]
};
const topics = {
  "DA-15-002": "Legalidade, impessoalidade e moralidade",
  "DA-16-004": "Centralização e descentralização",
  "DA-15-003": "Publicidade e eficiência",
  "DA-24-002": "Atos de improbidade e requisitos",
  "DA-24-004": "Sanções e procedimentos",
  "DA-24-003": "Dolo e responsabilização",
  "DA-25-002": "Direitos e deveres dos administrados",
  "DA-25-005": "Fases, instrução e decisão",
  "ADM-03-001": "Planejamento estratégico, tático e operacional",
  "ADM-04-006": "Estruturas organizacionais e organogramas",
  "ADM-07-004": "Avaliação de desempenho e competências",
  "ADM-10-004": "Estoque de segurança, ponto de pedido e giro",
  "ADM-11-001": "Processos, atividades, tarefas e procedimentos",
  "ADM-04-002": "Hierarquia, autoridade e responsabilidade",
  "ADM-04-001": "Estrutura organizacional e divisão do trabalho",
  "ADM-10-005": "Inventário e almoxarifado",
  "ADM-10-001": "Classificação, especificação e codificação de materiais",
  "ADM-05-001": "Direção e comportamento organizacional",
  "ADM-08-004": "Trabalho em equipe e colaboração",
  "ADM-08-002": "Comunicação formal, informal e fluxos",
  "ADM-12-002": "Comunicação e postura profissional",
  "ADM-12-001": "Qualidade e princípios do atendimento ao cidadão",
  "ADM-12-003": "Atendimento presencial, telefônico e digital",
  "ADM-08-005": "Conflitos e negociação",
  "ADM-08-003": "Feedback e escuta ativa",
  "ADM-12-005": "Gestão de conflitos e relações interpessoais",
  "DA-16-002": "Autarquias e fundações públicas",
  "DA-19-003": "Atributos dos atos administrativos",
  "DA-17-004": "Direitos, deveres e proibições",
  "ADM-07-001": "Gestão de pessoas e seus processos",
  "ADM-07-003": "Treinamento, desenvolvimento e aprendizagem",
  "ADM-07-006": "Qualidade de vida e relações no trabalho",
  "ADM-10-002": "Compras, recebimento e armazenagem",
  "DA-17-003": "Ingresso, provimento e vacância",
  "DA-17-005": "Responsabilidades e acumulação",
  "DA-17-006": "Regimes jurídicos e legislação aplicável",
  "DA-25-004": "Impedimento e suspeição",
  "DA-21-006": "Alterações, sanções e responsabilidades",
  "ADM-03-002": "Missão, visão e valores",
  "ADM-05-006": "Motivação: McGregor e outras abordagens",
  "DA-21-002": "Fases e modalidades da licitação",
  "DA-23-001": "Controle interno e externo",
  "ADM-07-002": "Recrutamento, seleção e integração"
};
const normalize = q => (q.stem+' '+q.options.join(' ')).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
assert.equal(REAL_LOTE_06.length,81);
assert.equal(Object.keys(expected).length,81);
assert.equal(new Set(REAL_LOTE_06.map(q=>q.id)).size,81);
assert.equal(new Set(REAL_LOTE_06.map(normalize)).size,81);
assert.equal(REAL_LOTE_06.filter(q=>q.type==='ce').length,45);
assert.equal(REAL_LOTE_06.filter(q=>q.type==='classica').length,36);
for(const q of REAL_LOTE_06) {
 const e=expected[q.id];assert.ok(e,q.id);
 const [g,sub,status]=e;
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
 assert.equal(q.subtopicId,sub);assert.equal(q.moduleId,sub.slice(0,-4));assert.equal(q.topic,topics[sub]);
 assert.equal(q.situacaoGabarito,status);
 assert.equal(q.ano,2026);
 assert.ok(q.stem && q.explanation && q.examTip && q.concept);
 assert.ok(q.fonte.arquivo && q.fonte.transcricao && q.fonte.gabarito && q.fonte.pagina);
 assert.equal(new Set(q.options).size,q.options.length);
 assert.ok(q.options.every(x=>typeof x==='string'&&x.trim()));
 if(q.type==='ce'){
  assert.deepEqual(q.options,['CERTO','ERRADO']);
  assert.ok(['CERTO','ERRADO'].includes(g));
  assert.equal(q.answer,g==='CERTO'?0:1);
  assert.equal(q.gabaritoOriginal,g==='CERTO'?'C':'E');
 } else {
  assert.equal(q.options.length,5);
  assert.equal(q.gabaritoOriginal,g);
  assert.equal(q.answer,g.charCodeAt(0)-65);
 }
}
console.log('Lote 06: 81 registros válidos; 45 C/E e 36 múltipla escolha; gabaritos e estrutura aprovados.');
