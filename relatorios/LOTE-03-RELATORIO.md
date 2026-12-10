# ADM-DIR — Relatório do Lote 03

Base de integração: branch main de profeniclas-lab/Adm-Dir; agregador b1cc82ad3b69ff7d00393b1511ba5d3387512f45, README c34d9723d1b1de1f6a3956fabf064241201157c0; lote 01 5c575ee8725a4a9e6c68c3b758e44027692b6433 e lote 02 87163fb9c93f1dce6f86122657dcb3ba282917b8. Cópias dos pacotes anteriores conferidas por hash Git.

O nome Lote 03 corresponde à sequência do aplicativo, não ao nome da extração Lote4.

| Concurso | Total | Selecionadas | Pendentes | Anuladas | Fora do escopo |
|---|---:|---:|---:|---:|---:|
| FAFIPA | 50 | 27 | 1 | 0 | 22 |
| UNIFAP | 70 | 25 | 1 | 0 | 44 |
| UNIFAE | 40 | 9 | 2 | 3 | 26 |
| **Total** | 160 | 61 | 4 | 3 | 92 |

Total previsto: 910 questões, incluindo 153 reais e 757 autorais.

## Critérios e limites

- Triagem dos 160 registros, por disciplina e conteúdo. Seleção com resolução concordante e comentário específico. Preservação de letras e quantidade de opções, normalizando somente espaços e quebras de linha.
- Gabarito da UNIFAP não identificado como preliminar ou definitivo; não promover sua situação documental. FAFIPA e UNIFAE definitivos conforme os TXT, não verificados diretamente nos PDFs.
- Identificadores únicos e comparação textual exata do enunciado **mais alternativas** contra os 92 registros dos lotes reais anteriores e entre os novos. Comandos genéricos não bastam para caracterizar duplicata. Não houve auditoria semântica global das 757 autorais.
- Dificuldade é estimativa editorial. Classificação pelo catálogo publicado, sem novos módulos ou subtópicos.
- Testes estruturais executados em Node.js; testes integrados incluídos, mas não executados localmente, pois a conexão GitHub do ambiente não permite clonar o repositório completo. Não há homologação visual de navegador nem dos PDFs.
- Ajustado apenas o teste do lote 02 que impunha tamanho fixo do banco, para aceitar os próximos lotes sem alterar as expectativas dos seus 39 itens.

## Distribuição por módulo

| Módulo | Questões |
|---|---:|
| ADM-01 | 1 |
| ADM-02 | 2 |
| ADM-03 | 6 |
| ADM-04 | 3 |
| ADM-05 | 3 |
| ADM-06 | 1 |
| ADM-07 | 1 |
| ADM-08 | 3 |
| ADM-09 | 3 |
| AP-14 | 2 |
| DA-15 | 4 |
| DA-16 | 2 |
| DA-17 | 3 |
| DA-18 | 5 |
| DA-19 | 4 |
| DA-20 | 1 |
| DA-21 | 5 |
| DA-22 | 3 |
| DA-23 | 3 |
| DA-24 | 1 |
| DA-25 | 5 |

## Referências legais consultadas

- Lei 9.784/1999: https://www.planalto.gov.br/ccivil_03/leis/l9784.htm
- Lei 8.429/1992, redação atualizada: https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm
- Lei 14.133/2021: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm
- Lei 12.527/2011: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm
- Constituição Federal: https://www4.planalto.gov.br/legislacao/portal-legis/legislacao-1/constituicao

Ver pendências individuais no CSV e em LOTE-03-PENDENCIAS.md.
