# Instalação do Lote 02

Este ZIP contém somente arquivos novos e arquivos-base modificados. Não substitui o repositório completo.

1. Extraia na raiz do ADM-DIR, mantendo as pastas. Substitua README.md e js/data/questions.js apenas se a versão-base ainda for a mesma (SHAs abaixo).
2. Com Node 22+, na raiz do repositório, execute:

```sh
node tests/questoes-reais-lote02-estrutura.test.mjs
node tests/questoes-reais-lote02.test.mjs
node tests/questoes-reais-lote01.test.mjs
node tests/fase-e.test.mjs
node tests/verificar.mjs
```

3. Confira o filtro de questões reais e questões de quatro e cinco opções. Publique somente após aprovação. Total previsto: 849 questões.

SHAs Git dos arquivos-base consultados: README.md `b710c55b9a1df5339ef7c24e177070d67a2fc6e6`; js/data/questions.js `f4d2a0b74b5d4a464cda67c9ab9951b020d26d72`.

Limitações: PDFs originais ausentes; validação integrada não executada localmente. Consulte o relatório para pendências, em especial os gabaritos.
