// Registro compartilhado; substitua os exemplos pelos textos da disciplina.
export const TEXTOS_BASE = Object.freeze({ 'TXT-DEMO-01': {id:'TXT-DEMO-01',titulo:'Contexto de demonstração',fonte:'Exemplo técnico original',blocos:[{tipo:'paragrafo',texto:'Uma pessoa organiza seus estudos definindo um objetivo verificável e selecionando as ações para alcançá-lo.'}]} });
export const getTextoBase = id => TEXTOS_BASE[id] || null;
