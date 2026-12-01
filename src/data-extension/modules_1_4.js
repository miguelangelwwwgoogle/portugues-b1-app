// B1 Extensión (Portugués Europeo — PT-PT / DEPLE)
// Módulos E1 a E4: Teoría PT-PT + 120 ejercicios 100% nuevos

export const MODULES_EXT_1_4 = [
  // =========================================================================
  // MÓDULO E1: ARTIGOS, CONTRAÇÕES E CRASE NO QUOTIDIANO PORTUGUÊS
  // =========================================================================
  {
    id: 1,
    code: 'E1',
    title: 'Artigos, Contrações e Crase em Portugal',
    subtitle: 'Artigo antes de possessivos, no/na/pelo/num e locuções diárias com crase',
    estMinutes: 50,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'En Portugués Europeo el artículo definido se usa mucho más que en español (ante posesivos y nombres propios cercanos) y se funde obligatoriamente con las preposiciones em, de, por y a.',
      blocks: [
        {
          heading: '1. Artículo obligatorio/habitual en Portugal',
          points: [
            'Ante posesivos: "o meu telemóvel", "a tua chave", "os nossos colegas". Y al combinarse con preposiciones: "no meu bairro", "da tua casa", "à minha mãe", "pelo nosso caminho".',
            'Ante nombres propios cercanos: "O Miguel ligou", "Estive com a Beatriz", "Enviei uma mensagem ao Vasco". (En estilo muy formal o histórico se omite: "Fernando Pessoa nasceu em Lisboa").',
            'Países y regiones con artículo: o Brasil, a Espanha, o Algarve, o Alentejo, o Minho, o Porto, a Madeira, os Açores ("Vou ao Porto / Vou ao Algarve"). Sin artículo: Portugal, Lisboa, Coimbra, Faro, Braga ("Vou a Lisboa / Vou a Coimbra").'
          ]
        },
        {
          heading: '2. Contracciones cotidianas imprescindibles',
          points: [
            'em + o/a/os/as → no, na, nos, nas | em + um/uma → num, numa ("Moro num T1 em Alfama").',
            'de + o/a/os/as → do, da, dos, das | de + ele/ela → dele, dela | de + este/aquele → deste, daquele.',
            'por + o/a/os/as → pelo, pela, pelos, pelas ("Desce pela rua da Prata", "Obrigado pela atenção").',
            'a + o/os → ao, aos | a + a/as → à, às | a + aquele/aquela → àquele, àquela.'
          ]
        },
        {
          heading: '3. Crase diaria en Portugal y regencia básica',
          points: [
            'Locuciones con crase que oirás cada día: "ir às compras", "estar à espera de", "estar à vontade", "à tarde", "à noite", "às vezes", "às 18h30", "à direita", "à esquerda".',
            'Sin crase: "a pé", "a cavalo", "a tempo", "a partir de", antes de verbos ("estou a ler") y antes de indefinidos ("a uma amiga").',
            'Regencia clave: gostar DE ("Gosto da gastronomia alentejana"), ir A (visita corta: "Vou ao talho") vs ir PARA (estancia larga: "Vou estudar para o Porto").'
          ]
        }
      ],
      pitfall: 'En Portugal decir *"vou no médico"* o *"em o metro"* suena inmediatamente extranjero. Di siempre "vou ao médico" y "no metro" — y recuerda el artículo ante "o Porto" ("Vou ao Porto", "Venho do Porto") frente a "Lisboa" ("Vou a Lisboa", "Venho de Lisboa").'
    },
    exercises: [
      {
        id: 'e1_01', moduleId: 1, type: 'mcq', skillTag: 'artigo_possessivo', errorId: 'ext_artigo_possessivo', difficulty: 1,
        prompt: 'Em português europeu natural: "Esqueci-me ___ telemóvel em cima ___ mesa ___ cozinha."',
        options: ['de meu / de a / da', 'do meu / da / da', 'no meu / na / de a', 'do meu / de a / na'],
        answer: 1,
        speak: 'Esqueci-me do meu telemóvel em cima da mesa da cozinha.',
        explanation: 'esquecer-se DE + o meu = do meu; em cima DE + a = da; da cozinha.'
      },
      {
        id: 'e1_02', moduleId: 1, type: 'fill', skillTag: 'artigo_cidades', errorId: 'ext_regencia_pt', difficulty: 1,
        prompt: 'Completa cuidando qué ciudades llevan artículo en Portugal ("Porto" vs "Coimbra"):',
        sentence: 'Na sexta-feira vou ___ Porto de comboio e no domingo regresso ___ Coimbra.',
        answers: ['ao / a', 'ao, a', 'ao a'],
        hint: 'o Porto (a + o) | Coimbra (sin artículo)',
        speak: 'Na sexta-feira vou ao Porto de comboio e no domingo regresso a Coimbra.',
        explanation: '"O Porto" lleva siempre artículo masculino ("ao Porto", "do Porto", "no Porto"); "Coimbra" no lleva artículo ("a Coimbra", "de Coimbra").'
      },
      {
        id: 'e1_03', moduleId: 1, type: 'mcq', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 1,
        prompt: 'Hoje ___ tarde vou ___ compras no supermercado e depois fico ___ espera do Vasco.',
        options: ['a / as / a', 'à / às / à', 'na / às / a', 'à / as / à'],
        answer: 1,
        speak: 'Hoje à tarde vou às compras no supermercado e depois fico à espera do Vasco.',
        explanation: 'Tres locuciones femeninas de uso diario en Portugal con crase obligatoria: "à tarde", "ir às compras", "à espera de".'
      },
      {
        id: 'e1_04', moduleId: 1, type: 'error_hunt', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 1,
        prompt: 'Toca el segmento con la contracción faltante:',
        segments: ['O elétrico 28', 'sobe devagar', 'por as ruas estreitas', 'do bairro de Alfama.'],
        errorIndex: 2,
        correction: 'pelas ruas estreitas',
        speak: 'O elétrico vinte e oito sobe devagar pelas ruas estreitas do bairro de Alfama.',
        explanation: '"por + as" se contrae obligatoriamente en "pelas".'
      },
      {
        id: 'e1_05', moduleId: 1, type: 'mcq', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 1,
        prompt: 'Desculpa, não posso almoçar contigo hoje porque tenho de ir ___ centro de saúde e depois ___ farmácia.',
        options: ['no / na', 'ao / à', 'para / em a', 'ao / a'],
        answer: 1,
        speak: 'Tenho de ir ao centro de saúde e depois à farmácia.',
        explanation: 'En PT-PT, para ir a hacer una gestión se usa SIEMPRE "ir a" + artículo: "ir ao centro de saúde", "ir à farmácia".'
      },
      {
        id: 'e1_06', moduleId: 1, type: 'fill', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 1,
        prompt: 'Completa con las contracciones de "em + uma" y "em + o":',
        sentence: 'A Inês trabalha ___ pastelaria tradicional ___ centro de Braga.',
        answers: ['numa / no', 'numa, no', 'numa no'],
        hint: 'em+uma | em+o',
        speak: 'A Inês trabalha numa pastelaria tradicional no centro de Braga.',
        explanation: '"em + uma = numa" (muy natural en PT-PT) y "em + o = no".'
      },
      {
        id: 'e1_07', moduleId: 1, type: 'match', skillTag: 'artigo_regioes', errorId: 'ext_artigo_possessivo', difficulty: 2,
        prompt: 'Relaciona cada destino portugués con su preposición + artículo correcto tras "Vou...":',
        pairs: [
          ['Algarve (região)', 'ao Algarve'],
          ['Açores (arquipélago)', 'aos Açores'],
          ['Madeira (ilha)', 'à Madeira'],
          ['Lisboa (cidade)', 'a Lisboa']
        ],
        explanation: 'Regiones e islas portuguesas llevan artículo (ao Algarve, ao Alentejo, à Madeira, aos Açores), pero la mayoría de ciudades (excepto o Porto y o Funchal) no!'
      },
      {
        id: 'e1_08', moduleId: 1, type: 'mcq', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 2,
        prompt: 'Escolhe a frase onde NÃO existe nenhum erro de crase:',
        options: [
          'O comboio parte às sete horas e chegamos à pé ao hotel.',
          'O comboio parte às sete horas e chegamos a pé ao hotel.',
          'O comboio parte as sete horas e chegamos a pé ao hotel.',
          'O comboio parte às sete horas e começamos à caminhar.'
        ],
        answer: 1,
        speak: 'O comboio parte às sete horas e chegamos a pé ao hotel.',
        explanation: 'Hora exacta lleva crase ("às sete horas"); masculino ("a pé") y verbo ("a caminhar") jamás llevan crase.'
      },
      {
        id: 'e1_09', moduleId: 1, type: 'error_hunt', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 1,
        prompt: 'Detecta el error típico de hispanohablantes:',
        segments: ['Em Portugal,', 'me gosta imenso', 'beber uma bica', 'depois do almoço.'],
        errorIndex: 1,
        correction: 'gosto imenso de',
        speak: 'Em Portugal, gosto imenso de beber uma bica depois do almoço.',
        explanation: 'Siempre "Eu gosto de + infinitivo" ("gosto imenso de beber"). ¡"Imenso" se usa muchísimo en Portugal para decir "muchísimo"!'
      },
      {
        id: 'e1_10', moduleId: 1, type: 'order', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 2,
        prompt: 'Ordena esta frase típica de hospitalidad portuguesa:',
        tokens: ['Entra,', 'senta-te', 'na sala', 'e fica', 'completamente à vontade!'],
        speak: 'Entra, senta-te na sala e fica completamente à vontade!',
        explanation: '"Fica à vontade!" (= ponte cómodo / estás en tu casa) lleva crase obligatoria.'
      },
      {
        id: 'e1_11', moduleId: 1, type: 'fill', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 2,
        prompt: 'Completa con "de + este", "em + aquela" y "de + ela":',
        sentence: 'Não conheço o dono ___ café, mas o bolo ___ montra é receita ___ .',
        answers: ['deste / daquela / dela', 'deste, daquela, dela', 'deste / naquela / dela'],
        hint: 'de+este | de/em+aquela | de+ela',
        speak: 'Não conheço o dono deste café, mas o bolo daquela montra é receita dela.',
        explanation: 'de+este=deste; de+aquela=daquela (o em+aquela=naquela); de+ela=dela.'
      },
      {
        id: 'e1_12', moduleId: 1, type: 'mcq', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 2,
        prompt: 'O meu primo conseguiu trabalho em Faro e vai morar ___ o Algarve; nós vamos lá ___ Páscoa visitá-lo.',
        options: ['no / na', 'para / na', 'em / à', 'para / em a'],
        answer: 1,
        speak: 'O meu primo vai morar para o Algarve; nós vamos lá na Páscoa visitá-lo.',
        explanation: 'Cambio de residencia → "ir morar para o Algarve"; festividad → "na Páscoa / no Natal".'
      },
      {
        id: 'e1_13', moduleId: 1, type: 'mcq', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 2,
        prompt: 'A loja de artesanato fica mesmo ___ saída do metro, logo ___ esquerda da praça.',
        options: ['a / a', 'à / à', 'na / a', 'à / a'],
        answer: 1,
        speak: 'A loja de artesanato fica mesmo à saída do metro, logo à esquerda da praça.',
        explanation: '"À saída de" (a la salida de) y "à esquerda" (a la izquierda) llevan ambas crase.'
      },
      {
        id: 'e1_14', moduleId: 1, type: 'transform', skillTag: 'artigo_possessivo', errorId: 'ext_artigo_possessivo', difficulty: 2,
        prompt: 'Adapta esta frase al Portugués Europeo añadiendo las contracciones con artículo ante los posesivos:',
        source: 'Falei com minha colega sobre meu projeto em nossa empresa.',
        instruction: 'Usa "com a", "sobre o" y "na nossa":',
        answers: ['Falei com a minha colega sobre o meu projeto na nossa empresa.', 'Falei com a minha colega sobre o meu projeto na nossa empresa'],
        hint: 'com a minha | sobre o meu | na nossa',
        speak: 'Falei com a minha colega sobre o meu projeto na nossa empresa.',
        explanation: 'En PT-PT el artículo definido ante posesivos da la cadencia natural europea.'
      },
      {
        id: 'e1_15', moduleId: 1, type: 'mcq', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 2,
        prompt: 'Obrigada ___ bilhetes! Já respondi ___ mensagem ___ tua irmã.',
        options: ['para os / a / da', 'pelos / à / da', 'por os / à / de a', 'pelos / a / da'],
        answer: 1,
        speak: 'Obrigada pelos bilhetes! Já respondi à mensagem da tua irmã.',
        explanation: 'obrigada por+os = pelos; responder A+a = à; de+a = da.'
      },
      {
        id: 'e1_16', moduleId: 1, type: 'error_hunt', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 2,
        prompt: 'Detecta el error de crase en este horario de tienda:',
        segments: ['A mercearia do bairro', 'está aberta', 'de segunda à sexta,', 'das 8h30 às 20h00.'],
        errorIndex: 2,
        correction: 'de segunda a sexta,',
        speak: 'A mercearia do bairro está aberta de segunda a sexta, das oito e meia às vinte horas.',
        explanation: 'Sin artículo inicial ("de segunda", no "da segunda"), tampoco hay artículo ni crase en el segundo término: "de segunda a sexta". (Con horas "das 8h30 às 20h00" sí hay artículo en ambos lados → crase!).'
      },
      {
        id: 'e1_17', moduleId: 1, type: 'fill', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 2,
        prompt: 'Completa con las contracciones correctas ("em + outro", "de + aqui", "por + a"):',
        sentence: '___ a dez minutos apanhamos o autocarro; se não der, vamos ___ hora ___ outra rua.',
        answers: ['Daqui / noutra / pela', 'Daqui, noutra, pela', 'Daqui / em outra / pela'],
        hint: 'de+aqui | em+outra | por+a',
        speak: 'Daqui a dez minutos apanhamos o autocarro; se não der, vamos noutra hora pela outra rua.',
        explanation: 'de+aqui = daqui; em+outra = noutra (muy usado en Portugal); por+a = pela.'
      },
      {
        id: 'e1_18', moduleId: 1, type: 'mcq', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 2,
        prompt: 'Preciso ___ renovar o meu passe dos transportes porque só penso ___ viajar de comboio este mês.',
        options: ['ø / de', 'de / em', 'a / em', 'em / de'],
        answer: 1,
        speak: 'Preciso de renovar o meu passe dos transportes porque só penso em viajar de comboio este mês.',
        explanation: 'En PT-PT se usa casi siempre "precisar DE + infinitivo" ("preciso de renovar") y "pensar EM".'
      },
      {
        id: 'e1_19', moduleId: 1, type: 'mcq', skillTag: 'artigo_possessivo', errorId: 'ext_artigo_possessivo', difficulty: 2,
        prompt: 'A minha família é ___ Minho, mas os meus pais vivem atualmente ___ Funchal.',
        options: ['de / em', 'do / no', 'da / na', 'no / do'],
        answer: 1,
        speak: 'A minha família é do Minho, mas os meus pais vivem atualmente no Funchal.',
        explanation: 'Tanto "o Minho" (región) como "o Funchal" (capital de Madeira) llevan artículo masculino en PT-PT!'
      },
      {
        id: 'e1_20', moduleId: 1, type: 'match', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 1,
        prompt: 'Empareja cada combinación con su contracción habitual en Portugal:',
        pairs: [
          ['em + algum', 'nalgum'],
          ['em + outro', 'noutro'],
          ['de + onde', 'donde'],
          ['por + os', 'pelos']
        ],
        explanation: 'En Portugal son muy naturales "nalgum sítio" (en algún lugar) y "noutro dia" (el otro día).'
      },
      {
        id: 'e1_21', moduleId: 1, type: 'fill', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 2,
        prompt: 'Completa con "a" o "à" (con o sin crase):',
        sentence: 'Não gosto de jantar ___ pressa; prefiro comer devagar e conversar ___ mesa.',
        answers: ['à / à', 'à, à', 'à à'],
        hint: 'Ambas son locuciones adverbiales femeninas fijas',
        speak: 'Não gosto de jantar à pressa; prefiro comer devagar e conversar à mesa.',
        explanation: '"À pressa" (con prisas) y "à mesa" (a la mesa) llevan siempre crase.'
      },
      {
        id: 'e1_22', moduleId: 1, type: 'mcq', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 2,
        prompt: 'Ontem assisti ___ uma peça ótima no Teatro Nacional e encontrei-me ___ antigos colegas.',
        options: ['ø / a', 'a / com', 'à / com', 'em / de'],
        answer: 1,
        speak: 'Ontem assisti a uma peça ótima no Teatro Nacional e encontrei-me com antigos colegas.',
        explanation: 'assistir A + uma (indefinido → sin crase: "a uma peça"); encontrar-se COM.'
      },
      {
        id: 'e1_23', moduleId: 1, type: 'error_hunt', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 2,
        prompt: 'Detecta la preposición incorrecta en este mensaje:',
        segments: ['Amanhã de manhã', 'vou na estação', 'do Oriente', 'buscar os meus primos.'],
        errorIndex: 1,
        correction: 'vou à estação',
        speak: 'Amanhã de manhã vou à estação do Oriente buscar os meus primos.',
        explanation: 'En PT-PT estándar siempre "ir A + lugar" ("vou à estação", nunca "vou na estação").'
      },
      {
        id: 'e1_24', moduleId: 1, type: 'order', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 2,
        prompt: 'Ordena esta indicación cotidiana en Lisboa:',
        tokens: ['Pelo caminho,', 'passa', 'pela padaria', 'e traz', 'dois papo-secos.'],
        speak: 'Pelo caminho, passa pela padaria e traz dois papo-secos.',
        explanation: '"Pelo caminho" (de camino) + "pela padaria" + "papo-seco" (panecillo típico portugués!).'
      },
      {
        id: 'e1_25', moduleId: 1, type: 'mcq', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 2,
        prompt: 'O apartamento está ___ venda há dois meses, mas ainda não foi visitado ___ noite.',
        options: ['a / a', 'à / à', 'em / à', 'à / de'],
        answer: 1,
        speak: 'O apartamento está à venda há dois meses, mas ainda não foi visitado à noite.',
        explanation: '"À venda" (en venta) y "à noite" (por la noche) llevan crase.'
      },
      {
        id: 'e1_26', moduleId: 1, type: 'fill', skillTag: 'regencia_pt', errorId: 'ext_regencia_pt', difficulty: 2,
        prompt: 'Completa con "por" o "para" (agradecimiento y finalidad):',
        sentence: 'Muito obrigado ___ teres esperado por mim; agora temos de correr ___ apanhar o barco.',
        answers: ['por / para', 'por, para', 'por para'],
        hint: 'motivo/gratitud | finalidad',
        speak: 'Muito obrigado por teres esperado por mim; agora temos de correr para apanhar o barco.',
        explanation: 'obrigado POR + Infinitivo Pessoal ("por teres esperado"); finalidad con PARA ("para apanhar").'
      },
      {
        id: 'e1_27', moduleId: 1, type: 'mcq', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 2,
        prompt: 'O meu colega despediu-se ___ equipa porque mudou ___ cidade para trabalhar ___ estrangeiro.',
        options: ['da / de / no', 'de a / da / em o', 'da / da / no', 'pela / de / ao'],
        answer: 0,
        speak: 'O meu colega despediu-se da equipa porque mudou de cidade para trabalhar no estrangeiro.',
        explanation: 'despedir-se DA equipa; mudar DE cidade (sin artículo = cualquier ciudad); NO estrangeiro (en el extranjero).'
      },
      {
        id: 'e1_28', moduleId: 1, type: 'error_hunt', skillTag: 'artigo_possessivo', errorId: 'ext_artigo_possessivo', difficulty: 2,
        prompt: 'Localiza el error de artículo geográfico en Portugal:',
        segments: ['No próximo mês', 'vamos passar', 'uma semana inteira', 'em Algarve com amigos.'],
        errorIndex: 3,
        correction: 'no Algarve com amigos.',
        speak: 'No próximo mês vamos passar uma semana inteira no Algarve com amigos.',
        explanation: 'La región es "o Algarve" → em + o = "no Algarve" (igual que "no Alentejo", "no Minho").'
      },
      {
        id: 'e1_29', moduleId: 1, type: 'mcq', skillTag: 'crase_quotidiano', errorId: 'ext_crase_quotidiano', difficulty: 3,
        prompt: 'Este livro foi escrito ___ mão no século XIX e hoje pertence ___ coleção da biblioteca.',
        options: ['a / a', 'à / à', 'pela / a', 'à / a'],
        answer: 1,
        speak: 'Este livro foi escrito à mão no século dezanove e hoje pertence à coleção da biblioteca.',
        explanation: '"À mão" (a mano) y "pertencer à coleção" (pertencer a + a) llevan crase.'
      },
      {
        id: 'e1_30', moduleId: 1, type: 'transform', skillTag: 'contracao_pt', errorId: 'ext_contracao_obrigatoria', difficulty: 2,
        prompt: 'Aplica las 3 contracciones obligatorias en esta frase:',
        source: 'Comprei este casaco em uma loja de o centro por o preço de saldos.',
        instruction: 'Reescribe con "numa", "do" y "pelo":',
        answers: ['Comprei este casaco numa loja do centro pelo preço de saldos.', 'Comprei este casaco numa loja do centro pelo preço de saldos'],
        hint: 'em+uma, de+o, por+o',
        speak: 'Comprei este casaco numa loja do centro pelo preço de saldos.',
        explanation: 'em+uma=numa; de+o=do; por+o=pelo.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E2: PASSADO NO PORTUGUÊS EUROPEU (-ÁMOS, IMPERFEITO E PPC)
  // =========================================================================
  {
    id: 2,
    code: 'E2',
    title: 'Passado no Português Europeu',
    subtitle: 'Acento diferencial -ámos, irregulares, Imperfeito e Pretérito Perfeito Composto',
    estMinutes: 55,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'En el examen DEPLE de Portugués Europeo hay dos marcas clarísimas del pasado: el acento agudo en "-ámos" para verbos en -AR y la frontera exacta entre Perfeito Simples y Perfeito Composto.',
      blocks: [
        {
          heading: '1. La marca registrada del PT-PT: "-ámos" (pasado) vs "-amos" (presente)',
          points: [
            'En Portugal, la 1.ª persona plural de los verbos en -AR suena abierta en pasado y cerrada en presente, y se marca con tilde aguda:',
            '• Presente: "Hoje falamos com o diretor e almoçamos no refeitório."',
            '• Pretérito Perfeito: "Ontem falámos com o diretor e almoçámos no refeitório."'
          ]
        },
        {
          heading: '2. Pretérito Perfeito Simples vs Composto en Portugal',
          points: [
            'Acción terminada (incluso hoy hace 5 minutos) → Perfeito Simples: "Hoje já bebi dois cafés", "Esta manhã estive nas Finanças".',
            'Acción repetida o continuada desde hace poco hasta AHORA → Perfeito Composto (ter + particípio): "Ultimamente tenho dormido mal", "Esta semana temos trabalhado até tarde".'
          ]
        },
        {
          heading: '3. Imperfeito (-ava/-ia), Irregulares y Mais-que-perfeito',
          points: [
            'Irregulares clave del Perfeito: trazer→trouxe, poder→pôde, pôr→pôs, vir→veio, ver→viu, saber→soube, querer→quis, dizer→disse, fazer→fez, caber→coube.',
            'Imperfeito de -AR SIEMPRE con V (-ava, -avas, -ava, -ávamos, -avam). 4 irregulares: era, tinha, vinha, punha.',
            'Mais-que-perfeito composto: tinha/tínhamos + particípio (irregulares obligatorios: escrito, aberto, coberto, feito, dito, posto, visto, vindo).'
          ]
        }
      ],
      pitfall: 'En un texto DEPLE en pasado sobre un viaje ("Nós visitámos, comprámos, gostámos"), no olvides la tilde en "-ámos"! Y jamás traduzcas "Hoy he ido" por *"Hoje tenho ido"* (di "Hoje fui").'
    },
    exercises: [
      {
        id: 'e2_01', moduleId: 2, type: 'mcq', skillTag: 'acento_amos', errorId: 'ext_acento_amos', difficulty: 1,
        prompt: 'Em português europeu: "Normalmente nós ___ no sábado, mas na semana passada ___ na sexta-feira." (almoçar)',
        options: ['almoçámos / almoçamos', 'almoçamos / almoçámos', 'almoçamos / almoçamos', 'almoçávamos / almoçamos'],
        answer: 1,
        speak: 'Normalmente nós almoçamos no sábado, mas na semana passada almoçámos na sexta-feira.',
        explanation: 'Presente habitual → "almoçamos" (sin tilde); Pretérito Perfeito PT-PT → "almoçámos" (con acento agudo).'
      },
      {
        id: 'e2_02', moduleId: 2, type: 'mcq', skillTag: 'ppc_europeu', errorId: 'ext_ppc_europeu', difficulty: 1,
        prompt: 'Hoje de manhã ___ o comboio das oito para Lisboa; ultimamente ___ de comboio quase todos os dias.',
        options: ['tenho apanhado / apanhei', 'apanhei / tenho apanhado', 'apanhava / tenho apanhado', 'tenho apanhado / apanhava'],
        answer: 1,
        speak: 'Hoje de manhã apanhei o comboio das oito para Lisboa; ultimamente tenho apanhado o comboio quase todos os dias.',
        explanation: 'Hecho único hoy → Perfeito Simples ("apanhei"). Repetición reciente → Perfeito Composto ("tenho apanhado").'
      },
      {
        id: 'e2_03', moduleId: 2, type: 'fill', skillTag: 'acento_amos', errorId: 'ext_acento_amos', difficulty: 1,
        prompt: 'Conjuga "visitar" y "gostar" en Pretérito Perfeito PT-PT (nós):',
        sentence: 'No feriado ___ (visitar) Évora e ___ (gostar) imenso do templo romano.',
        answers: ['visitámos / gostámos', 'visitámos, gostámos', 'visitámos gostámos'],
        hint: '1.ª plural PT-PT con acento agudo en -ámos',
        speak: 'No feriado visitámos Évora e gostámos imenso do templo romano.',
        explanation: 'En Portugués Europeo: visitámos / gostámos.'
      },
      {
        id: 'e2_04', moduleId: 2, type: 'error_hunt', skillTag: 'ppc_europeu', errorId: 'ext_ppc_europeu', difficulty: 1,
        prompt: 'Detecta el error de tiempo verbal en este diálogo:',
        segments: ['— Já foste ao supermercado?', '— Sim, hoje às nove', 'tenho comprado pão', 'e fruta fresca no mercado.'],
        errorIndex: 2,
        correction: 'comprei pão',
        speak: 'Sim, hoje às nove comprei pão e fruta fresca no mercado.',
        explanation: 'Una compra puntual a una hora concreta ("hoje às nove") exige siempre Pretérito Perfeito Simples ("comprei").'
      },
      {
        id: 'e2_05', moduleId: 2, type: 'mcq', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'A minha vizinha ___ uns pastéis de Belém, mas o marido dela não ___ vir porque estava com gripe.',
        options: ['trajo / podo', 'trouxe / pôde', 'trouxe / pode', 'trazia / podia vir ontem'],
        answer: 1,
        speak: 'A minha vizinha trouxe uns pastéis de Belém, mas o marido dela não pôde vir porque estava com gripe.',
        explanation: 'trazer → trouxe; poder (pasado) → pôde (con acento circunflejo).'
      },
      {
        id: 'e2_06', moduleId: 2, type: 'fill', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Completa en Mais-que-perfeito composto (ter + particípio irregular de "abrir" y "pôr"):',
        sentence: 'Quando chegámos à pastelaria, eles já ___ (abrir) e ___ (pôr) os bolos na vitrina.',
        answers: ['tinham aberto / tinham posto', 'tinham aberto / posto', 'tinham aberto, tinham posto'],
        hint: 'abrir → aberto; pôr → posto',
        speak: 'Quando chegámos à pastelaria, eles já tinham aberto e tinham posto os bolos na vitrina.',
        explanation: 'Los participios irregulares únicos "aberto" y "posto" nunca admiten forma regular.'
      },
      {
        id: 'e2_07', moduleId: 2, type: 'error_hunt', skillTag: 'imperfeito_v', errorId: 'ext_imperfeito_v', difficulty: 1,
        prompt: 'Localiza el calco ortográfico del español:',
        segments: ['Quando era estudante', 'em Coimbra,', 'estudaba muitas horas', 'na Biblioteca Geral.'],
        errorIndex: 2,
        correction: 'estudava muitas horas',
        speak: 'Quando era estudante em Coimbra, estudava muitas horas na Biblioteca Geral.',
        explanation: 'El Imperfeito de los verbos en -AR siempre se escribe con V: estudava, falava, morava.'
      },
      {
        id: 'e2_08', moduleId: 2, type: 'mcq', skillTag: 'imperfeito_vs_perfeito', errorId: 'ext_imperfeito_v', difficulty: 2,
        prompt: 'Enquanto nós ___ à espera do autocarro na paragem, ___ a chover torrencialmente.',
        options: ['estivemos / começava', 'estávamos / começou', 'estávamos / começava', 'temos estado / começou'],
        answer: 1,
        speak: 'Enquanto nós estávamos à espera do autocarro na paragem, começou a chover torrencialmente.',
        explanation: 'Contexto en curso ("estávamos à espera") interrumpido por acción puntual ("começou a chover").'
      },
      {
        id: 'e2_09', moduleId: 2, type: 'match', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Une cada verbo con su forma de 3.ª singular (ele/ela) en Pretérito Perfeito Simples:',
        pairs: [
          ['vir', 'veio'],
          ['ver', 'viu'],
          ['pôr', 'pôs'],
          ['caber', 'coube']
        ],
        explanation: 'Cuatro irregulares de altísima frecuencia que conviene dominar sin vacilar.'
      },
      {
        id: 'e2_10', moduleId: 2, type: 'order', skillTag: 'ppc_europeu', errorId: 'ext_ppc_europeu', difficulty: 2,
        prompt: 'Ordena esta frase sobre hábitos recientes (PPC):',
        tokens: ['Nos últimos meses', 'temos', 'ido', 'muito', 'ao teatro em Lisboa.'],
        speak: 'Nos últimos meses temos ido muito ao teatro em Lisboa.',
        explanation: '"Nos últimos meses" + repetición hasta hoy → "temos ido".'
      },
      {
        id: 'e2_11', moduleId: 2, type: 'fill', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Conjuga "vir" y "ver" en Pretérito Perfeito (eles):',
        sentence: 'Os meus tios ___ (vir) dos Açores ontem e hoje já ___ (ver) o Oceanário.',
        answers: ['vieram / viram', 'vieram, viram', 'vieram viram'],
        hint: 'vir (venir) → vieram | ver → viram',
        speak: 'Os meus tios vieram dos Açores ontem e hoje já viram o Oceanário.',
        explanation: 'vir → vieram; ver → viram.'
      },
      {
        id: 'e2_12', moduleId: 2, type: 'mcq', skillTag: 'imperfeito_v', errorId: 'ext_imperfeito_v', difficulty: 2,
        prompt: 'Antigamente os pescadores da Nazaré ___ para o mar de madrugada e as mulheres ___ o peixe a secar ao sol.',
        options: ['foram / puseram', 'iam / punham', 'iam / põem', 'tinham ido / punham'],
        answer: 1,
        speak: 'Antigamente os pescadores da Nazaré iam para o mar de madrugada e as mulheres punham o peixe a secar ao sol.',
        explanation: '"Antigamente" indica costumbre pasada → Imperfeito ("iam", "punham", de "pôr").'
      },
      {
        id: 'e2_13', moduleId: 2, type: 'error_hunt', skillTag: 'acento_amos', errorId: 'ext_acento_amos', difficulty: 2,
        prompt: 'Encuentra el verbo en pasado al que le falta la tilde europea (-ámos):',
        segments: ['No verão passado', 'alugamos uma casa', 'perto de Tavira', 'e descansámos muito.'],
        errorIndex: 1,
        correction: 'alugámos uma casa',
        speak: 'No verão passado alugámos uma casa perto de Tavira e descansámos muito.',
        explanation: 'En PT-PT, para mantener coherencia en el pasado con "descansámos", debe llevar tilde: "alugámos".'
      },
      {
        id: 'e2_14', moduleId: 2, type: 'mcq', skillTag: 'ppc_europeu', errorId: 'ext_ppc_europeu', difficulty: 2,
        prompt: 'Este inverno ___ tanto vento no litoral que ___ muitos voos para a Madeira.',
        options: ['tem feito / têm sido cancelados', 'fez ontem / são cancelados', 'fazia / foram cancelados agora', 'tinha feito / serão cancelados'],
        answer: 0,
        speak: 'Este inverno tem feito tanto vento no litoral que têm sido cancelados muitos voos para a Madeira.',
        explanation: 'Temporada actual con repetición continuada ("Este inverno") → Perfeito Composto ("tem feito", "têm sido cancelados").'
      },
      {
        id: 'e2_15', moduleId: 2, type: 'fill', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Conjuga "querer" y "saber" en Pretérito Perfeito Simples (eu):',
        sentence: 'Eu ___ (querer) reservar mesa na tasca, mas só ___ (saber) do fecho quando lá cheguei.',
        answers: ['quis / soube', 'quis, soube', 'quis soube'],
        hint: '1.ª pers. sing.',
        speak: 'Eu quis reservar mesa na tasca, mas só soube do fecho quando lá cheguei.',
        explanation: 'querer → quis; saber → soube. ("Tasca" en Portugal es una taberna tradicional familiar).'
      },
      {
        id: 'e2_16', moduleId: 2, type: 'transform', skillTag: 'acento_amos', errorId: 'ext_acento_amos', difficulty: 2,
        prompt: 'Pasa esta rutina presente a un relato de ayer (en PT-PT con acento en -ámos):',
        source: 'Compramos peixe na praça e cozinhamos em casa.',
        instruction: 'Empieza por "Ontem..."',
        answers: ['Ontem comprámos peixe na praça e cozinhámos em casa.', 'Ontem, comprámos peixe na praça e cozinhámos em casa.', 'Ontem comprámos peixe na praça e cozinhámos em casa'],
        hint: 'comprámos / cozinhámos',
        speak: 'Ontem comprámos peixe na praça e cozinhámos em casa.',
        explanation: 'En PT-PT el acento agudo en "-ámos" marca con claridad el Pretérito Perfeito.'
      },
      {
        id: 'e2_17', moduleId: 2, type: 'mcq', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Quando o revisor pediu o bilhete, o turista percebeu que o ___ na bilheteira.',
        options: ['tinha deixado', 'tem deixado', 'deixava', 'tinha deixo'],
        answer: 0,
        speak: 'Quando o revisor pediu o bilhete, o turista percebeu que o tinha deixado na bilheteira.',
        explanation: 'Acción anterior a "percebeu" → Mais-que-perfeito composto ("tinha deixado").'
      },
      {
        id: 'e2_18', moduleId: 2, type: 'error_hunt', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Detecta el participio incorrecto:',
        segments: ['Antes de sair de casa,', 'a minha mãe já', 'tinha cobrido a mesa', 'para o lanche dos netos.'],
        errorIndex: 2,
        correction: 'tinha coberto a mesa',
        speak: 'Antes de sair de casa, a minha mãe já tinha coberto a mesa para o lanche dos netos.',
        explanation: 'El participio de "cobrir" es siempre irregular: "coberto" (nunca "cobrido").'
      },
      {
        id: 'e2_19', moduleId: 2, type: 'mcq', skillTag: 'imperfeito_v', errorId: 'ext_imperfeito_v', difficulty: 2,
        prompt: 'Em pequena, todos os verões a minha família ___ de carro até à Figueira da Foz e ___ num parque de campismo.',
        options: ['foi / ficou', 'ia / ficava', 'vai / fica', 'tinha ido / ficou'],
        answer: 1,
        speak: 'Em pequena, todos os verões a minha família ia de carro até à Figueira da Foz e ficava num parque de campismo.',
        explanation: 'Costumbre repetida en la infancia ("Em pequena, todos os verões") → Imperfeito ("ia / ficava").'
      },
      {
        id: 'e2_20', moduleId: 2, type: 'fill', skillTag: 'ppc_europeu', errorId: 'ext_ppc_europeu', difficulty: 2,
        prompt: 'Completa en Pretérito Perfeito Composto ("estudar" y "sentir-se", eu):',
        sentence: 'Ultimamente ___ (estudar) português todos os dias e ___ (sentir-se) muito mais confiante.',
        answers: ['tenho estudado / tenho-me sentido', 'tenho estudado / me tenho sentido', 'tenho estudado, tenho-me sentido'],
        hint: 'ter (presente) + particípio',
        speak: 'Ultimamente tenho estudado português todos os dias e tenho-me sentido muito mais confiante.',
        explanation: 'En PT-PT el pronombre va unido al auxiliar "ter": "tenho-me sentido"!'
      },
      {
        id: 'e2_21', moduleId: 2, type: 'mcq', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Ontem à noite nós ___ muito tarde do trabalho, por isso não ___ tempo de ir ao ginásio.',
        options: ['saímos / tínhamos', 'saímos / tivemos', 'saíamos / temos', 'temos saído / tivemos'],
        answer: 1,
        speak: 'Ontem à noite nós saímos muito tarde do trabalho, por isso não tivemos tempo de ir ao ginásio.',
        explanation: 'Dos hechos puntuales terminados ayer → Perfeito Simples ("saímos / tivemos").'
      },
      {
        id: 'e2_22', moduleId: 2, type: 'match', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Empareja cada infinitivo con su participio irregular obligatorio:',
        pairs: [
          ['escrever', 'escrito'],
          ['abrir', 'aberto'],
          ['cobrir', 'coberto'],
          ['pôr', 'posto']
        ],
        explanation: 'Estos cuatro verbos carecen de participio regular incluso con "ter".'
      },
      {
        id: 'e2_23', moduleId: 2, type: 'mcq', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'O João ___ que chegaria às seis, mas o autocarro avariou e ele só ___ às sete e meia.',
        options: ['dizia / chegava', 'disse / chegou', 'disse / tinha chegado', 'tinha dito / chegava'],
        answer: 1,
        speak: 'O João disse que chegaria às seis, mas o autocarro avariou e ele só chegou às sete e meia.',
        explanation: 'Secuencia de hechos puntuales pasados → "disse / avariou / chegou".'
      },
      {
        id: 'e2_24', moduleId: 2, type: 'fill', skillTag: 'acento_amos', errorId: 'ext_acento_amos', difficulty: 2,
        prompt: 'Completa en Pretérito Perfeito PT-PT (nós, "apanhar" y "caminhar"):',
        sentence: 'No domingo ___ (apanhar) o barco para Cacilhas e ___ (caminhar) junto ao rio Tejo.',
        answers: ['apanhámos / caminhámos', 'apanhámos, caminhámos', 'apanhámos caminhámos'],
        hint: '1.ª plural pasado PT-PT (-ámos)',
        speak: 'No domingo apanhámos o barco para Cacilhas e caminhámos junto ao rio Tejo.',
        explanation: 'apanhámos / caminhámos (¡y recuerda: en Portugal se dice "apanhar o barco / autocarro / comboio"!).'
      },
      {
        id: 'e2_25', moduleId: 2, type: 'error_hunt', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Detecta la forma verbal incorrecta del verbo "poder":',
        segments: ['O técnico veio', 'ver a caldeira,', 'mas não pode arranjá-la', 'ontem porque faltava uma peça.'],
        errorIndex: 2,
        correction: 'mas não pôde arranjá-la',
        speak: 'O técnico veio ver a caldeira, mas não pôde arranjá-la ontem porque faltava uma peça.',
        explanation: 'Con "ontem" (pasado) es obligatorio el circunflejo diferencial: "pôde" ("pode" es presente).'
      },
      {
        id: 'e2_26', moduleId: 2, type: 'order', skillTag: 'imperfeito_v', errorId: 'ext_imperfeito_v', difficulty: 2,
        prompt: 'Ordena esta narración en pasado:',
        tokens: ['Quando', 'chegámos', 'ao miradouro,', 'o sol', 'já estava a pôr-se.'],
        speak: 'Quando chegámos ao miradouro, o sol já estava a pôr-se.',
        explanation: 'Acción puntual ("chegámos") + escena en progreso al estilo PT-PT ("estava a pôr-se").'
      },
      {
        id: 'e2_27', moduleId: 2, type: 'mcq', skillTag: 'ppc_europeu', errorId: 'ext_ppc_europeu', difficulty: 2,
        prompt: 'Qual destas frases expressa que o preço das casas subiu repetidamente nos últimos meses até hoje?',
        options: [
          'As rendas em Lisboa têm subido bastante nos últimos meses.',
          'As rendas em Lisboa subiram ontem.',
          'As rendas em Lisboa tinham subido em 1995.',
          'As rendas em Lisboa subirão no próximo ano.'
        ],
        answer: 0,
        speak: 'As rendas em Lisboa têm subido bastante nos últimos meses.',
        explanation: 'Tendencia reciente repetida hasta hoy → Pretérito Perfeito Composto ("têm subido").'
      },
      {
        id: 'e2_28', moduleId: 2, type: 'fill', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Completa con los irregulares "fazer" y "dizer" en Pretérito Perfeito (eles):',
        sentence: 'Os estudantes ___ (fazer) o teste oral ontem e ___ (dizer) que correu bem.',
        answers: ['fizeram / disseram', 'fizeram, disseram', 'fizeram disseram'],
        hint: '3.ª pers. plural',
        speak: 'Os estudantes fizeram o teste oral ontem e disseram que correu bem.',
        explanation: 'fazer → fizeram; dizer → disseram ("correr bem" = salir bien).'
      },
      {
        id: 'e2_29', moduleId: 2, type: 'mcq', skillTag: 'irregulares_passado', errorId: 'ext_irregulares_passado', difficulty: 2,
        prompt: 'Não fui almoçar com eles porque já ___ uma sandes no bar da faculdade.',
        options: ['tinha comido', 'tenho comido', 'comia', 'tinha comendo'],
        answer: 0,
        speak: 'Não fui almoçar com eles porque já tinha comido uma sandes no bar da faculdade.',
        explanation: 'Pasado anterior a "não fui" → Mais-que-perfeito composto ("tinha comido"). ("Uma sandes" = un sándwich/bocadillo en Portugal, siempre con -s incluso en singular!).'
      },
      {
        id: 'e2_30', moduleId: 2, type: 'transform', skillTag: 'ppc_europeu', errorId: 'ext_ppc_europeu', difficulty: 2,
        prompt: 'Transforma a Pretérito Perfeito Composto añadiendo "Ultimamente":',
        source: 'Nós praticamos natação na piscina municipal.',
        instruction: 'Reescribe empezando por "Ultimamente temos..."',
        answers: ['Ultimamente temos praticado natação na piscina municipal.', 'Ultimamente, temos praticado natação na piscina municipal.', 'Ultimamente temos praticado natação na piscina municipal'],
        hint: 'temos + particípio',
        speak: 'Ultimamente temos praticado natação na piscina municipal.',
        explanation: 'Pretérito Perfeito Composto = temos praticado.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E3: PERÍFRASES PROGRESSIVAS PT-PT, FUTURO E CORTESIA
  // =========================================================================
  {
    id: 3,
    code: 'E3',
    title: 'Perífrases PT-PT, Futuro e Cortesia',
    subtitle: 'estar a + infinitivo, ir + infinitivo (sin "a") y cortesía real en Portugal',
    estMinutes: 45,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'Nada suena más auténticamente portugués europeo que dominar "estar a + infinitivo" y pedir en cafés, tiendas y correos con el imperfecto de cortesía ("Queria...", "Podia...", "Importava-se de...").',
      blocks: [
        {
          heading: '1. La estructura progresiva PT-PT: "estar / andar / ficar / continuar + A + INFINITIVO"',
          points: [
            'En Portugal (excepto en el Alentejo y Algarve donde el gerundio también vive), la norma estándar y del examen DEPLE usa "A + infinitivo":',
            '• Presente: "Estou a estudar português", "Está a chover lá fora", "O que estás a fazer?".',
            '• Pasado: "Estava a jantar quando me ligaste", "Estivemos a conversar horas".',
            '• Continuidad: "Ando a procurar apartamento", "Continuo a praticar", "Fiquei a ver o jogo".'
          ]
        },
        {
          heading: '2. Futuro perifrástico (SIN "a") vs Futuro Simples',
          points: [
            'Planes cotidianos → "ir (pres.) + infinitivo" SIN preposición "a": "Amanhã vou trabalhar de casa", "Vamos apanhar o metro".',
            'Futuro Simples (-ei, -á, -emos, -ão): textos formales, prensa y probabilidad presente ("Que horas serão agora?", "Ele estará no escritório?").',
            '3 únicos irregulares en Futuro/Condicional: fazer (farei/faria), dizer (direi/diria), trazer (trarei/traria).'
          ]
        },
        {
          heading: '3. Cortesía auténtica en cafés, tiendas y oficinas de Portugal',
          points: [
            'Pedir algo: "Bom dia! Queria uma bica e um pastel de nata, se faz favor" / "Queria pagar com multibanco".',
            'Pedir ayuda: "Desculpe, podia dizer-me onde fica o metro?" / "Importava-se de abrir a janela?" / "Gostaria de marcar uma consulta".',
            '¡Evita siempre *"querria"* (no existe) y *"poderia-me"* (di "poderia dizer-me" o "podia dizer-me")!'
          ]
        }
      ],
      pitfall: '¡No mezcles español/brasileño con PT-PT!: nunca escribas *"estou a fazendo"* (es "estou a fazer") ni *"vou a viajar"* (es "vou viajar").'
    },
    exercises: [
      {
        id: 'e3_01', moduleId: 3, type: 'mcq', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 1,
        prompt: 'Em português europeu padrão: "Desculpa, não posso atender agora porque ___ numa reunião importante."',
        options: ['estou a participando', 'estou a participar', 'estou participar', 'estou de participar'],
        answer: 1,
        speak: 'Desculpa, não posso atender agora porque estou a participar numa reunião importante.',
        explanation: 'Estructura progresiva estándar en Portugal: "estar a + infinitivo" ("estou a participar").'
      },
      {
        id: 'e3_02', moduleId: 3, type: 'mcq', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 1,
        prompt: 'Numa pastelaria no Porto, qual é o pedido mais natural e educado?',
        options: [
          'Eu querria um cimbalino e uma torrada.',
          'Bom dia! Queria um cimbalino e uma torrada, se faz favor.',
          'Dá-me um café já.',
          'Quero um café agora mesmo.'
        ],
        answer: 1,
        speak: 'Bom dia! Queria um cimbalino e uma torrada, se faz favor.',
        explanation: '"Queria..., se faz favor" es la fórmula estándar en Portugal (y en Oporto al café solo se le llama "cimbalino", mientras en Lisboa es "bica"!).'
      },
      {
        id: 'e3_03', moduleId: 3, type: 'error_hunt', skillTag: 'ir_futuro', errorId: 'ext_ir_futuro_sem_a', difficulty: 1,
        prompt: 'Detecta la interferencia del español en el futuro:',
        segments: ['No próximo domingo', 'vamos a fazer', 'um piquenique no Parque', 'Eduardo Sétimo.'],
        errorIndex: 1,
        correction: 'vamos fazer',
        speak: 'No próximo domingo vamos fazer um piquenique no Parque Eduardo Sétimo.',
        explanation: 'El futuro perifrástico en portugués nunca lleva "a": "vamos fazer".'
      },
      {
        id: 'e3_04', moduleId: 3, type: 'fill', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 1,
        prompt: 'Completa en progresivo PT-PT ("estar a + infinitivo" en Imperfeito y Presente):',
        sentence: 'Ontem quando ligaste eu ___ (cozinhar); agora ___ (estudar) para o DEPLE.',
        answers: ['estava a cozinhar / estou a estudar', 'estava a cozinhar, estou a estudar'],
        hint: 'estava a + inf. | estou a + inf.',
        speak: 'Ontem quando ligaste eu estava a cozinhar; agora estou a estudar para o DEPLE.',
        explanation: 'estava a cozinhar / estou a estudar.'
      },
      {
        id: 'e3_05', moduleId: 3, type: 'mcq', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Num comboio cheio, queres perguntar educadamente se o lugar ao lado está livre e se podes passar:',
        options: [
          'Com licença, importava-se de deixar passar? Este lugar está livre?',
          'Sai da frente que quero passar.',
          'Importaria-se de deixar passar?',
          'Desculpa, podias-me deixar passar? (a um desconhecido idoso)'
        ],
        answer: 0,
        speak: 'Com licença, importava-se de deixar passar? Este lugar está livre?',
        explanation: '"Com licença, importava-se de...?" es cortesía de libro en Portugal (y evita ênclise tras condicional *"importaria-se"*!).'
      },
      {
        id: 'e3_06', moduleId: 3, type: 'fill', skillTag: 'futuro_irreg', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Completa con los irregulares "fazer", "dizer" y "trazer" en Futuro Simples (eu):',
        sentence: 'Prometo que amanhã ___ (fazer) a reserva, ___ (trazer) os bilhetes e ___ (dizer) tudo.',
        answers: ['farei / trarei / direi', 'farei, trarei, direi', 'farei trarei direi'],
        hint: 'Los 3 únicos irregulares del futuro',
        speak: 'Prometo que amanhã farei a reserva, trarei os bilhetes e direi tudo.',
        explanation: 'farei / trarei / direi.'
      },
      {
        id: 'e3_07', moduleId: 3, type: 'error_hunt', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 1,
        prompt: 'Detecta la mezcla incorrecta de perífrasis:',
        segments: ['O meu irmão', 'anda a trabalhando', 'num restaurante típico', 'em Guimarães.'],
        errorIndex: 1,
        correction: 'anda a trabalhar',
        speak: 'O meu irmão anda a trabalhar num restaurante típico em Guimarães.',
        explanation: 'En PT-PT: "anda a trabalhar" (a + infinitivo, jamás "a + gerúndio").'
      },
      {
        id: 'e3_08', moduleId: 3, type: 'match', skillTag: 'perifrases_pt', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'Empareja cada perífrasis PT-PT con su significado exacto:',
        pairs: [
          ['Estou a preparar o jantar.', 'Acción en curso ahora mismo'],
          ['Acabei de chegar a casa.', 'Acción recién terminada'],
          ['Ando a aprender português.', 'Actividad en progreso últimamente'],
          ['Voltei a praticar corrida.', 'Repetición de un hábito']
        ],
        explanation: 'Atento a las preposiciones: estar A, andar A, voltar A, acabar DE.'
      },
      {
        id: 'e3_09', moduleId: 3, type: 'mcq', skillTag: 'futuro_probabilidade', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Não encontro as chaves do carro em lado nenhum! Onde ___ que eu as deixei?',
        options: ['será', 'fosse', 'era', 'seja'],
        answer: 0,
        speak: 'Onde será que eu as deixei?',
        explanation: '"Onde será que...?" / "Quem será?" usa el Futuro Simples para expresar duda o conjetura en el presente.'
      },
      {
        id: 'e3_10', moduleId: 3, type: 'order', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Ordena esta pregunta educada en una tienda de Lisboa:',
        tokens: ['Boa tarde,', 'queria saber', 'se têm', 'este modelo', 'no tamanho quarenta.'],
        speak: 'Boa tarde, queria saber se têm este modelo no tamanho quarenta.',
        explanation: '"Queria saber se têm..." es la fórmula natural en cualquier comercio portugués.'
      },
      {
        id: 'e3_11', moduleId: 3, type: 'mcq', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Num e-mail formal para um hotel em Évora: "___ de reservar um quarto duplo com pequeno-almoço incluído."',
        options: ['Gostaria', 'Querria', 'Gosto', 'Quisera'],
        answer: 0,
        speak: 'Gostaria de reservar um quarto duplo com pequeno-almoço incluído.',
        explanation: '"Gostaria de + infinitivo" es ideal para reservas y correos formales DEPLE.'
      },
      {
        id: 'e3_12', moduleId: 3, type: 'fill', skillTag: 'ir_futuro', errorId: 'ext_ir_futuro_sem_a', difficulty: 1,
        prompt: 'Completa el plan futuro en PT-PT (nós, ir + visitar / experimentar):',
        sentence: 'Nas férias ___ (visitar) a Serra da Estrela e ___ (experimentar) o queijo da serra.',
        answers: ['vamos visitar / vamos experimentar', 'vamos visitar / experimentar', 'vamos visitar, vamos experimentar'],
        hint: 'ir + infinitivo SIN "a"',
        speak: 'Nas férias vamos visitar a Serra da Estrela e experimentar o queijo da serra.',
        explanation: 'vamos visitar / (vamos) experimentar.'
      },
      {
        id: 'e3_13', moduleId: 3, type: 'mcq', skillTag: 'estar_a_inf_pronomes', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'Colocação natural em PT-PT com "estar a + infinitivo": "A Maria ___ para sair agora." (preparar-se)',
        options: ['está a preparar-se', 'está a se preparando', 'se está preparando', 'está preparar-se'],
        answer: 0,
        speak: 'A Maria está a preparar-se para sair agora.',
        explanation: 'En PT-PT afirmativo: "está a preparar-se". Con negación: "não se está a preparar" o "não está a preparar-se".'
      },
      {
        id: 'e3_14', moduleId: 3, type: 'error_hunt', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Localiza el error en esta petición educada:',
        segments: ['Desculpe,', 'poderia-me passar', 'o azeite e o sal,', 'se faz favor?'],
        errorIndex: 1,
        correction: 'podia passar-me (ou: poderia passar-me)',
        speak: 'Desculpe, podia passar-me o azeite e o sal, se faz favor?',
        explanation: 'Nunca ênclise directa tras condicional (*poderia-me): usa "podia passar-me" o "poderia passar-me".'
      },
      {
        id: 'e3_15', moduleId: 3, type: 'mcq', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'O telefone tocou exatamente quando nós ___ o jornal da noite na RTP.',
        options: ['estávamos a ver', 'estávamos vendo a', 'estivemos a vir', 'fomos a ver'],
        answer: 0,
        speak: 'O telefone tocou exatamente quando nós estávamos a ver o jornal da noite na RTP.',
        explanation: 'Imperfeito progresivo PT-PT: "estávamos a ver".'
      },
      {
        id: 'e3_16', moduleId: 3, type: 'transform', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 1,
        prompt: 'Adapta esta frase del portugués brasileño al estándar europeo (PT-PT):',
        source: 'Estou estudando português e estou gostando muito das aulas.',
        instruction: 'Cambia ambos gerundios por "estar a + infinitivo":',
        answers: ['Estou a estudar português e estou a gostar muito das aulas.', 'Estou a estudar português e estou a gostar muito das aulas'],
        hint: 'estou a estudar / estou a gostar',
        speak: 'Estou a estudar português e estou a gostar muito das aulas.',
        explanation: 'Cambio instantáneo BR → PT-PT: estudando → a estudar; gostando → a gostar.'
      },
      {
        id: 'e3_17', moduleId: 3, type: 'mcq', skillTag: 'futuro_irreg', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'A nova linha de metro ___ maior rapidez às deslocações e ___ uma grande diferença no trânsito.',
        options: ['trazerá / fazerá', 'trará / fará', 'traria / faria ontem', 'trouxe / fará'],
        answer: 1,
        speak: 'A nova linha de metro trará maior rapidez às deslocações e fará uma grande diferença no trânsito.',
        explanation: 'trazer → trará; fazer → fará.'
      },
      {
        id: 'e3_18', moduleId: 3, type: 'fill', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Completa el Imperfeito de cortesía PT-PT ("poder" y "querer"):',
        sentence: 'Desculpe, ___ (poder) dar-me um recibo com contribuinte? Também ___ (querer) um saco.',
        answers: ['podia / queria', 'poderia / queria', 'podia, queria'],
        hint: '3.ª sing. | 1.ª sing.',
        speak: 'Desculpe, podia dar-me um recibo com contribuinte? Também queria um saco.',
        explanation: 'En Portugal te preguntarán siempre en caja: "Quer contribuinte?" (¿Quiere NIF en la factura?).'
      },
      {
        id: 'e3_19', moduleId: 3, type: 'mcq', skillTag: 'ir_futuro', errorId: 'ext_ir_futuro_sem_a', difficulty: 2,
        prompt: 'Em português, qual é a forma correta de dizer "Voy a ir al cine mañana" (evitando repetir "vou ir")?',
        options: [
          'Vou a ir ao cinema amanhã.',
          'Amanhã vou ao cinema.',
          'Vou indo ao cinema amanhã.',
          'Irei a ir ao cinema amanhã.'
        ],
        answer: 1,
        speak: 'Amanhã vou ao cinema.',
        explanation: 'Con el verbo "ir" no se repite *"vou ir"*: basta el presente con marcador futuro ("Amanhã vou ao cinema") o "irei".'
      },
      {
        id: 'e3_20', moduleId: 3, type: 'error_hunt', skillTag: 'ir_futuro', errorId: 'ext_ir_futuro_sem_a', difficulty: 1,
        prompt: 'Detecta la preposición sobrante:',
        segments: ['O tempo melhorou;', 'acho que amanhã', 'vai a fazer sol', 'em todo o país.'],
        errorIndex: 2,
        correction: 'vai fazer sol',
        speak: 'O tempo melhorou; acho que amanhã vai fazer sol em todo o país.',
        explanation: 'Futuro perifrástico sin "a": "vai fazer sol", "vai chover", "vai nevar".'
      },
      {
        id: 'e3_21', moduleId: 3, type: 'mcq', skillTag: 'perifrases_continuar', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'Apesar de já viver em Madrid há três anos, o Pedro ___ acompanhar as notícias de Portugal todos os dias.',
        options: ['continua a', 'continua de', 'costuma de', 'acaba a'],
        answer: 0,
        speak: 'O Pedro continua a acompanhar as notícias de Portugal todos os dias.',
        explanation: '"Continuar A + infinitivo" en PT-PT ("continua a acompanhar").'
      },
      {
        id: 'e3_22', moduleId: 3, type: 'fill', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'Completa en PT-PT con "deixar de" y "voltar a":',
        sentence: 'No ano passado deixei ___ fumar e voltei ___ fazer caminhadas na serra.',
        answers: ['de / a', 'de, a', 'de a'],
        hint: 'deixar + ? | voltar + ?',
        speak: 'No ano passado deixei de fumar e voltei a fazer caminhadas na serra.',
        explanation: 'deixar DE + inf.; voltar A + inf.'
      },
      {
        id: 'e3_23', moduleId: 3, type: 'mcq', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'Se alguém te diz "Obrigado pela ajuda!" em Portugal, qual destas respostas é mais natural?',
        options: ['De nada! / Ora essa, não tem de quê!', 'Por favor!', 'Com licença!', 'Faz favor de nada!'],
        answer: 0,
        speak: 'Ora essa, não tem de quê!',
        explanation: '"Ora essa!" (= ¡faltaría más!) y "Não tem de quê!" son respuestas sumamente auténticas en Portugal.'
      },
      {
        id: 'e3_24', moduleId: 3, type: 'order', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'Ordena esta frase en Portugués Europeo:',
        tokens: ['Ultimamente', 'ando', 'a procurar', 'um apartamento', 'perto do metro.'],
        speak: 'Ultimamente ando a procurar um apartamento perto do metro.',
        explanation: '"Andar a + infinitivo" expresa una búsqueda o actividad en marcha durante una temporada.'
      },
      {
        id: 'e3_25', moduleId: 3, type: 'mcq', skillTag: 'condicional_conselho', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'No teu lugar, eu não ___ essa oportunidade única de trabalhar no Porto.',
        options: ['desperdiçaria / desperdiçava', 'desperdiço', 'desperdiçasse', 'tenho desperdiçado'],
        answer: 0,
        speak: 'No teu lugar, eu não desperdiçaria essa oportunidade única de trabalhar no Porto.',
        explanation: 'En consejos hipotéticos ("No teu lugar..."), Portugal usa tanto el Condicional ("desperdiçaria") como el Imperfeito ("desperdiçava").'
      },
      {
        id: 'e3_26', moduleId: 3, type: 'match', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 1,
        prompt: 'Empareja cada situación diaria en Portugal con su frase más natural:',
        pairs: [
          ['Pedir paso en el metro', 'Com licença!'],
          ['Pedir un café en una pastelaria', 'Queria uma bica, se faz favor.'],
          ['Responder a "Muito obrigado"', 'Ora essa, de nada!'],
          ['Pedir la cuenta en un restaurante', 'Podia trazer-me a conta, se faz favor?']
        ],
        explanation: 'Dominar estas 4 fórmulas hace que cualquier interacción en Portugal fluya al instante.'
      },
      {
        id: 'e3_27', moduleId: 3, type: 'fill', skillTag: 'estar_a_inf', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'Completa la negación con "estar a + infinitivo" y pronombre "me" (sentir-se):',
        sentence: 'Hoje não ___ (estar a + sentir-se) muito bem; acho que vou descansar um bocado.',
        answers: ['me estou a sentir', 'estou a sentir-me'],
        hint: 'Ambas son válidas en PT-PT con "não"',
        speak: 'Hoje não me estou a sentir muito bem; acho que vou descansar um bocado.',
        explanation: 'Con negación en PT-PT: "não me estou a sentir" (muy frecuente) o "não estou a sentir-me".'
      },
      {
        id: 'e3_28', moduleId: 3, type: 'mcq', skillTag: 'futuro_irreg', errorId: 'ext_cortesia_portugal', difficulty: 2,
        prompt: 'O diretor garantiu que nos ___ uma resposta definitiva até sexta-feira.',
        options: ['daria', 'dizeria', 'deu amanhã', 'dá ontem'],
        answer: 0,
        speak: 'O diretor garantiu que nos daria uma resposta definitiva até sexta-feira.',
        explanation: '"Dar uma resposta" en condicional: "daria" (¡y "nos" delante por el atractor "que"!).'
      },
      {
        id: 'e3_29', moduleId: 3, type: 'error_hunt', skillTag: 'cortesia_pt', errorId: 'ext_cortesia_portugal', difficulty: 1,
        prompt: 'Encuentra la forma verbal inexistente en portugués:',
        segments: ['Boa tarde!', 'Eu querria marcar', 'uma mesa para quatro', 'às oito e meia.'],
        errorIndex: 1,
        correction: 'Eu queria marcar (ou: Gostaria de marcar)',
        speak: 'Boa tarde! Queria marcar uma mesa para quatro às oito e meia.',
        explanation: '"Querria" es un calco del español "querría". Usa siempre "Queria" o "Gostaria de".'
      },
      {
        id: 'e3_30', moduleId: 3, type: 'mcq', skillTag: 'perifrases_acabar', errorId: 'ext_estar_a_inf', difficulty: 2,
        prompt: 'O bolo está quentinho porque ___ sair do forno agora mesmo!',
        options: ['acabou de', 'acabou a', 'está a acabar em', 'voltou de'],
        answer: 0,
        speak: 'O bolo está quentinho porque acabou de sair do forno agora mesmo!',
        explanation: 'Acción recién ocurrida: "acabar DE + infinitivo".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E4: TRATAMENTO EM PORTUGAL E IMPERATIVO
  // =========================================================================
  {
    id: 4,
    code: 'E4',
    title: 'Tratamento em Portugal e Imperativo',
    subtitle: 'Tu vs O Senhor/A Senhora (evitar "você"), Vocês/Vos e Imperativo coerente',
    estMinutes: 50,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'El sistema de tratamiento es una de las mayores diferencias culturales entre Portugal, Brasil y España. Saber cuándo usar "tu", cuándo omitir "você" y cómo conjugar el imperativo es vital en el DEPLE.',
      blocks: [
        {
          heading: '1. La regla de oro del tratamiento en Portugal',
          points: [
            'TU (2.ª sing.): con amigos, familia, niños, compañeros de clase y colegas jóvenes de confianza ("Vens connosco?", "O teu carro").',
            'FORMAL / DESCONOCIDOS (3.ª sing. SIN decir "você"!): en Portugal llamar "você" directamente a un desconocido, profesor o persona mayor suena seco o descortés. Usa el verbo en 3.ª persona sin sujeto ("Desculpe, sabe que horas são?") o "o senhor / a senhora / o Dr. / a D. Ana" ("O senhor quer saco?").',
            'VOCÊS (plural informal y neutro): verbo en 3.ª plural ("Vocês vão?"), pero en PT-PT los pronombres y posesivos son "vos / convosco / o vosso / a vossa" ("Envio-vos o vosso horário!").'
          ]
        },
        {
          heading: '2. Imperativo Afirmativo y Negativo en PT-PT',
          points: [
            'Afirmativo de TU = 3.ª sing. del Presente de Indicativo: falar→fala!, comer→come!, abrir→abre!, vir→vem!, fazer→faz!, trazer→traz!, dizer→diz!, pôr→põe!, ir→vai!, ver→vê! (única excepción: ser→sê!).',
            'Negativo de TU = Presente do Conjuntivo (2.ª sing.): não fales!, não comas!, não abras!, não venhas!, não faças!, não tragas!, não digas!, não ponhas!, não vás!.',
            'Afirmativo y Negativo de 3.ª persona (o senhor / a senhora / vocês) = Presente do Conjuntivo: fale! / não fale! | venham! / não venham! | façam! / não façam!.'
          ]
        },
        {
          heading: '3. Coherencia obligatoria en cartas DEPLE',
          points: [
            'Si escribes a un amigo en "tu": mantén TODOS los verbos, pronombres y posesivos en "tu" ("Escrevo-te", "o teu", "traz", "não te esqueças").',
            'Si escribes a un grupo de amigos: mantén "vocês" en verbos + "vos / o vosso" ("Espero que estejam bem! Envio-vos as fotografias!").'
          ]
        }
      ],
      pitfall: 'En Portugal, si preguntas a una señora mayor en la calle *"Você sabe onde é o correio?"*, puede resultarle chocante. Omite siempre "você": *"Desculpe, sabe onde ficam os correios?"* o *"A senhora sabe...?"*.'
    },
    exercises: [
      {
        id: 'e4_01', moduleId: 4, type: 'mcq', skillTag: 'tratamento_pt', errorId: 'ext_voce_em_portugal', difficulty: 1,
        prompt: 'Numa rua de Lisboa, queres pedir informações a um senhor de 65 anos que não conheces. Qual é a abordagem mais correta em Portugal?',
        options: [
          'Oi, você sabe onde é o metro?',
          'Boa tarde! Desculpe, sabe dizer-me onde fica a estação de metro?',
          'Olha, sabes onde fica o metro?',
          'Você pode-me dizer onde está o metro?'
        ],
        answer: 1,
        speak: 'Boa tarde! Desculpe, sabe dizer-me onde fica a estação de metro?',
        explanation: 'En Portugal se omite el pronombre "você" usando 3.ª persona cortés ("Desculpe, sabe dizer-me...?").'
      },
      {
        id: 'e4_02', moduleId: 4, type: 'fill', skillTag: 'imperativo_tu', errorId: 'ext_imperativo_tu_pt', difficulty: 1,
        prompt: 'Completa los consejos a un amigo cercano (tratamiento "tu", afirmativo y negativo):',
        sentence: '___ (trazer) um casaco quente e não ___ (esquecer-se) do guarda-chuva!',
        answers: ['Traz / te esqueças', 'Traz, te esqueças', 'Traz te esqueças'],
        hint: 'trazer (tu afirm.) | não + te + esquecer (tu conj.)',
        speak: 'Traz um casaco quente e não te esqueças do guarda-chuva!',
        explanation: 'Imperativo afirmativo de "tu": traz! Negativo de "tu": não te esqueças (con próclise por "não").'
      },
      {
        id: 'e4_03', moduleId: 4, type: 'mcq', skillTag: 'voces_vos', errorId: 'ext_vos_reconhecimento', difficulty: 2,
        prompt: 'Num e-mail em português europeu para dois amigos (João e Ana): "Olá! Escrevo-___ para ___ convidar para o jantar e saber qual é a ___ disponibilidade."',
        options: ['lhes / os / sua', 'vos / vos / vossa', 'te / te / tua', 'nos / nos / nossa'],
        answer: 1,
        speak: 'Olá! Escrevo-vos para vos convidar para o jantar e saber qual é a vossa disponibilidade.',
        explanation: 'En PT-PT, para hablar a varios amigos ("vocês") los pronombres y posesivos estándar son "vos" y "vosso/vossa"!'
      },
      {
        id: 'e4_04', moduleId: 4, type: 'error_hunt', skillTag: 'imperativo_coerencia', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Detecta la mezcla de tratamiento (tu / 3.ª persona):',
        segments: ['Quando chegares a Sintra,', 'visita o Palácio da Pena,', 'prova um travesseiro', 'e tire muitas fotografias!'],
        errorIndex: 3,
        correction: 'e tira muitas fotografias!',
        speak: 'Quando chegares a Sintra, visita o Palácio da Pena, prova um travesseiro e tira muitas fotografias!',
        explanation: 'Toda la frase está en "tu" (chegares, visita, prova), así que el último verbo debe ser "tira" (tu), no "tire" (3.ª pers.).'
      },
      {
        id: 'e4_05', moduleId: 4, type: 'mcq', skillTag: 'imperativo_formal', errorId: 'ext_voce_em_portugal', difficulty: 1,
        prompt: 'Indicação formal no aeroporto de Lisboa (3.ª pessoa plural / vocês): "___ os documentos preparados e ___ à porta 14."',
        options: ['Tenha / dirige-te', 'Tenham / dirijam-se', 'Tendes / dirigi', 'Têm / dirigem-se'],
        answer: 1,
        speak: 'Tenham os documentos preparados e dirijam-se à porta catorze.',
        explanation: 'Imperativo plural estándar = 3.ª plural del Presente do Conjuntivo: tenham / dirijam-se.'
      },
      {
        id: 'e4_06', moduleId: 4, type: 'match', skillTag: 'imperativo_tu_neg', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Relaciona cada imperativo afirmativo de "tu" con su forma NEGATIVA correcta:',
        pairs: [
          ['Vem cá!', 'Não venhas!'],
          ['Faz isso!', 'Não faças isso!'],
          ['Diz a verdade!', 'Não digas a verdade!'],
          ['Vai agora!', 'Não vás agora!']
        ],
        explanation: 'El imperativo afirmativo de "tu" viene del Indicativo, pero el negativo viene SIEMPRE del Presente do Conjuntivo.'
      },
      {
        id: 'e4_07', moduleId: 4, type: 'fill', skillTag: 'imperativo_tu', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Completa el imperativo afirmativo de "tu" de "pôr", "ver" y "ser":',
        sentence: '___ (pôr) a mesa, ___ (ver) se falta água e ___ (ser) simpático com os convidados!',
        answers: ['Põe / vê / sê', 'Põe, vê, sê', 'Põe vê sê'],
        hint: '3.ª sing. Ind. para pôr/ver; "ser" es la única excepción!',
        speak: 'Põe a mesa, vê se falta água e sê simpático com os convidados!',
        explanation: 'pôr → põe!; ver → vê!; ser → sê! (única excepción del imperativo afirmativo de "tu").'
      },
      {
        id: 'e4_08', moduleId: 4, type: 'mcq', skillTag: 'tratamento_pt', errorId: 'ext_voce_em_portugal', difficulty: 2,
        prompt: 'Num consultório em Coimbra, como te diriges à médica de forma educada em Portugal?',
        options: [
          'A senhora doutora acha que devo fazer análises?',
          'Tu achas que devo fazer análises?',
          'Você acha que devo fazer análises?',
          'O senhor médica acha que devo fazer análises?'
        ],
        answer: 0,
        speak: 'A senhora doutora acha que devo fazer análises?',
        explanation: 'En Portugal el uso de títulos profesionales ("o senhor doutor / a senhora doutora / o senhor engenheiro") o simplemente omitir sujeto en 3.ª pers. es señal de cortesía.'
      },
      {
        id: 'e4_09', moduleId: 4, type: 'error_hunt', skillTag: 'imperativo_neg', errorId: 'ext_imperativo_tu_pt', difficulty: 1,
        prompt: 'Detecta el imperativo negativo mal formado:',
        segments: ['Por favor, Pedro,', 'não comes tão depressa', 'e bebe um pouco', 'de água durante o almoço.'],
        errorIndex: 1,
        correction: 'não comas tão depressa',
        speak: 'Por favor, Pedro, não comas tão depressa e bebe um pouco de água durante o almoço.',
        explanation: 'Negativo de "tu" exige Presente do Conjuntivo: comer → "não comas" (no "não comes").'
      },
      {
        id: 'e4_10', moduleId: 4, type: 'order', skillTag: 'voces_vos', errorId: 'ext_vos_reconhecimento', difficulty: 2,
        prompt: 'Ordena esta frase típica de correo PT-PT a varios amigos:',
        tokens: ['Espero', 'que', 'gostem', 'do presente', 'que vos comprei!'],
        speak: 'Espero que gostem do presente que vos comprei!',
        explanation: 'Observa la combinación europea natural: "gostem" (vocês) + "que vos comprei" (próclise por "que").'
      },
      {
        id: 'e4_11', moduleId: 4, type: 'mcq', skillTag: 'imperativo_formal', errorId: 'ext_voce_em_portugal', difficulty: 2,
        prompt: 'Instruções numa máquina de bilhetes do Metro de Lisboa (3.ª sing. formal): "___ o destino, ___ a moeda e ___ o talão."',
        options: [
          'Escolhe / insere / retira',
          'Escolha / insira / retire',
          'Escolhas / insiras / retires',
          'Escolham / insere / retire'
        ],
        answer: 1,
        speak: 'Escolha o destino, insira a moeda e retire o talão.',
        explanation: 'En máquinas y avisos formales de 3.ª singular: escolha, insira (de inserir: eu insiro → insira), retire.'
      },
      {
        id: 'e4_12', moduleId: 4, type: 'fill', skillTag: 'voces_vos', errorId: 'ext_vos_reconhecimento', difficulty: 2,
        prompt: 'Completa en PT-PT dirigiéndote a dos amigos ("vocês" + "vos / convosco / vosso"):',
        sentence: 'Quero ir ___ (com vocês) à praia; tragam o ___ (de vocês) guarda-sol que eu levo-___ (a vocês) água.',
        answers: ['convosco / vosso / vos', 'convosco, vosso, vos', 'convosco vosso vos'],
        hint: 'com+vós | posesivo | clítico',
        speak: 'Quero ir convosco à praia; tragam o vosso guarda-sol que eu levo-vos água.',
        explanation: 'Bloque europeo fundamental para plural cercano: convosco / o vosso / levo-vos.'
      },
      {
        id: 'e4_13', moduleId: 4, type: 'mcq', skillTag: 'imperativo_neg', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Conselho a uma amiga (tu): "Não ___ (desistir) do curso e não ___ (ter) medo de falar português!"',
        options: ['desiste / tem', 'desistas / tenhas', 'desista / tenha', 'desistes / tens'],
        answer: 1,
        speak: 'Não desistas do curso e não tenhas medo de falar português!',
        explanation: 'Imperativo negativo de "tu" = Presente do Conjuntivo: não desistas / não tenhas.'
      },
      {
        id: 'e4_14', moduleId: 4, type: 'transform', skillTag: 'imperativo_formal', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Pasa este consejo de "tu" (amigo) a 3.ª persona formal (desconocido):',
        source: 'Vira à direita e segue até à rotunda.',
        instruction: 'Reescribe en imperativo formal de 3.ª singular:',
        answers: ['Vire à direita e siga até à rotunda.', 'Vire à direita e siga até à rotunda'],
        hint: 'virar → vire; seguir → siga',
        speak: 'Vire à direita e siga até à rotunda.',
        explanation: 'virar → vire; seguir (eu sigo) → siga.'
      },
      {
        id: 'e4_15', moduleId: 4, type: 'mcq', skillTag: 'tratamento_pt', errorId: 'ext_voce_em_portugal', difficulty: 2,
        prompt: 'Numa loja em Portugal, a empregada pergunta ao cliente: "O senhor precisa de ajuda?" Como responde o cliente educadamente?',
        options: [
          'Obrigado, estou só a ver, por agora.',
          'Não, você pode ir embora.',
          'Estou apenas mirando.',
          'De nada, não preciso de ti.'
        ],
        answer: 0,
        speak: 'Obrigado, estou só a ver, por agora.',
        explanation: '"Obrigado, estou só a ver!" es la frase exacta que usarás mil veces en tiendas de Portugal.'
      },
      {
        id: 'e4_16', moduleId: 4, type: 'error_hunt', skillTag: 'voces_vos', errorId: 'ext_vos_reconhecimento', difficulty: 2,
        prompt: 'Detecta la incoherencia en esta carta a dos amigos (PT-PT):',
        segments: ['Queridos amigos,', 'espero que estejam ótimos!', 'Quando vierem a Faro,', 'traz o vosso fato de banho.'],
        errorIndex: 3,
        correction: 'tragam o vosso fato de banho.',
        speak: 'Queridos amigos, espero que estejam ótimos! Quando vierem a Faro, tragam o vosso fato de banho.',
        explanation: 'Como habla a varios amigos ("estejam", "vierem", "vosso"), el imperativo debe ir en plural: "tragam" ("traz" es singular de "tu").'
      },
      {
        id: 'e4_17', moduleId: 4, type: 'fill', skillTag: 'imperativo_formal', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Completa las normas de una biblioteca (vocês: "manter", "desligar"):',
        sentence: 'Caros leitores, ___ (manter) o silêncio e não ___ (deixar) o telemóvel com som.',
        answers: ['mantenham / deixem', 'mantenham, deixem', 'mantenham deixem'],
        hint: '3.ª plural del Presente do Conjuntivo',
        speak: 'Caros leitores, mantenham o silêncio e não deixem o telemóvel com som.',
        explanation: 'manter (eu mantenho) → mantenham; deixar → não deixem.'
      },
      {
        id: 'e4_18', moduleId: 4, type: 'mcq', skillTag: 'imperativo_tu', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'A tua irmã vai sair de casa e dizes-lhe (tu): "___ cuidado na estrada e ___ -me quando chegares!"',
        options: ['Tenha / liga', 'Tem / liga', 'Tém / ligas', 'Tens / ligue'],
        answer: 1,
        speak: 'Tem cuidado na estrada e liga-me quando chegares!',
        explanation: 'Imperativo afirmativo de "tu": ter → tem!; ligar → liga-me!.'
      },
      {
        id: 'e4_19', moduleId: 4, type: 'mcq', skillTag: 'tratamento_pt', errorId: 'ext_voce_em_portugal', difficulty: 2,
        prompt: 'Quando um colega português da tua idade te diz "Podes tratar-me por tu!", o que significa?',
        options: [
          'Que prefere um tratamento mais formal.',
          'Que te dá confiança para deixar a 3.ª pessoa e falar-lhe por "tu".',
          'Que não quer falar contigo.',
          'Que deves chamá-lo de "senhor doutor".'
        ],
        answer: 1,
        speak: 'Podes tratar-me por tu!',
        explanation: '"Tratar por tu" = tutear; "tratar por você / pelo nome / por senhor" = tratar de usted.'
      },
      {
        id: 'e4_20', moduleId: 4, type: 'match', skillTag: 'tratamento_pt', errorId: 'ext_voce_em_portugal', difficulty: 1,
        prompt: 'Relaciona cada interlocutor en Portugal con el saludo/tratamiento más adecuado:',
        pairs: [
          ['Compañero de universidad', 'Olá! Como estás? Tudo bem contigo?'],
          ['Señora mayor en la parada del bus', 'Bom dia! Sabe se o 728 já passou?'],
          ['Grupo de 3 amigos en Lisboa', 'Olá a todos! Como estão? Posso ir convosco?'],
          ['Director de una empresa por correo', 'Exmo. Senhor Diretor, venho por este meio...']
        ],
        explanation: 'Ajustar el tratamiento al interlocutor es esencial para la naturalidad en Portugal.'
      },
      {
        id: 'e4_21', moduleId: 4, type: 'fill', skillTag: 'imperativo_neg', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Completa el imperativo negativo (tu) con "dar" y "ir":',
        sentence: 'Não ___ (ir) de carro para o centro histórico e não ___ (dar) importância a comentários negativos!',
        answers: ['vás / dês', 'vás, dês', 'vás dês'],
        hint: '2.ª sing. Presente do Conjuntivo',
        speak: 'Não vás de carro para o centro histórico e não dês importância a comentários negativos!',
        explanation: 'ir → não vás; dar → não dês.'
      },
      {
        id: 'e4_22', moduleId: 4, type: 'mcq', skillTag: 'imperativo_tu', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Conselho a um amigo (tu): "___ o casaco que está frio e ___ bem a porta antes de saíres."',
        options: ['Veste / fecha', 'Vista / feche', 'Vestes / fechas', 'Veste / feche'],
        answer: 0,
        speak: 'Veste o casaco que está frio e fecha bem a porta antes de saíres.',
        explanation: 'vestir (ele veste) → veste! fechar (ele fecha) → fecha!.'
      },
      {
        id: 'e4_23', moduleId: 4, type: 'error_hunt', skillTag: 'imperativo_neg', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Localiza el error en este consejo a un amigo (tu):',
        segments: ['Descansa bem hoje,', 'bebe bastante chá', 'e não sai de casa', 'com esta chuva forte!'],
        errorIndex: 2,
        correction: 'e não saias de casa',
        speak: 'Descansa bem hoje, bebe bastante chá e não saias de casa com esta chuva forte!',
        explanation: 'Imperativo negativo de "tu" usa Conjuntivo: sair (eu saio) → "não saias"!'
      },
      {
        id: 'e4_24', moduleId: 4, type: 'order', skillTag: 'tratamento_pt', errorId: 'ext_voce_em_portugal', difficulty: 2,
        prompt: 'Ordena esta pregunta cortés en un restaurante portugués:',
        tokens: ['Desculpe,', 'importava-se', 'de nos trazer', 'a ementa,', 'se faz favor?'],
        speak: 'Desculpe, importava-se de nos trazer a ementa, se faz favor?',
        explanation: '"A ementa" = la carta / el menú en Portugal! (En Brasil se dice "o cardápio").'
      },
      {
        id: 'e4_25', moduleId: 4, type: 'mcq', skillTag: 'imperativo_formal', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Numa receita portuguesa tradicional (tratamiento formal 3.ª sing.): "___ o bacalhau de molho durante 24 horas e ___ o forno a 180 graus."',
        options: ['Põe / aquece', 'Ponha / aqueça', 'Ponhas / aqueças', 'Põem / aqueça'],
        answer: 1,
        speak: 'Ponha o bacalhau de molho durante vinte e quatro horas e aqueça o forno a cento e oitenta graus.',
        explanation: 'pôr → ponha; aquecer (eu aqueço) → aqueça.'
      },
      {
        id: 'e4_26', moduleId: 4, type: 'fill', skillTag: 'imperativo_tu', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Completa el imperativo afirmativo de "tu" con "ouvir" y "pedir":',
        sentence: '___ (ouvir) esta música de fado e ___ (pedir) ao empregado dois pastéis de nata!',
        answers: ['Ouve / pede', 'Ouve, pede', 'Ouve pede'],
        hint: '3.ª sing. del Presente de Indicativo',
        speak: 'Ouve esta música de fado e pede ao empregado dois pastéis de nata!',
        explanation: 'ouvir → ouve!; pedir → pede! (En 3.ª persona formal sería: ouça / peça).'
      },
      {
        id: 'e4_27', moduleId: 4, type: 'mcq', skillTag: 'vos_norte', errorId: 'ext_vos_reconhecimento', difficulty: 2,
        prompt: 'No norte de Portugal (Minho, Trás-os-Montes) ainda se ouve o pronome "vós" ("Vós ides / Vós sabeis"). Como se expressa o mesmo no português padrão de Lisboa?',
        options: [
          'Vocês vão / Vocês sabem.',
          'Tu vais / Tu sabes.',
          'Nós vamos / Nós sabemos.',
          'O senhor vai / O senhor sabe.'
        ],
        answer: 0,
        explanation: 'En todo el país el estándar general usa "vocês + verbo 3.ª plural" (con los clíticos "vos / vosso"), aunque conviene reconocer las formas de "vós" en el norte.'
      },
      {
        id: 'e4_28', moduleId: 4, type: 'transform', skillTag: 'imperativo_neg', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Pasa este mandato afirmativo de "tu" a negativo:',
        source: 'Abre a janela e põe a música alta!',
        instruction: 'Transforma ambos verbos a imperativo negativo (tu):',
        answers: ['Não abras a janela e não ponhas a música alta!', 'Não abras a janela e não ponhas a música alta'],
        hint: 'abrir → abras; pôr → ponhas',
        speak: 'Não abras a janela e não ponhas a música alta!',
        explanation: 'En negativo, "tu" usa siempre Presente do Conjuntivo: não abras / não ponhas.'
      },
      {
        id: 'e4_29', moduleId: 4, type: 'mcq', skillTag: 'imperativo_coerencia', errorId: 'ext_imperativo_tu_pt', difficulty: 2,
        prompt: 'Qual frase mantém 100% de coerência de tratamento (3.ª pessoa formal)?',
        options: [
          'Entre, sente-se e diga-me em que posso ajudá-lo.',
          'Entre, senta-te e diga-me em que posso ajudar-te.',
          'Entra, sente-se e diz-me em que posso ajudá-lo.',
          'Entre, sente-se e diz-me o teu nome.'
        ],
        answer: 0,
        speak: 'Entre, sente-se e diga-me em que posso ajudá-lo.',
        explanation: 'Todos los verbos y pronombres en 3.ª singular formal: Entre / sente-se / diga-me / ajudá-lo.'
      },
      {
        id: 'e4_30', moduleId: 4, type: 'mcq', skillTag: 'imperativo_nos', errorId: 'ext_imperativo_tu_pt', difficulty: 1,
        prompt: 'Para propor um plano a um grupo ("¡Vamos a descansar un rato!"), qual forma é mais natural em Portugal?',
        options: [
          'Vamos descansar um bocado!',
          'Vamos a descansar um bocado!',
          'Descansemos a um bocado!',
          'Vamos descansando um bocado!'
        ],
        answer: 0,
        speak: 'Vamos descansar um bocado!',
        explanation: 'Imperativo de "nós" cotidiano = "Vamos + infinitivo" (sin "a"!).'
      }
    ]
  }
];
