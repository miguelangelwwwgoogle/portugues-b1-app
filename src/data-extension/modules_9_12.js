// B1 Extensión (Portugués Europeo — PT-PT / DEPLE)
// Módulos E9 a E12: Teoría PT-PT + 120 ejercicios 100% nuevos

export const MODULES_EXT_9_12 = [
  // =========================================================================
  // MÓDULO E9: LÉXICO PORTUGUÊS EUROPEU, FALSOS AMIGOS E HETEROGENÉRICOS
  // =========================================================================
  {
    id: 9,
    code: 'E9',
    title: 'Léxico PT-PT, Falsos Amigos e Género',
    subtitle: 'Vocabulário diário de Portugal, falsos amigos críticos e heterogenéricos',
    estMinutes: 55,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'Comprender el vocabulario específico de Portugal (transporte, comida, casa, tecnología, trámites) y evitar falsos amigos y cambios de género te prepara directamente para el DEPLE y la vida real en Portugal.',
      blocks: [
        {
          heading: '1. Vocabulario esencial de la vida cotidiana en Portugal (PT-PT)',
          points: [
            'Transporte y calle: autocarro (bus), comboio (tren), elétrico (tranvía), paragem (parada), passadeira (paso de cebra), passeio (acera), rotunda (rotonda), bilheteira, passe Navegante.',
            'Tecnología y estudio: telemóvel (móvil), ecrã (pantalla), portátil (portátil), rato (ratón), ficheiro (archivo), pasta (carpeta/maletín), palavra-passe (contraseña), propinas (matrícula univ.).',
            'Casa, compras y comidas: pequeno-almoço (desayuno), almoço (comida), lanche (merienda), talho (carnicería), peixaria, mercearia, frigorífico (nevera), casa de banho (baño), fiambre (jamón york), presunto (jamón curado), bica/cimbalino (café solo), sumo (zumo).'
          ]
        },
        {
          heading: '2. Falsos amigos y expresiones típicas en Portugal',
          points: [
            'reformado = jubilado | apelido = apellido (en PT) | alcunha = apodo | propinas = tasas universitarias (gorjeta = propina).',
            'esquisito = raro | escritório = oficina | oficina = taller mecánico | puxar = tirar | empurrar = empujar | embaraçada = avergonzada (grávida = embarazada).',
            'um bocado = un rato / un poco ("espera um bocado") | fixe = genial/guay | giro = bonito/majo | constipado = resfriado.'
          ]
        },
        {
          heading: '3. Heterogenéricos y regla invariable de "muito"',
          points: [
            'FEMENINOS en PT (masculinos en ES): a viagem, a paisagem, a mensagem, a garagem, a coragem, a árvore, a ponte, a dor, a cor, a origem, a estreia.',
            'MASCULINOS en PT (femeninos en ES): o leite, o sal, o mel, o nariz, o sangue, o sorriso, o costume, o alarme.',
            'Nunca "muy" → siempre "muito" (invariable ante adjetivo: "muito giras", "muito cansados"; variable ante sustantivo: "muitos colegas").'
          ]
        }
      ],
      pitfall: 'En Portugal si pides *"um sumo de laranja e uma sandes de fiambre no pequeno-almoço"*, sonarás 100% local. ¡Y cuidado: "estar constipado" en Portugal significa estar resfriado (catarro)!'
    },
    exercises: [
      {
        id: 'e9_01', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_transporte', errorId: 'ext_lexico_transportes_tech', difficulty: 1,
        prompt: 'Em Lisboa, atravessas a rua na ___, esperas na ___ e apanhas o ___ 728 até ao Parque das Nações.',
        options: [
          'faixa / ponto / ônibus',
          'passadeira / paragem / autocarro',
          'passeio / estação / elétrico',
          'rotunda / garagem / comboio'
        ],
        answer: 1,
        speak: 'Atravessas a rua na passadeira, esperas na paragem e apanhas o autocarro.',
        explanation: 'Trío urbano 100% PT-PT: passadeira (paso de cebra), paragem (parada), autocarro (autobús).'
      },
      {
        id: 'e9_02', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_compras', errorId: 'ext_lexico_compras_comida', difficulty: 1,
        prompt: 'Para preparar o ___ de domingo, fui ao ___ comprar carne, à padaria buscar pão e guardei o queijo no ___.',
        options: [
          'desayuno / carnicería / nevera',
          'almoço / talho / frigorífico',
          'pequeno-almoço / oficina / armário',
          'lanche / escritório / congelador'
        ],
        answer: 1,
        speak: 'Para preparar o almoço de domingo, fui ao talho comprar carne e guardei o queijo no frigorífico.',
        explanation: 'almoço = comida del mediodía; talho = carnicería; frigorífico = nevera.'
      },
      {
        id: 'e9_03', moduleId: 9, type: 'fill', skillTag: 'lexico_pt_tech', errorId: 'ext_lexico_transportes_tech', difficulty: 1,
        prompt: 'Completa con el vocabulario tecnológico de Portugal ("móvil", "pantalla", "archivo"):',
        sentence: 'O ___ (ecrã) do meu ___ (telemóvel) está partido; vou enviar o ___ (ficheiro) pelo portátil.',
        answers: ['ecrã / telemóvel / ficheiro', 'ecrã, telemóvel, ficheiro', 'ecrã telemóvel ficheiro'],
        hint: 'ecrã | telemóvel | ficheiro',
        speak: 'O ecrã do meu telemóvel está partido; vou enviar o ficheiro pelo portátil.',
        explanation: 'Tres palabras tecnológicas imprescindibles en Portugal: ecrã, telemóvel, ficheiro.'
      },
      {
        id: 'e9_04', moduleId: 9, type: 'error_hunt', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 1,
        prompt: 'Detecta el falso amigo en este diálogo de restaurante en Lisboa:',
        segments: ['O serviço foi ótimo,', 'o arroz de pato estava delicioso', 'e deixámos uma boa propina', 'ao empregado de mesa.'],
        errorIndex: 2,
        correction: 'e deixámos uma boa gorjeta',
        speak: 'O serviço foi ótimo e deixámos uma boa gorjeta ao empregado de mesa.',
        explanation: 'En Portugal, "propinas" son las tasas universitarias! La propina de un restaurante es siempre "gorjeta".'
      },
      {
        id: 'e9_05', moduleId: 9, type: 'match', skillTag: 'lexico_pt_diario', errorId: 'ext_lexico_compras_comida', difficulty: 1,
        prompt: 'Empareja cada término portugués (PT-PT) con su equivalente en español:',
        pairs: [
          ['pequeno-almoço', 'desayuno'],
          ['casa de banho', 'cuarto de baño'],
          ['fiambre', 'jamón york (cocido)'],
          ['sumo de laranja', 'zumo de naranja']
        ],
        explanation: 'Vocabulario diario básico para desenvolverte en Portugal desde el primer día.'
      },
      {
        id: 'e9_06', moduleId: 9, type: 'mcq', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'Se um amigo português te diz "Hoje não vou ao ginásio porque estou um bocado constipado", o que tem ele?',
        options: [
          'Tem problemas digestivos.',
          'Está um pouco resfriado / constipado (catarro).',
          'Está muito cansado de caminhar.',
          'Ficou sem dinheiro.'
        ],
        answer: 1,
        speak: 'Hoje não vou ao ginásio porque estou um bocado constipado.',
        explanation: 'En Portugal "constipado" = resfriado/acatarrado y "um bocado" = un poco.'
      },
      {
        id: 'e9_07', moduleId: 9, type: 'error_hunt', skillTag: 'heterogenericos', errorId: 'ext_heterogenericos_muito', difficulty: 1,
        prompt: 'Detecta el error de género (heterogenérico):',
        segments: ['Atravessámos', 'o ponte Dom Luís I', 'a pé para ver', 'a paisagem sobre o Douro.'],
        errorIndex: 1,
        correction: 'a ponte Dom Luís I',
        speak: 'Atravessámos a ponte Dom Luís primeiro a pé para ver a paisagem sobre o Douro.',
        explanation: 'En portugués "ponte" es FEMENINO ("a ponte") igual que "paisagem" ("a paisagem").'
      },
      {
        id: 'e9_08', moduleId: 9, type: 'mcq', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'A minha tia trabalhou 40 anos como professora e agora é ___; o seu ___ de solteira é Sousa.',
        options: [
          'reformada / apelido',
          'renovada / alcunha',
          'aposentada / sobrenome (só BR)',
          'reformada / alcunha'
        ],
        answer: 0,
        speak: 'A minha tia agora é reformada; o seu apelido de solteira é Sousa.',
        explanation: 'En Portugal: "reformado/a" = jubilado/a; "apelido" = apellido (y "alcunha" = apodo).'
      },
      {
        id: 'e9_09', moduleId: 9, type: 'fill', skillTag: 'heterogenericos', errorId: 'ext_heterogenericos_muito', difficulty: 1,
        prompt: 'Completa con los artículos definidos correctos (o / a):',
        sentence: 'Não encontrei ___ garagem do prédio, mas adorei ___ árvore antiga e ___ sorriso do porteiro.',
        answers: ['a / a / o', 'a, a, o', 'a a o'],
        hint: 'garagem (f.) | árvore (f.) | sorriso (m.)',
        speak: 'Não encontrei a garagem do prédio, mas adorei a árvore antiga e o sorriso do porteiro.',
        explanation: 'a garagem (-agem siempre fem.), a árvore (fem.), o sorriso (masc.).'
      },
      {
        id: 'e9_10', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_coloquial', errorId: 'ext_falsos_amigos_pt', difficulty: 1,
        prompt: 'Dois amigos portugueses comentam um filme: "O filme foi super ___ e a banda sonora era muito ___!"',
        options: ['fixe / gira', 'esquisito / chata', 'largo / curta', 'bocado / salada'],
        answer: 0,
        speak: 'O filme foi super fixe e a banda sonora era muito gira!',
        explanation: '"Fixe" (= guay/genial) y "giro/gira" (= bonito/estupendo/majo) son dos adjetivos emblemáticos de Portugal!'
      },
      {
        id: 'e9_11', moduleId: 9, type: 'error_hunt', skillTag: 'muito_invariavel', errorId: 'ext_heterogenericos_muito', difficulty: 1,
        prompt: 'Localiza el error con "muito":',
        segments: ['As aldeias de xisto', 'na Serra da Lousã', 'são muitas giras', 'e muito tranquilas.'],
        errorIndex: 2,
        correction: 'são muito giras',
        speak: 'As aldeias de xisto na Serra da Lousã são muito giras e muito tranquilas.',
        explanation: 'Ante adjetivos ("giras"), "muito" es SIEMPRE invariable: "muito giras".'
      },
      {
        id: 'e9_12', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_compras', errorId: 'ext_lexico_compras_comida', difficulty: 2,
        prompt: 'No supermercado em Portugal, a funcionária da caixa pergunta-te: "Quer saco? E quer ___?" (para a fatura fiscal)',
        options: ['contribuinte (NIF)', 'propina', 'emenda', 'alcunha'],
        answer: 0,
        speak: 'Quer saco? E quer contribuinte?',
        explanation: 'En Portugal es costumbre pedir "fatura com contribuinte" (tu NIF) para deducciones fiscales en el IRS.'
      },
      {
        id: 'e9_13', moduleId: 9, type: 'order', skillTag: 'lexico_pt_diario', errorId: 'ext_lexico_compras_comida', difficulty: 1,
        prompt: 'Ordena esta frase de desayuno portugués:',
        tokens: ['Ao pequeno-almoço,', 'costumo beber', 'um galão', 'e comer', 'uma torrada com manteiga.'],
        speak: 'Ao pequeno-almoço, costumo beber um galão e comer uma torrada com manteiga.',
        explanation: '"Um galão" (café con leche servido en vaso alto) + "uma torrada" (tostada gruesa con mantequilla) es el desayuno clásico en Portugal.'
      },
      {
        id: 'e9_14', moduleId: 9, type: 'mcq', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'Levei o portátil à loja para reparar e depois fui trabalhar no meu ___; o mecânico avisou que o carro já está pronto na ___.',
        options: [
          'oficina / escritório',
          'escritório / oficina',
          'pasta / talho',
          'escritório / mercearia'
        ],
        answer: 1,
        speak: 'Fui trabalhar no meu escritório; o carro já está pronto na oficina.',
        explanation: 'escritório = oficina de trabajo; oficina = taller mecánico.'
      },
      {
        id: 'e9_15', moduleId: 9, type: 'fill', skillTag: 'lexico_pt_tech', errorId: 'ext_lexico_transportes_tech', difficulty: 2,
        prompt: 'Completa con el léxico PT-PT ("contraseña" y "ratón de ordenador"):',
        sentence: 'Esqueci-me da ___ (palavra-passe) do e-mail e o ___ (rato) do portátil ficou sem pilhas.',
        answers: ['palavra-passe / rato', 'palavra-passe, rato', 'palavra-passe rato'],
        hint: 'palavra-passe | rato',
        speak: 'Esqueci-me da palavra-passe do e-mail e o rato do portátil ficou sem pilhas.',
        explanation: 'En Portugal: "palavra-passe" (contraseña) y "rato" (ratón del ordenador).'
      },
      {
        id: 'e9_16', moduleId: 9, type: 'match', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'Empareja cada falso amigo con su significado REAL en Portugal:',
        pairs: [
          ['propinas', 'tasas / matrícula universitaria'],
          ['bocado', 'rato / un poco'],
          ['puxar', 'tirar / halar hacia ti'],
          ['largo', 'ancho / pequeña plaza']
        ],
        explanation: 'En Portugal muchas plazas pequeñas se llaman "Largo" (ej. Largo do Chiado, Largo do Carmo)!'
      },
      {
        id: 'e9_17', moduleId: 9, type: 'mcq', skillTag: 'heterogenericos', errorId: 'ext_heterogenericos_muito', difficulty: 2,
        prompt: 'Escolhe a frase com TODOS os géneros corretos:',
        options: [
          'A dor de cabeça passou depois de beber o leite quente com o mel dos Açores.',
          'O dor de cabeça passou depois de beber a leite quente com a mel dos Açores.',
          'A viagem teve um paisagem espetacular e o cor do mar era azul.',
          'O sangue dela é O positivo mas a nariz estava fria.'
        ],
        answer: 0,
        speak: 'A dor de cabeça passou depois de beber o leite quente com o mel dos Açores.',
        explanation: 'a dor (fem.), o leite (masc.), o mel (masc.).'
      },
      {
        id: 'e9_18', moduleId: 9, type: 'error_hunt', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'Detecta el falso amigo español:',
        segments: ['O jantar de Natal', 'estava realmente exquisito:', 'bacalhau cozido com couves', 'e rabanadas de sobremesa!'],
        errorIndex: 1,
        correction: 'estava realmente delicioso / ótimo:',
        speak: 'O jantar de Natal estava realmente delicioso: bacalhau cozido com couves e rabanadas de sobremesa!',
        explanation: '"Esquisito" en portugués significa raro/extraño! Para comida rica usa "delicioso, ótimo, maravilhoso".'
      },
      {
        id: 'e9_19', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_transporte', errorId: 'ext_lexico_transportes_tech', difficulty: 2,
        prompt: 'Em Portugal, "o passeio" (junto à estrada) significa:',
        options: [
          'A acera (por onde caminham os peões).',
          'A autoestrada.',
          'O estacionamento subterrâneo.',
          'A bilheteira do comboio.'
        ],
        answer: 0,
        explanation: 'En Portugal "passeio" significa tanto "paseo" como "acera" ("Não estaciones o carro em cima do passeio!").'
      },
      {
        id: 'e9_20', moduleId: 9, type: 'fill', skillTag: 'heterogenericos', errorId: 'ext_heterogenericos_muito', difficulty: 2,
        prompt: 'Completa con el género correcto de "viagem", "mensagem" y "sal":',
        sentence: 'Desejo-te ___ (uma/um) ótima viagem! Envia-me ___ (uma/um) mensagem e não ponhas muito ___ (sal) na sopa.',
        answers: ['uma / uma / sal', 'uma, uma, sal', 'uma uma sal'],
        hint: 'femenino | femenino | masculino ("muito sal")',
        speak: 'Desejo-te uma ótima viagem! Envia-me uma mensagem e não ponhas muito sal na sopa.',
        explanation: 'uma viagem (f.), uma mensagem (f.), muito sal (m.).'
      },
      {
        id: 'e9_21', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_casa', errorId: 'ext_lexico_compras_comida', difficulty: 2,
        prompt: 'Num anúncio de apartamento em Lisboa, o que significa "T2 mobilado com renda de 950 €"?',
        options: [
          'Apartamento com 2 quartos, com móveis, por 950 € de aluguer mensal.',
          'Apartamento no 2.º andar sem móveis.',
          'Apartamento com 2 casas de banho e sem cozinha.',
          'Venda definitiva por 950 € por metro quadrado.'
        ],
        answer: 0,
        explanation: 'En Portugal la tipología de pisos se indica con T0 (estudio), T1 (1 habitación), T2 (2 habitaciones), T3 (3 habitaciones) y el alquiler mensual es "renda".'
      },
      {
        id: 'e9_22', moduleId: 9, type: 'mcq', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'Em Portugal, qual é a diferença entre "acordar" e "lembrar-se"?',
        options: [
          '"Acordar" = despertarse; "lembrar-se" = acordarse/recordar.',
          'Significam exatamente o mesmo.',
          '"Acordar" = recordar; "lembrar-se" = dormirse.',
          '"Acordar" só se usa em contratos.'
        ],
        answer: 0,
        explanation: '¡Clásico falso amigo! "Acordei às sete" = Me desperté a las siete; "Lembrei-me de ti" = Me acordé de ti.'
      },
      {
        id: 'e9_23', moduleId: 9, type: 'transform', skillTag: 'heterogenericos', errorId: 'ext_heterogenericos_muito', difficulty: 2,
        prompt: 'Corrige los 3 errores de género y el "muy" de esta frase:',
        source: 'O cor do mar é muy bonito e a mel de o Alentejo é doce.',
        instruction: 'Reescribe correctamente:',
        answers: ['A cor do mar é muito bonita e o mel do Alentejo é doce.', 'A cor do mar é muito bonita e o mel do Alentejo é doce'],
        hint: 'a cor (f.) | muito bonita | o mel do',
        speak: 'A cor do mar é muito bonita e o mel do Alentejo é doce.',
        explanation: 'a cor (fem.) → bonita; muito; o mel (masc.); de+o = do.'
      },
      {
        id: 'e9_24', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_roupa', errorId: 'ext_lexico_compras_comida', difficulty: 2,
        prompt: 'Em Portugal, o que são "sapatilhas" (ou "ténis"), "camisola" e "fato"?',
        options: [
          'Zapatillas deportivas, jersey/suéter y traje de chaqueta.',
          'Zapatos de tacón, camiseta interior y pantalón corto.',
          'Botas de lluvia, abrigo y vestido.',
          'Calcetines, gorro y bufanda.'
        ],
        answer: 0,
        explanation: 'En Portugal: "fato" = traje (y "fato de banho" = bañador!), "camisola" = jersey/suéter (y "t-shirt" = camiseta), "sapatilhas/ténis" = deportivas.'
      },
      {
        id: 'e9_25', moduleId: 9, type: 'error_hunt', skillTag: 'lexico_pt_compras', errorId: 'ext_lexico_compras_comida', difficulty: 1,
        prompt: 'Detecta la palabra en español infiltrada en esta frase:',
        segments: ['Desculpe,', 'onde fica', 'el baño', 'deste restaurante?'],
        errorIndex: 2,
        correction: 'a casa de banho',
        speak: 'Desculpe, onde fica a casa de banho deste restaurante?',
        explanation: 'En Portugal el baño se llama siempre "a casa de banho" (¡y lleva ubicación fija: "onde fica"!).'
      },
      {
        id: 'e9_26', moduleId: 9, type: 'fill', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'Completa con el léxico correcto en Portugal ("embarazada" y "pulpo"):',
        sentence: 'A minha cunhada está ___ (grávida) de cinco meses; ontem jantámos ___ (polvo) à lagareiro.',
        answers: ['grávida / polvo', 'grávida, polvo', 'grávida polvo'],
        hint: 'grávida (¡nunca embaraçada!) | polvo',
        speak: 'A minha cunhada está grávida de cinco meses; ontem jantámos polvo à lagareiro.',
        explanation: 'grávida = embarazada; polvo = pulpo.'
      },
      {
        id: 'e9_27', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_saude', errorId: 'ext_lexico_compras_comida', difficulty: 2,
        prompt: 'Em Portugal, se precisas de atendimento médico público, vais ao ___ (ou ligas para a linha SNS 24).',
        options: ['centro de saúde', 'escritório médico', 'talho público', 'posto de gasolina'],
        answer: 0,
        explanation: 'En Portugal el servicio público de salud es el SNS (Serviço Nacional de Saúde) y el ambulatorio es el "centro de saúde".'
      },
      {
        id: 'e9_28', moduleId: 9, type: 'match', skillTag: 'heterogenericos', errorId: 'ext_heterogenericos_muito', difficulty: 2,
        prompt: 'Clasifica cada sustantivo según su género en portugués:',
        pairs: [
          ['a cor / a dor', 'Femenino en portugués'],
          ['o nariz / o sangue', 'Masculino en portugués'],
          ['a paisagem / a estreia', 'Femenino en portugués'],
          ['o costume / o alarme', 'Masculino en portugués']
        ],
        explanation: 'Dominar el género de estos 8 sustantivos evita fallos de concordancia en todo el examen.'
      },
      {
        id: 'e9_29', moduleId: 9, type: 'mcq', skillTag: 'lexico_pt_cafe', errorId: 'ext_lexico_compras_comida', difficulty: 1,
        prompt: 'Em Lisboa, se quiseres um café expresso curto e forte numa pastelaria, pedes:',
        options: ['uma bica (ou um café)', 'um galão cheio', 'um leite creme', 'um copo de água'],
        answer: 0,
        speak: 'Queria uma bica, se faz favor.',
        explanation: 'Café solo en Lisboa = "uma bica" (en Oporto = "um cimbalino"); café con mucha leche en vaso = "um galão"; en taza = "uma meia de leite".'
      },
      {
        id: 'e9_30', moduleId: 9, type: 'mcq', skillTag: 'falsos_amigos_pt', errorId: 'ext_falsos_amigos_pt', difficulty: 2,
        prompt: 'A porta da livraria tem um autocolante que diz "EMPURRE". O que deves fazer?',
        options: [
          'Empujar la puerta hacia dentro.',
          'Tirar de la puerta hacia ti (eso es "PUXE").',
          'Tocar el timbre.',
          'Esperar a que abra sola.'
        ],
        answer: 0,
        explanation: 'EMPURRAR = empujar; PUXAR = tirar/halar.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E10: VERBOS-CHAVE EM PORTUGAL (TER DE, FICAR, HAVER, DAR, ANDAR)
  // =========================================================================
  {
    id: 10,
    code: 'E10',
    title: 'Verbos-Chave em Portugal',
    subtitle: 'ter de, ficar, haver impessoal, dar jeito/uma volta e andar a + inf.',
    estMinutes: 50,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'Cinco verbos (ter de, ficar, haver, dar, andar) sostienen gran parte del portugués real hablado en Portugal. Usarlos con sus giros propios te hace sonar natural al instante.',
      blocks: [
        {
          heading: '1. "Ter de" (obligación preferida en PT-PT) y "Haver" impersonal',
          points: [
            'En Portugal la forma normativa preferida para la obligación es "ter DE + infinitivo": "Tenho de estudar", "Tivemos de apanhar um táxi", "Tens de ver este filme!".',
            'HAVER existencial y de tiempo transcurrido es SIEMPRE 3.ª singular: "Há muita gente", "Houve greve ontem", "Vivo no Porto há quatro anos" (tiempo futuro = "daqui a quatro dias").'
          ]
        },
        {
          heading: '2. "Ficar" (ubicación fija, quedarse, emociones y ropa)',
          points: [
            'Ubicación permanente: "A Torre dos Clérigos fica no centro do Porto", "A estação fica a dez minutos a pé".',
            'Quedarse (¡no existe "quedar"!): "Fiquei três noites em Aveiro", "Fica combinado às 19h!".',
            'Cambio de estado: "Fiquei muito contente", "Ela ficou constipada", "O trânsito ficou parado".'
          ]
        },
        {
          heading: '3. Giros portugueses imprescindibles con DAR y ANDAR',
          points: [
            'dar jeito (= venir bien: "Dá-te jeito amanhã às 17h?"), dar uma volta (= dar un paseo), dar os parabéns (= felicitar), dar-se bem/mal com (= llevarse bien/mal), dar conta de (= darse cuenta).',
            'andar + adjetivo / andar a + infinitivo (= llevar una temporada haciendo/estando así: "Ando cansado", "Ando a tirar a carta de condução").'
          ]
        }
      ],
      pitfall: 'En Portugal "tirar a carta" es sacarse el carné de conducir, "dar jeito" es venir bien y "ficar combinado" es quedar de acuerdo. ¡Y jamás digas *"houveram problemas"* ni *"está em Lisboa"* para un monumento!'
    },
    exercises: [
      {
        id: 'e10_01', moduleId: 10, type: 'mcq', skillTag: 'ter_de_pt', errorId: 'ext_ter_de_pt', difficulty: 1,
        prompt: 'Em português europeu padrão (DEPLE), qual é a forma preferida para expressar obrigação?',
        options: [
          'Amanhã tenho de ir renovar o cartão de cidadão.',
          'Amanhã tengo que ir renovar o cartão.',
          'Amanhã tenho a ir renovar o cartão.',
          'Amanhã devo de ir renovar o cartão.'
        ],
        answer: 0,
        speak: 'Amanhã tenho de ir renovar o cartão de cidadão.',
        explanation: 'En PT-PT se prefiere "ter de + infinitivo" (y "dever" va SIN preposición: "devo ir").'
      },
      {
        id: 'e10_02', moduleId: 10, type: 'fill', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 1,
        prompt: 'Completa con la expresión portuguesa "dar jeito" (= venir bien):',
        sentence: 'Quinta-feira à tarde ___ (dar + te) jeito para nos encontrarmos na Baixa?',
        answers: ['dá-te'],
        hint: '3.ª sing. presente + guion + te',
        speak: 'Quinta-feira à tarde dá-te jeito para nos encontrarmos na Baixa?',
        explanation: '"Dá-te jeito...?" es una de las preguntas más frecuentes en la vida cotidiana en Portugal.'
      },
      {
        id: 'e10_03', moduleId: 10, type: 'error_hunt', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 1,
        prompt: 'Detecta el error con el verbo "haver":',
        segments: ['No festival de verão', 'em Paredes de Coura', 'houveram concertos', 'até de madrugada.'],
        errorIndex: 2,
        correction: 'houve concertos',
        speak: 'No festival de verão em Paredes de Coura houve concertos até de madrugada.',
        explanation: '"Haver" existencial es SIEMPRE 3.ª singular ("houve concertos").'
      },
      {
        id: 'e10_04', moduleId: 10, type: 'mcq', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 1,
        prompt: 'O Palácio de Cristal ___ no Porto, a minha mochila ___ em cima da cadeira e eu hoje ___ em casa a descansar.',
        options: ['está / fica / quedo', 'fica / está / fico', 'fica / fica / estou', 'é / está / quedo'],
        answer: 1,
        speak: 'O Palácio de Cristal fica no Porto, a minha mochila está em cima da cadeira e eu hoje fico em casa a descansar.',
        explanation: 'Edificio permanente → fica; objeto móvil → está; quedarse → fico.'
      },
      {
        id: 'e10_05', moduleId: 10, type: 'mcq', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 2,
        prompt: 'Como te ___ com os teus novos colegas de casa em Coimbra? — Muito bem, somos super amigos!',
        options: ['dás', 'fazes', 'pões', 'andas'],
        answer: 0,
        speak: 'Como te dás com os teus novos colegas de casa em Coimbra?',
        explanation: '"Dar-se bem / mal com alguém" = llevarse bien / mal con alguien.'
      },
      {
        id: 'e10_06', moduleId: 10, type: 'fill', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Completa diferenciando pasado ("há"), futuro ("daqui a") y distancia ("a"):',
        sentence: 'Vivo em Braga ___ três anos, a minha faculdade fica ___ dez minutos a pé e vou viajar ___ duas semanas.',
        answers: ['há / a / daqui a', 'há, a, daqui a'],
        hint: 'pasado | distancia | futuro',
        speak: 'Vivo em Braga há três anos, a minha faculdade fica a dez minutos a pé e vou viajar daqui a duas semanas.',
        explanation: 'há (pasado), a (distancia), daqui a (futuro).'
      },
      {
        id: 'e10_07', moduleId: 10, type: 'match', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 1,
        prompt: 'Empareja cada expresión portuguesa con "dar" o "andar" con su significado:',
        pairs: [
          ['dar uma volta', 'dar un paseo'],
          ['dar os parabéns', 'felicitar'],
          ['dar jeito', 'venir bien / ser práctico'],
          ['andar a estudar', 'estar estudiando últimamente']
        ],
        explanation: 'Cuatro giros cotidianos que oirás a diario en Portugal.'
      },
      {
        id: 'e10_08', moduleId: 10, type: 'error_hunt', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 1,
        prompt: 'Localiza el error de portuñol:',
        segments: ['O meu hotel', 'estava tão confortável', 'que decidimos quedar', 'mais duas noites em Faro.'],
        errorIndex: 2,
        correction: 'que decidimos ficar',
        speak: 'O meu hotel estava tão confortável que decidimos ficar mais duas noites em Faro.',
        explanation: 'El verbo "quedar" no existe en portugués: "decidimos ficar mais duas noites".'
      },
      {
        id: 'e10_09', moduleId: 10, type: 'mcq', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 2,
        prompt: 'Ultimamente ___ a tirar a carta de condução e já só me falta o exame prático!',
        options: ['ando', 'fico de', 'dou', 'há'],
        answer: 0,
        speak: 'Ultimamente ando a tirar a carta de condução e já só me falta o exame prático!',
        explanation: '"Andar a + infinitivo" (en curso durante meses) + "tirar a carta de condução" (sacarse el carné en Portugal).'
      },
      {
        id: 'e10_10', moduleId: 10, type: 'order', skillTag: 'ter_de_pt', errorId: 'ext_ter_de_pt', difficulty: 1,
        prompt: 'Ordena esta frase cotidiana en Portugal:',
        tokens: ['Hoje', 'tenho de', 'passar', 'pelos correios', 'antes das seis.'],
        speak: 'Hoje tenho de passar pelos correios antes das seis.',
        explanation: 'Obligación PT-PT ("tenho de") + contracción ("pelos correios").'
      },
      {
        id: 'e10_11', moduleId: 10, type: 'mcq', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Quando soube que tinha passado no exame DEPLE, a Sara ___ emocionada e ___ sem palavras.',
        options: ['pôs-se / quedou', 'ficou / ficou', 'esteve / era', 'houve / ficou'],
        answer: 1,
        speak: 'Quando soube que tinha passado no exame DEPLE, a Sara ficou emocionada e ficou sem palavras.',
        explanation: 'Cambios de estado emocional se expresan siempre con "ficar" ("ficou emocionada", "ficou sem palavras").'
      },
      {
        id: 'e10_12', moduleId: 10, type: 'fill', skillTag: 'ter_de_pt', errorId: 'ext_ter_de_pt', difficulty: 2,
        prompt: 'Completa con "ter de" en Pretérito Perfeito (nós) y Futuro (eu):',
        sentence: 'Ontem ___ (nós, ter de) esperar uma hora; amanhã ___ (eu, ter de) sair mais cedo.',
        answers: ['tivemos de / terei de', 'tivemos de / vou ter de', 'tivemos de, terei de'],
        hint: 'tivemos de | terei de / vou ter de',
        speak: 'Ontem tivemos de esperar uma hora; amanhã terei de sair mais cedo.',
        explanation: 'tivemos de / terei de (o "vou ter de").'
      },
      {
        id: 'e10_13', moduleId: 10, type: 'mcq', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Não te preocupes: ___ muitas opções de alojamento em Setúbal e ___ autocarros de meia em meia hora.',
        options: ['há / há', 'hão / têm', 'houveram / há', 'existem / existem há'],
        answer: 0,
        speak: 'Há muitas opções de alojamento em Setúbal e há autocarros de meia em meia hora.',
        explanation: 'En escritura estándar y DEPLE, "há" es el existencial por excelencia (siempre singular).'
      },
      {
        id: 'e10_14', moduleId: 10, type: 'error_hunt', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Localiza el error en la expresión de tiempo transcurrido:',
        segments: ['O meu irmão', 'mudou-se para Aveiro', 'fazem dois anos', 'para estudar engenharia.'],
        errorIndex: 2,
        correction: 'faz dois anos (ou: há dois anos)',
        speak: 'O meu irmão mudou-se para Aveiro há dois anos para estudar engenharia.',
        explanation: '"Fazer" indicando tiempo transcurrido es IMPERSONAL → siempre singular ("faz dois anos" o "há dois anos").'
      },
      {
        id: 'e10_15', moduleId: 10, type: 'mcq', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 2,
        prompt: 'O sol está fantástico! Vamos ___ pelo Parque da Cidade antes de almoçar?',
        options: ['dar uma volta', 'fazer um jeito', 'andar de volta', 'ficar uma volta'],
        answer: 0,
        speak: 'Vamos dar uma volta pelo Parque da Cidade antes de almoçar?',
        explanation: '"Dar uma volta" = dar un paseo/una vuelta.'
      },
      {
        id: 'e10_16', moduleId: 10, type: 'fill', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Completa con "ficar" (quedar bien la ropa) y "haver" (condicional/fut. conj.):',
        sentence: 'Esse casaco azul ___ (ficar + te) muito bem! Se ___ (haver) no meu tamanho, também compro um.',
        answers: ['fica-te / houver', 'fica-te, houver', 'fica-te houver'],
        hint: '3.ª sing. pres. + te | Fut. Conj. de haver',
        speak: 'Esse casaco azul fica-te muito bem! Se houver no meu tamanho, também compro um.',
        explanation: '"Fica-te muito bem!" + "Se houver".'
      },
      {
        id: 'e10_17', moduleId: 10, type: 'mcq', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Qual a diferença entre "Onde é o concerto?" e "Onde fica o auditório?"',
        options: [
          'Eventos (concertos, festas, aulas) usam "ser" ("é"); edifícios/locais fixos usam "ficar" (ou "ser").',
          'É exatamente indiferente usar "estar" nos dois casos.',
          'Edifícios usam sempre "estar".',
          '"Ficar" só se usa para pessoas.'
        ],
        answer: 0,
        explanation: 'Eventos → "Onde é a festa? É no parque." Edificios/lugares fijos → "Onde fica o auditório? Fica na Avenida da Liberdade."'
      },
      {
        id: 'e10_18', moduleId: 10, type: 'transform', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Sustituye "existem" por "haver" (atención a la impersonalidad con auxiliar):',
        source: 'Devem existir várias rotas de autocarro para Sintra.',
        instruction: 'Reescribe con "haver" (recuerda poner "dever" en singular!):',
        answers: ['Deve haver várias rotas de autocarro para Sintra.', 'Deve haver várias rotas de autocarro para Sintra'],
        hint: 'Deve haver...',
        speak: 'Deve haver várias rotas de autocarro para Sintra.',
        explanation: 'Devem existir (plural) → Deve haver (singular impersonal).'
      },
      {
        id: 'e10_19', moduleId: 10, type: 'mcq', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 2,
        prompt: 'Qual é o sentido de "dar" em: "A janela do quarto dá para um jardim muito sossegado"?',
        options: [
          'Oferecer um presente.',
          'Ter vista / orientação para o jardim.',
          'Abrir automaticamente.',
          'Precisar de reparação.'
        ],
        answer: 1,
        speak: 'A janela do quarto dá para um jardim muito sossegado.',
        explanation: '"Dar para + lugar" = dar a / tener vistas a ("o quarto dá para a rua / para o mar").'
      },
      {
        id: 'e10_20', moduleId: 10, type: 'error_hunt', skillTag: 'ter_de_pt', errorId: 'ext_ter_de_pt', difficulty: 2,
        prompt: 'Detecta la preposición incorrecta con el verbo "dever":',
        segments: ['Para passar no exame,', 'os alunos devem de', 'praticar a compreensão oral', 'e a expressão escrita.'],
        errorIndex: 1,
        correction: 'os alunos devem',
        speak: 'Para passar no exame, os alunos devem praticar a compreensão oral e a expressão escrita.',
        explanation: 'En portugués, "ter DE + inf." lleva "de", pero "dever + inf." va SIN preposición ("devem praticar", nunca *"devem de praticar"*).'
      },
      {
        id: 'e10_21', moduleId: 10, type: 'mcq', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 2,
        prompt: 'Hoje é o aniversário do Tiago! Não te esqueças de lhe ___ os parabéns.',
        options: ['fazer', 'dar', 'pôr', 'ficar'],
        answer: 1,
        speak: 'Não te esqueças de lhe dar os parabéns.',
        explanation: 'Felicitar en portugués = "dar os parabéns a alguém" ("dar-lhe os parabéns").'
      },
      {
        id: 'e10_22', moduleId: 10, type: 'fill', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 2,
        prompt: 'Completa con "andar" (presente) y "ficar" (pretérito perfeito):',
        sentence: 'Ultimamente ___ (eu, andar) muito ocupado no trabalho, mas ontem ___ (nós, ficar) finalmente livres cedo.',
        answers: ['ando / ficámos', 'ando, ficámos', 'ando ficámos'],
        hint: '1.ª sing. pres. | 1.ª pl. perfeito PT-PT (-ámos)',
        speak: 'Ultimamente ando muito ocupado no trabalho, mas ontem ficámos finalmente livres cedo.',
        explanation: 'ando + ficámos (con acento agudo PT-PT!).'
      },
      {
        id: 'e10_23', moduleId: 10, type: 'mcq', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Combinámos o encontro por mensagem: "Ótimo, então ___ combinado para amanhã às 18h à porta da livraria!"',
        options: ['queda', 'fica', 'há', 'anda'],
        answer: 1,
        speak: 'Ótimo, então fica combinado para amanhã às dezoito horas à porta da livraria!',
        explanation: '"Fica combinado!" = ¡Quedamos así!'
      },
      {
        id: 'e10_24', moduleId: 10, type: 'order', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Ordena esta frase sobre duración en Portugal:',
        tokens: ['Estudo', 'português europeu', 'há', 'quase', 'dois anos.'],
        speak: 'Estudo português europeu há quase dois anos.',
        explanation: 'Presente + há + tiempo = acción iniciada en el pasado que continúa.'
      },
      {
        id: 'e10_25', moduleId: 10, type: 'mcq', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 2,
        prompt: 'O que significa "dar para + infinitivo" em: "Com 20 euros ainda dá para jantar bem numa tasca"?',
        options: [
          'Ser suficiente / ser possível ("alcanza para...").',
          'Faltar dinheiro.',
          'Ter vista para a tasca.',
          'Oferecer o jantar a outra pessoa.'
        ],
        answer: 0,
        speak: 'Com vinte euros ainda dá para jantar bem numa tasca.',
        explanation: '"Dá para + infinitivo" (= se puede / alcanza para) es omnipresente en Portugal ("Dá para pagar com cartão?").'
      },
      {
        id: 'e10_26', moduleId: 10, type: 'fill', skillTag: 'expressoes_dar', errorId: 'ext_expressoes_dar_andar', difficulty: 1,
        prompt: 'Completa la pregunta más útil al pagar en Portugal ("¿Se puede pagar con tarjeta?"):',
        sentence: 'Desculpe, ___ (dar) para pagar com multibanco?',
        answers: ['dá'],
        hint: '3.ª sing. presente de "dar"',
        speak: 'Desculpe, dá para pagar com multibanco?',
        explanation: '"Dá para pagar com multibanco?" (en Portugal la red nacional de cajeros y pagos con tarjeta se llama "Multibanco").'
      },
      {
        id: 'e10_27', moduleId: 10, type: 'error_hunt', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Detecta el error en la ubicación permanente:',
        segments: ['A Universidade de Coimbra', 'está no alto', 'da cidade desde', 'o século XIII.'],
        errorIndex: 1,
        correction: 'fica no alto (ou: situa-se no alto)',
        speak: 'A Universidade de Coimbra fica no alto da cidade desde o século treze.',
        explanation: 'Ubicación permanente de una universidad histórica → "fica" (no "está").'
      },
      {
        id: 'e10_28', moduleId: 10, type: 'match', skillTag: 'ficar_usos_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Une cada frase con "ficar" a su significado en español:',
        pairs: [
          ['Fiquei a saber ontem.', 'Me enteré ayer.'],
          ['Fica-te mesmo bem!', '¡Te queda genial!'],
          ['Ficámos na baixa.', 'Nos alojamos/quedamos en el centro.'],
          ['Ficou constipado.', 'Se resfrió.']
        ],
        explanation: 'Los 4 usos más productivos de "ficar" en el Portugués Europeo.'
      },
      {
        id: 'e10_29', moduleId: 10, type: 'mcq', skillTag: 'ficar_haver_pt', errorId: 'ext_ficar_haver_pt', difficulty: 2,
        prompt: 'Antigamente ___ muito menos carros na Avenida da Liberdade e as crianças ___ a brincar nos jardins.',
        options: ['haviam / andavam', 'havia / andavam', 'havia / quedavam', 'houve / andam'],
        answer: 1,
        speak: 'Antigamente havia muito menos carros na Avenida da Liberdade e as crianças andavam a brincar nos jardins.',
        explanation: 'havia (impersonal singular en imperfeito) + andavam a brincar (PT-PT).'
      },
      {
        id: 'e10_30', moduleId: 10, type: 'mcq', skillTag: 'ter_de_pt', errorId: 'ext_ter_de_pt', difficulty: 2,
        prompt: 'Se quiseres apanhar o Intercidades das 9h, ___ estar na estação às 8h45.',
        options: ['tens de', 'tens a', 'deves de', 'hás'],
        answer: 0,
        speak: 'Se quiseres apanhar o Intercidades das nove, tens de estar na estação às oito e quarenta e cinco.',
        explanation: 'Obligación natural en PT-PT: "tens de estar".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E11: CONECTORES, VOZ PASSIVA E DISCURSO INDIRETO NO DEPLE
  // =========================================================================
  {
    id: 11,
    code: 'E11',
    title: 'Conectores, Passiva e Discurso Indireto',
    subtitle: 'Coesão B1, particípio "aceite" (PT-PT), passiva com "se" e relato de conversas',
    estMinutes: 55,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'Aprende a enlazar párrafos con cohesión B1, usar correctamente la voz pasiva europea ("foi aceite", "foram aceites", "vendem-se") y relatar conversaciones en estilo indirecto.',
      blocks: [
        {
          heading: '1. Conectores clave para las redacciones del DEPLE B1',
          points: [
            'Adición: além disso, também, não só... mas também, por outro lado.',
            'Oposición: mas, porém, contudo, todavia (¡= sin embargo, NO todavía!), no entanto.',
            'Concesión: embora / ainda que (+ Conjuntivo) vs apesar de (+ infinitivo o sustantivo).',
            'Causa y Consecuencia: porque, visto que, uma vez que, devido a (+ nome) | portanto, por isso, assim, consequentemente, de modo que.'
          ]
        },
        {
          heading: '2. Voz Passiva en Portugués Europeo',
          points: [
            'Passiva analítica: SER + particípio concordado + por/pelo/pela ("A ponte foi inaugurada pelo Presidente").',
            'Participios cortos típicos de PT-PT con SER/ESTAR: aceite (invariable en género: "a proposta foi aceite", "os pedidos foram aceites"), entregue, pago, aceso, eleito, impresso.',
            'Passiva sintética (con "se"): concuerda con el sujeto paciente plural ("Arrendam-se quartos", "Publicaram-se os resultados").'
          ]
        },
        {
          heading: '3. Discurso Indireto (cambios esenciales en pasado)',
          points: [
            'Presente → Imperfeito ("Estou em Lisboa" → disse que estava em Lisboa).',
            'Perfeito Simples → Mais-que-perfeito ("Comprei o bilhete" → disse que tinha comprado o bilhete).',
            'Futuro → Condicional / ia + inf. ("Virei amanhã" → disse que viria no dia seguinte).',
            'Imperativo → Imperfeito do Conjuntivo ("Envia o e-mail!" → pediu que enviasse o e-mail).'
          ]
        }
      ],
      pitfall: 'En Portugal, el participio pasivo de "aceitar" es siempre "aceite" ("A candidatura foi aceite", "As propostas foram aceites"). Y recuerda: "ainda" = todavía, "todavia" = sin embargo!'
    },
    exercises: [
      {
        id: 'e11_01', moduleId: 11, type: 'mcq', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 1,
        prompt: 'A casa no centro histórico tem muito charme; ___, ___ precisa de obras na cozinha.',
        options: ['ainda / todavia', 'todavia / ainda', 'pero / ainda', 'portanto / todavia'],
        answer: 1,
        speak: 'A casa no centro histórico tem muito charme; todavia, ainda precisa de obras na cozinha.',
        explanation: '"Todavia" = sin embargo; "ainda" = todavía/aún.'
      },
      {
        id: 'e11_02', moduleId: 11, type: 'mcq', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'Em português europeu: "A minha candidatura ao mestrado foi ___ e os documentos já foram ___ na secretaria."',
        options: ['aceitada / entregados', 'aceite / entregues', 'aceita / entregados', 'aceite / entregadas'],
        answer: 1,
        speak: 'A minha candidatura ao mestrado foi aceite e os documentos já foram entregues na secretaria.',
        explanation: 'En PT-PT con SER: "foi aceite" (invariable en género) y "foram entregues".'
      },
      {
        id: 'e11_03', moduleId: 11, type: 'fill', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'Pasa a Discurso Indireto: O senhorio disse: "Hoje reparo a torneira."',
        sentence: 'O senhorio disse que ___ (nesse dia) ___ (reparar) a torneira.',
        answers: ['nesse dia / reparava', 'naquele dia / reparava', 'nesse dia, reparava'],
        hint: 'hoje → nesse/naquele dia | presente → imperfeito',
        speak: 'O senhorio disse que nesse dia reparava a torneira.',
        explanation: 'hoje → nesse/naquele dia; reparo → reparava.'
      },
      {
        id: 'e11_04', moduleId: 11, type: 'error_hunt', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 1,
        prompt: 'Detecta el conector en español infiltrado:',
        segments: ['O bilhete de comboio', 'estava em promoção,', 'entonces comprámos', 'logo ida e volta para o Porto.'],
        errorIndex: 2,
        correction: 'por isso comprámos (ou: portanto comprámos)',
        speak: 'O bilhete de comboio estava em promoção, por isso comprámos logo ida e volta para o Porto.',
        explanation: 'En portugués "entonces" no existe: usa "por isso", "portanto" o "então".'
      },
      {
        id: 'e11_05', moduleId: 11, type: 'mcq', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: '___ do vento forte na costa, o passeio de barco até às Berlengas realizou-se sem problemas.',
        options: ['Embora', 'Apesar', 'Ainda que', 'Contudo'],
        answer: 1,
        speak: 'Apesar do vento forte na costa, o passeio de barco até às Berlengas realizou-se sem problemas.',
        explanation: 'Ante sustantivo ("o vento forte") se usa "Apesar de" (de + o = do).'
      },
      {
        id: 'e11_06', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'A empregada perguntou-me: "Quer fatura com número de contribuinte?" → Em discurso indireto:',
        options: [
          'A empregada perguntou-me se eu queria fatura com número de contribuinte.',
          'A empregada perguntou-me que eu quero fatura com número de contribuinte.',
          'A empregada perguntou-me se eu quero ontem fatura.',
          'A empregada perguntou-me quando eu queria fatura.'
        ],
        answer: 0,
        speak: 'A empregada perguntou-me se eu queria fatura com número de contribuinte.',
        explanation: 'Pregunta de sí/no → "perguntou-me se" + Presente pasa a Imperfeito ("queria").'
      },
      {
        id: 'e11_07', moduleId: 11, type: 'match', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 1,
        prompt: 'Empareja cada conector B1 con su función:',
        pairs: [
          ['visto que', 'Causa'],
          ['no entanto', 'Oposición'],
          ['além disso', 'Adición'],
          ['portanto', 'Consecuencia']
        ],
        explanation: 'Cuatro conectores que estructuran cualquier ensayo del DEPLE.'
      },
      {
        id: 'e11_08', moduleId: 11, type: 'error_hunt', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'Localiza el error de concordancia en voz pasiva sintética:',
        segments: ['No site da universidade', 'publicou-se ontem', 'todas as listas', 'de alunos colocados.'],
        errorIndex: 1,
        correction: 'publicaram-se ontem',
        speak: 'No site da universidade publicaram-se ontem todas as listas de alunos colocados.',
        explanation: 'Pasiva sintética con sujeto plural ("todas as listas") → "publicaram-se".'
      },
      {
        id: 'e11_09', moduleId: 11, type: 'transform', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'Pasa esta frase activa a voz pasiva analítica:',
        source: 'A Câmara Municipal renovou o mercado do Bolhão.',
        instruction: 'Empieza por "O mercado do Bolhão..."',
        answers: ['O mercado do Bolhão foi renovado pela Câmara Municipal.', 'O mercado do Bolhão foi renovado pela Câmara Municipal'],
        hint: 'foi renovado + por + a',
        speak: 'O mercado do Bolhão foi renovado pela Câmara Municipal.',
        explanation: 'renovou → foi renovado; por + a = pela.'
      },
      {
        id: 'e11_10', moduleId: 11, type: 'fill', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'Completa con el conector de causa ante sustantivo ("devido a" + crase) y consecuencia ("por isso"):',
        sentence: 'O elétrico parou ___ avaria na linha; ___, tivemos de seguir a pé.',
        answers: ['devido à / por isso', 'devido à, por isso'],
        hint: 'devido a + a avaria | conector de consecuencia',
        speak: 'O elétrico parou devido à avaria na linha; por isso, tivemos de seguir a pé.',
        explanation: 'devido à avaria (crase) + por isso.'
      },
      {
        id: 'e11_11', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'O meu amigo disse: "Ontem comprei este livro na Feira do Livro." → Indireto:',
        options: [
          'O meu amigo disse que no dia anterior tinha comprado aquele livro na Feira do Livro.',
          'O meu amigo disse que ontem comprou este livro na Feira do Livro.',
          'O meu amigo disse que no dia seguinte compraria aquele livro.',
          'O meu amigo disse que no dia anterior comprava este livro.'
        ],
        answer: 0,
        speak: 'O meu amigo disse que no dia anterior tinha comprado aquele livro na Feira do Livro.',
        explanation: 'ontem → no dia anterior; comprei → tinha comprado; este → aquele.'
      },
      {
        id: 'e11_12', moduleId: 11, type: 'order', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'Ordena esta oración argumentativa DEPLE:',
        tokens: ['Por um lado,', 'viver no centro', 'é muito prático;', 'por outro lado,', 'as rendas são elevadas.'],
        speak: 'Por um lado, viver no centro é muito prático; por outro lado, as rendas são elevadas.',
        explanation: 'Estructura perfecta para ensayos de ventajas y desventajas.'
      },
      {
        id: 'e11_13', moduleId: 11, type: 'mcq', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'A ponte sobre o rio Mondego está a ser ___ para melhorar o acesso pedonal.',
        options: ['alargar', 'alargada', 'alargado', 'alargando'],
        answer: 1,
        speak: 'A ponte sobre o rio Mondego está a ser alargada para melhorar o acesso pedonal.',
        explanation: 'Pasiva progresiva PT-PT: "está a ser + particípio feminino" ("alargada", concordando con "a ponte").'
      },
      {
        id: 'e11_14', moduleId: 11, type: 'error_hunt', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 1,
        prompt: 'Detecta la confusión entre "mas" y "mais":',
        segments: ['O pequeno-almoço do hotel', 'era simples,', 'mais o sumo de laranja natural', 'estava excelente.'],
        errorIndex: 2,
        correction: 'mas o sumo de laranja natural',
        speak: 'O pequeno-almoço do hotel era simples, mas o sumo de laranja natural estava excelente.',
        explanation: 'Conjunción adversativa (= pero) es siempre "mas" (sin "i").'
      },
      {
        id: 'e11_15', moduleId: 11, type: 'fill', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'Pasa a Discurso Indireto: A médica disse-me: "Tome este medicamento depois do almoço."',
        sentence: 'A médica disse-me que ___ (tomar) ___ (aquele) medicamento depois do almoço.',
        answers: ['tomasse / aquele', 'tomasse, aquele', 'tomasse aquele'],
        hint: 'Imperativo → Imp. Conj. | este → aquele',
        speak: 'A médica disse-me que tomasse aquele medicamento depois do almoço.',
        explanation: 'tome → tomasse; este → aquele.'
      },
      {
        id: 'e11_16', moduleId: 11, type: 'mcq', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'O curso decorre em regime pós-laboral, ___ os alunos que trabalham durante o dia podem frequentá-lo.',
        options: ['embora', 'de modo que', 'apesar de', 'todavia'],
        answer: 1,
        speak: 'O curso decorre em regime pós-laboral, de modo que os alunos que trabalham durante o dia podem frequentá-lo.',
        explanation: '"De modo que" (+ Indicativo) expresa consecuencia práctica.'
      },
      {
        id: 'e11_17', moduleId: 11, type: 'mcq', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'Todas as despesas de água e eletricidade já estão ___ e as propostas dos moradores foram ___.',
        options: ['pagadas / aceitadas', 'pagas / aceites', 'pagos / aceite', 'pagas / aceitadas'],
        answer: 1,
        speak: 'Todas as despesas já estão pagas e as propostas dos moradores foram aceites.',
        explanation: 'Con ESTAR/SER en PT-PT: "pagas" y "aceites" (plural de "aceite").'
      },
      {
        id: 'e11_18', moduleId: 11, type: 'transform', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'Pasa a Discurso Indireto:',
        source: 'O Rui garantiu: "Amanhã entregarei o relatório."',
        instruction: 'Empieza por "O Rui garantiu que..."',
        answers: ['O Rui garantiu que no dia seguinte entregaria o relatório.', 'O Rui garantiu que entregaria o relatório no dia seguinte.', 'O Rui garantiu que no dia seguinte entregaria o relatório'],
        hint: 'amanhã → no dia seguinte; entregarei → entregaria',
        speak: 'O Rui garantiu que no dia seguinte entregaria o relatório.',
        explanation: 'Futuro ("entregarei") → Condicional ("entregaria"); amanhã → no dia seguinte.'
      },
      {
        id: 'e11_19', moduleId: 11, type: 'mcq', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'Podes levar o meu dicionário para casa ___ mo devolvas antes do teste de sexta.',
        options: ['desde que', 'visto que', 'portanto', 'além disso'],
        answer: 0,
        speak: 'Podes levar o meu dicionário para casa desde que mo devolvas antes do teste de sexta.',
        explanation: '"Desde que" (+ Conjuntivo) = con tal de que / siempre que.'
      },
      {
        id: 'e11_20', moduleId: 11, type: 'error_hunt', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'Detecta la falta de adaptación verbal en estilo indirecto:',
        segments: ['Ontem a Sofia contou-me', 'que está muito feliz', 'porque na semana anterior', 'ganhou uma bolsa para Lisboa.'],
        errorIndex: 3,
        correction: 'tinha ganho uma bolsa (ou: tinha ganhado)',
        speak: 'Ontem a Sofia contou-me que estava muito feliz porque na semana anterior tinha ganho uma bolsa para Lisboa.',
        explanation: 'Al referir un hecho anterior al momento del relato ("na semana anterior"), se usa Mais-que-perfeito ("tinha ganho").'
      },
      {
        id: 'e11_21', moduleId: 11, type: 'fill', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'Completa con el equivalente portugués de "es decir" y "además":',
        sentence: 'O museu fecha às segundas, ___ só abre de terça a domingo; ___, a entrada é gratuita ao domingo de manhã.',
        answers: ['ou seja / além disso', 'isto é / além disso', 'ou seja, além disso'],
        hint: 'ou seja / isto é | além disso',
        speak: 'O museu fecha às segundas, ou seja, só abre de terça a domingo; além disso, a entrada é gratuita ao domingo de manhã.',
        explanation: 'ou seja / isto é (= es decir) + além disso (= además).'
      },
      {
        id: 'e11_22', moduleId: 11, type: 'mcq', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: '___ estava um dia lindo de sol, decidimos ir almoçar a Cascais de comboio.',
        options: ['Como', 'Porque (início absoluto)', 'Portanto', 'Contudo'],
        answer: 0,
        speak: 'Como estava um dia lindo de sol, decidimos ir almoçar a Cascais de comboio.',
        explanation: 'Al inicio de oración causal, "Como" es el conector más natural y normativo.'
      },
      {
        id: 'e11_23', moduleId: 11, type: 'match', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'Relaciona el tiempo del Discurso Direto con su cambio al Discurso Indireto (pasado):',
        pairs: [
          ['Presente ("vou")', 'Imperfeito ("ia")'],
          ['Perfeito ("fui")', 'Mais-que-perfeito ("tinha ido")'],
          ['Futuro ("irei")', 'Condicional ("iria")'],
          ['Imperativo ("vá!")', 'Imperfeito do Conjuntivo ("fosse")']
        ],
        explanation: 'Tabla esencial de los 4 cambios de tiempo del Discurso Indireto.'
      },
      {
        id: 'e11_24', moduleId: 11, type: 'mcq', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'Os bilhetes para o Festival de Fado ___ esgotados em menos de duas horas.',
        options: ['ficaram / foram', 'houveram', 'tinham de ser ontem', 'estavam a'],
        answer: 0,
        speak: 'Os bilhetes para o Festival de Fado ficaram esgotados em menos de duas horas.',
        explanation: 'Tanto "ficaram esgotados" (resultado) como "foram esgotados" son correctas y naturales.'
      },
      {
        id: 'e11_25', moduleId: 11, type: 'order', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'Ordena esta frase pasiva sobre patrimonio portugués:',
        tokens: ['O Mosteiro', 'dos Jerónimos', 'foi classificado', 'como Património Mundial', 'pela UNESCO.'],
        speak: 'O Mosteiro dos Jerónimos foi classificado como Património Mundial pela UNESCO.',
        explanation: 'Voz pasiva analítica en pasado con agente ("pela UNESCO").'
      },
      {
        id: 'e11_26', moduleId: 11, type: 'fill', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'Completa diferenciando "enquanto" (mientras) y "assim que" (en cuanto):',
        sentence: '___ eu faço o café, podes pôr a mesa; ___ estiver pronto, chamamos os outros.',
        answers: ['Enquanto / assim que', 'Enquanto, assim que'],
        hint: 'simultaneidad | inmediatez futura',
        speak: 'Enquanto eu faço o café, podes pôr a mesa; assim que estiver pronto, chamamos os outros.',
        explanation: '¡Atento a este falso amigo! Enquanto = mientras; assim que / logo que = en cuanto.'
      },
      {
        id: 'e11_27', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto_pt', errorId: 'ext_discurso_indireto_pt', difficulty: 2,
        prompt: 'A rececionista perguntou: "A que horas chega o seu voo?" → Em discurso indireto:',
        options: [
          'A rececionista perguntou-me a que horas chegava o meu voo.',
          'A rececionista perguntou-me se a que horas chega o meu voo.',
          'A rececionista perguntou-me que a que horas chegava o seu voo.',
          'A rececionista perguntou-me a que horas chegou o meu voo.'
        ],
        answer: 0,
        speak: 'A rececionista perguntou-me a que horas chegava o meu voo.',
        explanation: 'Conserva el interrogativo ("a que horas", sin "se"), pasa "chega" a "chegava" y "seu" a "meu".'
      },
      {
        id: 'e11_28', moduleId: 11, type: 'error_hunt', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'Detecta el error estructural tras el conector concesivo:',
        segments: ['Apesar de que', 'o bilhete era caro,', 'não quisemos perder', 'o concerto de Mariza em Lisboa.'],
        errorIndex: 0,
        correction: 'Embora o bilhete fosse (ou: Apesar de o bilhete ser)',
        speak: 'Embora o bilhete fosse caro, não quisemos perder o concerto de Mariza em Lisboa.',
        explanation: 'Evita *"apesar de que"*: usa "Embora + Conjuntivo" o "Apesar de + Infinitivo".'
      },
      {
        id: 'e11_29', moduleId: 11, type: 'mcq', skillTag: 'conectores_pt', errorId: 'ext_conectores_pt', difficulty: 2,
        prompt: 'A cozinha alentejana é famosa pelos seus pratos tradicionais, ___ a açorda e as migas.',
        options: ['nomeadamente', 'contudo', 'portanto', 'senão'],
        answer: 0,
        speak: 'A cozinha alentejana é famosa pelos seus pratos tradicionais, nomeadamente a açorda e as migas.',
        explanation: '"Nomeadamente" (= concretamente / en particular) introduce ejemplos con elegancia.'
      },
      {
        id: 'e11_30', moduleId: 11, type: 'mcq', skillTag: 'passiva_aceite', errorId: 'ext_passiva_aceite_pt', difficulty: 2,
        prompt: 'Num anúncio de escola em Portugal: "___ aulas individuais e de grupo para preparação do DEPLE."',
        options: ['Oferece-se', 'Oferecem-se', 'Se oferece', 'Oferecendo-se'],
        answer: 1,
        speak: 'Oferecem-se aulas individuais e de grupo para preparação do DEPLE.',
        explanation: 'Pasiva sintética con sujeto plural ("aulas") → "Oferecem-se aulas".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E12: CULTURA PORTUGUESA, ORTOGRAFIA PT-PT E INTEGRAÇÃO DEPLE B1
  // =========================================================================
  {
    id: 12,
    code: 'E12',
    title: 'Cultura Portuguesa e Integração DEPLE B1',
    subtitle: 'Ortografia PT-PT (AO90), cultura de Portugal, registo DEPLE e revisão global',
    estMinutes: 55,
    level: 'Exame DEPLE B1',
    lesson: {
      summary: 'Cierra tu preparación europea dominando la ortografía PT-PT vigente (AO90), los referentes culturales que aparecen en las pruebas CAPLE DEPLE y ejercicios integradores completos.',
      blocks: [
        {
          heading: '1. Ortografía PT-PT según el Acordo Ortográfico (AO90)',
          points: [
            'Desaparecen consonantes mudas (que no se pronuncian): ótimo (antes óptimo), diretor (antes director), ação (antes acção), atividade, direção, receção, elétrico, adotar.',
            'Se MANTIENEN consonantes que sí se pronuncian en Portugal: facto (BR: fato), contacto (BR: contato), perspetiva/perspectiva, espetáculo, secção.',
            'Sin tilde en ditongos abertos paroxítonos (ideia, europeia, assembleia) ni en hiatos ee/oo (leem, veem, deem, voo). Se mantiene acento diferencial en: pôr/por, pôde/pode, têm/tem, vêm/vem y -ámos (PT-PT pasado!).'
          ]
        },
        {
          heading: '2. Cultura y geografía portuguesa frecuente en el DEPLE',
          points: [
            'Feriados emblemáticos: 25 de Abril (Dia da Liberdade — Revolução dos Cravos de 1974), 10 de Junho (Dia de Portugal, de Camões e das Comunidades Portuguesas), Santo António (Lisboa, 13 de junho) y São João (Porto, 24 de junho).',
            'Patrimonio: Fado (Lisboa y Coimbra), Cante Alentejano, azulejos, calçada portuguesa, Douro Vinhateiro, Sintra, Açores y Madeira.',
            'Servicios en Portugal: SNS (saúde), CP (comboios), CTT (correios), Finanças / NIF (contribuinte), Loja do Cidadão, Livro de Reclamações.'
          ]
        },
        {
          heading: '3. Fórmulas de oro para las 2 tareas escritas del DEPLE',
          points: [
            'Tarea informal (amigo/familia): "Olá, [Nome]! Tudo bem contigo?", "Escrevo-te para...", "Um grande abraço / Beijinhos,".',
            'Tarea formal (institución/empresa/queja): "Exmo.(a) Senhor(a)...", "Venho por este meio...", "Gostaria de solicitar...", "Agradeço-lhe desde já a atenção dispensada.", "Com os melhores cumprimentos,".'
          ]
        }
      ],
      pitfall: 'En Portugal, escribir "fato" cuando quieres decir "hecho" significa "traje de chaqueta"! En PT-PT "hecho" se escribe siempre "facto" (con C) y "contacto" también mantiene la C.'
    },
    exercises: [
      {
        id: 'e12_01', moduleId: 12, type: 'mcq', skillTag: 'ortografia_pt_ao90', errorId: 'ext_ortografia_pt_ao90', difficulty: 2,
        prompt: 'Segundo o Acordo Ortográfico em Portugal (PT-PT), qual grupo está 100% correto?',
        options: [
          'óptimo, director, acção, facto',
          'ótimo, diretor, ação, facto',
          'ótimo, diretor, ação, fato (no sentido de "hecho")',
          'óptimo, diretor, ação, contacto'
        ],
        answer: 1,
        explanation: 'En PT-PT AO90 caen las mudas (ótimo, diretor, ação), pero "facto" y "contacto" mantienen la "c" porque se pronuncia en Portugal.'
      },
      {
        id: 'e12_02', moduleId: 12, type: 'mcq', skillTag: 'cultura_pt', errorId: 'ext_registo_deple_formal', difficulty: 1,
        prompt: 'O que se celebra em Portugal no feriado nacional de 25 de Abril?',
        options: [
          'O Dia da Liberdade (Revolução dos Cravos de 1974, que restaurou a democracia).',
          'O Dia de Camões e das Comunidades (esse é a 10 de junho).',
          'As festas de São João no Porto.',
          'O início do ano letivo universitário.'
        ],
        answer: 0,
        explanation: 'El 25 de Abril celebra la Revolución de los Claveles de 1974 (Dia da Liberdade); el 10 de Junho es el Dia de Portugal y de Camões.'
      },
      {
        id: 'e12_03', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Ontem ___ a Sintra de comboio; embora ___ um bocado de nevoeiro, ___ imenso do passeio!',
        options: [
          'fomos / estava / gostamos',
          'fomos / estivesse / gostámos',
          'íamos / esteve / gostámos',
          'temos ido / estivesse / gostámos'
        ],
        answer: 1,
        speak: 'Ontem fomos a Sintra de comboio; embora estivesse um bocado de nevoeiro, gostámos imenso do passeio!',
        explanation: 'Perfeito Simples ("fomos"), "embora" en pasado ("estivesse") y acento PT-PT ("gostámos").'
      },
      {
        id: 'e12_04', moduleId: 12, type: 'error_hunt', skillTag: 'registo_deple', errorId: 'ext_registo_deple_formal', difficulty: 1,
        prompt: 'Detecta la fórmula inadecuada en un correo formal dirigido al director de una escuela en Portugal:',
        segments: ['Exmo. Senhor Diretor,', 'gostaria de obter informações', 'sobre o curso intensivo de verão.', 'Beijinhos e até breve!'],
        errorIndex: 3,
        correction: 'Com os melhores cumprimentos,',
        speak: 'Exmo. Senhor Diretor, gostaria de obter informações sobre o curso intensivo de verão. Com os melhores cumprimentos.',
        explanation: 'En un correo formal DEPLE la despedida estándar en Portugal es "Com os melhores cumprimentos," (nunca "Beijinhos").'
      },
      {
        id: 'e12_05', moduleId: 12, type: 'fill', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Completa con Futuro do Conjuntivo ("chegar") y contracción con crase ("estação"):',
        sentence: 'Quando ___ (tu, chegar) ___ estação do Oriente, liga-me que eu vou buscar-te.',
        answers: ['chegares / à', 'chegares, à', 'chegares à'],
        hint: 'Fut. Conj. (tu) | chegar A + a estação',
        speak: 'Quando chegares à estação do Oriente, liga-me que eu vou buscar-te.',
        explanation: 'chegares (Fut. Conj.) + à estação (crase).'
      },
      {
        id: 'e12_06', moduleId: 12, type: 'match', skillTag: 'cultura_pt', errorId: 'ext_registo_deple_formal', difficulty: 1,
        prompt: 'Relaciona cada sigla o institución portuguesa con su función diaria:',
        pairs: [
          ['CP (Comboios de Portugal)', 'Red ferroviaria nacional'],
          ['CTT', 'Servicio postal (correos)'],
          ['SNS', 'Servicio Nacional de Salud pública'],
          ['CAPLE / DEPLE', 'Certificación oficial de Portugués B1']
        ],
        explanation: 'Cuatro siglas que aparecen constantemente en lecturas y tareas prácticas en Portugal.'
      },
      {
        id: 'e12_07', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Não ___ o e-mail ontem porque ___ sem internet em casa, mas já ___ hoje de manhã!',
        options: [
          'enviei-te / estava / enviei-o',
          'te enviei / estive / o enviei',
          'te enviei / estava / enviei-o',
          'enviei-te / estive / o enviei'
        ],
        answer: 1,
        speak: 'Não te enviei o e-mail ontem porque estive sem internet em casa, mas já o enviei hoje de manhã!',
        explanation: '"Não" y "já" exigen ambos próclise: "Não te enviei" y "já o enviei".'
      },
      {
        id: 'e12_08', moduleId: 12, type: 'error_hunt', skillTag: 'ortografia_pt_ao90', errorId: 'ext_ortografia_pt_ao90', difficulty: 2,
        prompt: 'Detecta la grafía anterior al AO90 en este texto portugués:',
        segments: ['O novo director', 'da biblioteca municipal', 'organizou uma atividade', 'ótima para os leitores.'],
        errorIndex: 0,
        correction: 'O novo diretor',
        speak: 'O novo diretor da biblioteca municipal organizou uma atividade ótima para os leitores.',
        explanation: 'En "diretor" la "c" era muda y cayó con el AO90 (igual que "atividade" y "ótima").'
      },
      {
        id: 'e12_09', moduleId: 12, type: 'fill', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Completa con "estar a + inf." y "ter de":',
        sentence: 'Agora ___ (eu, estar a + preparar) as malas porque amanhã ___ (eu, ter de) apanhar o voo das sete.',
        answers: ['estou a preparar / tenho de', 'estou a preparar, tenho de'],
        hint: 'progresivo PT-PT | obligación PT-PT',
        speak: 'Agora estou a preparar as malas porque amanhã tenho de apanhar o voo das sete.',
        explanation: 'estou a preparar + tenho de.'
      },
      {
        id: 'e12_10', moduleId: 12, type: 'mcq', skillTag: 'cultura_pt', errorId: 'ext_registo_deple_formal', difficulty: 1,
        prompt: 'Em junho celebram-se os Santos Populares em Portugal com sardinhas assadas e música nas ruas. Que santo se festeja sobretudo em Lisboa (13 de junho) e qual no Porto (24 de junho)?',
        options: [
          'Santo António em Lisboa e São João no Porto.',
          'São João em Lisboa e Santo António no Porto.',
          'São Pedro em Lisboa e Natal no Porto.',
          '25 de Abril em Lisboa e 10 de Junho no Porto.'
        ],
        answer: 0,
        explanation: 'Santo António (12–13 de junio) llena los barrios de Lisboa (Alfama, Bica, Mouraria) y São João (23–24 de junio) celebra la gran noche de Oporto.'
      },
      {
        id: 'e12_11', moduleId: 12, type: 'order', skillTag: 'registo_deple', errorId: 'ext_registo_deple_formal', difficulty: 2,
        prompt: 'Ordena esta apertura clásica de carta formal DEPLE:',
        tokens: ['Venho', 'por este meio', 'solicitar', 'o cancelamento', 'da minha inscrição.'],
        speak: 'Venho por este meio solicitar o cancelamento da minha inscrição.',
        explanation: 'Fórmula de inicio oficial de máxima puntuación en el DEPLE.'
      },
      {
        id: 'e12_12', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 3,
        prompt: '[Integração DEPLE] Antes de nós ___ o alojamento, convém que ___ se ___ estacionamento gratuito por perto.',
        options: [
          'reservamos / verificamos / há',
          'reservarmos / verifiquemos / há',
          'reservemos / verificarmos / haja',
          'reservarmos / verifiquemos / houver'
        ],
        answer: 1,
        speak: 'Antes de nós reservarmos o alojamento, convém que verifiquemos se há estacionamento gratuito por perto.',
        explanation: 'Antes de + Inf. Pessoal ("reservarmos") + convém que + Pres. Conj. ("verifiquemos") + pregunta indirecta con "se" ("se há").'
      },
      {
        id: 'e12_13', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Encuentra el único error en este fragmento de correo a un amigo:',
        segments: ['Olá, Rita!', 'Tenho imensas saudades tuas!', 'Se vieres ao Porto no verão,', 'fico muito contente de ver-te e vamos a jantar na Ribeira.'],
        errorIndex: 3,
        correction: 'e vamos jantar na Ribeira.',
        speak: 'Se vieres ao Porto no verão, fico muito contente de te ver e vamos jantar na Ribeira.',
        explanation: 'Futuro perifrástico en portugués nunca lleva "a": "vamos jantar" (no *"vamos a jantar"*).'
      },
      {
        id: 'e12_14', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Se eu ___ mais perto da praia, ___ a nadar todos os dias antes de ir trabalhar.',
        options: ['morara / ia', 'morasse / ia', 'more / irei', 'morava / iria'],
        answer: 1,
        speak: 'Se eu morasse mais perto da praia, ia a nadar todos os dias antes de ir trabalhar.',
        explanation: 'Condicional hipotética natural en PT-PT: Se + morasse (-sse), ia (o iria).'
      },
      {
        id: 'e12_15', moduleId: 12, type: 'fill', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Completa con "connosco", "dá jeito" y "puder":',
        sentence: 'Se ___ (você/3.ª sing., poder) vir ___ (com nós) no sábado, diga-nos a que horas lhe ___ (dar jeito).',
        answers: ['puder / connosco / dá jeito', 'puder, connosco, dá jeito'],
        hint: 'Fut. Conj. | 2 N en PT-PT | 3.ª sing. pres.',
        speak: 'Se puder vir connosco no sábado, diga-nos a que horas lhe dá jeito.',
        explanation: 'Combina 3 señas de identidad del PT-PT: puder, connosco, dá jeito.'
      },
      {
        id: 'e12_16', moduleId: 12, type: 'mcq', skillTag: 'ortografia_pt_ao90', errorId: 'ext_ortografia_pt_ao90', difficulty: 2,
        prompt: 'Em Portugal, qual é a diferença entre "fato" e "facto"?',
        options: [
          '"Fato" = traje de chaqueta (roupa); "facto" = hecho (acontecimento real).',
          'São sinónimos perfeitos em Portugal.',
          '"Facto" deixou de existir com o Acordo Ortográfico.',
          '"Fato" significa fado tradicional.'
        ],
        answer: 0,
        explanation: 'En Portugal ambos conviven con significados completamente distintos: "vestir um fato" vs "é um facto comprovado".'
      },
      {
        id: 'e12_17', moduleId: 12, type: 'transform', skillTag: 'registo_deple', errorId: 'ext_registo_deple_formal', difficulty: 2,
        prompt: 'Pasa esta frase informal a registro formal DEPLE:',
        source: 'Manda-me o preço do quarto quando puderes, obrigado!',
        instruction: 'Empieza por "Gostaria que me enviasse..." o "Poderia enviar-me...":',
        answers: ['Poderia enviar-me o preço do quarto quando puder, por favor?', 'Poderia enviar-me o preço do quarto, por favor?', 'Gostaria que me enviasse o preço do quarto, por favor.'],
        hint: 'Poderia enviar-me o preço do quarto, por favor?',
        speak: 'Poderia enviar-me o preço do quarto, por favor?',
        explanation: 'Sustituir "manda-me" por "Poderia enviar-me / Gostaria que me enviasse" adecua perfectamente el tono al registro formal.'
      },
      {
        id: 'e12_18', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] A minha colega ___ o portátil ontem; embora ___ barato, ___ funcionar maravilhosamente!',
        options: [
          'comprou / era / está a',
          'comprou / fosse / está a',
          'tem comprado / fosse / está',
          'comprou / seja / está a'
        ],
        answer: 1,
        speak: 'A minha colega comprou o portátil ontem; embora fosse barato, está a funcionar maravilhosamente!',
        explanation: 'Perfeito Simples ("comprou") + "embora" en pasado ("fosse") + progresivo PT-PT ("está a funcionar").'
      },
      {
        id: 'e12_19', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Detecta el error oculto:',
        segments: ['O livro de reclamações', 'está disponível', 'em todas as lojas,', 'mas felizmente nunca precisei usá-lo (falta prep. PT-PT).'],
        errorIndex: 3,
        correction: 'nunca precisei de o usar / de usá-lo',
        speak: 'O livro de reclamações está disponível em todas as lojas, mas felizmente nunca precisei de o usar.',
        explanation: 'En Portugués Europeo estándar "precisar DE + infinitivo" lleva siempre la preposición "de" ("precisei de o usar / de usá-lo").'
      },
      {
        id: 'e12_20', moduleId: 12, type: 'mcq', skillTag: 'cultura_pt', errorId: 'ext_registo_deple_formal', difficulty: 2,
        prompt: 'Em Portugal, o que é o "Livro de Reclamações" (físico ou eletrónico)?',
        options: [
          'Um livro obrigatório em todos os estabelecimentos comerciais onde qualquer consumidor pode registar uma queixa oficial.',
          'Um romance clássico da literatura portuguesa.',
          'Um caderno de sugestões turísticas.',
          'Um documento exclusivo de bancos.'
        ],
        answer: 0,
        explanation: 'El Livro de Reclamações es una institución clave de defensa del consumidor en Portugal (muy frecuente en tareas de reclamación del DEPLE).'
      },
      {
        id: 'e12_21', moduleId: 12, type: 'fill', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Completa con "aceite" (pasiva PT-PT) y "cumprimentos" (saludos):',
        sentence: 'Espero que a minha proposta seja ___ (aceitar); despeço-me com os melhores ___ (saludos).',
        answers: ['aceite / cumprimentos', 'aceite, cumprimentos', 'aceite cumprimentos'],
        hint: 'participio PT-PT | cumprimentos (con U)',
        speak: 'Espero que a minha proposta seja aceite; despeço-me com os melhores cumprimentos.',
        explanation: 'seja aceite + com os melhores cumprimentos.'
      },
      {
        id: 'e12_22', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Os meus amigos ___ de Madrid há dois dias e amanhã vamos levá-___ a conhecer Óbidos.',
        options: ['viram / os', 'vieram / los', 'vieram / os', 'têm vindo / nos'],
        answer: 1,
        speak: 'Os meus amigos vieram de Madrid há dois dias e amanhã vamos levá-los a conhecer Óbidos.',
        explanation: 'vir (eles) → vieram; levar + os = levá-los.'
      },
      {
        id: 'e12_23', moduleId: 12, type: 'match', skillTag: 'registo_deple', errorId: 'ext_registo_deple_formal', difficulty: 1,
        prompt: 'Une cada frase informal con su equivalente formal para el examen DEPLE:',
        pairs: [
          ['Desculpa o atraso!', 'Peço desculpa pelo incómodo causado.'],
          ['Quero saber os horários.', 'Gostaria de obter informações sobre os horários.'],
          ['Responde quando puderes!', 'Fico a aguardar uma resposta breve.'],
          ['Um abraço grande,', 'Com os melhores cumprimentos,']
        ],
        explanation: 'Dominar este contraste garantiza nota alta en las dos producciones escritas del DEPLE.'
      },
      {
        id: 'e12_24', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Talvez nós ___ de carro até Évora no sábado, ___ o bilhete de autocarro também ___ barato.',
        options: [
          'vamos / embora / seja',
          'iremos / embora / é',
          'vamos / apesar / seja',
          'íamos / embora / seja'
        ],
        answer: 0,
        speak: 'Talvez nós vamos de carro até Évora no sábado, embora o bilhete de autocarro também seja barato.',
        explanation: '¡Atento! El Presente do Conjuntivo de "ir" (nós) es "vamos" (igual al indicativo!), y tras "embora" va "seja".'
      },
      {
        id: 'e12_25', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Detecta el error de portuñol en esta frase:',
        segments: ['O Museu Calouste Gulbenkian', 'fica em Lisboa,', 'tem jardins lindíssimos', 'e todavia não consegui visitá-lo.'],
        errorIndex: 3,
        correction: 'e ainda não consegui visitá-lo.',
        speak: 'O Museu Calouste Gulbenkian fica em Lisboa, tem jardins lindíssimos e ainda não consegui visitá-lo.',
        explanation: '"Todavía" (aún) es siempre "ainda" ("todavia" significa sin embargo).'
      },
      {
        id: 'e12_26', moduleId: 12, type: 'fill', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Completa con el acento correcto PT-PT (-ámos) y "há":',
        sentence: 'Nós ___ (mudar) para Portugal ___ três anos e já ___ (visitar) quase todas as regiões.',
        answers: ['mudámos / há / visitámos', 'mudámos, há, visitámos'],
        hint: 'mudámos | há | visitámos',
        speak: 'Nós mudámos para Portugal há três anos e já visitámos quase todas as regiões.',
        explanation: 'Acento agudo PT-PT en pasado ("mudámos", "visitámos") + "há três anos".'
      },
      {
        id: 'e12_27', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Não me ___ nada bem naquele restaurante porque a comida estava ___ salgada e o serviço demorou ___ tempo.',
        options: [
          'senti / muito / muito',
          'senti / muita / muito',
          'sentia / muy / muito',
          'senti / muito / muitos'
        ],
        answer: 0,
        speak: 'Não me senti nada bem naquele restaurante porque a comida estava muito salgada e o serviço demorou muito tempo.',
        explanation: 'Próclise ("Não me senti") + "muito" invariable ante adjetivo ("muito salgada") + "muito tempo" (sing.).'
      },
      {
        id: 'e12_28', moduleId: 12, type: 'order', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Ordena esta frase final de correo formal:',
        tokens: ['Agradeço-lhe', 'antecipadamente', 'toda a atenção', 'que possa dispensar', 'a este pedido.'],
        speak: 'Agradeço-lhe antecipadamente toda a atenção que possa dispensar a este pedido.',
        explanation: 'Cierre formal impecable con ênclise ("Agradeço-lhe") y Conjuntivo ("possa").'
      },
      {
        id: 'e12_29', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 3,
        prompt: '[Integração DEPLE] Qual destas frases está 100% correta em Português Europeu (DEPLE B1)?',
        options: [
          'Quando chegares ao Porto, avisa-me para irmos jantar juntos perto da Ribeira.',
          'Quando chegues no Porto, me avisa para ir jantar juntos.',
          'Quando chegar ao Porto, avisa-me para nós irmos a jantar.',
          'Quando chegares a Porto, avise-me para irmos jantar.'
        ],
        answer: 0,
        speak: 'Quando chegares ao Porto, avisa-me para irmos jantar juntos perto da Ribeira.',
        explanation: 'Reúne 5 aciertos europeos: Futuro do Conjuntivo ("chegares"), artículo en "ao Porto", ênclise coherente en "tu" ("avisa-me"), Infinitivo Pessoal ("irmos") y "jantar" sin "a".'
      },
      {
        id: 'e12_30', moduleId: 12, type: 'mcq', skillTag: 'integracao_deple', errorId: 'ext_integracao_deple', difficulty: 2,
        prompt: '[Integração DEPLE] Nos últimos tempos ___ praticar a expressão oral com nativos, ___ o meu português ___ melhorado imenso!',
        options: [
          'tenho andado a / de modo que / tem',
          'andei a ontem / embora / tem',
          'estou a praticando / portanto / tinha',
          'tenho andado de / mas / tem'
        ],
        answer: 0,
        speak: 'Nos últimos tempos tenho andado a praticar a expressão oral com nativos, de modo que o meu português tem melhorado imenso!',
        explanation: 'Perfeito Composto progresivo PT-PT ("tenho andado a praticar") + "de modo que" + "tem melhorado".'
      }
    ]
  }
];
