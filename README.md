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
| E | Migração de questões autorais e reais | Pendente |
| F | Google Drive dedicado | Pendente |
| G | Conversão segura do progresso anterior | Pendente |
| H | Homologação final | Pendente |

## Fase B — isolamento

A identidade é `adm-dir` (nome visual ADM-DIR).
- Estado: `admDir.v1.state`.
- Tema: `admDir.ui.theme`.
- Recuperação: `admDir.v1.state.preRestoreRecovery`.
- Formato de backup: `adm-dir-progress-backup`.
- Google Drive: pasta ADM-DIR, arquivo ADM-DIR-progresso.json e propriedade appId=adm-dir; conexão desativada até a Fase F.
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
- Os 27 módulos agora estão disponíveis para diagnóstico e aulas. Exercícios, banco de questões e simulados aguardam Fase E; nenhuma questão demonstrativa será publicada como conteúdo real.
- O DEMO não integra mais o catálogo, agregadores ou filtros. Os arquivos antigos permanecem no repositório, inativos, para permitir atualização sem exclusões manuais. Ao carregar um estado exclusivamente demonstrativo anterior, o motor preserva uma cópia integral em metadata.phaseDDemoArchive antes de iniciar a aprendizagem real; a leitura não grava dados. Um estado que já contém IDs administrativos não é reinicializado automaticamente. O Dir-Adm original não é lido nem modificado; sua migração continua na Fase G.
- Não foi realizada revisão jurídica ou atualização de mérito do conteúdo original. Os metadados de objetivo, base legal, pré-requisitos e condicional continuam provisórios, a revisar posteriormente.

### Instalação do pacote C+D
O ZIP foi construído sobre a instalação remota da Fase B (commit fc111145ad39d064d49f1676ed2ba768deeb0e58) e inclui também os arquivos alterados na Fase C. Extraia e envie os arquivos ao Adm-Dir, preservando as pastas. Funciona tanto sobre a Fase B quanto sobre a Fase C; não exige exclusão de arquivos.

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

`node tests/verificar.mjs` — cinco suítes integradas, quatro aprovadas e uma parcialmente pendente até a inclusão das questões (58 verificações OK, quatro ignoradas por ausência de banco).
`node tests/fase-b.test.mjs` — identidade, isolamento de chaves, backup, recuperação, configuração Drive e rótulos da interface.

`node tests/fase-c.test.mjs` — catálogo original, validação multiárea, escopo de simulado, filtros, resumo e isolamento do backup.

`node tests/fase-d.test.mjs` — fidelidade de todos os textos, renderização em memória, diagnóstico, aula, pontos, flashcards por área, arquivo de progresso demonstrativo e persistência.

Testes automatizados não substituem a homologação visual em navegador real ou a conexão OAuth real.
