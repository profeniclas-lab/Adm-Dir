# ADM-DIR — Revisão pedagógica das questões reais

Data: 10/12/2026. Base: 9 lotes publicados no GitHub (503 questões reais e 2.266 alternativas); arquivos locais conferidos por SHA com o repositório.

## Escopo efetivamente concluído

- Auditoria estrutural de 503 registros: nenhuma questão possuía `optionComments`; 181 tinham explicação inferior a 25 palavras (indicador de triagem, não juízo automático de qualidade); todos os conceitos repetiam o título do subtópico.
- Conceitos ampliados nos 503 registros, com 118 definições de subtópicos. As definições são referências curriculares compartilhadas, não comentários específicos de cada alternativa.
- Revisão individual de 137 questões, totalizando 536 comentários, com fundamentos ampliados, distratores explicados e dicas genéricas substituídas quando encontradas. As demais 366 mantêm explicação e dicas anteriores e aguardam revisão individual. Não foram preenchidas com texto automático genérico.
- Gabaritos, enunciados, alternativas, ordens originais, identificadores, módulos, fonte, dificuldade, tipo e referências legais preexistentes preservados. Sem alterações de interface, agregador, autoria, progresso ou armazenamento.

| Lote | Total | Comentadas individualmente | Alternativas comentadas | Pendentes de comentário | Explicações originais com menos de 25 palavras |
|---|---:|---:|---:|---:|---:|
| 01 | 53 | 53 | 265 | 0 | 41 |
| 02 | 39 | 39 | 181 | 0 | 14 |
| 03 | 61 | 0 | 0 | 61 | 21 |
| 04 | 39 | 0 | 0 | 39 | 11 |
| 05 | 47 | 0 | 0 | 47 | 1 |
| 06 | 81 | 45 | 90 | 36 | 44 |
| 07 | 40 | 0 | 0 | 40 | 9 |
| 08 | 46 | 0 | 0 | 46 | 1 |
| 09 | 97 | 0 | 0 | 97 | 39 |
| Total | 503 | 137 | 536 | 366 | 181 |

## Pendências específicas

- Q-REAL-ADM-04-UFT-2026-049: Alternativa E termina em fragmento truncado (“á i”). Solicitar página original; texto e resposta não alterados.
- Q-REAL-DA-25-UFPR-2026-036: Alternativa B reproduz em parte o direito de vista do art. 3º, II, e ressalva sigilo de forma imprecisa. Art. 46 ressalva dados de terceiros protegidos. Gabarito D preservado; conferir fundamentação da banca antes de considerar a exclusão de B incontroversa.

As demais questões pendentes estão identificadas individualmente no CSV. A auditoria integral de atualização legislativa e jurisprudencial, a conferência visual dos PDFs originais e a execução dos testes de interface no repositório completo não foram realizadas. As notas jurídicas foram fundamentadas no material de origem e em verificação pontual dos textos legais, não em nova homologação de gabaritos.

## Referências legais consultadas pontualmente

- Lei 9.784/1999: https://www.planalto.gov.br/ccivil_03/leis/l9784.htm
- Lei 8.429/1992: https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm
- Lei 12.527/2011: https://planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm
- Lei 14.133/2021: https://planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm

## Validação

`node tests/revisao-pedagogica-reais.test.mjs` (Node com suporte a módulos ES) compara a impressão digital dos campos protegidos de cada lote com a versão original e verifica comentários, índices e cobertura. A estrutura do banco associa os comentários ao índice original, inclusive com alternativas embaralhadas. Execute também os testes integrados existentes antes de publicar.
