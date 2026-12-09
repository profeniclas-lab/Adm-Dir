import { APP_ID, STATE_SCHEMA_VERSION } from '../config/identity.js';
export { APP_ID, STATE_SCHEMA_VERSION };
import { inspectProgressIdentity } from './progress-identity.js';

export function createInitialState() {
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    appId: APP_ID,
    appVersion: "2.0.0",
    navigation: {
      currentRoute: "dashboard",
      selectedModuleId: null,
      selectedSubtopicId: null
    },
    progress: {
      modules: {}, lessons: {}, diagnostics: {}, exercises: {},
      questionHistory: {}, flashcards: {}, reviewQueue: [], errors: []
    },
    preferences: { theme: "light" },
    metadata: { createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  };
}

export function normalizeState(candidate) {
  const initial = createInitialState();
  if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) return initial;
  // Falha fechada: jamais transforma estado de outro aplicativo em ADM-DIR.
  if (candidate.schemaVersion !== STATE_SCHEMA_VERSION || candidate.appId !== APP_ID || !inspectProgressIdentity(candidate).ok) return initial;
  // O catálogo DEMO foi desativado na Fase D. Preservar o snapshot completo
  // dos testes anteriores, sem misturá-los à aprendizagem administrativa.
  // A normalização é somente em memória; a gravação normal mantém a proteção
  // de conflitos. Nunca limpar um estado que já contém identificadores reais.
  const activity = JSON.stringify({navigation:candidate.navigation,progress:candidate.progress});
  if (/(?:Q-(?:REAL-)?|)DEMO-\d{2,}/.test(activity)
      && !/(?:ADM|AP|DA)-\d{2,}/.test(activity)) {
    return {
      ...initial, preferences:{...initial.preferences,...candidate.preferences},
      metadata:{...initial.metadata,...candidate.metadata,
        phaseDDemoArchive:JSON.stringify(candidate)}
    };
  }
  return {
    ...initial, ...candidate,
    navigation: { ...initial.navigation, ...(candidate.navigation || {}) },
    progress: { ...initial.progress, ...(candidate.progress || {}) },
    preferences: { ...initial.preferences, ...(candidate.preferences || {}) },
    metadata: { ...initial.metadata, ...(candidate.metadata || {}) }
  };
}
