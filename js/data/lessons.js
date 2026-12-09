import { DEMO_LESSONS } from './demo/demo-01-lessons.js';
export const LESSONS = Object.freeze({...DEMO_LESSONS});
export const getLesson = id => LESSONS[id] || null;
