# ADM-DIR — Administração e Direito Administrativo
# https://profeniclas-lab.github.io/Adm-Dir/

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
| F | Google Drive com OAuth compartilhado e backup exclusivo | Configurado; homologação real pendente |
| G | Conversão segura do progresso anterior | Dispensada pelo usuário |
| H | Homologação final | Auditoria aprovada; teste Google Drive real pendente |

## Fase B — isolamento

A identidade é `adm-dir` (nome visual ADM-DIR).
- Estado: `admDir.v1.state`.
- Tema: `admDir.ui.theme`.
- Recuperação: `admDir.v1.state.preRestoreRecovery`.
- Formato de backup: `adm-dir-progress-backup`.
- Google Drive: pasta ADM-DIR, arquivo ADM-DIR-progresso.json e propriedade appId=adm-dir; conexão configurada com o Client ID público compartilhado na Fase F.
- Nenhuma leitura, conversão ou exclusão automática do progresso de ESTUDO-DEMO, Dir-Adm, DIR-CONSTITUCIONAL ou outros aplicativos.
- A migração do progresso anterior foi dispensada pelo usuário.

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
- O DEMO não integra mais o catálogo, agregadores ou filtros. Os arquivos antigos permanecem no repositório, inativos, para permitir atualização sem exclusões manuais. Ao carregar um estado exclusivamente demonstrativo anterior, o motor preserva uma cópia integral em metadata.phaseDDemoArchive antes de iniciar a aprendizagem real; a leitura não grava dados. Um estado que já contém IDs administrativos não é reinicializado automaticamente. O Dir-Adm original não é lido nem modificado; a migração do progresso foi dispensada pelo usuário.
- Não foi realizada revisão jurídica ou atualização de mérito do conteúdo original. Os metadados de objetivo, base legal, pré-requisitos e condicional continuam provisórios, a revisar posteriormente.

### Instalação do pacote C+D
O ZIP foi construído sobre a instalação remota da Fase B (commit fc111145ad39d064d49f1676ed2ba768deeb0e58) e inclui também os arquivos alterados na Fase C. Extraia e envie os arquivos ao Adm-Dir, preservando as pastas. Funciona tanto sobre a Fase B quanto sobre a Fase C; não exige exclusão de arquivos.

## Fase E — migração exclusiva de questões autorais

- Fonte: Dir-Adm, branch nova-arquitetura, árvore 3790500f772aad3f8c263b68e8e2dfd8bab7c465. Foram verificados os hashes Git dos seis arquivos de questões e a ordem ativa de importação.
- 584 questões do catálogo base e 173 autorais referenciadas (53 + 51 + 23 + 46 dos lotes F25-L04/L06/L08/L09). Os lotes explicitamente informam não reproduzir questões das bancas. A classificação é a declarada pelo código de origem, não uma auditoria de similaridade externa. Nenhuma questão real, simulado oficial, texto-base ou imagem de questões reais foi importado.
- Revisão F23-L02 consolidada: 54 registros revisados, sendo 36 com o mesmo ID e 18 com ID versionado (-R2), conforme catálogo ativo de uma instalação sem sessão velha. Os 18 legacyQuestionId foram preservados como referência histórica; não se realizará migração de progresso nesta entrega.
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

