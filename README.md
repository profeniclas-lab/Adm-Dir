# ADM-DIR — Administração e Direito Administrativo

Novo aplicativo individual para concursos, baseado na cópia técnica enxuta de DIR-CONSTITUCIONAL (branch nova-arquitetura, commit bc237b63bf9395f895f97fb29dd69a03bbc3e745).
O repositório original Dir-Adm permanece como fonte do conteúdo e do progresso a migrar, sem alterações.

## Fases

| Fase | Escopo | Situação |
|---|---|---|
| A | Instalação da arquitetura enxuta | Concluída |
| B | Identidade e isolamento | Concluída |
| C | Catálogo e suporte às áreas ADM, AP, DA | Pendente |
| D | Migração de módulos, diagnósticos e aulas | Pendente |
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
- O prefixo DEMO permanece temporariamente, para que a arquitetura continue testável. A Fase C deve alterar validadores e catálogo para ADM/AP/DA. A migração do progresso anterior será tratada somente na Fase G.

## Organização

- index.html, style.css, css/: interface e estilos.
- js/start.js, js/app.js: ponto de entrada e controlador.
- js/core/: estado, progresso, revisão, backup, validação, navegação e auditoria.
- js/features/: páginas e atividades pedagógicas.
- js/config/: identidade e OAuth.
- js/data/: catálogo, agregadores de diagnósticos, aulas, questões e textos-base.
- js/data/demo/ e assets/questoes-reais/demo/: exemplo descartável, não destinado ao estudo de Administração.
- tests/: testes opcionais em Node.js 22+.

## Publicação

GitHub Pages: Deploy from a branch, main, / (root). HTML/CSS/JS sem frameworks obrigatórios, sem necessidade de npm ou servidor próprio.
Não abra index.html diretamente por file://; use HTTP (por exemplo GitHub Pages).

## Validação

`node tests/verificar.mjs` — cinco suítes integradas, catálogo demonstrativo, banco e simulado.
`node tests/fase-b.test.mjs` — identidade, isolamento de chaves, backup, recuperação, configuração Drive e rótulos da interface.

Testes automatizados não substituem a homologação visual em navegador real ou a conexão OAuth real.
