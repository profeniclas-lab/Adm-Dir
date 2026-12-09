/** ESTUDO-DEMO — Fase C: matriz curricular; publicação depende de módulos completos. */
import { CONTENT_AREA, APP_SUBTITLE } from '../config/identity.js';
export const AREAS = Object.freeze({ [CONTENT_AREA]: APP_SUBTITLE });
const catalog = [
  {
    "id": "DEMO-01",
    "area": "DEMO",
    "title": "Módulo demonstrativo — organização do estudo",
    "priority": "alta",
    "objective": "Testar diagnóstico, aula, exercícios, banco e simulados.",
    "prerequisites": [],
    "status": "disponivel",
    "legalBasis": "Exemplo técnico, sem conteúdo de edital",
    "conditional": false,
    "subtopics": [
      {
        "id": "DEMO-01-001",
        "title": "Objetivo de estudo",
        "priority": "alta"
      },
      {
        "id": "DEMO-01-002",
        "title": "Planejamento",
        "priority": "alta"
      },
      {
        "id": "DEMO-01-003",
        "title": "Prática",
        "priority": "alta"
      },
      {
        "id": "DEMO-01-004",
        "title": "Revisão",
        "priority": "alta"
      },
      {
        "id": "DEMO-01-005",
        "title": "Autoavaliação",
        "priority": "alta"
      }
    ]
  }
];
export const ALL_PLANNED_MODULES = Object.freeze(catalog.map(m => Object.freeze({...m, prerequisites:Object.freeze(m.prerequisites), subtopics:Object.freeze(m.subtopics.map(t=>Object.freeze(t)))})));
export const MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status==='disponivel'));
export const PENDING_MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status!=='disponivel'));
export function getModuleById(id) { return MODULES.find(m=>m.id===id)||null; }
export function getSubtopicById(id) {
  for (const module of MODULES) { const subtopic=module.subtopics.find(t=>t.id===id);
    if(subtopic)return {module,subtopic}; }
  return null;
}
const priorities = new Set(['alta','media','baixa']);
export function validateCatalog(items = ALL_PLANNED_MODULES) {
  if (!Array.isArray(items)) return ['Catálogo inválido'];
  const errors=[], ids=new Set(), byId=new Map();
  const filled=v=>typeof v==='string' && v.trim().length>0;
  for(const m of items){
    if(!m || typeof m!=='object'){errors.push('Módulo inválido');continue;}
    if(!/^DEMO-\d{2}$/.test(m.id||''))errors.push(`ID de módulo inválido: ${m.id}`);
    if(ids.has(m.id))errors.push(`ID duplicado: ${m.id}`);
    ids.add(m.id);byId.set(m.id,m);
    if(m.area!==CONTENT_AREA)errors.push(`Área inválida: ${m.id}`);
    if(!filled(m.title)||!filled(m.objective)||!filled(m.legalBasis))errors.push(`Metadados incompletos: ${m.id}`);
    if(!priorities.has(m.priority))errors.push(`Prioridade inválida: ${m.id}`);
    if(!['planejado','disponivel'].includes(m.status))errors.push(`Status inválido: ${m.id}`);
    if(typeof m.conditional!=='boolean')errors.push(`Condição inválida: ${m.id}`);
    if(!Array.isArray(m.prerequisites))errors.push(`Pré-requisitos inválidos: ${m.id}`);
    if(!Array.isArray(m.subtopics)||m.subtopics.length<5)errors.push(`Menos de cinco subtópicos: ${m.id}`);
    for(const t of Array.isArray(m.subtopics)?m.subtopics:[]){
      if(!t||typeof t!=='object'){errors.push(`Subtópico inválido: ${m.id}`);continue;}
      if(ids.has(t.id))errors.push(`ID duplicado: ${t.id}`);
      ids.add(t.id);
      if(!/^DEMO-\d{2}-\d{3}$/.test(t.id||'')||!t.id.startsWith(m.id+'-'))errors.push(`Vínculo inválido: ${t.id}`);
      if(!filled(t.title)||!priorities.has(t.priority))errors.push(`Subtópico incompleto: ${t.id}`);
    }
  }
  for(const [id,m] of byId){
    const pre=Array.isArray(m.prerequisites)?m.prerequisites:[];
    if(new Set(pre).size!==pre.length)errors.push(`Pré-requisito duplicado: ${id}`);
    for(const p of pre)if(p===id||!byId.has(p))errors.push(`Pré-requisito inválido: ${id} → ${p}`);
  }
  const visiting=new Set(),visited=new Set();
  function visit(id){
    if(visiting.has(id)){errors.push(`Ciclo de pré-requisitos: ${id}`);return;}
    if(visited.has(id)||!byId.has(id))return;
    visiting.add(id);
    const pre=byId.get(id).prerequisites;
    for(const p of Array.isArray(pre)?pre:[])visit(p);
    visiting.delete(id);visited.add(id);
  }
  for(const id of byId.keys())visit(id);
  return errors;
}
