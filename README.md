# ADM-DIR — Administração e Direito Administrativo

Novo aplicativo individual para concursos, baseado na cópia técnica enxuta de DIR-CONSTITUCIONAL (branch nova-arquitetura, commit bc237b63bf9395f895f97fb29dd69a03bbc3e745).
O repositório original Dir-Adm permanece como fonte do conteúdo e do progresso a migrar, sem alterações.

## Fases

| Fase | Escopo | Situação |
|---|---|---|
| A | Instalação da arquitetura enxuta | Concluída |
| B | Identidade e isolamento | Concluída |
| C | Catálogo e suporte às áreas ADM, AP, DA | Concluída |
| D | Migração de módulos, diagnósticos e aulas | Concluída |
| E | Migração exclusiva de questões autorais | Concluída |
| F | Google Drive dedicado | Código preparado e testado; OAuth real pendente |
| G | Conversão segura do progresso anterior | Pendente |
| H | Homologação final | Pendente |

## Fase B — isolamento

A identidade é `adm-dir` (nome visual ADM-DIR).
- Estado: `admDir.v1.state`.
- Tema: `admDir.ui.theme`.
- Recuperação: `admDir.v1.state.preRestoreRecovery`.
- Formato de backup: `adm-dir-progress-backup`.
- Google Drive: pasta ADM-DIR, arquivo ADM-DIR-progresso.json e propriedade appId=adm-dir; conexão condicionada à configuração do Client ID público exclusivo na Fase F.
- Nenhuma leitura, conversão ou exclusão automática do progresso de ESTUDO-DEMO, Dir-Adm, DIR-CONSTITUCIONAL ou outros aplicativos.
- A migração do progresso anterior será tratada somente na Fase G.

## Fase C — catálogo e suporte multiárea

Fonte: Dir-Adm, branch nova-arquitetura, commit 3790500f772aad3f8c263b68e8e2dfd8bab7c465, arquivo js/data/modules.js.
Foram preservados os IDs, títulos, áreas, prioridades, ordem e subtópicos dos 27 módulos (146 subtópicos):
- ADM: 12 módulos, 67 subtópicos.
- AP: 2 módulos, 9 subtópicos.
- DA: 13 módulos, 70 subtópicos.

O catálogo manteve os identificadores e os metadados provisórios da Fase C. O validador aceita módulos com 1 ou mais subtópicos, inclusive AP-13 e DA-26. Os validadores de progresso e resumo de backup aceitam ADM/AP/DA e o prefixo de teste DEMO por compatibilidade, sem trocar appId ou chave.

## Fase D — migração de diagnósticos e aulas

- Fonte: Dir-Adm, branch nova-arquitetura, commit 3790500f772aad3f8c263b68e8e2dfd8bab7c465. Os arquivos ativos js/data/diagnostics.js e js/data/lessons.js foram conferidos com os respectivos hashes Git (904477ea26e4574d6b3e2ee897ea5d156383341f e 160bcdb6f1c3dc85743fc0116637dab0edda0caf).
- Os 146 cartões e 146 aulas, cobrindo 100% dos 146 subtópicos, foram migrados sem reescrever seu conteúdo. Em js/data/administracao/ há dois arquivos por módulo, total de 54. Os agregadores mantêm as interfaces esperadas pelo motor.
- Os 27 módulos agora estão disponíveis para diagnóstico e aulas. Exercícios, banco de questões e simulados foram liberados na Fase E; nenhuma questão demonstrativa integra o catálogo ativo.
- O DEMO não integra mais o catálogo, agregadores ou filtros. Os arquivos antigos permanecem no repositório, inativos, para permitir atualização sem exclusões manuais. Ao carregar um estado exclusivamente demonstrativo anterior, o motor preserva uma cópia integral em metadata.phaseDDemoArchive antes de iniciar a aprendizagem real; a leitura não grava dados. Um estado que já contém IDs administrativos não é reinicializado automaticamente. O Dir-Adm original não é lido nem modificado; sua migração continua na Fase G.
- Não foi realizada revisão jurídica ou atualização de mérito do conteúdo original. Os metadados de objetivo, base legal, pré-requisitos e condicional continuam provisórios, a revisar posteriormente.

### Instalação do pacote C+D
O ZIP foi construído sobre a instalação remota da Fase B (commit fc111145ad39d064d49f1676ed2ba768deeb0e58) e inclui também os arquivos alterados na Fase C. Extraia e envie os arquivos ao Adm-Dir, preservando as pastas. Funciona tanto sobre a Fase B quanto sobre a Fase C; não exige exclusão de arquivos.

## Fase E — migração exclusiva de questões autorais

