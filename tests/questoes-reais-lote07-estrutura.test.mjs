import assert from 'node:assert/strict';
import {REAL_LOTE_07} from '../js/data/administracao/questoes-reais-lote07.js';
const expected = {
  "Q-REAL-DA-17-UFMG-2026-012": [
    "C",
    "DA-17-004",
    "DEFINITIVO",
    [
      "Estão corretas apenas as afirmativas II e IV.",
      "Estão corretas apenas as afirmativas I e II.",
      "Estão corretas apenas as afirmativas I e III.",
      "Estão corretas as afirmativas I, II, III e IV."
    ]
  ],
  "Q-REAL-DA-17-UFMG-2026-013": [
    "B",
    "DA-17-003",
    "DEFINITIVO",
    [
      "A nomeação é forma de provimento de cargo público prevista na Lei nº 8.112/1990.",
      "A ascensão funcional e a transferência são formas de provimento de cargo público vigentes no regime jurídico dos servidores federais.",
      "A promoção constitui forma de provimento aplicável aos servidores integrantes de carreira.",
      "A readaptação, a reversão, o aproveitamento, a reintegração e a recondução são formas de provimento previstas na Lei nº 8.112/1990."
    ]
  ],
  "Q-REAL-DA-17-UFMG-2026-014": [
    "B",
    "DA-17-004",
    "DEFINITIVO",
    [
      "uma gratificação temporária concedida apenas durante a realização de cursos de capacitação promovidos pela instituição.",
      "um percentual calculado sobre o padrão de vencimento do servidor, concedido em razão da obtenção de educação formal superior à exigida para o cargo ocupado.",
      "um adicional automático concedido a todos os servidores, independentemente de formação ou relação com o cargo.",
      "uma vantagem exclusiva aos servidores ocupantes de cargos em comissão ou funções de confiança."
    ]
  ],
  "Q-REAL-DA-16-UFMG-2026-016": [
    "C",
    "DA-16-006",
    "DEFINITIVO",
    [
      "A criação de uma empresa pública é um exemplo de desconcentração administrativa, pois ocorre a distribuição interna de competências dentro da mesma pessoa jurídica.",
      "As autarquias, como as Universidades Federais, fazem parte da Administração Direta, sendo órgãos subordinados hierarquicamente aos Ministérios, sem possuir patrimônio próprio.",
      "As entidades da Administração Indireta, embora possuam autonomia administrativa e financeira, vinculam-se aos Ministérios da Administração Direta para fins de controle finalístico e supervisão ministerial.",
      "As sociedades de economia mista são pessoas jurídicas de direito público, criadas obrigatoriamente por lei complementar, destinadas exclusivamente à prestação de serviços sociais assistenciais."
    ]
  ],
  "Q-REAL-DA-23-UFMG-2026-017": [
    "D",
    "DA-23-001",
    "DEFINITIVO",
    [
      "O sistema de controle na Administração Pública limita-se à verificação da legalidade estrita, não sendo permitida a avaliação da eficiência ou da economicidade dos gastos públicos.",
      "O controle externo da Administração Pública Federal é exercido exclusivamente pelo Poder Judiciário, que possui a função constitucional de julgar as contas anuais dos administradores públicos.",
      "O controle externo é uma atividade de autotutela, permitindo que a própria instituição revise seus atos para revogá-los, quando inconvenientes, ou anulá-los, quando ilegais.",
      "O controle interno tem como uma de suas finalidades apoiar o controle externo no exercício de sua missão institucional, devendo o primeiro dar ciência ao Tribunal de Contas sobre qualquer irregularidade constatada."
    ]
  ],
  "Q-REAL-DA-24-UFMG-2026-018": [
    "A",
    "DA-24-002",
    "DEFINITIVO",
    [
      "A conduta do gestor que, com vontade livre e consciente (dolo), causa lesão ao erário e enriquecimento ilícito de terceiro, configura ato de improbidade administrativa, sujeitando-o a sanções como a suspensão de direitos políticos.",
      "O Controle Interno, ao descobrir a irregularidade, deve manter o sigilo absoluto da informação, sendo vedada a comunicação ao Tribunal de Contas da União (Controle Externo), para evitar conflitos de competência.",
      "Por ser uma autarquia, a instituição goza de autonomia total, não estando sujeita ao controle externo exercido pelo Congresso Nacional com auxílio do Tribunal de Contas.",
      "O ato de improbidade administrativa em questão poderá ser punido, mesmo que fique provado que o gestor agiu apenas com negligência, sem a intenção de beneficiar o familiar."
    ]
  ],
  "Q-REAL-AP-13-UFMG-2026-019": [
    "D",
    "AP-13-004",
    "DEFINITIVO",
    [
      "No modelo de administração pública contemporânea, não existe mais distinção entre governo e administração, sendo que ambos possuem a mesma natureza política e discricionária.",
      "A Secretaria de Logística, ao elaborar o edital, exerce função de governo, pois possui autonomia para decidir se o transporte será ou não implementado, independentemente da decisão do Conselho.",
      "A decisão do Conselho Universitário de estabelecer o transporte como prioridade é um ato típico da Administração Pública em sentido estrito, sendo uma atividade puramente técnica e vinculada.",
      "O planejamento técnico e a execução da licitação realizados pela Secretaria de Logística exemplificam a função administrativa, que atua como o braço executor das diretrizes políticas estabelecidas."
    ]
  ],
  "Q-REAL-DA-17-UFMG-2026-020": [
    "C",
    "DA-17-003",
    "DEFINITIVO",
    [
      "Maria é classificada como agente honorífica, pois presta serviços profissionais e permanentes à autarquia federal.",
      "o cargo de Diretor ocupado pelo professor Ricardo é um emprego público, regido pela CLT, devido à natureza temporária da chefia.",
      "Maria ocupa um cargo de provimento efetivo, o que lhe garante o direito à estabilidade após o cumprimento dos requisitos do estágio probatório.",
      "ambos os agentes são considerados agentes políticos, pois atuam na gestão de uma instituição que compõe a cúpula do Poder Executivo."
    ]
  ],
  "Q-REAL-DA-15-UFMG-2026-022": [
    "A",
    "DA-15-004",
    "DEFINITIVO",
    [
      "As decisões administrativas devem ser pautadas pela supremacia do interesse público sobre o interesse particular, agindo o gestor estritamente dentro dos limites autorizados por lei.",
      "A gestão é orientada pela autonomia da vontade, permitindo ao administrador praticar qualquer ato que não seja expressamente proibido pela legislação vigente.",
      "O desempenho e a eficiência da organização são medidos primordialmente pelo lucro líquido e pela rentabilidade financeira alcançada ao final do exercício.",
      "A estrutura organizacional é flexível e livre de controles externos, sendo o administrador responsável apenas perante os acionistas ou proprietários da entidade."
    ]
  ],
  "Q-REAL-DA-21-UFMG-2026-025": [
    "A",
    "DA-21-002",
    "DEFINITIVO",
    [
      "Edital divulgado em sítio eletrônico oficial e afixado em local de ampla circulação de pessoas na sede da administração.",
      "Aquisição de bens imóveis ou de bens móveis inservíveis ou legalmente apreendidos, veículos e os semoventes.",
      "Ter a fase de habilitação e ser homologado, assim que concluída a fase de lances, superada a fase recursal.",
      "Ser cometido pelo leiloeiro oficial, que é designado pela autoridade competente da Administração Pública."
    ]
  ],
  "Q-REAL-ADM-10-UFMG-2026-026": [
    "C",
    "ADM-10-002",
    "DEFINITIVO",
    [
      "Previsão de Consumo.",
      "Pesquisa de Preço.",
      "Seleção de Pessoal.",
      "Distribuição."
    ]
  ],
  "Q-REAL-ADM-12-UFMG-2026-030": [
    "A",
    "ADM-12-001",
    "DEFINITIVO",
    [
      "o servidor deve agir de forma empática, buscando reconhecer a situação e as necessidades do usuário, a fim de promover um atendimento respeitoso e o fortalecimento da confiança da sociedade no serviço público.",
      "o servidor pode dedicar seu esforço de atendimento de forma diferenciada, considerando a condição econômica e social de cada usuário, para garantir a isonomia de tratamento.",
      "é aceito que o servidor desabafe com o cidadão sobre dificuldades no relacionamento com colegas e superiores, pois isto contribui para a construção de uma relação transparente e de confiança.",
      "em caso de falhas, o servidor deve proteger a imagem da instituição, omitindo detalhes que possam prejudicá-la ou abalar a confiança do público."
    ]
  ],
  "Q-REAL-ADM-12-UFMG-2026-031": [
    "B",
    "ADM-12-002",
    "DEFINITIVO",
    [
      "Informar que uma solicitação não pode ser atendida requer habilidade, sendo fundamental justificar a negativa de forma objetiva e demonstrar empatia pela frustração do usuário.",
      "É indicado o uso de jargões e termos técnicos em qualquer situação de atendimento, para todos os usuários, pois enriquece o diálogo e demonstra o domínio do assunto pelo servidor.",
      "O atendente deve ser sempre cortês e evitar expressões como “querido” e “meu bem” que, além de criarem falsa intimidade, nem sempre são bem recebidas pelos usuários.",
      "Se o usuário se exaltar e gritar, o atendente precisa manter a calma e, caso não se sinta em condições de prosseguir, o ideal é se retirar e solicitar que outro colega dê continuidade ao atendimento."
    ]
  ],
  "Q-REAL-ADM-12-UFMG-2026-032": [
    "C",
    "ADM-12-004",
    "DEFINITIVO",
    [
      "portador de deficiência.",
      "pessoa com necessidades especiais.",
      "pessoa com deficiência.",
      "portador de necessidades especiais."
    ]
  ],
  "Q-REAL-ADM-12-UFMG-2026-033": [
    "D",
    "ADM-12-005",
    "DEFINITIVO",
    [
      "Acolher reclamações e apresentar desculpas em nome da Instituição, colocando-se à disposição para solucionar o problema, para demonstrar respeito e comprometimento com o usuário.",
      "Realizar escuta ativa do usuário, sem interrupções, é fundamental para o servidor identificar as necessidades reais e oferecer resoluções adequadas.",
      "O servidor deve ser proativo, se antecipar e criar planos de ação para seguir diante de diferentes reclamações e cenários, definindo estratégias para atuar em cada situação.",
      "Ao servidor é dispensável estabelecer e cumprir prazos de resposta ao usuário, pois a eficiência não se mede apenas pelo tempo gasto; considera-se mais relevante a solução do problema."
    ]
  ],
  "Q-REAL-DA-15-IFES-2026-022": [
    "E",
    "DA-15-003",
    "DEFINITIVO",
    [
      "correta, pois a Administração define o sigilo.",
      "regular, se houver risco reputacional.",
      "adequada, se houver orientação verbal da chefia.",
      "permitida em decisões discricionárias.",
      "irregular, por ausência de fundamento legal."
    ]
  ],
  "Q-REAL-DA-17-IFES-2026-023": [
    "A",
    "DA-17-003",
    "DEFINITIVO",
    [
      "o servidor dispõe de prazo legal para entrar em exercício, contado da posse.",
      "o prazo para exercício é flexível e definido pela chefia imediata e conforme necessidade de serviço.",
      "o servidor pode entrar em exercício a qualquer tempo, desde que justifique formalmente.",
      "a posse e o exercício são atos simultâneos.",
      "o servidor perde o cargo automaticamente ao não entrar em exercício."
    ]
  ],
  "Q-REAL-DA-15-IFES-2026-024": [
    "C",
    "DA-15-002",
    "DEFINITIVO",
    [
      "é aceitável, dado o princípio da legalidade.",
      "é irrelevante eticamente.",
      "viola princípios éticos da função pública.",
      "depende de análise e validação da chefia.",
      "só é vedada se causar dano financeiro."
    ]
  ],
  "Q-REAL-DA-17-IFES-2026-025": [
    "B",
    "DA-17-006",
    "DEFINITIVO",
    [
      "uma atividade acessória, de adesão voluntária, sem integração necessária ao desenvolvimento da carreira.",
      "um componente estruturante da política de desenvolvimento na carreira, articulado às necessidades institucionais e ao processo avaliativo.",
      "um requisito capaz de produzir, de forma direta e automática, a progressão funcional do servidor.",
      "um instrumento de gestão da qualificação individual do servidor.",
      "uma ação condicionada à deliberação discricionária dos órgãos colegiados superiores da instituição."
    ]
  ],
  "Q-REAL-AP-14-IFES-2026-026": [
    "C",
    "AP-14-002",
    "DEFINITIVO",
    [
      "Controle por resultados e metas institucionais.",
      "Foco no cidadão como centro da gestão pública.",
      "Centralização decisória, formalismo e primazia dos procedimentos.",
      "Gestão por competências e avaliação de desempenho.",
      "Digitalização ampla e interoperabilidade institucional."
    ]
  ],
  "Q-REAL-DA-15-IFES-2026-028": [
    "B",
    "DA-15-002",
    "DEFINITIVO",
    [
      "A administração pública pode agir livremente, desde que não viole a lei.",
      "A administração pública somente pode agir quando houver autorização legal.",
      "O princípio da legalidade permite decisões discricionárias ilimitadas.",
      "A legalidade administrativa decorre exclusivamente de normas infralegais.",
      "A legalidade aplica-se apenas à administração direta."
    ]
  ],
  "Q-REAL-DA-15-IFES-2026-029": [
    "C",
    "DA-15-002",
    "DEFINITIVO",
    [
      "Confunde-se com a moral comum, sem relevância jurídica.",
      "Possui natureza exclusivamente subjetiva.",
      "Exige conduta ética, honesta e compatível com a finalidade pública.",
      "Aplica-se apenas a atos discricionários.",
      "Não pode ser objeto de controle judicial."
    ]
  ],
  "Q-REAL-DA-18-IFES-2026-030": [
    "C",
    "DA-18-003",
    "DEFINITIVO",
    [
      "Possuem poder para editar leis em sentido formal.",
      "Podem inovar livremente na ordem jurídica.",
      "Exercem poder normativo técnico, limitado à lei que as instituiu.",
      "Atuam sem qualquer limitação legal.",
      "Substituem o Poder Legislativo na regulação econômica."
    ]
  ],
  "Q-REAL-ADM-07-IFES-2026-036": [
    "B",
    "ADM-07-006",
    "DEFINITIVO",
    [
      "Inclusão social refere-se apenas à inserção de minorias no mercado de trabalho.",
      "A equidade organizacional reconhece desigualdades históricas e busca reduzir assimetrias de oportunidades.",
      "O respeito às diferenças individuais implica abdicar de critérios meritocráticos.",
      "Políticas de diversidade são incompatíveis com a lógica de desempenho organizacional.",
      "A gestão da diversidade elimina a necessidade de liderança ética."
    ]
  ],
  "Q-REAL-ADM-01-IFES-2026-039": [
    "E",
    "ADM-01-003",
    "DEFINITIVO",
    [
      "Eficiência refere-se ao alcance dos objetivos institucionais, enquanto eficácia relaciona-se ao uso racional dos recursos.",
      "Eficiência e eficácia são conceitos sinônimos no âmbito da gestão pública.",
      "A eficácia está vinculada exclusivamente à redução de custos operacionais.",
      "A eficiência independe do resultado final da ação administrativa.",
      "A eficiência diz respeito ao uso adequado dos recursos, enquanto a eficácia relaciona-se ao alcance dos objetivos públicos."
    ]
  ],
  "Q-REAL-ADM-01-IFES-2026-040": [
    "A",
    "ADM-01-001",
    "DEFINITIVO",
    [
      "Redes de comunicação.",
      "O estudo de tempos e movimentos.",
      "Divisão de tarefas baseada na especialização.",
      "Padronização.",
      "Supervisão funcional."
    ]
  ],
  "Q-REAL-ADM-01-IFES-2026-041": [
    "A",
    "ADM-01-004",
    "DEFINITIVO",
    [
      "Planejamento, organização, direção e controle.",
      "Planejamento, coordenação, execução e avaliação.",
      "Planejamento, liderança, comunicação e supervisão.",
      "Organização, liderança, comunicação e supervisão.",
      "Organização, comando, fiscalização e relatoria."
    ]
  ],
  "Q-REAL-ADM-07-IFES-2026-042": [
    "C",
    "ADM-07-005",
    "DEFINITIVO",
    [
      "São “aspectos informais e ocultos” as percepções e atitudes das pessoas, assim como as medidas de produtividade física e financeira.",
      "São “aspectos formais e ocultos” tecnologias e práticas operacionais, bem como as normas grupais.",
      "São “aspectos formais e abertos” a estrutura organizacional e as políticas e diretrizes de pessoal.",
      "São “aspectos informais e abertos” as percepções e atitudes das pessoas, assim como as medidas de produtividade física e financeira.",
      "São “aspectos formais e abertos” as percepções e atitudes das pessoas, assim como sentimentos e normas de grupos."
    ]
  ],
  "Q-REAL-ADM-07-IFES-2026-043": [
    "E",
    "ADM-07-006",
    "DEFINITIVO",
    [
      "Maior probabilidade de obter soluções originais criativas e inovadoras.",
      "Criação de uma postura ética ao se declarar e lutar contra preconceitos e discriminações internas e externas.",
      "Maior probabilidade de obter fidelidade e lealdade dos funcionários/colaboradores.",
      "Maior probabilidade de os funcionários estarem dispostos a se empenhar pela organização.",
      "Consolidação de aspectos formais e informais relacionados a percepções, atitudes, sentimentos e normas dos grupos, sem impacto direto no desempenho organizacional."
    ]
  ],
  "Q-REAL-ADM-07-IFES-2026-044": [
    "B",
    "ADM-07-001",
    "DEFINITIVO",
    [
      "Benefícios legais e assistenciais.",
      "Benefícios monetários e legais.",
      "Benefícios espontâneos e monetários.",
      "Benefícios recreativos e não monetários.",
      "Benefícios legais e recreativos."
    ]
  ],
  "Q-REAL-ADM-05-IFES-2026-046": [
    "C",
    "ADM-05-005",
    "DEFINITIVO",
    [
      "Necessidades fisiológicas – relacionadas à alimentação, descanso e sobrevivência.",
      "Necessidades de segurança – relacionadas ao pleno desenvolvimento do potencial pessoal.",
      "Necessidades de estima – relacionadas ao reconhecimento, respeito e valorização pessoal.",
      "Necessidades sociais – relacionadas ao sentimento de pertencimento e integração ao grupo.",
      "Necessidades de autorrealização – relacionadas à estabilidade no emprego e proteção contra riscos."
    ]
  ],
  "Q-REAL-ADM-04-IFES-2026-047": [
    "B",
    "ADM-04-006",
    "DEFINITIVO",
    [
      "Carlos e sua equipe de apoio exercem funções de staff, pois todos apenas assessoram a tomada de decisão.",
      "Carlos exerce função de linha, enquanto sua equipe de apoio exerce função de staff.",
      "Carlos exerce função de staff, enquanto os pedagogos exercem função de linha.",
      "Tanto Carlos quanto sua equipe exercem funções de linha, pois todos participam da gestão.",
      "A diferença entre linha e staff não se aplica ao caso apresentado."
    ]
  ],
  "Q-REAL-ADM-08-IFES-2026-048": [
    "C",
    "ADM-08-002",
    "DEFINITIVO",
    [
      "apenas I, II e IV.",
      "apenas I e III.",
      "apenas II, III e IV.",
      "apenas IV.",
      "apenas I e IV."
    ]
  ],
  "Q-REAL-ADM-08-MIRASSOL-2026-002": [
    "C",
    "ADM-08-001",
    "PRELIMINAR",
    [
      "O canal refere-se exclusivamente à língua utilizada na interação.",
      "O emissor corresponde ao meio físico de transmissão da mensagem.",
      "O receptor interpreta a mensagem a partir do código compartilhado.",
      "O código corresponde ao conteúdo temático do texto."
    ]
  ],
  "Q-REAL-DA-16-MIRASSOL-2026-022": [
    "B",
    "DA-16-004",
    "PRELIMINAR",
    [
      "Transfere competências entre órgãos do mesmo ente federativo.",
      "Delega a execução de atividades a pessoas jurídicas distintas.",
      "Concentra decisões em um único nível hierárquico.",
      "Exerce controle hierárquico direto sobre todas as entidades."
    ]
  ],
  "Q-REAL-DA-23-MIRASSOL-2026-023": [
    "C",
    "DA-23-003",
    "PRELIMINAR",
    [
      "Jurisdicional.",
      "Administrativa interna.",
      "Política e financeira.",
      "Disciplinar."
    ]
  ],
  "Q-REAL-DA-15-MIRASSOL-2026-024": [
    "B",
    "DA-15-003",
    "PRELIMINAR",
    [
      "Estrita observância da legalidade formal.",
      "Atuação com economicidade e qualidade na prestação do serviço.",
      "Publicidade irrestrita de todos os atos administrativos.",
      "Submissão absoluta à vontade do administrador."
    ]
  ],
  "Q-REAL-DA-16-MIRASSOL-2026-025": [
    "B",
    "DA-16-004",
    "PRELIMINAR",
    [
      "O Estado cria entidades da administração indireta.",
      "O serviço é executado diretamente pelos órgãos do próprio ente.",
      "Há delegação por concessão ou permissão.",
      "O controle é exercido apenas de forma externa."
    ]
  ],
  "Q-REAL-DA-23-MIRASSOL-2026-026": [
    "C",
    "DA-23-001",
    "PRELIMINAR",
    [
      "Substituir o controle judicial.",
      "Punir agentes públicos por infrações penais.",
      "Prevenir erros, ilegalidades e desperdícios.",
      "Anular atos administrativos discricionários."
    ]
  ],
  "Q-REAL-AP-13-MIRASSOL-2026-031": [
    "B",
    "AP-13-002",
    "PRELIMINAR",
    [
      "Forma de provimento dos cargos públicos.",
      "Personalidade jurídica dos entes que executam as atividades administrativas.",
      "Hierarquia funcional entre órgãos e agentes.",
      "Natureza política das funções exercidas."
    ]
  ]
};
assert.equal(REAL_LOTE_07.length,Object.keys(expected).length);
assert.equal(new Set(REAL_LOTE_07.map(q=>q.id)).size,REAL_LOTE_07.length);
for(const q of REAL_LOTE_07){
 const [letter,sub,status,options]=expected[q.id];
 assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');assert.equal(q.type,'classica');
 assert.equal(q.gabaritoOriginal,letter);assert.equal(q.answer,letter.charCodeAt(0)-65);
 assert.equal(q.subtopicId,sub);assert.equal(q.moduleId,sub.slice(0,-4));assert.equal(q.situacaoGabarito,status);
 assert.deepEqual(q.options,options);assert.ok([4,5].includes(q.options.length));
 assert.ok(q.stem&&q.explanation&&q.examTip&&q.fonte.transcricao);
}
console.log('Lote 07: estrutura, gabaritos e alternativas aprovados:',REAL_LOTE_07.length);
