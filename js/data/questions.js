import { DEMO_QUESTIONS } from './demo/demo-01-questions.js';
export const QUESTIONS = [...DEMO_QUESTIONS];
export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);
