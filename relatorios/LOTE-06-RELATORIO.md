# Lote 06 — Relatório técnico

Extração documental Lote 7/2026: 230 itens. O número do lote interno segue a sequência do ADM-DIR, não o número do arquivo de extração.

| Concurso | Total | Selecionadas | Pendentes | Anuladas | Fora do escopo |
|---|---:|---:|---:|---:|---:|
| CRMV-RN | 120 | 45 | 3 | 0 | 72 |
| PROCON-RJ | 60 | 13 | 1 | 0 | 46 |
| UFRJ | 50 | 23 | 4 | 2 | 21 |
| Total | 230 | 81 | 8 | 2 | 139 |

Banco previsto: 1077 questões (320 reais e 757 autorais). A matriz de 27 módulos não foi modificada. 42 novas questões de Administração Geral e 39 de Direito Administrativo.

## Distribuição por módulo

| Módulo | Novos itens |
|---|---:|
| ADM-03 | 2 |
| ADM-04 | 5 |
| ADM-05 | 4 |
| ADM-07 | 7 |
| ADM-08 | 6 |
| ADM-10 | 9 |
| ADM-11 | 1 |
| ADM-12 | 8 |
| DA-15 | 12 |
| DA-16 | 2 |
| DA-17 | 6 |
| DA-19 | 1 |
| DA-21 | 3 |
| DA-23 | 1 |
| DA-24 | 6 |
| DA-25 | 8 |

## Critérios e decisões

- A seleção usa os 27 módulos e subtópicos publicados. Arquivologia, redação oficial, informática, matemática, direito do consumidor e legislação profissional especializada sem relação direta com a matriz não foram adicionados. LAI foi admitida no subtópico de publicidade; legislação específica sobre deveres funcionais, processo administrativo e autonomia autárquica quando diretamente aderente à matriz.
- Gabaritos documentais mantidos; casos de dúvida separados. A resolução comentada é pedagógica, não confirmação de homologação pela banca.
- CRMV-RN: 45 itens C/E, com `type: 'ce'`, opções fixas `['CERTO','ERRADO']`, índice 0 para C e 1 para E. Os códigos C/E são os da prova, não índices alfabéticos de múltipla escolha. O motor existente já suporta essa estrutura; não foi alterado. Não é reproduzida a penalização por erro do concurso original.
- Múltipla escolha: 36 itens, cinco alternativas na ordem original, índices A=0 a E=4. Não há referências a letras que exijam impedir embaralhamento.
- Normalização de espaços, ligaturas do PDF (ex.: `efi ciência`) e remoção de rodapés e comandos do grupo seguinte. No CRMV-RN 49, 77, 96 e 97, foram removidos fragmentos de marca d'água evidentes. A situação comum de 54–58 foi recuperada do final do item 53, sem inventar informações. A conferência do PDF original permanece necessária.
- Gabaritos CRMV-RN e PROCON-RJ identificados como definitivos no TXT; UFRJ apenas oficial. Não se atribuiu condição definitiva ao material da UFRJ.
- Dificuldade estimada editorialmente (média ou difícil), não informada pelas bancas.
- O README atual no GitHub continha somente até o Lote 04, embora o agregador e o arquivo do Lote 05 estejam publicados. Foi restaurada a seção do Lote 05 a partir do ZIP anterior, cujo README preservava exatamente o README atual como prefixo, antes de acrescentar a seção 06.

## Referências normativas consultadas (10/12/2026)

- Constituição Federal: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm
- Lei 8.112/1990: https://www.planalto.gov.br/ccivil_03/leis/l8112compilado.htm
- Lei 8.429/1992: https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm
- ADI 7156: https://portal.stf.jus.br/processos/detalhe.asp?incidente=6396615
- Lei 9.784/1999: https://www.planalto.gov.br/ccivil_03/leis/l9784.htm
- Lei 11.091/2005: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11091compilado.htm
- Lei 12.527/2011: https://planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm
- Decreto 7.724/2012: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/decreto/d7724.htm
- Decreto 1.171/1994: https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm
- Lei 14.133/2021: https://planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm
- Lei 14.129/2021: https://planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14129.htm
- Lei 5.517/1968: https://www.planalto.gov.br/ccivil_03/leis/l5517.htm
- Lei estadual RJ 6.007/2011 (texto consultado): https://www.legisweb.com.br/legislacao/?id=159465
- Decreto RJ 2.479/1979 e Lei RJ 5.738/2010: portal legislativo da ALERJ, https://www.alerj.rj.gov.br/ ; especialmente proibições funcionais do regulamento.

## Validação e limitações

- Inventário dos 230 registros, correspondência de gabarito original, alternativas, IDs e subtópicos.
- Nenhuma duplicidade exata de texto normalizado ou ID com os 239 itens reais anteriores; arquivos de lotes 01 a 05 do ZIP local coincidem com os SHAs GitHub consultados. Auditoria de similaridade semântica e de todos os 757 autorais não realizada.
- Arquivos autorais e motor não modificados. Testes integrados dependem do repositório integral e não foram executados nesta sessão. O teste novo verifica inclusão, sessão real, ordem C/E, correção, persistência e duplicidade exata inclusive com autorais quando executado no repositório.
- O documento de triagem é a lista individual completa, incluindo exclusões, não um novo banco de questões.
- Não foram conferidos visualmente PDFs originais ou gabaritos. A origem e situação documental foram obtidas dos TXT; comentários legais e pedagógicos são revisão independente, não manifestação das bancas.

## Base GitHub

Repositório `profeniclas-lab/Adm-Dir`, main. SHA blob do agregador: `6e2795102e469fa15e81b2ee80729ed279b60f4d`; README: `6ad337654c6f98acdb663df40a8466118a65fd17`; catálogo: `dc25403983940c608deda9dfc290c591cbb53711`. Nenhuma escrita remota efetuada.

Teste estrutural executado em Node.js 22.16.0: aprovado (81 registros). Sintaxe dos quatro arquivos JavaScript/MJS do pacote: aprovada.
