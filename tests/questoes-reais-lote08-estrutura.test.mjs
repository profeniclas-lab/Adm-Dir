import assert from 'node:assert/strict';
import {REAL_LOTE_08} from '../js/data/administracao/questoes-reais-lote08.js';
const expected = {
  "Q-REAL-DA-17-IFPB-2025-022": [
    "D",
    "DA-17-006",
    "NÃO INFORMADO",
    [
      "composta por salário-base, verbas indenizatórias e gratificações por assiduidade e produtividade.",
      "composta por salário-base, adicionais legais (como horas extras, adicional noturno e de insalubridade) e comissões.",
      "composta por salário-base, prêmios por produtividade, comissão e gratificações de função.",
      "composta do vencimento básico do padrão de vencimento, acrescido dos incentivos e outras vantagens pecuniárias estabelecidas em lei.",
      "composta pelo subsídio, não comportando gratificações, adicionais ou quaisquer outras parcelas remuneratórias."
    ]
  ],
  "Q-REAL-DA-24-IFPB-2025-026": [
    "D",
    "DA-24-002",
    "NÃO INFORMADO",
    [
      "facilitar ou concorrer, por qualquer forma, para a indevida incorporação ao patrimônio particular, de pessoa física ou jurídica, de bens, rendas, verbas ou valores integrantes do acervo patrimonial das entidades públicas.",
      "permitir ou concorrer para que pessoa física ou jurídica privada utilize bens, rendas, verbas ou valores integrantes do acervo patrimonial das entidades públicas, sem observância das formalidades legais ou regulamentares.",
      "permitir ou facilitar a alienação, permuta ou locação de bem integrante do patrimônio público por preço inferior ao de mercado.",
      "doar à pessoa física ou jurídica bem como ao ente despersonalizado, mesmo que obedecendo todas as formalidades legais, bens, rendas, verbas ou valores do patrimônio das entidades públicas.",
      "conceder benefício administrativo ou fiscal sem a observância das formalidades legais ou regulamentares aplicáveis."
    ]
  ],
  "Q-REAL-DA-17-IFPB-2025-030": [
    "E",
    "DA-17-004",
    "NÃO INFORMADO",
    [
      "O servidor público deve exercer suas atribuições com rapidez e perfeição, porém pode retardar a prestação de contas quando houver justificativa administrativa plausível.",
      "O servidor deve ser cortês e atento com o público, observando a capacidade individual dos usuários, mas pode recusar atendimento a quem não pertença à sua área de competência.",
      "É dever do servidor respeitar a hierarquia de forma absoluta, abstendo-se de representar contra superiores hierárquicos, ainda que verifique conduta indevida ou imoral.",
      "O servidor, diante de duas opções administrativas, deve escolher a que for mais vantajosa para si, desde que não haja prejuízo imediato à Administração Pública.",
      "Entre os deveres fundamentais do servidor está o de jamais retardar a prestação de contas, resistir a pressões indevidas e agir sempre com probidade, lealdade e justiça em defesa do bem comum."
    ]
  ],
  "Q-REAL-DA-21-IFPB-2025-032": [
    "B",
    "DA-21-002",
    "NÃO INFORMADO",
    [
      "Concorrência, tomada de preços, pregão, concurso e leilão.",
      "Pregão, concorrência, concurso, leilão e diálogo competitivo.",
      "Concorrência, convite, pregão, leilão e concurso.",
      "Pregão, concorrência, convite, leilão e credenciamento.",
      "Concorrência, pregão, tomada de preços, concurso e credenciamento."
    ]
  ],
  "Q-REAL-ADM-01-IFPB-2025-034": [
    "C",
    "ADM-01-006",
    "NÃO INFORMADO",
    [
      "habilidade humana, habilidade técnica e habilidade conceitual.",
      "habilidade conceitual, habilidade humana e habilidade técnica.",
      "habilidade técnica, habilidade humana e habilidade conceitual.",
      "habilidade técnica, habilidade conceitual e habilidade humana.",
      "habilidade humana, habilidade conceitual e habilidade técnica."
    ]
  ],
  "Q-REAL-ADM-05-IFPB-2025-037": [
    "C",
    "ADM-05-005",
    "NÃO INFORMADO",
    [
      "Os colaboradores que se preocupam com a estabilidade no emprego estão movidos por necessidades fisiológicas, pois buscam suprir as carências básicas do organismo.",
      "O grupo que reclama da falta de reconhecimento está predominantemente motivado por necessidades de segurança, já que o prestígio profissional assegura a proteção contra ameaças externas.",
      "As necessidades de segurança e de estima pertencem a níveis diferentes da hierarquia de Maslow, sendo a primeira mais básica e relacionada à proteção, e a segunda ligada à valorização pessoal e ao respeito social.",
      "A insatisfação com o reconhecimento e a insegurança quanto à permanência no emprego indicam que ambos os grupos estão motivados por necessidades de autorrealização, pois buscam desenvolver seu potencial e atingir metas pessoais.",
      "As necessidades de segurança e de estima não têm relação direta com a motivação, pois a teoria de Maslow afirma que apenas as necessidades fisiológicas e sociais influenciam o comportamento no trabalho."
    ]
  ],
  "Q-REAL-ADM-05-IFPB-2025-038": [
    "E",
    "ADM-05-003",
    "NÃO INFORMADO",
    [
      "Apenas I, II e III.",
      "Apenas III e IV.",
      "Apenas I, II, III e V.",
      "Apenas II, IV e V.",
      "I, II, III, IV e V."
    ]
  ],
  "Q-REAL-ADM-04-IFPB-2025-039": [
    "D",
    "ADM-04-006",
    "NÃO INFORMADO",
    [
      "Departamentalização funcional.",
      "Departamentalização por produtos ou serviços.",
      "Departamentalização territorial.",
      "Departamentalização matricial.",
      "Departamentalização por clientes."
    ]
  ],
  "Q-REAL-ADM-01-IFPB-2025-041": [
    "C",
    "ADM-01-006",
    "NÃO INFORMADO",
    [
      "Interpessoal: 1, 2, 5. Informacional: 3, 6. Decisorial: 4.",
      "Interpessoal: 3, 5. Informacional: 1. Decisorial: 4, 6, 2.",
      "Interpessoal: 3, 5, 2. Informacional: 1. Decisorial: 4, 6.",
      "Interpessoal: 1, 3, 5. Informacional: 2. Decisorial: 4, 6.",
      "Interpessoal: 3, 5. Informacional: 1, 2. Decisorial: 4, 6."
    ]
  ],
  "Q-REAL-ADM-07-IFPB-2025-042": [
    "C",
    "ADM-07-001",
    "NÃO INFORMADO",
    [
      "O primeiro processo corresponde às especificações do cargo, e o segundo às atribuições, pois o primeiro trata das qualificações pessoais, e o segundo descreve as tarefas.",
      "Ambos os processos se referem às atribuições do cargo, já que tanto as tarefas quanto os requisitos estão diretamente ligados às responsabilidades funcionais.",
      "O primeiro processo corresponde às atribuições do cargo, e o segundo às especificações do cargo, pois o primeiro descreve o que o ocupante faz, e o segundo define quem pode ocupar o cargo.",
      "O primeiro processo representa as funções essenciais, e o segundo caracteriza a análise ocupacional, uma vez que aborda aspectos de esforço físico e traços de personalidade.",
      "O primeiro processo é parte das especificações do cargo, enquanto o segundo trata da avaliação de desempenho, já que descreve os comportamentos esperados do servidor."
    ]
  ],
  "Q-REAL-ADM-07-IFPB-2025-044": [
    "D",
    "ADM-07-004",
    "NÃO INFORMADO",
    [
      "Avaliação 180º.",
      "Avaliação 360º.",
      "Autoavaliação.",
      "Avaliação 90º.",
      "Avaliação Matriz Nove Boxes."
    ]
  ],
  "Q-REAL-ADM-05-IFPB-2025-045": [
    "C",
    "ADM-05-006",
    "NÃO INFORMADO",
    [
      "crescimento, relacionamento e existência.",
      "relacionamento, crescimento e existência.",
      "existência, relacionamento e crescimento.",
      "relacionamento, existência e crescimento.",
      "existência, crescimento e relacionamento."
    ]
  ],
  "Q-REAL-ADM-05-IFPB-2025-047": [
    "A",
    "ADM-05-006",
    "NÃO INFORMADO",
    [
      "Teoria X, que considera que os colaboradores possuem aversão ao trabalho, necessitam ser controlados e ameaçados e que o papel do gerente é coagi-los e supervisioná-los rigidamente.",
      "Teoria Y, que acredita que os colaboradores são naturalmente preguiçosos e só trabalham sob ameaça, sendo função do gerente impor regras rígidas e punições.",
      "Teoria Y, que entende que os colaboradores possuem potencial, são criativos e podem autogerenciar suas atividades sem necessidade de supervisão constante.",
      "Teoria X, que assume que os colaboradores têm grande autonomia e motivação intrínseca, sendo papel do gerente apenas orientar e desenvolver habilidades.",
      "Teoria Y, que considera que todos os colaboradores têm aversão natural ao trabalho e precisam de constante coerção para cumprir metas."
    ]
  ],
  "Q-REAL-ADM-08-IFPB-2025-048": [
    "B",
    "ADM-08-005",
    "NÃO INFORMADO",
    [
      "da negociação perde-ganha evoluiu para a ganha-ganha, em razão da superação do conflito e do restabelecimento da confiança.",
      "da negociação ganha-perde evoluiu para a perde-perde, uma vez que a vitória inicial de uma parte resultou em prejuízos para ambas a longo prazo.",
      "da negociação perde-perde evoluiu para a ganha-perde, pois o desequilíbrio inicial foi corrigido pelo fortalecimento do setor dominante.",
      "da negociação ganha-ganha evoluiu para a ganha-perde, já que a cooperação inicial deu lugar à competitividade.",
      "da negociação perde-ganha evoluiu para a ganha-perde, em virtude da inversão de papéis e da alternância de poder entre as partes."
    ]
  ],
  "Q-REAL-DA-21-IFSP-2025-009": [
    "D",
    "DA-21-004",
    "DEFINITIVO",
    [
      "Por se tratar de compra de baixo valor, poderá ser realizada a dispensa de licitação, nos termos do art. 75, II.",
      "Por se tratar de valor que supera o limite para dispensa do art. 75, II, deverá obrigatoriamente ser realizada disputa por meio de pregão eletrônico.",
      "Considerando que se trata de fornecedor exclusivo, a compra não pode ser realizada, pois a administração deve buscar sempre o menor preço; se não há possibilidade de disputa, a aquisição não poderá ser feita.",
      "Considerando tratar-se de fornecedor exclusivo, a aquisição poderá ser realizada por meio de inexigibilidade de licitação, nos termos do art. 74, I."
    ]
  ],
  "Q-REAL-ADM-07-IFSP-2025-010": [
    "A",
    "ADM-07-006",
    "DEFINITIVO",
    [
      "Conduta praticada no ambiente de trabalho, por meio de gestos, palavras faladas ou escritas ou comportamentos que exponham a pessoa a situações humilhantes e constrangedoras, capazes de lhes causar ofensa à personalidade, à dignidade e à integridade psíquica ou física, degradando o clima de trabalho e colocando em risco sua vida profissional.",
      "Toda distinção, exclusão, restrição ou preferência fundada na raça, etnia, cor, sexo, religião, deficiência, opinião política, ascendência nacional, origem social, idade, orientação sexual, identidade e expressão de gênero, ou qualquer outra que atente contra o reconhecimento ou exercício em condições de igualdade de direitos e liberdades fundamentais nos campos econômico, social, cultural, laboral ou em qualquer campo da vida pública. Abrange todas as formas de discriminação.",
      "Conduta de conotação sexual praticada no exercício profissional ou em razão dele, manifestada fisicamente ou por palavras, gestos ou outros meios, proposta ou imposta à pessoa contra sua vontade, causando-lhe constrangimento e violando a sua liberdade sexual.",
      "Toda condição ou situação de trabalho que tem o potencial de comprometer o equilíbrio físico, psicológico e social das pessoas, causar acidente, doença do trabalho ou profissional."
    ]
  ],
  "Q-REAL-DA-17-IFSP-2025-012": [
    "C",
    "DA-17-006",
    "DEFINITIVO",
    [
      "O Poder Legislativo, por meio de resolução.",
      "O Poder Judiciário, mediante decisão judicial.",
      "O Poder Executivo, mediante decreto.",
      "O Poder Executivo, mediante parecer do T.C.U."
    ]
  ],
  "Q-REAL-DA-17-IFSP-2025-013": [
    "D",
    "DA-17-004",
    "DEFINITIVO",
    [
      "Cumprir as ordens superiores, exceto quando manifestamente ilegais.",
      "Exercer com zelo e dedicação as atribuições do cargo.",
      "Zelar pela economia do material e a conservação do patrimônio público.",
      "Proceder de forma desidiosa."
    ]
  ],
  "Q-REAL-DA-17-IFSP-2025-027": [
    "A",
    "DA-17-003",
    "DEFINITIVO",
    [
      "O concurso público tem validade de até 2 (dois) anos, podendo ser prorrogado uma única vez, por igual período, sendo que o seu prazo de validade e as condições de sua realização serão fixados em edital, publicado no Diário Oficial da União e em jornal diário de grande circulação, e não se abrirá novo concurso enquanto houver candidato aprovado em concurso anterior com prazo de validade não expirado.",
      "Haverá vacância em cargo público unicamente nos casos de aposentadoria e falecimento.",
      "A recondução é a reinvestidura do servidor estável no cargo anteriormente ocupado, ou no cargo resultante de sua transformação, quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens.",
      "Ao entrar em exercício, o servidor nomeado para cargo de provimento efetivo ficará sujeito a estágio probatório durante o qual a sua aptidão e capacidade serão objetos de avaliação para o desempenho do cargo, observados somente os fatores da sua assiduidade e disciplina."
    ]
  ],
  "Q-REAL-DA-18-IFSP-2025-033": [
    "D",
    "DA-18-002",
    "DEFINITIVO",
    [
      "O processo disciplinar somente pode ser instaurado após a conclusão de sindicância, sendo vedada sua instauração de forma direta.",
      "A penalidade do processo disciplinar somente poderá ser aplicada se houver prova penal confirmando o ilícito administrativo.",
      "O processo disciplinar será conduzido por comissão composta de dois servidores estáveis designados pela autoridade competente.",
      "No prazo de 20 (vinte) dias, contados do recebimento do processo, a autoridade julgadora proferirá a sua decisão."
    ]
  ],
  "Q-REAL-ADM-05-IFSP-2025-034": [
    "B",
    "ADM-05-006",
    "DEFINITIVO",
    [
      "Apenas II e III estão corretas.",
      "Apenas I, III e IV estão corretas.",
      "Todas as afirmativas estão corretas.",
      "Apenas I e IV estão corretas."
    ]
  ],
  "Q-REAL-DA-15-IFSP-2025-035": [
    "A",
    "DA-15-003",
    "DEFINITIVO",
    [
      "Disponibilizar relatórios de execução orçamentária e financeira em portal eletrônico de acesso público.",
      "Exigir que pedidos de informação sejam formalizados por escrito e justificados pelo solicitante.",
      "Publicar extratos de contratos administrativos e editais de licitação apenas no Diário Oficial da União.",
      "Divulgar informações sobre programas e ações governamentais por meio de relatórios internos e reuniões com gestores."
    ]
  ],
  "Q-REAL-DA-18-IFSP-2025-038": [
    "C",
    "DA-18-002",
    "DEFINITIVO",
    [
      "A suspensão será aplicada em caso de reincidência das faltas punidas com advertência e de violação das demais proibições que não tipifiquem infração sujeita à penalidade de demissão, não podendo exceder 120 (cento e vinte) dias.",
      "Será punido com suspensão de até 30 (trinta) dias o servidor que, injustificadamente, recusar-se a ser submetido a inspeção médica determinada pela autoridade competente, cessando os efeitos da penalidade uma vez cumprida a determinação.",
      "Quando houver conveniência para o serviço, a penalidade de suspensão poderá ser convertida em multa, na base de 50% (cinquenta porcento) por dia de vencimento ou remuneração, ficando o servidor obrigado a permanecer em serviço.",
      "As penalidades de advertência e de suspensão terão seus registros cancelados, após o decurso de 1 (um) e 3 (três) anos de efetivo exercício, respectivamente, se o servidor não houver, nesse período, praticado nova infração disciplinar."
    ]
  ],
  "Q-REAL-ADM-03-IFSP-2025-040": [
    "B",
    "ADM-03-003",
    "DEFINITIVO",
    [
      "planejamento estratégico é o documento produzido ao término do processo decisório superior, contendo missão, visão, objetivos, indicadores, metas e projetos estratégicos formalizados pela alta administração.",
      "O plano estratégico institucional é o resultado formal do planejamento estratégico, no qual constam, entre outros elementos mínimos, cadeia de valor, missão, visão, valores, objetivos, indicadores, metas e projetos estratégicos.",
      "A gestão estratégica corresponde ao processo que parte da análise do contexto atual da organização com o propósito de definir o futuro desejado e orientar o uso eficiente dos recursos organizacionais.",
      "A governança pública é caracterizada como o processo de gerenciamento superior que conduz a estratégia e promove a harmonização entre estruturas, recursos e processos voltados à execução dos projetos institucionais."
    ]
  ],
  "Q-REAL-DA-16-IFSP-2025-041": [
    "C",
    "DA-16-002",
    "DEFINITIVO",
    [
      "Pessoa jurídica de direito privado, integrantes da Administração Indireta, criados pelo Poder Público, mediante lei específica, sob qualquer forma jurídica e capital público.",
      "Entidade que integra a Administração Direta, sem possuir personalidade jurídica própria, executando atividades do governo de forma centralizada.",
      "Entidades administrativas autônomas, criadas por lei específica, com personalidades jurídicas de direito público, patrimônio próprio e atribuições estatais determinadas.",
      "Empresa estatal que atua em regime concorrencial visando ao lucro, ainda que com interesse público envolvido e relevante interesse coletivo."
    ]
  ],
  "Q-REAL-DA-25-IFSP-2025-042": [
    "D",
    "DA-25-002",
    "DEFINITIVO",
    [
      "I, II e V.",
      "I, III e IV.",
      "II, III e IV.",
      "I, III e V."
    ]
  ],
  "Q-REAL-DA-21-IFSP-2025-043": [
    "A",
    "DA-21-004",
    "DEFINITIVO",
    [
      "ocorrer a aquisição ou a locação de imóvel cujas características de instalações e de localização tornem necessárias sua escolha.",
      "realizar a contratação de serviços de publicidade institucional por empresa de notória especialização.",
      "efetuar a contratação de empresa para fornecimento de refeições em eventos públicos.",
      "houver a aquisição de produtos para pesquisa e desenvolvimento, limitada à contratação, no caso de obras e serviços de engenharia, ao valor máximo de R$ 300.000,00 (trezentos mil reais)."
    ]
  ],
  "Q-REAL-DA-17-IFSP-2025-044": [
    "C",
    "DA-17-004",
    "DEFINITIVO",
    [
      "Apenas as afirmações I e II estão corretas.",
      "Apenas as afirmações I e III estão corretas.",
      "Apenas as afirmações II e III estão corretas.",
      "Apenas a afirmação II está correta."
    ]
  ],
  "Q-REAL-ADM-12-IFSP-2025-047": [
    "A",
    "ADM-12-001",
    "DEFINITIVO",
    [
      "Servem como balizadores comportamentais que reduzem o risco de reclamações e conflitos decorrentes de um atendimento inadequado.",
      "Têm por objetivo principal assegurar que as demandas sejam atendidas com rapidez, ainda que o trato do usuário seja secundário.",
      "Possuem natureza ética, aplicando-se somente às interações presenciais, já que o atendimento remoto exige parâmetros distintos.",
      "Expressam valores relacionais que, na prática, substituem a necessidade de regras legalmente previstas sobre conduta profissional."
    ]
  ],
  "Q-REAL-DA-15-IFSP-2025-048": [
    "C",
    "DA-15-003",
    "DEFINITIVO",
    [
      "Somente a afirmação I é verdadeira.",
      "Somente a afirmação II é verdadeira.",
      "Somente as afirmações II e III são verdadeiras.",
      "Somente as afirmações I e II são verdadeiras."
    ]
  ],
  "Q-REAL-ADM-07-IFSP-2025-049": [
    "B",
    "ADM-07-005",
    "DEFINITIVO",
    [
      "I – F; II – V; III – V; IV – F",
      "I – V; II – F; III – V; IV – F",
      "I – V; II – F; III – F; IV – V",
      "I – V; II – V; III – V; IV – F"
    ]
  ],
  "Q-REAL-DA-25-MANAUS-2025-021": [
    "A",
    "DA-25-002",
    "DEFINITIVO",
    [
      "A todos, de modo que a exigência de pagamento no caso de Isabela é inconstitucional.",
      "Exclusivamente perante os órgãos do Poder Judiciário, de modo que a exigência de pagamento no caso de Isabela é constitucional.",
      "Somente quanto às certidões relativas ao registro civil de pessoas naturais, de modo que a exigência de pagamento no caso de Isabela é constitucional.",
      "Apenas aos reconhecidamente pobres, na forma da lei, de modo que a exigência de pagamento no caso de Isabela somente é inconstitucional se ela comprovar insuficiência de recursos."
    ]
  ],
  "Q-REAL-DA-17-MANAUS-2025-031": [
    "C",
    "DA-17-003",
    "DEFINITIVO",
    [
      "A AED de Elaine será realizada em duas etapas, com a primeira ocorrendo até o vigésimo quarto mês de efetivo exercício; o período total do estágio probatório é de cinquenta meses.",
      "Se Elaine for transferida para outra unidade da SEMED, continuando a exercer as atribuições do seu cargo efetivo, a contagem do tempo para o estágio probatório será suspensa.",
      "O período de estágio probatório de Elaine é de trinta e seis meses de efetivo exercício, e a AED será utilizada a cada doze meses durante esse período, totalizando três etapas de avaliação.",
      "No processo de AED, a nota final de Elaine resultará da média aritmética das três fases parciais de avaliação, e ela será considerada apta para o serviço público, em condições regulares, se atingir uma média final de 4,0."
    ]
  ],
  "Q-REAL-DA-18-MANAUS-2025-034": [
    "A",
    "DA-18-002",
    "DEFINITIVO",
    [
      "A pena de suspensão imposta é ilegal, pois o Estatuto estabelece um limite máximo de noventa dias para a aplicação dessa penalidade.",
      "Pela mesma infração, a professora poderá ser punida com a pena de suspensão e, cumulativamente, com multa e prisão administrativa.",
      "Se a professora tivesse sido demitida ao final do processo, a pena implicaria a impossibilidade definitiva de seu reingresso nos quadros do serviço público municipal.",
      "Caso a professora requeira a revisão do processo administrativo, a simples alegação de injustiça da penalidade imposta será considerada fundamento suficiente para a revisão."
    ]
  ],
  "Q-REAL-DA-18-MANAUS-2025-036": [
    "B",
    "DA-18-003",
    "DEFINITIVO",
    [
      "Após a posse, o secretário não precisa fazer sua declaração pública de bens, visto que apenas o prefeito e o vice-prefeito são obrigados a essa formalidade.",
      "O secretário detém, dentre suas atribuições, a de expedir instruções para a execução de um decreto do prefeito; além disso, poderá delegar atribuições, por ato expresso, a seus subordinados.",
      "O secretário, que tem 45 anos e é brasileiro, cumpre a exigência de idade mínima para o cargo, mas não cumpre o requisito obrigatório de ser servidor efetivo do Município para desempenhar o cargo.",
      "Se convocado por uma Comissão da Câmara Municipal para prestar informações, o secretário não tem obrigação de atender, considerando que a convocação foi expedida por um órgão fracionário e não pela Mesa da Câmara."
    ]
  ],
  "Q-REAL-DA-17-MANAUS-2025-037": [
    "B",
    "DA-17-002",
    "DEFINITIVO",
    [
      "A exoneração é aplicada como penalidade, entre outros casos, na situação de abandono do cargo por falta de assiduidade.",
      "Os cargos são considerados de carreira ou isolados; são de carreira os que se integram em classes ou correspondem a certa e determinada função.",
      "As anistias de penalidades disciplinares implicam o cancelamento dos respectivos registros nos prontuários individuais do funcionário ou servidor.",
      "Posse é a investidura em cargo público e ocorrerá, entre outros casos, em situações de reintegração e designação para o desempenho de função gratificada."
    ]
  ],
  "Q-REAL-DA-17-MANAUS-2025-040": [
    "C",
    "DA-17-003",
    "DEFINITIVO",
    [
      "A reversão, que é o regresso do aposentado ao serviço, somente pode ser feita a pedido do servidor, sendo vedada a reversão de ofício pela Administração.",
      "Caso o servidor retorne ao serviço, o tempo em que esteve aposentado será computado integralmente para fins de nova aposentadoria e disponibilidade.",
      "Se a reversão fosse de ofício, a Administração não poderia fazê-la para um cargo com vencimento ou remuneração inferior ao provento que o servidor percebia na aposentadoria.",
      "A reversão far-se-á, respeitada a habilitação profissional, no mesmo cargo anteriormente ocupado ou em outro de atribuições análogas, mas a reversão a pedido somente poderia ter sido feita no mesmo cargo que o servidor ocupava."
    ]
  ],
  "Q-REAL-DA-22-MANAUS-2025-041": [
    "D",
    "DA-22-004",
    "DEFINITIVO",
    [
      "Força maior.",
      "Fortuito externo.",
      "Culpa exclusiva de terceiro.",
      "Culpa concorrente da vítima."
    ]
  ],
  "Q-REAL-DA-24-MANAUS-2025-042": [
    "D",
    "DA-24-002",
    "DEFINITIVO",
    [
      "Ordenar ou permitir a realização de despesas não autorizadas em lei ou regulamento.",
      "Conceder benefício administrativo ou fiscal sem a observância das formalidades legais ou regulamentares aplicáveis à espécie.",
      "Liberar recursos de parcerias firmadas pela Administração Pública com entidades privadas sem a estrita observância das normas pertinentes ou influir de qualquer forma para a sua aplicação irregular.",
      "Aceitar emprego, comissão ou exercer atividade de consultoria ou assessoramento para pessoa física ou jurídica que tenha interesse suscetível de ser atingido ou amparado por ação ou omissão decorrente das atribuições do agente público, durante a atividade."
    ]
  ],
  "Q-REAL-DA-16-MANAUS-2025-043": [
    "B",
    "DA-16-004",
    "DEFINITIVO",
    [
      "I.",
      "II.",
      "III.",
      "I e II."
    ]
  ],
  "Q-REAL-DA-18-MANAUS-2025-044": [
    "C",
    "DA-18-002",
    "DEFINITIVO",
    [
      "Poder cautelar.",
      "Poder de polícia.",
      "Poder disciplinar.",
      "Poder regulamentar."
    ]
  ],
  "Q-REAL-DA-21-MANAUS-2025-045": [
    "B",
    "DA-21-002",
    "DEFINITIVO",
    [
      "I.",
      "II.",
      "III.",
      "I e II."
    ]
  ],
  "Q-REAL-ADM-01-MANAUS-2025-051": [
    "B",
    "ADM-01-003",
    "DEFINITIVO",
    [
      "1, 2, 3.",
      "2, 1, 3.",
      "2, 3, 1.",
      "3, 2, 1."
    ]
  ],
  "Q-REAL-ADM-08-MANAUS-2025-052": [
    "B",
    "ADM-08-005",
    "DEFINITIVO",
    [
      "Competição, pois a diretora impôs uma decisão utilizando como base critérios hierárquicos e pedagógicos.",
      "Colaboração, pois a diretora mediou o diálogo e incentivou a busca de uma solução conjunta e integradora.",
      "Evitação, pois a diretora buscou adiar o confronto para que as emoções se acalmassem antes da tomada de decisão.",
      "Acomodação, pois a diretora aceitou passivamente as opiniões dos professores para preservar o relacionamento interpessoal."
    ]
  ],
  "Q-REAL-AP-14-MANAUS-2025-055": [
    "A",
    "AP-14-003",
    "DEFINITIVO",
    [
      "Gerencial, voltado para resultados, eficiência e foco no cidadão como cliente.",
      "Tradicional, pautado na centralização e na ausência de avaliação de desempenho.",
      "Patrimonialista, centrado na figura do governante e na pessoalidade das decisões.",
      "Burocrático, baseado em regras rígidas, hierarquia e controle formal dos processos."
    ]
  ],
  "Q-REAL-ADM-12-MANAUS-2025-056": [
    "B",
    "ADM-12-001",
    "DEFINITIVO",
    [
      "Adotar a linguagem técnica e formal, por demonstrar conhecimento e reforçar a hierarquia institucional.",
      "Escutar atentamente as demandas e fornecer informações claras, por refletirem empatia e eficiência no atendimento.",
      "Priorizar o registro das reclamações, porque o atendimento deve se concentrar na produção de relatórios para a gestão.",
      "Focar somente no cumprimento de prazos, porque a agilidade é o único indicador relevante de qualidade no atendimento."
    ]
  ]
};
assert.equal(REAL_LOTE_08.length,Object.keys(expected).length);
assert.equal(new Set(REAL_LOTE_08.map(q=>q.id)).size,REAL_LOTE_08.length);
for(const q of REAL_LOTE_08){
 const [letter,sub,status,options]=expected[q.id];
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');assert.equal(q.type,'classica');
 assert.equal(q.gabaritoOriginal,letter);assert.equal(q.answer,letter.charCodeAt(0)-65);
 assert.equal(q.subtopicId,sub);assert.equal(q.moduleId,sub.slice(0,-4));assert.equal(q.situacaoGabarito,status);
 assert.deepEqual(q.options,options);assert.ok([4,5].includes(q.options.length));
 assert.equal(q.ano,2025);assert.ok(q.stem&&q.explanation&&q.examTip&&q.fonte.transcricao);
 assert.ok(q.answer>=0&&q.answer<q.options.length);
}
console.log('Lote 08: estrutura, gabaritos e alternativas aprovados:',REAL_LOTE_08.length);
