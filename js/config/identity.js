/** Identidade exclusiva do motor ativo. Não há migração de outras aplicações. */
export const APP_ID = 'adm-dir';
export const APP_NAME = 'ADM-DIR';
export const APP_SUBTITLE = 'Administração e Direito Administrativo';
export const STORAGE_KEY = 'admDir.v1.state';
export const THEME_KEY = 'admDir.ui.theme';
export const RECOVERY_KEY = STORAGE_KEY + '.preRestoreRecovery';
export const BACKUP_FORMAT = 'adm-dir-progress-backup';
// Áreas curriculares; DEMO é reconhecido apenas para compatibilidade com registros de teste anteriores.
export const CONTENT_AREAS = Object.freeze({
  ADM: 'Administração Geral',
  AP: 'Administração Pública',
  DA: 'Direito Administrativo'
});
export const DEMO_AREA = 'DEMO';
export const ACCEPTED_AREAS = Object.freeze([...Object.keys(CONTENT_AREAS), DEMO_AREA]);
export const STATE_SCHEMA_VERSION = 3;
