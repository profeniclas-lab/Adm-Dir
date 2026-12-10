// Questões autorais preservadas e lotes reais adicionados separadamente.
import { ADM_01_QUESTIONS } from "./administracao/adm-01-questions.js";
import { ADM_02_QUESTIONS } from "./administracao/adm-02-questions.js";
import { ADM_03_QUESTIONS } from "./administracao/adm-03-questions.js";
import { ADM_04_QUESTIONS } from "./administracao/adm-04-questions.js";
import { ADM_05_QUESTIONS } from "./administracao/adm-05-questions.js";
import { ADM_06_QUESTIONS } from "./administracao/adm-06-questions.js";
import { ADM_07_QUESTIONS } from "./administracao/adm-07-questions.js";
import { ADM_08_QUESTIONS } from "./administracao/adm-08-questions.js";
import { ADM_09_QUESTIONS } from "./administracao/adm-09-questions.js";
import { ADM_10_QUESTIONS } from "./administracao/adm-10-questions.js";
import { ADM_11_QUESTIONS } from "./administracao/adm-11-questions.js";
import { ADM_12_QUESTIONS } from "./administracao/adm-12-questions.js";
import { AP_13_QUESTIONS } from "./administracao/ap-13-questions.js";
import { AP_14_QUESTIONS } from "./administracao/ap-14-questions.js";
import { DA_15_QUESTIONS } from "./administracao/da-15-questions.js";
import { DA_16_QUESTIONS } from "./administracao/da-16-questions.js";
import { DA_17_QUESTIONS } from "./administracao/da-17-questions.js";
import { DA_18_QUESTIONS } from "./administracao/da-18-questions.js";
import { DA_19_QUESTIONS } from "./administracao/da-19-questions.js";
import { DA_20_QUESTIONS } from "./administracao/da-20-questions.js";
import { DA_21_QUESTIONS } from "./administracao/da-21-questions.js";
import { DA_22_QUESTIONS } from "./administracao/da-22-questions.js";
import { DA_23_QUESTIONS } from "./administracao/da-23-questions.js";
import { DA_24_QUESTIONS } from "./administracao/da-24-questions.js";
import { DA_25_QUESTIONS } from "./administracao/da-25-questions.js";
import { DA_26_QUESTIONS } from "./administracao/da-26-questions.js";
import { DA_27_QUESTIONS } from "./administracao/da-27-questions.js";
import { REAL_LOTE_01 } from "./administracao/questoes-reais-lote01.js";
import { REAL_LOTE_02 } from "./administracao/questoes-reais-lote02.js";
import { REAL_LOTE_03 } from "./administracao/questoes-reais-lote03.js";
import { REAL_LOTE_04 } from "./administracao/questoes-reais-lote04.js";
import { REAL_LOTE_05 } from "./administracao/questoes-reais-lote05.js";
import { REAL_LOTE_06 } from "./administracao/questoes-reais-lote06.js";
import { REAL_LOTE_07 } from "./administracao/questoes-reais-lote07.js";
import { REAL_LOTE_08 } from "./administracao/questoes-reais-lote08.js";
import { REAL_LOTE_09 } from "./administracao/questoes-reais-lote09.js";
export const QUESTIONS = [
  ...ADM_01_QUESTIONS,
  ...ADM_02_QUESTIONS,
  ...ADM_03_QUESTIONS,
  ...ADM_04_QUESTIONS,
  ...ADM_05_QUESTIONS,
  ...ADM_06_QUESTIONS,
  ...ADM_07_QUESTIONS,
  ...ADM_08_QUESTIONS,
  ...ADM_09_QUESTIONS,
  ...ADM_10_QUESTIONS,
  ...ADM_11_QUESTIONS,
  ...ADM_12_QUESTIONS,
  ...AP_13_QUESTIONS,
  ...AP_14_QUESTIONS,
  ...DA_15_QUESTIONS,
  ...DA_16_QUESTIONS,
  ...DA_17_QUESTIONS,
  ...DA_18_QUESTIONS,
  ...DA_19_QUESTIONS,
  ...DA_20_QUESTIONS,
  ...DA_21_QUESTIONS,
  ...DA_22_QUESTIONS,
  ...DA_23_QUESTIONS,
  ...DA_24_QUESTIONS,
  ...DA_25_QUESTIONS,
  ...DA_26_QUESTIONS,
  ...DA_27_QUESTIONS,
  ...REAL_LOTE_01,
  ...REAL_LOTE_02,
  ...REAL_LOTE_03,
  ...REAL_LOTE_04,
  ...REAL_LOTE_05,
  ...REAL_LOTE_06,
  ...REAL_LOTE_07,
  ...REAL_LOTE_08,
  ...REAL_LOTE_09,
];
export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);