- Fonte: Dir-Adm, branch nova-arquitetura, árvore 3790500f772aad3f8c263b68e8e2dfd8bab7c465. Foram verificados os hashes Git dos seis arquivos de questões e a ordem ativa de importação.
- 584 questões do catálogo base e 173 autorais referenciadas (53 + 51 + 23 + 46 dos lotes F25-L04/L06/L08/L09). Os lotes explicitamente informam não reproduzir questões das bancas. A classificação é a declarada pelo código de origem, não uma auditoria de similaridade externa. Nenhuma questão real, simulado oficial, texto-base ou imagem de questões reais foi importado.
- Revisão F23-L02 consolidada: 54 registros revisados, sendo 36 com o mesmo ID e 18 com ID versionado (-R2), conforme catálogo ativo de uma instalação sem sessão velha. Os 18 legacyQuestionId foram preservados para a futura Fase G.
- Preservados todos os campos originais de 757 registros, inclusive respostas, alternativas na ordem original, explicações, referências temáticas, revisões e identificadores. Acrescentada classificação explícita AUTORAL / AUTORAL_INEDITA aos 584 registros sem classificação.
- Os 27 arquivos de questões ficam em js/data/administracao/. O agregador js/data/questions.js importa todos. Nenhum dado demonstrativo ativo; nenhum arquivo da arquitetura antiga foi copiado.
- Compatibilidade: validador de progresso reconhece os 120 IDs históricos fora do padrão por módulo somente quando presentes no catálogo. O resumo de backup identifica o módulo de cada questão por consulta ao catálogo. Identidade, chave e isolamento permanecem inalterados.
- Todos os 146 subtópicos têm pelo menos duas questões médias (uma C/E) e duas difíceis. Mantido o motor existente: todas as médias do módulo e seis difíceis sorteadas. Não foram criadas novas questões nem revisados os gabaritos.
- As cinco suítes integradas totalizam 62 verificações aprovadas e zero pendências. Testes de Fases B/C/D e E também aprovados. Fase E verifica os 757 registros por hash, os 27 fluxos completos de exercício, filtros, autoavaliação, simulados de 20 por área e todas as áreas, e os 757 IDs em backups. Testado em Node, não em navegador real.
- Questões reais deverão entrar em novos lotes, exclusivamente com os gabaritos originais. O filtro Reais retorna zero até essa inclusão.
- Instalação: sobre a Fase C+D já instalada, extraia o ZIP e envie os arquivos à raiz do Adm-Dir preservando as pastas. Não apague outros arquivos. Não substitua o repositório Dir-Adm.


| Módulo | Autorais | Médias | Difíceis |
|---|---:|---:|---:|
| ADM-01 — Fundamentos de Administração | 33 | 19 | 14 |
| ADM-02 — Processo Administrativo | 30 | 17 | 13 |
| ADM-03 — Planejamento | 29 | 17 | 12 |
| ADM-04 — Organização | 28 | 15 | 13 |
| ADM-05 — Direção, liderança e motivação | 34 | 22 | 12 |
| ADM-06 — Controle e avaliação | 22 | 11 | 11 |
| ADM-07 — Gestão de Pessoas | 34 | 22 | 12 |
| ADM-08 — Comunicação e comportamento organizacional | 31 | 20 | 11 |
| ADM-09 — Gestão da Qualidade | 24 | 14 | 10 |
| ADM-10 — Administração de Materiais e Patrimônio | 30 | 17 | 13 |
| ADM-11 — Gestão de Processos | 25 | 14 | 11 |
| ADM-12 — Atendimento ao Público e Relações Interpessoais | 23 | 13 | 10 |
| AP-13 — Conceitos Fundamentais de Administração Pública | 18 | 10 | 8 |
| AP-14 — Modelos de Administração Pública | 21 | 11 | 10 |
| DA-15 — Princípios da Administração Pública | 31 | 17 | 14 |
| DA-16 — Organização da Administração Pública | 35 | 23 | 12 |
| DA-17 — Agentes Públicos | 46 | 32 | 14 |
| DA-18 — Poderes da Administração Pública | 27 | 17 | 10 |
| DA-19 — Atos Administrativos | 28 | 14 | 14 |
| DA-20 — Serviços Públicos | 26 | 16 | 10 |
| DA-21 — Licitações e Contratos Administrativos | 43 | 25 | 18 |
| DA-22 — Responsabilidade Civil do Estado | 21 | 10 | 11 |
| DA-23 — Controle da Administração Pública | 22 | 11 | 11 |
| DA-24 — Improbidade Administrativa | 26 | 13 | 13 |
| DA-25 — Processo Administrativo | 32 | 17 | 15 |
| DA-26 — Bens Públicos | 17 | 9 | 8 |
| DA-27 — Intervenção do Estado na Propriedade | 21 | 10 | 11 |
| **Total** | **757** | **436** | **321** |

## Fase F — Google Drive manual e exclusivo

O motor está pronto e a conexão fica bloqueada enquanto `clientId` estiver vazio ou inválido. Não foi criada nem utilizada nenhuma credencial real nesta fase.

### Configuração no Google Cloud (uma única vez)

