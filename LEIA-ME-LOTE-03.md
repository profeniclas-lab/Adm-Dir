# Instalação incremental — ADM-DIR Lote 03

1. Extraia este ZIP na raiz de uma cópia atual do repositório, preservando os caminhos. Não apague arquivos dos lotes anteriores.
2. Execute em Node.js 22+:

```sh
node tests/questoes-reais-lote03-estrutura.test.mjs
node tests/questoes-reais-lote03.test.mjs
node tests/questoes-reais-lote02.test.mjs
node tests/questoes-reais-lote01.test.mjs
node tests/verificar.mjs
node tests/fase-e.test.mjs
node tests/fase-h.test.mjs
```

3. Verifique o filtro Real no aplicativo (previstos 153 itens reais e 910 questões totais). Faça uma sessão com alternativas de quatro e cinco itens.
4. Revise a diferença e publique no GitHub somente se a integração estiver aprovada.

Este pacote não altera a branch main automaticamente. Teste estrutural executado; integração completa e revisão dos PDFs originais permanecem pendentes.
