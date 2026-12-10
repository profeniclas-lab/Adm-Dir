import assert from 'node:assert/strict';
import {REAL_LOTE_09} from '../js/data/administracao/questoes-reais-lote09.js';
const expected = {
  "Q-REAL-AP-13-BOMBINHAS-2026-021": [
    "A",
    "AP-13-004",
    "DEFINITIVO",
    [
      "O município possui autonomia política, administrativa e financeira, podendo legislar sobre assuntos de interesse local, conforme a constituição Federal.",
      "O Poder Executivo Municipal é exercido exclusivamente pela Câmara de Vereadores.",
      "As secretarias municipais não podem executar políticas públicas, sendo essa função exclusiva do Estado.",
      "A Administração Pública não está sujeita aos princípios da legalidade e da publicidade."
    ]
  ],
  "Q-REAL-DA-15-BOMBINHAS-2026-022": [
    "D",
    "DA-15-001",
    "DEFINITIVO",
    [
      "Princípio da legalidade;",
      "Princípio da impessoalidade;",
      "Princípio da moralidade;",
      "Princípio da hierarquia."
    ]
  ],
  "Q-REAL-DA-15-BOMBINHAS-2026-025": [
    "C",
    "DA-15-002",
    "DEFINITIVO",
    [
      "Favorecer familiares em processos administrativos;",
      "Utilizar recursos públicos para fins particulares;",
      "Agir com imparcialidade e transparência;",
      "Ocultar informações importantes da população."
    ]
  ],
  "Q-REAL-DA-25-BOMBINHAS-2026-026": [
    "B",
    "DA-25-001",
    "DEFINITIVO",
    [
      "Ele não precisa respeitar o contraditório e a ampla defesa.",
      "Deve observar os princípios da legalidade, moralidade, publicidade e eficiência.",
      "Pode ser conduzido sem motivação quando envolver servidor público.",
      "Não se aplica à Administração Indireta."
    ]
  ],
  "Q-REAL-ADM-08-BOMBINHAS-2026-029": [
    "C",
    "ADM-08-004",
    "DEFINITIVO",
    [
      "Aumentar conflitos;",
      "Dificultar processos;",
      "Melhorar o atendimento e os resultados;",
      "Reduzir a produtividade."
    ]
  ],
  "Q-REAL-ADM-11-BOMBINHAS-2026-030": [
    "C",
    "ADM-11-001",
    "DEFINITIVO",
    [
      "As rotinas de trabalho dificultam a execução das tarefas diárias.",
      "As rotinas de trabalho não precisam ser seguidas pelo servidor.",
      "As rotinas de trabalho ajudam a padronizar procedimentos e evitar erros.",
      "Cada servidor deve criar suas próprias regras, sem seguir orientações."
    ]
  ],
  "Q-REAL-ADM-02-SEFA-PR-2026-001": [
    "B",
    "ADM-02-002",
    "DEFINITIVO",
    [
      "A função controle é empregada para unir, em um único dashboard facilmente visualizável, as diversas atividades planejadas por uma organização.",
      "Por meio da função planejamento, consolidam-se metas no âmbito de uma organização, bem como se firmam os responsáveis pelo alcance dos objetivos determinados.",
      "No âmbito da função avaliação, identifica-se quem tem a capacidade e a habilidade administrativa de supervisionar e orientar os recursos da organização.",
      "É por meio da função direção que se conduz a capacidade de ordenação, estruturação e apresentação de um sistema dentro de uma organização.",
      "A função organização deve orientar todas as atividades da realidade administrativa da empresa ou instituição."
    ]
  ],
  "Q-REAL-AP-14-SEFA-PR-2026-002": [
    "D",
    "AP-14-003",
    "DEFINITIVO",
    [
      "Para provar sua eficácia e eficiência, o governo deve pautar o gerenciamento do serviço público na eliminação do modelo burocrático pelo paradigma da gestão por resultados.",
      "Na gestão por resultados no setor público, os responsáveis por questões de mensuração devem buscar avaliar políticas e organizações públicas somente por meio de seus processos.",
      "No setor público, o sistema de controle da gestão por resultados deve ser conduzido mediante a realização de auditorias internas com foco no controle ex ante.",
      "Na gestão por resultados de serviços públicos, os resultados do Estado são planejados de acordo com a lógica de novos paradigmas organizacionais e com a concepção de um governo empreendedor.",
      "Segundo a lógica da gestão por resultados, os cidadãos devem compreender que pagar impostos mais altos é aceitável ante aumentos dos custos do Estado."
    ]
  ],
  "Q-REAL-ADM-04-SEFA-PR-2026-005": [
    "E",
    "ADM-04-001",
    "DEFINITIVO",
    [
      "Na organização informal, isto é, naquela não formalizada oficialmente, a integração entre as pessoas participantes se dá de acordo com um critério preestabelecido.",
      "Os interesses compartilhados pelos participantes de uma organização informal, para que estes sejam efetivamente seus membros, devem-se limitar aos assuntos relativos à organização.",
      "A organização informal é definida como uma entidade social na qual as pessoas interagem entre si para alcançar objetivos específicos.",
      "A organização informal compartilha com a organização formal a característica de estar circunscrita ao horário e ao local físico de trabalho.",
      "A organização informal é constituída de interações e relacionamentos sociais entre pessoas que ocupam determinadas posições na organização formal."
    ]
  ],
  "Q-REAL-ADM-06-SEFA-PR-2026-006": [
    "A",
    "ADM-06-001",
    "DEFINITIVO",
    [
      "Na administração, a palavra controle tem muitas acepções e seu significado depende da função ou área específica em que é aplicada.",
      "O controle estratégico é exercido no nível intermediário da organização, devendo abordá-la como um sistema em sua totalidade.",
      "Em uma organização, a atividade de controle está presente exclusivamente nas ações realizadas nos níveis hierárquicos mais baixos.",
      "O controle pressupõe a existência de líderes, por meio dos quais é possível delegar e controlar a comunicação acerca das atividades que devem ser desenvolvidas.",
      "A finalidade do controle em uma organização é monitorar os indivíduos para que se ajustem, tanto quanto possível, aos objetivos previamente definidos pela organização."
    ]
  ],
  "Q-REAL-ADM-08-SEFA-PR-2026-007": [
    "E",
    "ADM-08-001",
    "DEFINITIVO",
    [
      "O processo de comunicação advindo da cúpula e direcionado à base da organização padece de distorções cujas fontes podem ser minimizadas, ou até extintas, por meio da utilização de estratégias diversas de comunicação pela direção.",
      "Os problemas internos nas organizações são causados por processos de feedback desvirtuados e deficiência da direção em habilidades de comunicação, que, ainda que não propositais, sempre geram desvantagens para a instituição.",
      "Para um gestor, um bom sistema de comunicação é aquele no qual a posição organizacional de uma pessoa pouco influencia o modo como as comunicações são percebidas ou enviadas.",
      "A comunicação oriunda da direção é equivalente à comunicação organizacional, uma vez que a mensagem passada pelo líder possui, no âmago de sua transmissão, o mesmo direcionamento e alcance da comunicação da instituição.",
      "O processo de comunicação organizacional é dialógico quando a organização estrutura canais de comunicação direta com as pessoas, que, assim, podem contribuir com seus diferenciais de conhecimento e interpretação."
    ]
  ],
  "Q-REAL-ADM-04-SEFA-PR-2026-008": [
    "D",
    "ADM-04-001",
    "DEFINITIVO",
    [
      "As estruturas organizacionais, por seu caráter estanque, têm pouca influência na maneira como a liderança é formalmente determinada, fixada e exercida.",
      "As diferentes formas de estrutura organizacional das empresas determinam sua organização, com vistas a minimizar seus impactos nos indivíduos.",
      "As estruturas organizacionais são impostas para assegurar que as organizações possam se adaptar às demandas das pessoas que nela trabalham.",
      "Estrutura organizacional é a distribuição de pessoas entre posições sociais no âmbito da organização, que influenciam as relações estabelecidas entre os papéis exercidos por essas pessoas.",
      "As variações individuais influenciam a divisão do trabalho e a hierarquia nas organizações e, consequentemente, a sua estrutura organizacional."
    ]
  ],
  "Q-REAL-ADM-05-SEFA-PR-2026-009": [
    "D",
    "ADM-05-002",
    "DEFINITIVO",
    [
      "As lideranças de uma organização, quer se manifestem no alto escalão, quer se manifestem nos cargos mais baixos, executam tarefas que envolvem comportamentos e ações muito semelhantes.",
      "As realizações advindas da liderança, em todas as situações, são um elemento importante e, inclusive, crítico para a consecução das atividades da organização.",
      "Para que a liderança organizacional acrescente à empresa, as preferências dos subordinados devem ser mantidas suspensas.",
      "A liderança organizacional é diferente de poder, pois a liderança deriva da influência do líder sobre seus liderados.",
      "Ao estabelecer uma nova liderança, a organização resolve problemas organizacionais básicos que impedem ou prejudicam a eficiência e a eficácia de suas ações."
    ]
  ],
  "Q-REAL-ADM-03-SEFA-PR-2026-011": [
    "A",
    "ADM-03-003",
    "DEFINITIVO",
    [
      "Uma aliança é uma estratégia de cooperação em que as organizações aliadas combinam alguns de seus recursos para criar vantagem competitiva.",
      "Em uma aliança estratégica, os contratos firmados entre organizações impedem que um parceiro faça uma representação enganosa de suas competências.",
      "Alianças podem ser empregadas tanto para que organizações atinjam crescimento quanto para evitar que o parceiro de negócios aja de forma oportunista.",
      "Uma joint venture é uma aliança estratégica na qual duas ou mais organizações detêm diferentes participações acionárias da empresa que constituíram.",
      "O objetivo das alianças é que as organizações parceiras construam uma relação de confiança entre si, que seria impossível em um cenário em que agissem de maneira isolada."
    ]
  ],
  "Q-REAL-ADM-02-SEFA-PR-2026-012": [
    "D",
    "ADM-02-002",
    "DEFINITIVO",
    [
      "O processo decisório é um aspecto exclusivo e inerente ao corpo diretivo da organização.",
      "Em uma organização, uma forma de suprimir barreiras à tomada de decisão é eliminar suas consequências indesejadas.",
      "Para a organização progredir como se espera, é necessário evitar, no estabelecimento de seu processo decisório, análises de riscos e de consequências, que podem gerar atrasos desnecessários.",
      "É possível modificar a estrutura de uma organização por meio de um processo de tomada de decisão, tenha ele o objetivo de evitar problemas ou de solucioná-los.",
      "Em um processo de tomada de decisão, as decisões centralizadas podem ser realizadas tanto pela hierarquia superior quanto pela inferior."
    ]
  ],
  "Q-REAL-ADM-07-SEFA-PR-2026-013": [
    "C",
    "ADM-07-001",
    "DEFINITIVO",
    [
      "A gestão de pessoas assume papel estratégico nas organizações contemporâneas ao contribuir para a construção de capacidades organizacionais, embora as ações de gestão de pessoas não estejam diretamente vinculadas aos resultados e ao desempenho institucional.",
      "Os objetivos da gestão de pessoas concentram-se na maximização do desempenho organizacional, cabendo às políticas de desenvolvimento humano papel instrumental e operacional, a fim de fornecer suporte imediato às estratégias empresariais.",
      "O equilíbrio organizacional pressupõe que tanto a organização quanto os indivíduos dela integrantes percebam vantagens na relação estabelecida, havendo instabilidade quando as contribuições exigidas das pessoas superam, de forma persistente, os incentivos que lhes são oferecidos.",
      "A gestão de pessoas contemporânea caracteriza-se pela adoção de práticas integradas e sistematizadas, as quais, ao promoverem coerência interna, tendem a reduzir a necessidade de adaptações contextuais nas políticas relativas às pessoas.",
      "Entre os desafios da gestão de pessoas contemporânea, está o alinhamento das práticas de gestão de pessoas às estratégias organizacionais, processo que, uma vez alcançado, tende a neutralizar as tensões entre interesses organizacionais e individuais, ao converter objetivos institucionais em metas compartilhadas."
    ]
  ],
  "Q-REAL-ADM-07-SEFA-PR-2026-014": [
    "A",
    "ADM-07-001",
    "DEFINITIVO",
    [
      "A gestão de pessoas contemporânea incorpora a lógica estratégica ao processo decisório organizacional, atuando na formulação e implementação da estratégia da organização, e não apenas se restringindo à função de suporte operacional às áreas finalísticas.",
      "A gestão de pessoas contemporânea caracteriza-se pela adoção de sistemas de práticas, nos quais aspectos relativos a recrutamento, desenvolvimento, desempenho e carreira são tratados de forma independente, com abordagens fragmentadas e isoladas.",
      "O caráter estratégico da gestão de pessoas manifesta-se quando suas práticas passam a orientar principalmente decisões organizacionais relacionadas ao desempenho dos colaboradores, à alocação de pessoas e à definição de prioridades de capacitação, sem prejuízo de sua função operacional.",
      "Os objetivos da gestão de pessoas contemporânea incluem a construção de capacidades organizacionais sustentáveis, o que implica desenvolver competências coletivas, ainda que isso reduza a autonomia decisória dos gestores de linha.",
      "Entre os desafios da gestão de pessoas na contemporaneidade, está a necessidade de equilibrar demandas por inovação e flexibilidade com estruturas organizacionais, incentivando-se o controle normativo e a hierarquia das posições decisórias."
    ]
  ],
  "Q-REAL-ADM-07-SEFA-PR-2026-015": [
    "A",
    "ADM-07-002",
    "DEFINITIVO",
    [
      "O processo de seleção no setor público, embora deva observar critérios objetivos e impessoais, pode incorporar técnicas diversas — como entrevistas estruturadas, testes situacionais e análise de dados —, desde que tais técnicas sejam utilizadas de forma ética, complementar e coerente com o perfil do cargo.",
      "No setor público, o recrutamento de pessoas tem como objetivo principal o preenchimento de vagas existentes, ficando reservada aos processos de seleção e desempenho a preocupação com o alinhamento entre perfis profissionais, competências organizacionais e estratégias institucionais.",
      "O uso de dados e análises de perfil no recrutamento e na seleção permite maior compatibilidade entre candidatos e cargos, além de substituir o julgamento humano nas decisões de seleção, reduzindo a necessidade de avaliações qualitativas.",
      "No setor público, o recrutamento interno apresenta como vantagens a valorização do corpo funcional, a preservação do conhecimento institucional, o aumento da diversidade de perfis e a incorporação de novas competências.",
      "A utilização de serviços de headhunting no setor público é incompatível com os princípios da impessoalidade e da isonomia, uma vez que tais serviços se baseiam na busca direcionada de profissionais previamente identificados."
    ]
  ],
  "Q-REAL-ADM-07-SEFA-PR-2026-016": [
    "B",
    "ADM-07-002",
    "DEFINITIVO",
    [
      "A definição dos tipos de recrutamento a serem adotados pelo referido órgão federal deve observar, além dos requisitos legais e orçamentários, a análise do cargo e das competências necessárias, embora esse tipo de análise não tenha impacto direto sobre a escolha das estratégias de atração de candidatos.",
      "O órgão mencionado deve fazer a análise e a descrição de cargos antes do recrutamento, pois elas permitem identificar requisitos, responsabilidades e competências, sendo condição para a definição adequada das fontes e estratégias de recrutamento.",
      "Nos órgãos públicos, a análise e a descrição de cargos cumprem função predominantemente normativa, servindo de referência formal para provimento e remuneração, e sua utilização como instrumento de gestão para orientar estratégias de recrutamento é limitada pelas estruturas legais e regimentais.",
      "Caso identifique, na análise de cargos, requisitos técnicos não disponíveis internamente, o órgão deve realizar um recrutamento externo, pois esta é a alternativa mais adequada, visto que a capacitação interna, nesses casos, é uma solução residual e menos eficiente para atender às necessidades organizacionais.",
      "A descrição de cargos, ao estabelecer requisitos, atribuições e responsabilidades de forma precisa, tende a restringir a flexibilidade organizacional em contextos de mudança, razão pela qual sua utilização deve ser voltada a processos de recrutamento voltados a ambientes estáticos."
    ]
  ],
  "Q-REAL-ADM-07-SEFA-PR-2026-017": [
    "E",
    "ADM-07-002",
    "DEFINITIVO",
    [
      "O órgão pode optar por realizar testes psicológicos e de personalidade, cujo uso é permitido em processos seletivos e que permitirão prever, com elevado grau de precisão, o desempenho do candidato no cargo, sendo suficientes para fundamentar decisões de seleção pelo órgão público.",
      "As entrevistas estruturadas, ao utilizarem roteiros padronizados e critérios objetivos de avaliação, eliminam vieses subjetivos do avaliador, o que as torna suficientes para fundamentar decisões de seleção no setor público.",
      "Caso o órgão citado opte pela utilização combinada de diferentes técnicas de seleção, ele garantirá maior qualidade às decisões, independentemente do contexto organizacional, desde que os instrumentos empregados sejam tecnicamente válidos e aplicados de forma padronizada.",
      "As entrevistas não estruturadas, que podem ser conduzidas pelo órgão público em questão, são consideradas técnicas superiores de seleção, pois permitem maior espontaneidade na interação com o candidato, aumentando a validade preditiva do processo seletivo, especialmente quando conduzidas por gestores experientes.",
      "As técnicas de seleção baseadas em provas práticas e testes situacionais apresentam elevada validade preditiva, pois simulam demandas reais do cargo, permitindo avaliar competências técnicas e comportamentais de forma mais próxima ao contexto de trabalho."
    ]
  ],
  "Q-REAL-ADM-07-SEFA-PR-2026-018": [
    "C",
    "ADM-07-003",
    "DEFINITIVO",
    [
      "A integração entre capacitação, avaliação de desempenho, gestão por competências e diretrizes de carreira é condição necessária e suficiente para que o órgão desenvolva capacidades organizacionais compatíveis com suas novas atribuições.",
      "A implementação da gestão por competências no órgão mencionado demanda a revisão articulada dos sistemas de capacitação, avaliação de desempenho e gestão de carreiras, mas não produz efeitos sobre critérios de progressão funcional, os quais permanecem integralmente determinados por normas legais e estruturais.",
      "A adoção do princípio do lifelong learning contribui para o desenvolvimento contínuo das competências necessárias à ampliação das atribuições do órgão, desde que a aprendizagem seja concebida como processo permanente, integrado à estratégia institucional e às trajetórias profissionais dos servidores.",
      "A política de capacitação do órgão deve ser estruturada prioritariamente a partir da análise dos processos organizacionais e das competências estratégicas requeridas, não sendo metodologicamente adequada a definição das ações formativas com base nos resultados individuais das avaliações de desempenho.",
      "A adoção de métricas coletivas na gestão de desempenho implica a substituição das avaliações individuais, uma vez que a ênfase em resultados de equipe e resultados organizacionais torna-se incompatível com a responsabilização individual dos servidores."
    ]
  ],
  "Q-REAL-ADM-07-SEFA-PR-2026-019": [
    "C",
    "ADM-07-004",
    "DEFINITIVO",
    [
      "Nos sistemas contemporâneos de desenvolvimento de carreiras, a aprendizagem informal no ambiente de trabalho constitui dimensão relevante do desenvolvimento profissional, embora sua contribuição não possa ser incorporada aos instrumentos formais de avaliação de desempenho.",
      "Nos modelos de gestão por competências adotados no setor público, o mapeamento de competências individuais é suficiente para orientar decisões de desenvolvimento de pessoal e gestão de carreiras, ficando a explicitação das competências organizacionais vinculada somente à gestão do desempenho.",
      "A incorporação de avaliações formativas aos sistemas de gestão de desempenho empregados no setor público permite orientar o desenvolvimento contínuo dos servidores, sem que isso implique abandono das funções administrativas e decisórias da avaliação.",
      "A gestão de carreiras no setor público, quando orientada exclusivamente por critérios de competências, elimina assimetrias históricas e tende a neutralizar desigualdades estruturais presentes nas trajetórias profissionais nesse setor.",
      "A utilização de sistemas de gestão de desempenho baseados exclusivamente em indicadores quantitativos tende a reduzir ambiguidades avaliativas presentes nas dimensões qualitativas e contextuais do trabalho no setor público."
    ]
  ],
  "Q-REAL-ADM-09-SEFA-PR-2026-020": [
    "A",
    "ADM-09-002",
    "DEFINITIVO",
    [
      "A aplicação dos fundamentos da gestão da qualidade e dos modelos de excelência gerencial no setor público pressupõe abordagem sistêmica, na qual liderança, pessoas, processos e resultados devem ser tratados de forma integrada, sendo a melhoria da qualidade entendida como um processo contínuo de aprendizado organizacional.",
      "As ferramentas da qualidade, como fluxogramas, diagramas de causa e efeito e cartas de controle, são instrumentos voltados à indústria manufatureira e, assim, apresentam aplicação limitada em organizações públicas prestadoras de serviços.",
      "Independentemente da maturidade organizacional, da cultura institucional e da capacidade de liderança, a adoção de modelos de excelência gerencial no setor público garante a melhoria sustentada da qualidade dos serviços.",
      "Nos modelos clássicos de gestão da qualidade, a ênfase na padronização dos processos e na conformidade com especificações reduz a necessidade de envolvimento das pessoas, uma vez que a qualidade passa a ser assegurada primordialmente por controles formais e procedimentos normativos.",
      "O modelo de excelência gerencial adotado no setor público brasileiro enfatiza resultados institucionais, mas trata liderança, pessoas e processos como elementos acessórios, uma vez que o foco principal do modelo reside na mensuração de desempenho organizacional."
    ]
  ],
  "Q-REAL-ADM-06-SEFA-PR-2026-021": [
    "C",
    "ADM-06-002",
    "DEFINITIVO",
    [
      "A utilização do modelo de excelência gerencial e do ciclo PDCA em processos operacionais tende a gerar custos administrativos superiores aos benefícios obtidos.",
      "O diagrama de Pareto, ao hierarquizar causas com base na frequência de ocorrência, permite definir prioridades de melhoria de forma objetiva e suficiente, sendo desnecessária sua complementação por análises qualitativas, sobretudo no contexto do setor público.",
      "A utilização de cartas de controle em organizações públicas prestadoras de serviços é metodologicamente adequada quando o processo apresenta variabilidade mensurável ao longo do tempo; contudo, a interpretação dessas cartas exige a distinção entre causas comuns de variação e causas especiais, sob pena de se promoverem ajustes que aumentem a instabilidade do processo.",
      "O diagrama de causa e efeito, também denominado diagrama de Ishikawa, ao estruturar de forma sistemática as possíveis causas de um problema em categorias analíticas, permite orientar decisões de melhoria mesmo na ausência de evidências empíricas consolidadas, sendo especialmente útil em contextos organizacionais nos quais a coleta de dados é limitada ou onerosa.",
      "A aplicação da análise dos modos e efeitos de falha (FMEA) em organizações públicas é inadequada, pois essa ferramenta pressupõe processos altamente padronizados e orientados à produção industrial, sendo incompatível com a variabilidade típica dos serviços públicos."
    ]
  ],
  "Q-REAL-ADM-11-SEFA-PR-2026-024": [
    "A",
    "ADM-11-003",
    "DEFINITIVO",
    [
      "A abordagem por processos compreende a organização como um conjunto integrado de fluxos ponta a ponta que entrega valor ao cidadão ou ao usuário, razão pela qual o BPM enfatiza a coordenação interfuncional e a gestão orientada a resultados, e não apenas a otimização isolada de unidades organizacionais.",
      "No BPM, os designados como donos de processos substituem a autoridade das chefias funcionais, pois a gestão orientada a processos pressupõe a superação das estruturas hierárquicas tradicionais e a transferência integral do poder decisório para os responsáveis pelos processos ponta a ponta.",
      "A adoção do BPM implica reorganização do organograma institucional para refletir a estrutura dos processos, uma vez que a gestão orientada a processos exige correspondência direta entre processos organizacionais e unidades formais da estrutura administrativa.",
      "No contexto do BPM, o mapeamento de processos e a modelagem de processos são atividades conceitualmente equivalentes, diferenciando-se apenas pelo nível de detalhamento gráfico adotado.",
      "Na hierarquia de processos adotada pelo BPM, os procedimentos operacionais constituem o nível mais elevado de agregação e, uma vez que detalham normas e rotinas essenciais para a entrega de valor ao cidadão, ficam acima dos macroprocessos."
    ]
  ],
  "Q-REAL-DA-16-SEFA-PR-2026-033": [
    "C",
    "DA-16-002",
    "DEFINITIVO",
    [
      "A administração direta possui personalidade jurídica própria, distinta do ente federativo.",
      "As fundações públicas integram a administração direta quando exercem atividades típicas de Estado.",
      "As autarquias e fundações públicas integram a administração indireta, ainda que submetidas a regime jurídico híbrido.",
      "As sociedades de economia mista e as empresas públicas integram a administração direta quando controladas integralmente pelo Estado.",
      "A administração indireta é composta exclusivamente por entidades dotadas de personalidade jurídica de direito privado."
    ]
  ],
  "Q-REAL-DA-19-SEFA-PR-2026-034": [
    "C",
    "DA-19-002",
    "DEFINITIVO",
    [
      "atos vinculados não admitem controle judicial.",
      "atos discricionários estão imunes ao controle de legalidade.",
      "o desvio de finalidade configura vício no elemento finalidade e enseja invalidação do ato.",
      "o vício de competência sempre gera nulidade absoluta do ato administrativo.",
      "a ausência de motivação invalida qualquer ato administrativo, independentemente de sua natureza."
    ]
  ],
  "Q-REAL-DA-25-SEFA-PR-2026-035": [
    "B",
    "DA-25-001",
    "DEFINITIVO",
    [
      "a motivação apenas nos atos sancionatórios.",
      "a consideração das consequências práticas da decisão administrativa.",
      "a cobrança de custas processuais como regra.",
      "exclusivamente os princípios expressos na Constituição Federal de 1988.",
      "a renúncia parcial de competências quando conveniente."
    ]
  ],
  "Q-REAL-DA-15-SEFA-PR-2026-036": [
    "D",
    "DA-15-006",
    "DEFINITIVO",
    [
      "a administração pública não pode editar súmulas administrativas.",
      "o agente público responde por decisões técnicas.",
      "atos ilegais não podem ser convalidados em nenhuma hipótese.",
      "a revisão de atos já concluídos deve ser baseada em orientações vigentes à época da prática desses atos.",
      "mudanças de orientação autorizam invalidação retroativa de atos."
    ]
  ],
  "Q-REAL-DA-25-SEFA-PR-2026-037": [
    "E",
    "DA-25-003",
    "DEFINITIVO",
    [
      "qualquer ato decisório.",
      "os atos de competência de autoridade superior.",
      "os atos de mera execução.",
      "os atos de gestão.",
      "a edição de atos normativos."
    ]
  ],
  "Q-REAL-DA-21-SEFA-PR-2026-044": [
    "C",
    "DA-21-002",
    "DEFINITIVO",
    [
      "Na modalidade concurso, o edital indica a qualificação exigida dos participantes, mas não as diretrizes de apresentação do trabalho.",
      "Leilão é a modalidade de licitação realizada exclusivamente por um leiloeiro oficial, de acordo com procedimentos predefinidos.",
      "A modalidade diálogo competitivo é utilizada nos casos em que a administração pública vise contratar objeto que envolva inovação tecnológica ou técnica.",
      "A modalidade concorrência será adotada sempre que o objeto apresentar padrões de qualidade objetivamente definidos pelo edital.",
      "A modalidade pregão aplica-se à contratação de serviços técnicos especializados, primariamente de natureza intelectual."
    ]
  ],
  "Q-REAL-DA-24-UFCA-2026-011": [
    "B",
    "DA-24-003",
    "NÃO INFORMADO",
    [
      "A improbidade administrativa admite responsabilidade objetiva.",
      "O dolo é requisito essencial para configuração do ato de improbidade.",
      "A culpa em qualquer de suas modalidades é suficiente para caracterizar improbidade pela qual responderá o servidor.",
      "Só responderão por improbidade, nos termos da Lei nº 8.429/1992, alterada pela Lei nº 14.230, os servidores públicos efetivos."
    ]
  ],
  "Q-REAL-ADM-12-UFCA-2026-013": [
    "D",
    "ADM-12-001",
    "NÃO INFORMADO",
    [
      "Os ganhos sociais oriundos da medida de desburocratização.",
      "A redução do tempo de espera no atendimento dos serviços públicos.",
      "A adoção de soluções tecnológicas ou organizacionais que possam ser replicadas em outras esferas da administração pública.",
      "A identificação, nas respectivas áreas, de dispositivos legais ou regulamentares que prevejam exigências descabidas ou exageradas ou procedimentos desnecessários ou redundantes."
    ]
  ],
  "Q-REAL-DA-17-UFCA-2026-014": [
    "B",
    "DA-17-003",
    "NÃO INFORMADO",
    [
      "O servidor estável somente perderá o cargo por sentença judicial transitada em julgado.",
      "São requisitos básicos para investidura em cargo público a nacionalidade brasileira; o gozo dos direitos políticos; a quitação com as obrigações militares e eleitorais; o nível de escolaridade exigido para o exercício do cargo; a idade mínima de dezoito anos; aptidão física e mental, além de outros requisitos estabelecidos em lei que as atribuições do cargo possam justificar a exigência.",
      "São formas de provimento de cargo público: a nomeação; a promoção; a ascensão; a readaptação; a reversão; o aproveitamento; a reintegração; e a recondução.",
      "O Exercício é o efetivo desempenho das atribuições do cargo, sendo o prazo para o servidor entrar em exercício de 30 (trinta) dias, contados da data da posse. Será exonerado o servidor empossado que não entrar em exercício neste prazo previsto."
    ]
  ],
  "Q-REAL-DA-15-UFCA-2026-015": [
    "A",
    "DA-15-003",
    "NÃO INFORMADO",
    [
      "O acesso à informação independe de motivação do requerente.",
      "Informação pessoal é aquela relacionada ao servidor público identificado ou identificável.",
      "Cabe aos órgãos e entidades públicas e privadas, observadas as normas e procedimentos específicos aplicáveis, assegurar a gestão transparente da informação, propiciando amplo acesso a ela e sua divulgação.",
      "Autenticidade é a qualidade da informação coletada na fonte, com o máximo de detalhamento possível, sem modificações."
    ]
  ],
  "Q-REAL-DA-21-UFCA-2026-018": [
    "C",
    "DA-21-001",
    "NÃO INFORMADO",
    [
      "Para os fins da Lei 14.133/2021 considera-se projeto executivo o conjunto de elementos necessários e suficientes à execução completa da obra, com o detalhamento das soluções previstas no projeto básico, a identificação de serviços, de materiais e de equipamentos a serem incorporados à obra, bem como suas especificações técnicas, de acordo com as normas técnicas pertinentes.",
      "Na aplicação da Lei 14.133/2021, serão observados os princípios da legalidade, da impessoalidade, da moralidade, da publicidade, da eficiência, do interesse público, da probidade administrativa, da igualdade, do planejamento, da transparência, da eficácia, da segregação de funções, da motivação, da vinculação ao edital, do julgamento objetivo, da segurança jurídica, da razoabilidade, da competitividade, da proporcionalidade, da celeridade, da economicidade e do desenvolvimento nacional sustentável.",
      "Para os fins da Lei 14.133/2021, considera-se empreitada por preço unitário a contratação de empreendimento em sua integralidade, compreendida a totalidade das etapas de obras, serviços e instalações necessárias, sob inteira responsabilidade do contratado até sua entrega ao contratante em condições de entrada em operação, com características adequadas às finalidades para as quais foi contratado e atendidos os requisitos técnicos e legais para sua utilização com segurança estrutural e operacional.",
      "Considera-se diálogo competitivo para os fins da Lei 14.133/2021 a modalidade de licitação para contratação de obras, serviços e compras em que a Administração Pública realiza diálogos com licitantes previamente selecionados mediante critérios objetivos, com o intuito de desenvolver uma ou mais alternativas capazes de atender às suas necessidades, devendo os licitantes apresentar proposta final após o encerramento dos diálogos."
    ]
  ],
  "Q-REAL-ADM-05-UFCA-2026-021": [
    "B",
    "ADM-05-001",
    "NÃO INFORMADO",
    [
      "O modelo dos dois fatores, que distingue fatores higiênicos de fatores motivacionais como determinantes independentes do desempenho.",
      "O modelo da teoria de campo, que concebe o comportamento como função da pessoa e do ambiente, inseridos em um campo dinâmico de forças interdependentes.",
      "O modelo da expectativa, que sustenta que o comportamento é função da valência atribuída às recompensas e da probabilidade percebida de alcançá-las.",
      "O modelo da hierarquia das necessidades, que organiza o comportamento humano segundo níveis progressivos e cumulativos de satisfação."
    ]
  ],
  "Q-REAL-DA-15-UFCA-2026-022": [
    "A",
    "DA-15-002",
    "NÃO INFORMADO",
    [
      "Princípio da impessoalidade.",
      "Princípio da moralidade.",
      "Princípio da legalidade.",
      "Princípio da eficiência."
    ]
  ],
  "Q-REAL-DA-19-UFCA-2026-024": [
    "D",
    "DA-19-001",
    "NÃO INFORMADO",
    [
      "Estão restritos ao poder Executivo.",
      "Consistem na concretização do trabalho ou atividade técnica do agente público.",
      "São atos que envolvem apenas execução, como atos de mera execução de atividades administrativas.",
      "São aqueles que a administração pública ou quem a represente edita no exercício de sua atividade estatal e desempenhando uma posição de autoridade."
    ]
  ],
  "Q-REAL-ADM-05-UFCA-2026-025": [
    "A",
    "ADM-05-004",
    "NÃO INFORMADO",
    [
      "A liderança é produto da interação entre variáveis pessoais e contextuais, podendo ser expressa como função do líder, dos seguidores e da situação.",
      "A liderança eficaz depende fundamentalmente de traços relativamente estáveis da personalidade do líder, cabendo à situação apenas revelar tais predisposições.",
      "A liderança é determinada prioritariamente pelas pressões ambientais, sendo os atributos individuais do líder elementos secundários no processo de influência.",
      "A liderança consiste na adoção de um estilo predominante, autocrático, democrático ou liberal, independentemente da natureza da tarefa ou das características do grupo."
    ]
  ],
  "Q-REAL-ADM-05-UFCA-2026-026": [
    "D",
    "ADM-05-003",
    "NÃO INFORMADO",
    [
      "No estilo democrático, verificou-se produção quantitativa inferior à autocrática, compensada por maior integração grupal e clima de satisfação.",
      "No estilo autocrático, houve formação espontânea de grupos de amizade e comunicações francas entre líder e subordinados, apesar da centralização das decisões.",
      "No estilo autocrático, embora a produção quantitativa tenha sido elevada, o trabalho mantinha-se estável mesmo na ausência do líder, ainda que houvesse clima emocional tenso.",
      "No estilo liberal, observou-se intensa atividade grupal, porém com produção medíocre, oscilações no desenvolvimento das tarefas, discussões pessoais não relacionadas ao trabalho e forte individualismo agressivo."
    ]
  ],
  "Q-REAL-ADM-04-UFCA-2026-027": [
    "B",
    "ADM-04-001",
    "NÃO INFORMADO",
    [
      "A organização informal é resultante da estrutura formal e restringe-se às interações ocorridas no espaço físico e no horário definidos pela empresa, mantendo subordinação direta à hierarquia funcional.",
      "A organização informal surge da necessidade de convivência social, forma- se por adesões espontâneas, pode reunir membros de diferentes níveis hierárquicos e estabelece padrões próprios de reconhecimento e status grupal.",
      "A organização informal mantém-se estável e independente das alterações na organização formal, visto que sua dinâmica não sofre influência das mudanças estruturais.",
      "A organização informal caracteriza-se por padrões de desempenho necessariamente inferiores aos definidos pela administração, pois decorre de vínculos afetivos e não de critérios organizacionais."
    ]
  ],
  "Q-REAL-ADM-04-UFCA-2026-028": [
    "C",
    "ADM-04-005",
    "NÃO INFORMADO",
    [
      "Departamentalização funcional, cuja principal limitação consiste no enfraquecimento da coordenação global e na ênfase excessiva na especialização técnica.",
      "Departamentalização por produtos, cuja limitação central é a duplicação de especialidades e o alto custo operacional decorrente da autonomia das unidades.",
      "Departamentalização por projetos, cuja limitação reside na descontinuidade estrutural e na imprevisibilidade quanto à utilização futura dos especialistas.",
      "Departamentalização geográfica, cuja limitação fundamental é a perda de padronização e uniformidade nas decisões entre regiões."
    ]
  ],
  "Q-REAL-DA-16-UFCA-2026-029": [
    "B",
    "DA-16-006",
    "NÃO INFORMADO",
    [
      "Inclui os serviços desempenhados pela estrutura administrativa do chefe do executivo e dos ministérios ou secretarias.",
      "Compreende as entidades que possuem personalidade própria, patrimônio próprio e devem estar vinculadas à administração direta.",
      "Os órgãos da administração indireta possuem como característica a ausência de personalidade jurídica própria, pois todos compõem o poder executivo.",
      "É composta por órgãos responsáveis pelo atendimento das necessidades básicas da população, como saúde, educação, lazer, assistência social, transportes, segurança pública, entre outras."
    ]
  ],
  "Q-REAL-ADM-03-UFCA-2026-030": [
    "A",
    "ADM-03-001",
    "NÃO INFORMADO",
    [
      "Apenas I, II e III estão corretas.",
      "Apenas I e IV estão corretas.",
      "Apenas II, III e IV estão corretas.",
      "Todas as afirmativas estão corretas."
    ]
  ],
  "Q-REAL-ADM-08-UFCA-2026-031": [
    "B",
    "ADM-08-001",
    "NÃO INFORMADO",
    [
      "A comunicação organizacional eficiente caracteriza-se pela transmissão clara de ordens e padrões de trabalho aos subordinados, sendo suficiente para assegurar desempenho adequado, independentemente de retorno informacional.",
      "A comunicação constitui processo que favorece entendimento comum entre superiores e subordinados acerca de responsabilidades e padrões de desempenho, permitindo acompanhamento do trabalho e melhor utilização das capacidades individuais.",
      "A comunicação organizacional fundamenta- se prioritariamente em indicadores objetivos de desempenho, sendo secundária sua função de promover integração social.",
      "A comunicação tem como finalidade principal reforçar a autoridade formal, garantindo que os padrões definidos pela administração prevaleçam sobre as percepções grupais."
    ]
  ],
  "Q-REAL-ADM-05-UFCA-2026-032": [
    "C",
    "ADM-05-006",
    "NÃO INFORMADO",
    [
      "O modelo descrito combina fundamentos das Teorias X e Y, pois admite controle formal, mas preserva a criatividade como traço disseminado entre os trabalhadores.",
      "O modelo descrito fundamenta-se predominantemente na Teoria Y, ainda que utilize mecanismos de controle como instrumentos técnicos de coordenação.",
      "O modelo descrito está alinhado à Teoria X, por pressupor aversão ao trabalho, necessidade de controle externo e baixa propensão à responsabilidade.",
      "O modelo descrito transcende as formulações clássicas, pois incorpora elementos estruturais contemporâneos que superam a dicotomia X–Y."
    ]
  ],
  "Q-REAL-ADM-05-UFCA-2026-034": [
    "A",
    "ADM-05-003",
    "NÃO INFORMADO",
    [
      "Liderança liberal.",
      "Liderança situacional.",
      "Liderança autocrática.",
      "Liderança democrática."
    ]
  ],
  "Q-REAL-DA-21-UFCA-2026-035": [
    "D",
    "DA-21-005",
    "NÃO INFORMADO",
    [
      "Licitação e convênio possuem natureza jurídica idêntica, distinguindo-se apenas quanto à obrigatoriedade de cláusulas exorbitantes.",
      "A licitação constitui instrumento contratual utilizado para formalizar ajustes entre a Administração e particulares, sendo dispensável quando houver interesse convergente entre as partes.",
      "O contrato administrativo corresponde ao procedimento prévio destinado à escolha da proposta mais vantajosa, devendo observar os princípios da legalidade e do julgamento objetivo.",
      "O convênio caracteriza-se como ajuste celebrado entre entes públicos ou entre estes e entidades privadas sem fins lucrativos, com vistas à consecução de objetivos de interesse comum, sem contraposição de interesses."
    ]
  ],
  "Q-REAL-DA-17-UFCA-2026-036": [
    "B",
    "DA-17-004",
    "NÃO INFORMADO",
    [
      "É vedado ao servidor público ser conivente com erro ou infração a qualquer norma do código de ética, exceto quando imbuído do espírito de solidariedade.",
      "A instituição da comissão de ética é obrigatória em todos os órgãos ou entidades da administração pública federal direta, indireta, autárquica ou fundacional, ou em qualquer órgão ou entidade que exerça atribuições delegadas pelo poder público.",
      "Para fins de apuração do comprometimento ético, entende-se por servidor público todo aquele que, por força da lei, contrato ou de qualquer ato jurídico, preste serviços de natureza apenas permanente e ligado diretamente a qualquer órgão do poder estatal.",
      "A função pública deve ser tida como exercício profissional e, portanto, não se integra na vida particular de cada servidor público. Assim, os fatos e os atos verificados na conduta do dia a dia em sua vida privada não poderão acrescer ou diminuir seu bom conceito na vida funcional."
    ]
  ],
  "Q-REAL-ADM-09-UFCA-2026-037": [
    "A",
    "ADM-09-005",
    "NÃO INFORMADO",
    [
      "Tempo total desde o início do atendimento até a conclusão do processo.",
      "Velocidade com que as questões são resolvidas e indicadas para o cliente.",
      "Tamanho da fila de espera, seja no ambiente físico ou virtual de atendimento.",
      "Número de vezes que o consumidor teve de entrar em contato com o serviço até obter a solução final."
    ]
  ],
  "Q-REAL-ADM-11-UFCA-2026-038": [
    "A",
    "ADM-11-001",
    "NÃO INFORMADO",
    [
      "É o conjunto estruturado de atividades sequenciais que apresentam relação lógica entre si, com a finalidade de atender e, preferencialmente, suplantar as necessidades e expectativas dos clientes internos e externos da empresa.",
      "É o conjunto de conhecimentos que são utilizados para melhor operacionalizar as atividades da empresa, para que seus objetivos possam ser alcançados.",
      "É a capacidade de um produto ou serviço de satisfazer – ou suplantar – as necessidades, exigências e expectativas dos clientes externos e internos da empresa.",
      "É o aumento do valor final de um negócio, produto ou serviço, resultante de uma mudança evolutiva de uma tecnologia, a qual contribui para a alavancagem do valor global da empresa."
    ]
  ],
  "Q-REAL-ADM-11-UFCA-2026-039": [
    "C",
    "ADM-11-002",
    "NÃO INFORMADO",
    [
      "Atendimento aos clientes.",
      "Geração e processamento de pedidos.",
      "Administração financeira e contabilidade.",
      "Desenvolvimento de produtos e serviços."
    ]
  ],
  "Q-REAL-DA-21-UFCA-2026-044": [
    "A",
    "DA-21-001",
    "NÃO INFORMADO",
    [
      "Inclusão de critérios ambientais e sociais nas licitações e contratos.",
      "Promoção de campanhas educativas nas escolas públicas.",
      "Promoção da industrialização inclusiva e sustentável.",
      "Liberação de recursos para projetos ambientais."
    ]
  ],
  "Q-REAL-ADM-01-UNIFESP-2026-031": [
    "A",
    "ADM-01-001",
    "NÃO INFORMADO",
    [
      "interação com o ambiente externo.",
      "racionalidade legal.",
      "impessoalidade.",
      "organização racional do trabalho.",
      "profissionalização."
    ]
  ],
  "Q-REAL-DA-17-UNIFESP-2026-032": [
    "B",
    "DA-17-004",
    "NÃO INFORMADO",
    [
      "comunicar aos superiores hierárquicos, sempre quando lhe convier, todo e qualquer ato ou fato contrário ao interesse público, exigindo as providências cabíveis.",
      "respeitar a hierarquia funcional, porém sem nenhum temor de representar contra qualquer comprometimento indevido da estrutura em que se funda o poder estatal.",
      "retardar a prestação de contas, que se insere na gestão dos bens, direitos e serviços da coletividade, na hipótese de os superiores hierárquicos agirem de forma aética.",
      "priorizar, de acordo com as normas do serviço e as instruções superiores, as tarefas do cargo ou função, deixando a organização e a manutenção da boa ordem sob responsabilidade da equipe de limpeza.",
      "sucumbir às pressões de superiores hierárquicos, de contratantes, interessados e outros que visem obter quaisquer favores ou benesses, não deixando de denunciá-los."
    ]
  ],
  "Q-REAL-ADM-03-UNIFESP-2026-033": [
    "E",
    "ADM-03-001",
    "NÃO INFORMADO",
    [
      "ao foco na organização como um todo.",
      "aos objetivos gerais e planos genéricos.",
      "à orientação de médio prazo.",
      "ao escopo departamental, ou seja, a priorização das unidades da organização.",
      "à definição de procedimentos e processos específicos."
    ]
  ],
  "Q-REAL-ADM-04-UNIFESP-2026-034": [
    "D",
    "ADM-04-005",
    "NÃO INFORMADO",
    [
      "divisional.",
      "circular.",
      "linear.",
      "funcional.",
      "matricial."
    ]
  ],
  "Q-REAL-ADM-07-UNIFESP-2026-035": [
    "C",
    "ADM-07-005",
    "NÃO INFORMADO",
    [
      "Matriz Nine Box.",
      "Avaliação 180°.",
      "Employee Net Promoter Score (eNPS).",
      "Feedback contínuo.",
      "Avaliação de Desempenho."
    ]
  ],
  "Q-REAL-ADM-07-UNIFESP-2026-036": [
    "C",
    "ADM-07-003",
    "NÃO INFORMADO",
    [
      "enlargement.",
      "empowerment.",
      "rotation.",
      "enrichment.",
      "simplification."
    ]
  ],
  "Q-REAL-ADM-02-UNIFESP-2026-037": [
    "B",
    "ADM-02-004",
    "NÃO INFORMADO",
    [
      "controle.",
      "direção.",
      "planejamento.",
      "organização.",
      "coordenação."
    ]
  ],
  "Q-REAL-ADM-05-UNIFESP-2026-038": [
    "D",
    "ADM-05-006",
    "NÃO INFORMADO",
    [
      "da Hierarquia das Necessidades, de Maslow.",
      "ERC, de Alderfer.",
      "X e Y, de McGregor.",
      "da Equidade, de Adams.",
      "das Necessidades Adquiridas, de McClelland."
    ]
  ],
  "Q-REAL-ADM-05-UNIFESP-2026-039": [
    "E",
    "ADM-05-004",
    "NÃO INFORMADO",
    [
      "democrática.",
      "situacional.",
      "laissez-faire.",
      "transacional.",
      "transformacional."
    ]
  ],
  "Q-REAL-ADM-09-UNIFESP-2026-040": [
    "A",
    "ADM-09-004",
    "NÃO INFORMADO",
    [
      "Diagrama de Pareto.",
      "Diagrama de Ishikawa.",
      "Folha de Verificação.",
      "Gráfico de Controle.",
      "Histograma."
    ]
  ],
  "Q-REAL-ADM-11-UNIFESP-2026-041": [
    "A",
    "ADM-11-004",
    "NÃO INFORMADO",
    [
      "Diagrama de Tartaruga.",
      "Espinha de Peixe.",
      "Método DMAIC.",
      "5W2H.",
      "Matriz de Ansoff."
    ]
  ],
  "Q-REAL-ADM-09-UNIFESP-2026-042": [
    "C",
    "ADM-09-003",
    "NÃO INFORMADO",
    [
      "P e D.",
      "C e A.",
      "D e C.",
      "D e A.",
      "A e C."
    ]
  ],
  "Q-REAL-ADM-09-UNIFESP-2026-043": [
    "B",
    "ADM-09-005",
    "NÃO INFORMADO",
    [
      "A; B; C; D.",
      "C; B; A; D.",
      "D; B; A; C.",
      "D; A; B; C.",
      "C; D; B; A."
    ]
  ],
  "Q-REAL-ADM-10-UNIFESP-2026-044": [
    "B",
    "ADM-10-001",
    "NÃO INFORMADO",
    [
      "um ano.",
      "dois anos.",
      "três anos.",
      "quatro anos.",
      "cinco anos."
    ]
  ],
  "Q-REAL-DA-21-UNIFESP-2026-047": [
    "A",
    "DA-21-003",
    "NÃO INFORMADO",
    [
      "menor preço ou o de maior desconto.",
      "menor preço ou o de técnica e preço.",
      "menor preço ou o de maior retorno econômico.",
      "maior retorno econômico ou o de técnica e preço.",
      "maior retorno econômico ou o de maior desconto."
    ]
  ],
  "Q-REAL-DA-21-UNIFESP-2026-048": [
    "D",
    "DA-21-004",
    "NÃO INFORMADO",
    [
      "de serviços técnicos especializados de natureza predominantemente intelectual com profissionais ou empresas de notória especialização.",
      "que envolva valores até R$ 100 mil, no caso de serviços e compras que não sejam de engenharia ou de manutenção de veículos automotores.",
      "que mantenha todas as condições definidas em edital de licitação realizada há menos de dois anos, prorrogáveis por mais dois anos.",
      "que tenha por objeto produtos para pesquisa e desenvolvimento, com limite de valor no caso de obras e serviços de engenharia.",
      "de materiais ou equipamentos que só possam ser fornecidos por produtor, empresa ou representante comercial exclusivos."
    ]
  ],
  "Q-REAL-DA-21-UNIFESP-2026-049": [
    "C",
    "DA-21-005",
    "NÃO INFORMADO",
    [
      "5 anos.",
      "6 anos.",
      "10 anos.",
      "20 anos.",
      "30 anos."
    ]
  ],
  "Q-REAL-DA-16-UNIFESP-2026-050": [
    "D",
    "DA-16-002",
    "NÃO INFORMADO",
    [
      "se configurarem como pessoa jurídica de direito privado.",
      "exercerem atividade econômica.",
      "terem os bens passíveis de penhora.",
      "serem criadas diretamente por meio de lei.",
      "se constituírem por meio de capital público e privado."
    ]
  ],
  "Q-REAL-DA-17-UNIRIO-2026-031": [
    "C",
    "DA-17-003",
    "DEFINITIVO",
    [
      "Readaptação, com retorno ao cargo anterior.",
      "Redesignação ao cargo exercido em decorrência de invalidez temporária.",
      "Reversão, pois retornou após período de invalidez.",
      "Reintegração ao cargo antigo, já que foi reinvestido.",
      "Recondução, por ter sido recolocado na mesma posição."
    ]
  ],
  "Q-REAL-DA-25-UNIRIO-2026-032": [
    "B",
    "DA-25-005",
    "DEFINITIVO",
    [
      "A abertura da consulta pública será objeto de divulgação pelos meios oficiais, a fim de que pessoas físicas ou jurídicas possam examinar os autos, com prazo determinado de trinta dias para oferecimento de manifestação fundamentada.",
      "O comparecimento à consulta pública não confere, por si, a condição de interessado do processo, mas confere o direito de obter da Administração resposta fundamentada.",
      "Quando há o comparecimento de terceiros na consulta pública, a Administração deverá fornecer resposta individualizada a cada uma das alegações arguidas, ainda que sejam iguais entre si.",
      "A abertura de consulta pública é imprescindível em todos os processos administrativos, para o fim de assegurar que não haverá prejuízos a terceiros.",
      "Os resultados da consulta e audiência pública e de outros meios de participação de administrados deverão ser apresentados sem a indicação do procedimento adotado."
    ]
  ],
  "Q-REAL-DA-17-UNIRIO-2026-034": [
    "E",
    "DA-17-006",
    "DEFINITIVO",
    [
      "tem razão, porque não há previsão constitucional de que a participação em cursos seja um requisito para a promoção.",
      "não tem razão, porque os servidores públicos devem realizar cursos de formação todos os anos, sendo a frequência anual requisito para a promoção.",
      "tem razão, porque a exigência de participação em cursos mantidos pela União não se aplica a servidores públicos federais.",
      "tem razão, porque a promoção deve ser baseada em desempenho e peculiaridade do cargo público e não pode ter como requisito a participação de cursos.",
      "não tem razão, porque a participação nos cursos constitui um dos requisitos para a promoção na carreira."
    ]
  ],
  "Q-REAL-DA-17-UNIRIO-2026-035": [
    "A",
    "DA-17-004",
    "DEFINITIVO",
    [
      "Em caso de afastamento para estudo ou missão no exterior, a ausência não excederá a 4 (quatro) anos e finda a missão ou estudo, somente decorrido igual período, será permitida nova ausência.",
      "O servidor investido em mandado de Prefeito poderá ser mantido no cargo anteriormente exercido, sendo-lhe facultado manter as duas remunerações, desde que haja compatibilidade de horários.",
      "O servidor não poderá ser cedido para ter exercício em outro órgão ou entidade dos Poderes da União, dos Estados, ou do Distrito Federal e dos Município para exercício de cargo em comissão.",
      "O servidor investido em mandato eletivo ou classista poderá ser removido e redistribuído de ofício para localidade diversa daquela onde exerce o mandato, desde que previamente informado no prazo mínimo de 60 (sessenta) meses.",
      "Para a participação em programa de pós- graduação lato sensu, o servidor poderá afastar- se do exercício do cargo efetivo, com a respectiva remuneração, por três ou quatro anos, dependendo do curso."
    ]
  ],
  "Q-REAL-DA-15-UNIRIO-2026-037": [
    "A",
    "DA-15-003",
    "DEFINITIVO",
    [
      "Em até 20 (vinte) dias, prorrogável por mais 10 (dez) dias, mediante justificativa expressa, da qual será cientificada a requerente.",
      "Em até 5 (cinco) dias, prorrogável por prazo idêntico, mediante justificativa expressa, da qual será cientificada a requerente.",
      "Em até 30 (trinta) dias, prorrogável por mais 15 (quinze) dias, mediante justificativa expressa, da qual será cientificada a requerente.",
      "Em prazo improrrogável de 30 (trinta) dias.",
      "Não há previsão de um prazo determinado, sendo que cada órgão deverá analisar o pedido com a maior brevidade possível, observando o volume de demandas em andamento."
    ]
  ],
  "Q-REAL-DA-24-UNIRIO-2026-038": [
    "E",
    "DA-24-004",
    "DEFINITIVO",
    [
      "O Ministério Público. A representação será oral ou escrita e conterá as informações sobre o fato, os fundamentos jurídicos dos pedidos e a indicação das provas de que tenha conhecimento.",
      "A vítima e a autoridade policial. A representação será escrita e conterá a qualificação das partes, os fatos e fundamentos, a indicação das provas de que tenha conhecimento e os requerimentos de provas a produzir.",
      "Qualquer pessoa que demonstre interesse na causa, mediante comprovação. A representação será oral, reduzida a termo ou escrita e conterá a indicação da autoria, o local e a forma dos fatos, data e assinatura do representante.",
      "O superior hierárquico do autor do ato de improbidade. A representação será escrita e conterá a autoridade a quem é dirigida, os fatos e fundamentos do pedido e as provas que pretende produzir.",
      "Qualquer pessoa. A representação será escrita ou reduzida a termo e assinada, e conterá a qualificação do representante, as informações sobre o fato e sua autoria e a indicação das provas de que tenha conhecimento."
    ]
  ],
  "Q-REAL-DA-24-UNIRIO-2026-039": [
    "B",
    "DA-24-004",
    "DEFINITIVO",
    [
      "perda dos bens ou valores acrescidos ilicitamente ao patrimônio, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 (doze) anos, pagamento de multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente.",
      "pagamento de multa civil de até 24 (vinte e quatro) vezes o valor da remuneração percebida pelo agente e proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente, ainda que por intermédio de pessoa jurídica da qual seja sócio majoritário, por prazo não superior a 4 (quatro) anos.",
      "perda da função pública, suspensão dos direitos políticos até 12 (doze) anos, e pagamento de multa civil de até 20 (vinte) vezes o valor da remuneração percebida pelo agente.",
      "perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos até 10 (dez) anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente.",
      "perda ou suspensão da função pública, suspensão dos direitos políticos por prazo indeterminado, proibição de contratar com o poder público por prazo indeterminado e pagamento de multa civil de até 10 (dez) vezes o valor da remuneração percebida pelo agente."
    ]
  ],
  "Q-REAL-DA-17-UNIRIO-2026-040": [
    "D",
    "DA-17-004",
    "DEFINITIVO",
    [
      "retirar da repartição pública, sem autorização judicial, qualquer documento, livro ou bem pertencente ao patrimônio público.",
      "desviar servidor público para atendimento a interesse público ou particular.",
      "ligar o seu nome a empreendimentos de caráter econômico ou financeiro.",
      "prejudicar deliberadamente a reputação de outros servidores ou de cidadãos que deles dependam.",
      "utilizar os avanços técnicos e científicos ao seu alcance ou do seu conhecimento para atendimento do seu mister."
    ]
  ],
  "Q-REAL-ADM-01-UNIRIO-2026-046": [
    "C",
    "ADM-01-005",
    "DEFINITIVO",
    [
      "Essa orientação estabelece critérios estratégicos para definir uma concepção horizontal, possibilitando que o coordenador desenvolva um planejamento estratégico adequado às necessidades do setor.",
      "A integração das informações não ocorre no nível tático, portanto cabe apenas ao nível estratégico consolidar a concepção e a avaliação dos documentos para orientar a decisão institucional.",
      "Uniformizar o tratamento dos documentos institucionalmente, independentemente do suporte, é atribuição do coordenador, enquanto nível tático, integrando as operações e consolidando informações para subsidiar o nível estratégico.",
      "Deve ser atribuída ao nível operacional a definição dos critérios de avaliação e padronização documental, já que este é responsável pela execução direta das rotinas administrativas.",
      "A classificação e a organização documental devem ser centralizadas no nível estratégico, transferindo ao nível tático somente a execução das atividades previamente definidas."
    ]
  ],
  "Q-REAL-ADM-04-UNIRIO-2026-047": [
    "B",
    "ADM-04-006",
    "DEFINITIVO",
    [
      "Mecanicista, pois reforça a padronização rígida de tarefas, aumentando o controle sobre cada etapa do processo administrativo.",
      "Orgânica, pois é disruptiva e flexível, em que a estrutura favorece a comunicação e possibilita um olhar estratégico para o cumprimento de metas.",
      "Mecanicista, pois amplia a hierarquia e formaliza ainda mais o fluxo de atividades, garantindo previsibilidade e estabilidade operacional.",
      "Organizada, pois reduz a necessidade de cooperação entre os servidores e centraliza as decisões na chefia, facilitando o controle das rotinas.",
      "Mecânica, pois prioriza a especialização estrita das funções administrativas para evitar sobreposição de tarefas no setor."
    ]
  ],
  "Q-REAL-AP-13-UNIRIO-2026-048": [
    "B",
    "AP-13-003",
    "DEFINITIVO",
    [
      "A instituição é uma empresa, pois possui estrutura formal e precisa garantir sustentabilidade financeira por meio da venda de serviços educacionais.",
      "A instituição é uma organização pública, cuja finalidade é social, voltada ao interesse coletivo, perseguindo objetivos institucionais das resoluções de problemas públicos.",
      "A instituição é uma empresa pública, pois, embora não busque lucro, compete no mercado educacional e depende de receitas próprias para se manter.",
      "A instituição é uma organização privada sem fins lucrativos, pois toda entidade que não busca lucro é automaticamente classificada como do terceiro setor.",
      "A instituição é uma empresa estatal, caracterizada pela geração de resultados financeiros positivos e pela distribuição de excedentes ao Tesouro Nacional."
    ]
  ],
  "Q-REAL-ADM-11-UNIRIO-2026-049": [
    "C",
    "ADM-11-001",
    "DEFINITIVO",
    [
      "Teoria Comportamental, cuja limitação levou ao desenvolvimento da Teoria Sistêmica.",
      "Teoria Clássica, cuja limitação levou ao desenvolvimento da Teoria Contingencial.",
      "Organização Científica do Trabalho, cuja limitação levou ao desenvolvimento da Teoria Humanística.",
      "Teoria Estruturalista, cuja limitação levou ao desenvolvimento da Teoria Científica.",
      "Teoria Comportamental, cuja limitação levou ao desenvolvimento da Teoria Burocrática."
    ]
  ],
  "Q-REAL-ADM-03-UNIRIO-2026-050": [
    "E",
    "ADM-03-004",
    "DEFINITIVO",
    [
      "A existência de servidores experientes e bem avaliados pelos usuários constitui uma oportunidade externa que deve nortear o planejamento do setor.",
      "A limitação de infraestrutura tecnológica representa uma ameaça externa, pois decorre de políticas públicas nacionais que afetam todas as instituições igualmente.",
      "A ausência de sistemas automatizados para triagem de demandas caracteriza uma ameaça, já que depende diretamente do desempenho dos concorrentes e não da estrutura interna.",
      "O investimento realizado por outra instituição pública da região em uma plataforma digital é uma fraqueza interna do setor, pois evidencia baixa qualificação dos servidores.",
      "A reputação positiva do setor e as competências técnicas internas são forças que podem apoiar estratégias de melhoria mesmo com restrições operacionais."
    ]
  ],
  "Q-REAL-AP-14-UNIRIO-2026-052": [
    "E",
    "AP-14-004",
    "DEFINITIVO",
    [
      "Adotar a dispensa imediata, pois o modelo gerencial prioriza eficiência e permite ao gestor encerrar vínculos temporários sem observar regras formais.",
      "Manter o professor até o fim do contrato, pois o modelo patrimonialista reconhece a autoridade plena da chefia para decidir segundo sua conveniência.",
      "Submeter o caso diretamente ao reitor, pois o modelo patrimonialista exige que decisões sensíveis sejam centralizadas na autoridade máxima da instituição.",
      "Renovar automaticamente o contrato, pois o modelo burocrático impede desligamentos antes da data final, ainda que haja descumprimento de deveres funcionais.",
      "Seguir os procedimentos previstos no contrato temporário, realizando registro formal e eventual desligamento conforme regras legais e prazos estabelecidos, alinhando eficiência gerencial ao dever burocrático."
    ]
  ],
  "Q-REAL-DA-15-UNIRIO-2026-053": [
    "B",
    "DA-15-003",
    "DEFINITIVO",
    [
      "A padronização documental fortalece a impessoalidade, pois impede preferências subjetivas na escolha de formatos, mas não se relaciona diretamente ao princípio da eficiência, que depende apenas de metas operacionais definidas pela chefia.",
      "A implantação de um plano de arquivos contribui para a legalidade e a publicidade, pois organiza informações de modo verificável, garantindo acesso institucional às informações quando solicitadas.",
      "A ausência de padronização favorece a moralidade administrativa, já que permite aos setores decidirem livremente os modelos de armazenamento que considerarem mais adequados ao seu trabalho cotidiano.",
      "A organização de arquivos impacta apenas o princípio da publicidade, uma vez que os demais princípios constitucionais são aplicáveis somente aos atos decisórios e não aos procedimentos administrativos internos.",
      "A gestão arquivística, por tratar de documentos internos, não é vinculada aos princípios constitucionais, pois estes se aplicam apenas aos procedimentos de prestação de contas para órgãos externos."
    ]
  ],
  "Q-REAL-ADM-10-UNIRIO-2026-055": [
    "C",
    "ADM-10-006",
    "DEFINITIVO",
    [
      "autorizar a baixa imediata dos equipamentos danificados, pois sua inutilização justifica o encerramento do registro sem necessidade de laudo.",
      "excluir do inventário os bens não encontrados, já que a ausência física comprova perda e permite atualização direta do sistema.",
      "registrar formalmente a movimentação dos bens, solicitar vistoria técnica para os que apresentam defeitos e conduzir processo de baixa apenas após emissão de laudo que comprove irrecuperabilidade.",
      "redistribuir os equipamentos conforme necessidade interna, dispensando controle formal, pois a movimentação dentro do mesmo órgão não exige registro patrimonial.",
      "suspender o inventário e adquirir novos equipamentos, pois a divergência entre sistema e realidade impede a aplicação dos procedimentos regulares."
    ]
  ],
  "Q-REAL-ADM-07-UNIRIO-2026-056": [
    "A",
    "ADM-07-005",
    "DEFINITIVO",
    [
      "Cultura organizacional é o conjunto de valores compartilhados, produto das concepções sociais, e a cultura deficiente (falta de diálogo e reconhecimento) produz comportamentos desmotivados e conflito.",
      "A cultura é o ideológico e o ético produzidos pelas relações externas que competem à organização e, perante a estrutura organizacional, a baixa motivação da equipe gerou a cultura ruim de falta de diálogo e reconhecimento, pois foi a dimensão contextual que a produziu.",
      "Cultura é igual ao clima organizacional percebido pelos servidores no momento. A relação é que o baixo desempenho resultou no fato de a chefia impor regras rígidas, gerando a cultura de falta de participação.",
      "Cultura é o modo como a organização se diferencia das concorrentes, e a relação é que o baixo desempenho foi causado por um salário incompatível, ignorado pela chefia.",
      "Cultura é a soma das personalidades dos indivíduos, e a relação demonstra que, devido à baixa motivação, os servidores criaram suas próprias regras informais de trabalho mínimo, fortalecendo a cultura."
    ]
  ],
  "Q-REAL-ADM-07-UNIRIO-2026-057": [
    "C",
    "ADM-07-001",
    "DEFINITIVO",
    [
      "A chefia pode flexibilizar rotinas de assiduidade sem registro formal, pois a autonomia administrativa permite ajustes imediatos conforme a realidade de cada setor.",
      "Advertências verbais são suficientes para tratar condutas inadequadas, já que o setor público prioriza eficiência e evita formalidades que atrasem o trabalho.",
      "A padronização dos procedimentos de assiduidade e conduta é obrigatória, devendo seguir normas legais e registros formais de quaisquer concessões, ajustes ou medidas disciplinares.",
      "A concessão de horários especiais pode ocorrer sem processo específico, desde que a chefia avalie a necessidade funcional do servidor.",
      "A gestão de pessoas é adaptada a cada chefia, pois princípios administrativos variam conforme o perfil de liderança no serviço público."
    ]
  ],
  "Q-REAL-ADM-06-UNIRIO-2026-058": [
    "B",
    "ADM-06-002",
    "DEFINITIVO",
    [
      "Validar apenas os setores que atingiram metas numéricas, pois a mensuração quantitativa é o principal parâmetro da gestão por resultados e deve prevalecer sobre os demais critérios.",
      "Reavaliar os indicadores e metas utilizados, verificando alinhamento entre capacidade institucional, recursos disponíveis e resultados exigidos.",
      "Desconsiderar os setores que não atingiram metas, pois a gestão por resultados pressupõe responsabilização direta e imediata, independentemente de condições estruturais.",
      "Manter os indicadores originais, pois sua alteração durante o processo comprometeria a comparação entre setores, ainda que os resultados não reflitam a realidade das atividades.",
      "Cobrar desempenho uniforme de todos os setores, já que variações estruturais não devem interferir na medição dos resultados finalísticos exigidos pela administração."
    ]
  ],
  "Q-REAL-DA-21-UNIRIO-2026-060": [
    "C",
    "DA-21-001",
    "DEFINITIVO",
    [
      "Assegurar a seleção da proposta apta a gerar o resultado de contratação mais vantajoso para a Administração Pública, inclusive no que se refere ao ciclo de vida do objeto.",
      "Assegurar tratamento isonômico entre os licitantes, bem como a justa competição.",
      "Priorizar as modalidades de licitação que permitam a inversão das fases de habilitação e julgamento, como o pregão, para garantir a celeridade do certame.",
      "Evitar contratações com sobrepreço ou com preços manifestamente inexequíveis e o superfaturamento na execução dos contratos.",
      "Incentivar a inovação e o desenvolvimento nacional sustentável."
    ]
  ],
  "Q-REAL-DA-21-UNIRIO-2026-062": [
    "A",
    "DA-21-006",
    "DEFINITIVO",
    [
      "Formalizar termo aditivo, dentro dos limites legais de acréscimo quantitativo, ajustando expressamente o objeto e o valor, e registrar a atuação indevida sem cobertura contratual para apuração e correção.",
      "Manter a execução dos serviços adicionais sem aditivo, desde que a empresa aceite que o pagamento referente ao período extra seja feito como ajuste compensatório ao final do contrato.",
      "Prorrogar o prazo contratual como forma de compensação pelos serviços já prestados, sem necessidade de alterar o objeto, pois a continuidade do contrato garante cobertura jurídica suficiente.",
      "Cancelar imediatamente o contrato, em razão da execução sem cobertura contratual, e firmar novo ajuste com a mesma empresa, dispensando licitação em nome da continuidade do serviço.",
      "Solicitar que a empresa reduza a qualidade dos serviços nos demais prédios para absorver o novo bloco, mantendo o contrato original sem alteração de valor ou objeto, em nome da economicidade."
    ]
  ],
  "Q-REAL-DA-24-UNIRIO-2026-063": [
    "E",
    "DA-24-003",
    "DEFINITIVO",
    [
      "Apenas I.",
      "Apenas II.",
      "Apenas III.",
      "Apenas I e II.",
      "Apenas I, II e III."
    ]
  ],
  "Q-REAL-ADM-10-UNIRIO-2026-065": [
    "E",
    "ADM-10-002",
    "DEFINITIVO",
    [
      "apenas I.",
      "apenas II.",
      "apenas I e II.",
      "apenas III.",
      "apenas I e III."
    ]
  ],
  "Q-REAL-ADM-02-UNIRIO-2026-066": [
    "B",
    "ADM-02-003",
    "DEFINITIVO",
    [
      "ordenar fisicamente recursos, documentos e espaços de trabalho para melhorar a apresentação visual do setor.",
      "distribuir tarefas, definir hierarquias, estruturar processos e alocar responsabilidades para garantir a execução do planejamento institucional.",
      "executar ações de manutenção predial e limpeza, promovendo condições adequadas de trabalho e segurança operacional.",
      "monitorar resultados, comparar metas e corrigir falhas, assegurando o cumprimento das estratégias formuladas pela alta gestão.",
      "realizar atividades operacionais de suporte, como arquivamento, triagem de documentos e atendimento ao público externo."
    ]
  ],
  "Q-REAL-DA-23-UNIRIO-2026-067": [
    "D",
    "DA-23-001",
    "DEFINITIVO",
    [
      "Realizar os pagamentos e ajustar as documentações posteriormente, desde que não haja dolo, pois o princípio da eficiência permite celeridade administrativa em situações urgentes.",
      "Aguardar a execução final do projeto para realizar a conferência integral, unificando documentos e comprovantes em um único processo para agilizar a prestação de contas.",
      "Solicitar ao Tribunal de Contas da União que autorize excepcionalmente a continuidade dos pagamentos enquanto a análise documental estiver pendente.",
      "Adotar medidas corretivas, suspendendo pagamentos sem comprovação, realizando glosas quando necessário e encaminhando o caso ao TCU para apuração de responsabilidade.",
      "Registrar apenas os documentos essenciais, deixando comprovações secundárias para conferência futura, priorizando o cumprimento físico das metas do projeto."
    ]
  ]
};
assert.equal(REAL_LOTE_09.length, 97);
assert.equal(new Set(REAL_LOTE_09.map(q=>q.id)).size,97);
const norm=q=>(q.stem+' '+q.options.join(' ')).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
assert.equal(new Set(REAL_LOTE_09.map(norm)).size,97);
for(const q of REAL_LOTE_09){
 const [key,sub,status,opts]=expected[q.id];
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');assert.equal(q.gabaritoOriginal,key);assert.equal(q.answer,key.charCodeAt(0)-65);
 assert.equal(q.subtopicId,sub);assert.equal(q.moduleId,sub.slice(0,-4));assert.equal(q.situacaoGabarito,status);assert.deepEqual(q.options,opts);
 assert.ok([4,5].includes(q.options.length));assert.ok(q.answer>=0&&q.answer<q.options.length);assert.ok(q.options.every(x=>x.trim()));
 assert.ok(['facil','media','dificil'].includes(q.difficulty));assert.ok(q.stem&&q.explanation&&q.examTip&&q.concept&&q.fonte.transcricao);
}
console.log('Lote 09: estrutura de 97 questões aprovada.');
