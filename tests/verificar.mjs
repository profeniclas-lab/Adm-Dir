import assert from 'node:assert/strict';
const storage = new Map();
globalThis.window={localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}};
globalThis.localStorage=window.localStorage;
const {MODULES,validateCatalog}=await import('../js/data/modules.js');
const {QUESTIONS}=await import('../js/data/questions.js');
const {runIntegrationReport}=await import('../js/core/integration-report.js');
assert.deepEqual(validateCatalog(),[]);
assert.equal(MODULES.length,27);
assert.equal(QUESTIONS.filter(q=>q.tipo==="AUTORAL").length,757); // Fase E
const r=runIntegrationReport();
assert.equal(r.summary.failed,0,JSON.stringify(r));
assert.equal(r.summary.pending,0,JSON.stringify(r));
assert.equal(r.summary.ok,5);
const all=r.suites.flatMap(s=>s.checks);
console.log('Suítes integradas:',r.summary.ok,'aprovadas,',r.summary.pending,'pendente; verificações:',all.filter(x=>x.status==='OK').length,'OK e',all.filter(x=>x.status==='IGNORADO').length,'aguardando questões.');
for(const c of all.filter(x=>x.status==='IGNORADO'))console.log('Pendente (Fase E):',c.name);