O Client ID público já existente em Dir-Adm, PT-ESTUDO, INFO-ESTUDO e MAT-RACLOG-ESTUDO é reutilizado. Não crie novo projeto ou credencial. O mesmo domínio de origem (https://profeniclas-lab.github.io) atende todos os aplicativos. A identidade dos dados continua exclusiva.

Instale os arquivos deste pacote no repositório Adm-Dir, branch main, mantendo as pastas. Após a atualização do GitHub Pages, abra https://profeniclas-lab.github.io/Adm-Dir/ e use Configurações → Conectar conta Google. Use a mesma conta que utiliza nos demais aplicativos. O primeiro envio requer progresso salvo localmente.

O botão Desconectar apenas descarta o token em memória desta sessão, sem revogar a autorização compartilhada. Para revogar de forma global, a gestão de acesso da conta Google é separada.

### Segurança e uso

- Nome da pasta: ADM-DIR; arquivo principal: ADM-DIR-progresso.json; propriedade privada appId=adm-dir. O Drive só é acessado depois de autorização e clique explícito; não há mesclagem, sincronização automática ou Firebase.
- O token permanece apenas em memória e expira. Conectar novamente quando necessário. Não armazenar tokens, Client Secret ou senhas no GitHub.
- O app consulta somente os nomes reservados e confere identidade do arquivo e pasta; bloqueia colisões identificáveis e backups estranhos. O escopo drive.file limita arquivos visíveis ao app; não concede acesso geral ao Drive.
- Primeiro envio exige confirmação. Atualização exige confirmação dupla, cópia remota anterior na pasta do app e validação após envio. Se o progresso não mudou, não grava novamente. Detecta mudanças de versão remota/local antes de gravar; não é uma transação distribuída atômica, portanto nunca envie simultaneamente em dois dispositivos.
- Restauração exige confirmação dupla, verificação de compatibilidade, proteção e download do progresso anterior quando existente. A restauração substitui, não combina, os dados.
- Antes de fazer teste real, exporte o JSON local e use um perfil de navegador separado. No primeiro aparelho, estude um módulo, salve e verifique a pasta/arquivo no Drive. No segundo, conecte a mesma conta e restaure, conferindo atividade e pontuação. Não use os dados principais para testar restauração.
- O teste `node tests/fase-f.test.mjs` usa uma API e um OAuth fictícios, sem conexão ao Google: valida consentimento, criação, atualização, cópia anterior, conflito, cancelamento, restauração, identidade, expiração HTTP 401 e desconexão. As 62 verificações integradas e os testes B–E permanecem ativos.
- Pendente: testar login real e Drive entre aparelhos; o projeto Google Cloud existente deve continuar ativo e a origem autorizada. Fase G dispensada pelo usuário; sem importação do histórico do Dir-Adm.

## Fase H — homologação final

- Versão-base conferida arquivo por arquivo com o GitHub: 179 arquivos publicados, commit 654d83ad7c64fd90be0245f56798c22ffaf9ed4e. GitHub Pages: publicação bem-sucedida.
- Navegador: dashboard inicial, catálogo (27 módulos), banco (757 autorais, zero reais), flashcards (146), simulados (343 ADM, 39 AP, 375 DA) e configurações visualizados. Conexão OAuth apresentou "Pronto para conectar sua conta Google". Auditoria integrada executada no navegador: 27/27 verificações aprovadas; não escreveu progresso real.
- Testes Node: cinco suítes integradas, 62 verificações aprovadas, B–F e H. A API Google Drive foi simulada nos testes; não houve autorização real ou alteração de arquivos na conta do usuário.
- Correções observadas: plural de questão na tela do banco, rótulos Área / Módulo / Situação dos filtros de flashcards, rótulos de auditoria e documentação da fase final.
- Sem alteração de questões, aulas, diagnósticos, IDs, chaves de progresso ou credencial compartilhada. Fase G dispensada; nenhum histórico do app antigo foi importado. Questões reais entrarão em etapa independente, com gabaritos originais.
- Ainda resta validação real de salvar e restaurar Google Drive em dois perfis/dispositivos e testes de recarga/conflitos em ambiente isolado. Não declare homologação OAuth real apenas com testes simulados. Antes de restaurar, exporte e preserve a cópia local; jamais faça testes de exclusão no progresso principal.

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

### Questões reais — lote 01

- 53 itens de UFT/COPESE e UFAC/Instituto ACCESS (2026), com gabaritos provisório e preliminar informados nos TXT; 810 questões no banco.
- Os 757 registros autorais permanecem inalterados. Reais separados em `js/data/administracao/questoes-reais-lote01.js`.
- Não foram adicionados novos módulos; itens sem enquadramento curricular foram separados para avaliação.


### Questões reais — lote 02

- 39 novos itens selecionados de CRA-PR, UFPR e IFPI, a partir de 200 registros triados.
- Total previsto: 849 questões (757 autorais e 92 reais), preservados os 27 módulos.
- A situação documental do gabarito é explicitada em cada registro: CRA-PR preliminar; UFPR marcado na prova sem situação comprovada; IFPI não identificado como definitivo. Não houve conferência direta dos PDFs.
- CAU-SP: gabarito incompatível; nenhum item importado. CASAN: nenhum item aprovado nesta triagem.
- Relatório e registro de triagem em `relatorios/`.
- Validação estrutural: `node tests/questoes-reais-lote02-estrutura.test.mjs`; integração: `node tests/questoes-reais-lote02.test.mjs` e `node tests/verificar.mjs`. Executar a integração no repositório completo antes da publicação.


### Questões reais — lote 03

- 61 novos itens de FAFIPA, DEPSEC/UNIFAP e IPEFAE/UNIFAE, selecionados entre 160 registros da extração documental Lote 4.
- Banco previsto: 910 questões (153 reais e 757 autorais). Os 27 módulos e os lotes anteriores permanecem inalterados.
- Gabaritos de FAFIPA e UNIFAE informados como definitivos no TXT; UNIFAP sem indicação documental de fase. Nenhum PDF de prova ou gabarito original foi conferido.
- Questões anuladas e casos de dúvida jurídica foram excluídos do banco ativo. Ver `relatorios/LOTE-03-TRIAGEM.csv` e `relatorios/LOTE-03-PENDENCIAS.md`.
- Validação: `node tests/questoes-reais-lote03-estrutura.test.mjs`; integração: `node tests/questoes-reais-lote03.test.mjs`, `node tests/questoes-reais-lote02.test.mjs` e `node tests/verificar.mjs`.

### Questões reais — lote 04

- 39 itens de CEFET-MG, CRA-MG e UFAM (2026), de 125 registros triados. Total previsto: 949 questões (192 reais e 757 autorais).
- CEFET-MG e CRA-MG: situação do gabarito não informada; UFAM: definitivo segundo o TXT. Sem revisão visual dos PDFs.
- Pendências e exclusões documentadas em `relatorios/LOTE-04-PENDENCIAS.md` e `relatorios/LOTE-04-TRIAGEM.csv`.
- Teste estrutural: `node tests/questoes-reais-lote04-estrutura.test.mjs`; teste integrado: `node tests/questoes-reais-lote04.test.mjs`. Executar integração antes de publicar.