1. Abra https://console.cloud.google.com/ e crie um projeto exclusivo (recomendado: ADM-DIR), sem excluir os projetos anteriores.
2. Habilite a Google Drive API: https://console.cloud.google.com/apis/library/drive.googleapis.com
3. No Google Auth Platform, configure Branding (nome ADM-DIR, e-mails próprios), Audience (External para uso pessoal; caso esteja em modo de teste, adicione sua conta como usuário de teste), e Data Access. Solicite apenas `https://www.googleapis.com/auth/drive.file`.
4. Em Clients, crie um cliente do tipo Web application, nome ADM-DIR Web. Em Authorized JavaScript origins, inclua exatamente `https://profeniclas-lab.github.io` (sem caminho /Adm-Dir/ e sem barra final). Não é preciso cadastrar URI de redirecionamento para este fluxo de token em pop-up.
5. Copie apenas o Client ID público terminado em `.apps.googleusercontent.com` (nunca o Client Secret).
6. Edite `js/config/google-drive-oauth.js` no GitHub: substitua o valor vazio de `clientId` pelo Client ID público. Mantenha `enabled: true`. Confirme o commit e aguarde a atualização do Pages.
7. Abra https://profeniclas-lab.github.io/Adm-Dir/ e vá a Configurações. Use Conectar conta Google, conceda apenas o acesso solicitado e salve pelo botão. O app deve poder criar o backup depois de existir progresso local salvo.

Documentação oficial:
- https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid
- https://developers.google.com/workspace/guides/configure-oauth-consent
- https://developers.google.com/workspace/drive/api/guides/api-specific-auth
- https://developers.google.com/identity/oauth2/web/guides/use-token-model

### Segurança e uso

- Nome da pasta: ADM-DIR; arquivo principal: ADM-DIR-progresso.json; propriedade privada appId=adm-dir. O Drive só é acessado depois de autorização e clique explícito; não há mesclagem, sincronização automática ou Firebase.
- O token permanece apenas em memória e expira. Conectar novamente quando necessário. Não armazenar tokens, Client Secret ou senhas no GitHub.
- O app consulta somente os nomes reservados e confere identidade do arquivo e pasta; bloqueia colisões identificáveis e backups estranhos. O escopo drive.file limita arquivos visíveis ao app; não concede acesso geral ao Drive.
- Primeiro envio exige confirmação. Atualização exige confirmação dupla, cópia remota anterior na pasta do app e validação após envio. Se o progresso não mudou, não grava novamente. Detecta mudanças de versão remota/local antes de gravar; não é uma transação distribuída atômica, portanto nunca envie simultaneamente em dois dispositivos.
- Restauração exige confirmação dupla, verificação de compatibilidade, proteção e download do progresso anterior quando existente. A restauração substitui, não combina, os dados.
- Antes de fazer teste real, exporte o JSON local e use um perfil de navegador separado. No primeiro aparelho, estude um módulo, salve e verifique a pasta/arquivo no Drive. No segundo, conecte a mesma conta e restaure, conferindo atividade e pontuação. Não use os dados principais para testar restauração.
- O teste `node tests/fase-f.test.mjs` usa uma API e um OAuth fictícios, sem conexão ao Google: valida consentimento, criação, atualização, cópia anterior, conflito, cancelamento, restauração, identidade, expiração HTTP 401 e desconexão. As 62 verificações integradas e os testes B–E permanecem ativos.
- Pendente: fornecer o Client ID público, habilitar o projeto no Google Cloud e testar login real e Drive entre aparelhos. Fase G (migração de progresso de Dir-Adm anterior) ainda não foi realizada.

## Organização

- index.html, style.css, css/: interface e estilos.
- js/start.js, js/app.js: ponto de entrada e controlador.
- js/core/: estado, progresso, revisão, backup, validação, navegação e auditoria.
- js/features/: páginas e atividades pedagógicas.
- js/config/: identidade e OAuth.
- js/data/: catálogo, agregadores de diagnósticos, aulas, questões e textos-base.
- js/data/demo/ e assets/questoes-reais/demo/: arquivos antigos inativos, dispensáveis após homologação.
- tests/: testes opcionais em Node.js 22+.

## Publicação

GitHub Pages: Deploy from a branch, main, / (root). HTML/CSS/JS sem frameworks obrigatórios, sem necessidade de npm ou servidor próprio.
Não abra index.html diretamente por file://; use HTTP (por exemplo GitHub Pages).

## Validação

`node tests/verificar.mjs` — cinco suítes integradas; todas devem ser aprovadas sem pendências.
`node tests/fase-b.test.mjs` — identidade, isolamento de chaves, backup, recuperação, configuração Drive e rótulos da interface.

`node tests/fase-c.test.mjs` — catálogo original, validação multiárea, escopo de simulado, filtros, resumo e isolamento do backup.

`node tests/fase-d.test.mjs` — fidelidade de todos os textos, renderização em memória, diagnóstico, aula, pontos, flashcards por área, arquivo de progresso demonstrativo e persistência.

`node tests/fase-e.test.mjs` — integridade das questões e compatibilidade dos fluxos com os IDs originais.

`node tests/fase-f.test.mjs` — autorização e backup Drive usando serviço simulado, sem acessar a conta Google.

Testes automatizados não substituem a homologação visual em navegador real ou a conexão OAuth real.
