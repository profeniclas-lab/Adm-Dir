/** Configuração exclusiva ADM-DIR. Fase F: habilitação depende de um Client ID válido. */
import { APP_ID, APP_NAME } from './identity.js';
export const DRIVE_OAUTH_CONFIG = Object.freeze({
  enabled: true, // Sem Client ID válido, a conexão continua bloqueada.
  clientId: '', // Cole somente o Client ID público Web do projeto ADM-DIR; nunca o Client Secret.
  folderName: APP_NAME,
  fileName: APP_NAME + '-progresso.json',
  appProperties: Object.freeze({ appId: APP_ID })
});
