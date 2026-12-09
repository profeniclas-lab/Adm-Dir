# ESTUDO-DEMO — cópia técnica enxuta de DIR-CONSTITUCIONAL

Pacote temporário para iniciar um novo aplicativo individual (por exemplo, Administração).
Não é ainda o futuro repositório compartilhado ESTUDO-CORE e não substitui o Dir-Adm original.

## Origem e escopo

- Repositório: https://github.com/profeniclas-lab/dir-constitucional
- Branch: nova-arquitetura
- Commit: bc237b63bf9395f895f97fb29dd69a03bbc3e745
- Os 472 arquivos originais foram conferidos com os hashes Git da árvore.
- Foi rastreado o fluxo ativo de importações do index.html, inclusive as funções de auditoria acessíveis em Configurações.
- Foram excluídos os arquivos de raiz obsoletos app.js/config.js, a pasta content/, os dados antigos de Português, os dados de Constitucional, os lotes de questões antigos, imagens de provas antigas, os relatórios históricos, testes específicos das antigas disciplinas e módulos JS sem importação no fluxo ativo.
- A identidade foi isolada como ESTUDO-DEMO (prefixo DEMO, chaves próprias e backup próprio). O ponto de entrada foi renomeado para js/start.js, e o registro de textos-base para js/data/textos-base.js. Não foi empreendida uma reestruturação arquitetural geral.
- Foi inserido apenas um módulo demonstrativo com 5 subtópicos, 5 cartões de diagnóstico, 5 aulas, 20 questões autorais de exemplo, um texto compartilhado e uma figura técnica, todos substituíveis. Nada disso é material de edital ou questão real.

## Instalação no GitHub

1. Crie um repositório vazio, sem copiar o template antigo nem misturar com arquivos do Dir-Adm existente.
2. Extraia o ZIP. Envie os arquivos e pastas que estão na raiz do ZIP (index.html, style.css, css/, js/, assets/, tests/, README.md, .nojekyll).
3. Confirme o commit e em Settings > Pages escolha Deploy from a branch, a branch desejada e a pasta / (root).
4. Abra o endereço do GitHub Pages. Não basta dar duplo clique em index.html, pois os módulos JavaScript precisam de um servidor HTTP.
5. Teste com o módulo DEMO antes de substituir seu conteúdo. Não importe o progresso real do Dir-Adm na demonstração.

O aplicativo não exige npm, Python, servidor próprio ou serviços pagos para funcionar no GitHub Pages. Os testes opcionais em linha de comando requerem Node.js 22+.

## Organização do pacote

| Caminho | Finalidade |
| --- | --- |
| index.html e style.css | Estrutura visual e CSS principal |
| css/ | Estilos por funcionalidade e temas |
| js/start.js, js/app.js | Entrada e controlador principal |
| js/core/ | Estado, progresso, revisão, backup, validação, navegação, ferramentas de auditoria |
| js/features/ | Telas e fluxos pedagógicos |
| js/config/identity.js | Identidade e isolamento do progresso |
| js/config/google-drive-oauth.js | Configuração do backup manual por Google Drive |
| js/data/modules.js | Catálogo, áreas, requisitos e validação |
| js/data/diagnostics.js | Agregador de cartões e função de consulta |
| js/data/lessons.js | Agregador de aulas e função de consulta |
| js/data/questions.js | Agregador geral de questões |
| js/data/textos-base.js | Textos de referência reutilizáveis |
| js/data/demo/ | Dados descartáveis da demonstração |
| assets/questoes-reais/demo/ | Exemplo de imagem descartável |
| tests/verificar.mjs | Teste automatizado específico da cópia de demonstração |

## Adaptação futura para Administração (não executada neste pacote)

1. Manter o Dir-Adm original intacto e exportar seu progresso JSON antes de qualquer migração.
2. Definir a identidade final em js/config/identity.js, revisar o título e a marca do index.html e do js/app.js, os textos de Configurações/Sobre, nomes dos arquivos de backup e a chave do tema no HTML. Buscar por ESTUDO-DEMO, estudo-demo e estudoDemo.
3. Adaptar js/data/modules.js para múltiplas áreas ADM, AP, DA (a cópia de Constitucional valida uma única área), respectivos prefixos e as regras reais de módulos/subtópicos. Não inventar novos IDs para conteúdo existente.
4. Atualizar js/core/progress-identity.js e js/core/progress-backup-validator.js para aceitar somente os prefixos legítimos ADM/AP/DA e manter a rejeição de outros aplicativos. Os testes negativos herdados que usam IDs administrativos como exemplo externo deverão passar a usar IDs de outra disciplina, como CONST ou POR. Buscar pelos prefixos DEMO, ADM e DA e revisar também os testes internos e as chaves de exemplo. Não simplesmente liberar todos os IDs.
5. Migrar os formatos do catálogo, aulas, diagnósticos, banco e imagens do Dir-Adm para o esquema ativo do novo motor. Substituir imports e agregadores antes de remover js/data/demo/ e assets/questoes-reais/demo/.
6. A migração do progresso antigo exige conversor específico e testes, pois o formato, o appId e as chaves de armazenamento não coincidem automaticamente. Preservar os IDs de módulos, subtópicos e questões. Proteger o JSON original e testar em perfil separado; não usar o reset nem sobrescrever o backup original.
7. Em Google Drive, a conexão permanece desativada e sem Client ID. Definir explicitamente nome de pasta/arquivo, appProperties, OAuth Client ID e origem autorizada do novo site. Validar o backup manual de teste sem substituir o backup real de Administração.
8. Homologar as telas, a navegação, os formatos de questões, as notas, o índice de 75%, as estatísticas, revisão, exportação e restauração e recarga em navegador real. Somente então trocar o endereço usado para estudar.

## Testes realizados

Em 09/12/2026, com armazenamento simulado em Node.js:
- Catálogo válido, IDs únicos, 20 questões, texto-base compartilhado e caminho de imagem.
- 5 suítes integradas do motor: 62 verificações aprovadas, sem falhas ou pendências automáticas.
- Banco: filtros de origem e não respondidas, autoavaliação obrigatória, avanço bloqueado antes de avaliar, exclusão da questão já respondida.
- Simulado de 20 questões, registro e validação do estado.

Rodar novamente: `node tests/verificar.mjs`.

A validação completa em navegador real não foi realizada porque o executável Chromium do ambiente estava indisponível; os testes acima exercitam funções do motor, não cliques ou aparência. Google Drive não foi conectado ou testado com conta real. Os testes de demonstração não certificam o futuro catálogo ADM nem a migração de progresso.
