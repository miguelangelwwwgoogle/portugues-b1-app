// B1 Extensión (Portugués Europeo — PT-PT / DEPLE)
// Módulos E5 a E8: Teoría PT-PT + 120 ejercicios 100% nuevos

export const MODULES_EXT_5_8 = [
  // =========================================================================
  // MÓDULO E5: PRESENTE DO CONJUNTIVO EM CONTEXTOS REAIS DE PORTUGAL
  // =========================================================================
  {
    id: 5,
    code: 'E5',
    title: 'Presente do Conjuntivo no Dia a Dia',
    subtitle: 'Desejos, dúvidas, opiniões negativas, "embora", "talvez" e irregulares no DEPLE',
    estMinutes: 55,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'Practica el Presente do Conjuntivo en situaciones reales de vivir en Portugal: consultas médicas del SNS, alquiler de pisos, viajes en CP, compras y conversaciones con amigos.',
      blocks: [
        {
          heading: '1. Activadores diarios que nunca fallan',
          points: [
            'Deseo / Esperanza: "Espero que corra tudo bem!", "Oxalá faça sol no fim de semana!", "Tomara que o comboio não se atrase!".',
            'Duda y Opinión negativa: "Acho que fica caro" [Ind.] vs "Não acho que fique caro" [Conj.]; "Duvido que haja bilhetes", "Não acredito que ele saiba".',
            'Valoración y Consejo: "É melhor que leves casaco", "Convém que marques hora nas Finanças", "É pena que a exposição feche amanhã".',
            'Conectores obligatorios: embora, ainda que, mesmo que, para que, antes que, caso, sem que, talvez (antes del verbo).'
          ]
        },
        {
          heading: '2. Los 7 irregulares y los cambios ortográficos de examen',
          points: [
            'ser→seja, estar→esteja, ir→vá/vamos/vão, dar→dê/deem, saber→saiba, querer→queira, haver→haja.',
            'Derivados de 1.ª sing. de Indicativo: tenho→tenha, venho→venha, ponho→ponha, ouço→ouça, peço→peça, perco→perca, durmo→durma, sigo→siga.',
            'Ortografía ante -e: ficar→fique, pagar→pague, começar→comece (¡nunca "começe"!).'
          ]
        },
        {
          heading: '3. Truco de verificación rápida',
          points: [
            'En portugués "embora" y "talvez" (antepuesto) NUNCA llevan Indicativo.',
            'Si en tu cabeza aparece el español "vaya, sepa, haya", cámbialo al instante por "vá, saiba, haja".'
          ]
        }
      ],
      pitfall: 'En Portugal se oye muchísimo "Espero que corra tudo bem" y "Embora seja longe, vale a pena". ¡Nunca escribas *"embora é longe"* ni *"talvez vem"*!'
    },
    exercises: [
      {
        id: 'e5_01', moduleId: 5, type: 'mcq', skillTag: 'pres_conj_pt', errorId: 'ext_pres_conj_irregulares', difficulty: 1,
        prompt: 'A tua amiga vai fazer o exame DEPLE amanhã: "Espero que ___ tudo bem e que ___ tranquila!"',
        options: ['corre / estás', 'corra / estejas', 'correrá / estejas', 'corra / estás'],
        answer: 1,
        speak: 'Espero que corra tudo bem e que estejas tranquila!',
        explanation: '"Espero que" exige Presente do Conjuntivo: correr → corra; estar → estejas.'
      },
      {
        id: 'e5_02', moduleId: 5, type: 'fill', skillTag: 'pres_conj_irreg', errorId: 'ext_pres_conj_irregulares', difficulty: 1,
        prompt: 'Completa con "ir" y "dar" en Presente do Conjuntivo (3.ª sing. / impessoal):',
        sentence: 'Duvido que o autocarro ___ (ir) a horas e receio que não ___ (dar) tempo de apanhar o barco.',
        answers: ['vá / dê', 'vá, dê', 'vá dê'],
        hint: 'ir → ? | dar → ?',
        speak: 'Duvido que o autocarro vá a horas e receio que não dê tempo de apanhar o barco.',
        explanation: 'ir → vá (nunca "vaya"); dar → dê ("dar tempo" = dar tiempo).'
      },
      {
        id: 'e5_03', moduleId: 5, type: 'error_hunt', skillTag: 'embora_talvez', errorId: 'ext_embora_talvez_pt', difficulty: 1,
        prompt: 'Detecta el modo verbal incorrecto tras "embora":',
        segments: ['Embora a água do mar', 'no Algarve', 'é um bocado fria,', 'as praias são magníficas.'],
        errorIndex: 2,
        correction: 'seja um bocado fria,',
        speak: 'Embora a água do mar no Algarve seja um bocado fria, as praias são magníficas.',
        explanation: '"Embora" exige SIEMPRE Conjuntivo ("seja"), incluso al describir un hecho real.'
      },
      {
        id: 'e5_04', moduleId: 5, type: 'mcq', skillTag: 'opiniao_negativa', errorId: 'ext_opiniao_negativa_pt', difficulty: 2,
        prompt: 'Acho que este T1 ___ bem situado, mas não acho que o senhorio ___ baixar a renda.',
        options: ['seja / aceita', 'está / aceite', 'está / aceita', 'esteja / aceite'],
        answer: 1,
        speak: 'Acho que este T1 está bem situado, mas não acho que o senhorio aceite baixar a renda.',
        explanation: 'Opinión afirmativa ("Acho que") → Indicativo ("está"); opinión negativa ("Não acho que") → Conjuntivo ("aceite").'
      },
      {
        id: 'e5_05', moduleId: 5, type: 'fill', skillTag: 'pres_conj_irreg', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "saber" y "querer" en Presente do Conjuntivo (eles):',
        sentence: 'É essencial que os turistas ___ (saber) as regras do parque e ___ (querer) respeitar a natureza.',
        answers: ['saibam / queiram', 'saibam, queiram', 'saibam queiram'],
        hint: '3.ª plural',
        speak: 'É essencial que os turistas saibam as regras do parque e queiram respeitar a natureza.',
        explanation: 'saber → saibam (nunca "sepam"); querer → queiram.'
      },
      {
        id: 'e5_06', moduleId: 5, type: 'mcq', skillTag: 'embora_talvez', errorId: 'ext_embora_talvez_pt', difficulty: 1,
        prompt: 'O céu está a escurecer muito depressa: talvez ___ uma trovoada ainda antes do jantar.',
        options: ['há', 'haja', 'haverá', 'houve'],
        answer: 1,
        speak: 'Talvez haja uma trovoada ainda antes do jantar.',
        explanation: '"Talvez" antepuesto al verbo exige Conjuntivo: haver → haja.'
      },
      {
        id: 'e5_07', moduleId: 5, type: 'match', skillTag: 'pres_conj_formas', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Une cada verbo con su Presente do Conjuntivo para "nós":',
        pairs: [
          ['pôr', 'ponhamos'],
          ['poder', 'possamos'],
          ['dar', 'demos'],
          ['saber', 'saibamos']
        ],
        explanation: 'Cuatro formas de "nós" muy frecuentes en cartas y diálogos B1.'
      },
      {
        id: 'e5_08', moduleId: 5, type: 'error_hunt', skillTag: 'pres_conj_ortografia', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Encuentra la falta de ortografía en el Presente do Conjuntivo:',
        segments: ['Convém que', 'o espetáculo começe', 'a horas para', 'não perdermos o último metro.'],
        errorIndex: 1,
        correction: 'o espetáculo comece',
        speak: 'Convém que o espetáculo comece a horas para não perdermos o último metro.',
        explanation: 'La cedilla "ç" desaparece obligatoriamente antes de E: começar → comece.'
      },
      {
        id: 'e5_09', moduleId: 5, type: 'mcq', skillTag: 'pres_conj_pt', errorId: 'ext_opiniao_negativa_pt', difficulty: 2,
        prompt: 'No centro de saúde, a enfermeira recomenda que o doente ___ bastante água e ___ os comprimidos após as refeições.',
        options: ['bebe / toma', 'beba / tome', 'bebeu / tomou', 'beberá / tomará'],
        answer: 1,
        speak: 'A enfermeira recomenda que o doente beba bastante água e tome os comprimidos após as refeições.',
        explanation: 'Verbos de recomendación ("recomendar que", "aconselhar que") exigen Conjuntivo: beba / tome.'
      },
      {
        id: 'e5_10', moduleId: 5, type: 'order', skillTag: 'embora_talvez', errorId: 'ext_embora_talvez_pt', difficulty: 2,
        prompt: 'Ordena esta expresión de deseo típicamente portuguesa:',
        tokens: ['Oxalá', 'não chova', 'amanhã', 'durante o passeio', 'de barco no Douro!'],
        speak: 'Oxalá não chova amanhã durante o passeio de barco no Douro!',
        explanation: '"Oxalá" (= ojalá) rige siempre Conjuntivo.'
      },
      {
        id: 'e5_11', moduleId: 5, type: 'fill', skillTag: 'pres_conj_pt', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Completa cuidando los cambios vocálicos/ortográficos ("pagar" y "dormir", tu):',
        sentence: 'Prefiro que não ___ (pagar) tudo sozinho e que hoje ___ (dormir) cedo.',
        answers: ['pagues / durmas', 'pagues, durmas', 'pagues durmas'],
        hint: 'g→gu antes de e | eu durmo → durmas',
        speak: 'Prefiro que não pagues tudo sozinho e que hoje durmas cedo.',
        explanation: 'pagar → pagues; dormir → durmas.'
      },
      {
        id: 'e5_12', moduleId: 5, type: 'mcq', skillTag: 'opiniao_negativa', errorId: 'ext_opiniao_negativa_pt', difficulty: 2,
        prompt: 'É uma pena que a livraria Lello ___ tantas filas; ainda assim, recomendo que a ___ pelo menos uma vez.',
        options: ['tem / visitas', 'tenha / visites', 'terá / visites', 'tenha / visitas'],
        answer: 1,
        speak: 'É uma pena que a livraria Lello tenha tantas filas; ainda assim, recomendo que a visites pelo menos uma vez.',
        explanation: 'Tanto "É uma pena que" como "recomendo que" exigen Presente do Conjuntivo: tenha / visites.'
      },
      {
        id: 'e5_13', moduleId: 5, type: 'mcq', skillTag: 'conj_ativadores', errorId: 'ext_embora_talvez_pt', difficulty: 2,
        prompt: 'Guarda sempre o talão de compra ___ precises de trocar o casaco na loja.',
        options: ['porque', 'caso', 'visto que', 'portanto'],
        answer: 1,
        speak: 'Guarda sempre o talão de compra caso precises de trocar o casaco na loja.',
        explanation: '"Caso" (= por si / en caso de que) rige Conjuntivo ("caso precises"). ("Talão" = ticket de compra en Portugal).'
      },
      {
        id: 'e5_14', moduleId: 5, type: 'error_hunt', skillTag: 'embora_talvez', errorId: 'ext_embora_talvez_pt', difficulty: 2,
        prompt: 'Detecta el error verbal tras "talvez":',
        segments: ['Se sairmos tarde do escritório,', 'talvez apanhamos', 'muito trânsito', 'na Ponte 25 de Abril.'],
        errorIndex: 1,
        correction: 'talvez apanhemos',
        speak: 'Se sairmos tarde do escritório, talvez apanhemos muito trânsito na Ponte vinte e cinco de Abril.',
        explanation: '"Talvez" delante del verbo exige Presente do Conjuntivo: apanhar → apanhemos.'
      },
      {
        id: 'e5_15', moduleId: 5, type: 'transform', skillTag: 'opiniao_negativa', errorId: 'ext_opiniao_negativa_pt', difficulty: 2,
        prompt: 'Pasa esta opinión afirmativa a negativa (activando el Conjuntivo):',
        source: 'Acredito que a loja está aberta ao domingo.',
        instruction: 'Empieza por "Não acredito que..."',
        answers: ['Não acredito que a loja esteja aberta ao domingo.', 'Não acredito que a loja esteja aberta ao domingo'],
        hint: 'está → esteja',
        speak: 'Não acredito que a loja esteja aberta ao domingo.',
        explanation: 'Al negar "acredito que", el verbo pasa a Conjuntivo ("esteja").'
      },
      {
        id: 'e5_16', moduleId: 5, type: 'fill', skillTag: 'pres_conj_pt', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "ouvir" y "pedir" en Presente do Conjuntivo (vocês):',
        sentence: 'Quero que vocês ___ (ouvir) a gravação com atenção e ___ (pedir) ajuda se tiverem dúvidas.',
        answers: ['ouçam / peçam', 'ouçam, peçam', 'ouçam peçam'],
        hint: 'eu ouço → ? | eu peço → ?',
        speak: 'Quero que vocês ouçam a gravação com atenção e peçam ajuda se tiverem dúvidas.',
        explanation: 'ouço → ouçam; peço → peçam.'
      },
      {
        id: 'e5_17', moduleId: 5, type: 'mcq', skillTag: 'conj_relativo', errorId: 'ext_opiniao_negativa_pt', difficulty: 3,
        prompt: 'Ando à procura de um quarto em Coimbra que ___ barato e ___ perto da faculdade.',
        options: ['é / fica', 'seja / fique', 'será / ficará', 'fosse / ficava'],
        answer: 1,
        speak: 'Ando à procura de um quarto em Coimbra que seja barato e fique perto da faculdade.',
        explanation: 'Antecedente buscado/desconocido ("um quarto que...") exige Presente do Conjuntivo ("seja / fique").'
      },
      {
        id: 'e5_18', moduleId: 5, type: 'mcq', skillTag: 'pres_conj_pt', errorId: 'ext_embora_talvez_pt', difficulty: 2,
        prompt: 'Vou enviar-te a localização pelo telemóvel para que não te ___ nas ruas da Mouraria.',
        options: ['perdes', 'percas', 'perdeste', 'perderás'],
        answer: 1,
        speak: 'Vou enviar-te a localização pelo telemóvel para que não te percas nas ruas da Mouraria.',
        explanation: '"Para que" rige Conjuntivo: perder (eu perco) → percas.'
      },
      {
        id: 'e5_19', moduleId: 5, type: 'error_hunt', skillTag: 'pres_conj_irreg', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Caza el subjuntivo español infiltrado:',
        segments: ['Espero que os meus pais', 'sepan encontrar', 'o estacionamento subterrâneo', 'perto do teatro.'],
        errorIndex: 1,
        correction: 'saibam encontrar',
        speak: 'Espero que os meus pais saibam encontrar o estacionamento subterrâneo perto do teatro.',
        explanation: 'saber en Presente do Conjuntivo (eles) = "saibam" (nunca "sepan").'
      },
      {
        id: 'e5_20', moduleId: 5, type: 'fill', skillTag: 'pres_conj_pt', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "trazer" y "vir" en Presente do Conjuntivo (tu):',
        sentence: 'Fico muito feliz que ___ (vir) passar o fim de semana e que ___ (trazer) a tua guitarra!',
        answers: ['venhas / tragas', 'venhas, tragas', 'venhas tragas'],
        hint: 'eu venho → ? | eu trago → ?',
        speak: 'Fico muito feliz que venhas passar o fim de semana e que tragas a tua guitarra!',
        explanation: 'venho → venhas; trago → tragas.'
      },
      {
        id: 'e5_21', moduleId: 5, type: 'mcq', skillTag: 'embora_talvez', errorId: 'ext_embora_talvez_pt', difficulty: 2,
        prompt: 'Mesmo que o bilhete de Alfa Pendular ___ um pouco mais caro, poupamos quase duas horas de viagem.',
        options: ['é', 'seja', 'era', 'será'],
        answer: 1,
        speak: 'Mesmo que o bilhete de Alfa Pendular seja um pouco mais caro, poupamos quase duas horas de viagem.',
        explanation: '"Mesmo que" (= incluso si / aunque) exige siempre Conjuntivo ("seja"). ("Alfa Pendular" es el tren rápido entre Lisboa, Coimbra, Oporto y Faro).'
      },
      {
        id: 'e5_22', moduleId: 5, type: 'order', skillTag: 'opiniao_negativa', errorId: 'ext_opiniao_negativa_pt', difficulty: 2,
        prompt: 'Ordena esta frase de opinión negativa:',
        tokens: ['Não me parece', 'que', 'esse restaurante', 'seja', 'a melhor opção hoje.'],
        speak: 'Não me parece que esse restaurante seja a melhor opção hoje.',
        explanation: '"Não me parece que" activa Presente do Conjuntivo ("seja").'
      },
      {
        id: 'e5_23', moduleId: 5, type: 'mcq', skillTag: 'pres_conj_irreg', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Tomara que os nossos colegas ___ a resposta do senhorio ainda hoje e que tudo se ___ depressa!',
        options: ['recebem / resolve', 'recebam / resolva', 'receberão / resolva', 'recebam / resolve'],
        answer: 1,
        speak: 'Tomara que os nossos colegas recebam a resposta do senhorio ainda hoje e que tudo se resolva depressa!',
        explanation: '"Tomara que" (= ojalá que) rige Conjuntivo: recebam / se resolva.'
      },
      {
        id: 'e5_24', moduleId: 5, type: 'fill', skillTag: 'pres_conj_pt', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "ver" y "ler" en Presente do Conjuntivo (você / 3.ª sing.):',
        sentence: 'Sugiro que ___ (ler) o contrato com calma e ___ (ver) se as despesas estão incluídas.',
        answers: ['leia / veja', 'leia, veja', 'leia veja'],
        hint: 'eu leio → ? | eu vejo → ?',
        speak: 'Sugiro que leia o contrato com calma e veja se as despesas estão incluídas.',
        explanation: 'ler → leia; ver → veja.'
      },
      {
        id: 'e5_25', moduleId: 5, type: 'match', skillTag: 'pres_conj_ativadores', errorId: 'ext_opiniao_negativa_pt', difficulty: 2,
        prompt: 'Distingue qué expresiones activan Conjuntivo y cuáles llevan Indicativo:',
        pairs: [
          ['Tenho a certeza de que...', 'Indicativo (ele vem)'],
          ['Duvido que...', 'Conjuntivo (ele venha)'],
          ['É provável que...', 'Conjuntivo (ele venha)'],
          ['É óbvio que...', 'Indicativo (ele vem)']
        ],
        explanation: 'Certeza ("tenho a certeza", "é óbvio") → Indicativo. Probabilidad/duda ("é provável", "duvido") → Conjuntivo.'
      },
      {
        id: 'e5_26', moduleId: 5, type: 'mcq', skillTag: 'pres_conj_pt', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Antes que ___ demasiado tarde, convém que ___ a mesa na esplanada.',
        options: ['fica / reservamos', 'fique / reservemos', 'fique / reservamos', 'ficará / reservemos'],
        answer: 1,
        speak: 'Antes que fique demasiado tarde, convém que reservemos a mesa na esplanada.',
        explanation: '"Antes que" y "convém que" exigen ambos Conjuntivo ("fique", "reservemos"). ("Esplanada" = terraza de bar/café en Portugal!).'
      },
      {
        id: 'e5_27', moduleId: 5, type: 'error_hunt', skillTag: 'opiniao_negativa', errorId: 'ext_opiniao_negativa_pt', difficulty: 2,
        prompt: 'Localiza el error de modo verbal:',
        segments: ['Lamento muito', 'que não podes vir', 'ao meu aniversário', 'no próximo sábado.'],
        errorIndex: 1,
        correction: 'que não possas vir',
        speak: 'Lamento muito que não possas vir ao meu aniversário no próximo sábado.',
        explanation: 'Verbos de sentimiento ("lamentar que", "ter pena que") exigen Conjuntivo: poder → possas.'
      },
      {
        id: 'e5_28', moduleId: 5, type: 'transform', skillTag: 'embora_talvez', errorId: 'ext_embora_talvez_pt', difficulty: 2,
        prompt: 'Une estas dos frases usando "Embora":',
        source: 'O inverno no Porto é chuvoso, mas a cidade continua encantadora.',
        instruction: 'Empieza por "Embora o inverno no Porto..."',
        answers: ['Embora o inverno no Porto seja chuvoso, a cidade continua encantadora.', 'Embora o inverno no Porto seja chuvoso, a cidade continua encantadora'],
        hint: 'é → seja (y elimina "mas")',
        speak: 'Embora o inverno no Porto seja chuvoso, a cidade continua encantadora.',
        explanation: '"Embora" convierte "é" en "seja" y elimina "mas".'
      },
      {
        id: 'e5_29', moduleId: 5, type: 'mcq', skillTag: 'pres_conj_irreg', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Peço-lhe que ___ atenção ao horário de fecho e que ___ o comprovativo à saída.',
        options: ['presta / entrega', 'preste / entregue', 'prestes / entregues', 'prestará / entregará'],
        answer: 1,
        speak: 'Peço-lhe que preste atenção ao horário de fecho e que entregue o comprovativo à saída.',
        explanation: 'Con "peço-lhe" (3.ª sing. formal): preste / entregue.'
      },
      {
        id: 'e5_30', moduleId: 5, type: 'fill', skillTag: 'pres_conj_pt', errorId: 'ext_pres_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "sentir-se" y "divertir-se" en Presente do Conjuntivo (vocês):',
        sentence: 'Desejo que vocês se ___ (sentir) em casa em Lisboa e se ___ (divertir) imenso!',
        answers: ['sintam / divirtam', 'sintam, divirtam', 'sintam divirtam'],
        hint: 'eu sinto → ? | eu divirto → ?',
        speak: 'Desejo que vocês se sintam em casa em Lisboa e se divirtam imenso!',
        explanation: 'Alternancia e→i en Presente do Conjuntivo: sintam / divirtam.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E6: IMPERFEITO DO CONJUNTIVO E HIPÓTESES DO DIA A DIA
  // =========================================================================
  {
    id: 6,
    code: 'E6',
    title: 'Imperfeito do Conjuntivo e Hipóteses',
    subtitle: 'Formas em -sse, condicionais reais/irreais, "como se" e "quem me dera"',
    estMinutes: 50,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'Aprende a construir hipótesis cotidianas en Portugués Europeo ("Se eu tivesse..., mudava-me / mudar-me-ia"), deseos ("Quem me dera que...") y subordinadas en pasado.',
      blocks: [
        {
          heading: '1. Solo existe UNA terminación: -SSE (¡jamás -RA!)',
          points: [
            'Parte de "eles" en Pretérito Perfeito, quita "-ram" y añade: -sse, -sses, -sse, -ssemos, -ssem.',
            'Irregulares clave: tiveram→tivesse, foram→fosse, estiveram→estivesse, fizeram→fizesse, puderam→pudesse, puseram→pusesse, vieram→viesse, viram→visse, souberam→soubesse, trouxeram→trouxesse, quiseram→quisesse, deram→desse, houveram→houvesse.',
            'En 1.ª plural ("nós") lleva SIEMPRE acento gráfico (esdrújula): falássemos, tivéssemos, fôssemos, pudéssemos.'
          ]
        },
        {
          heading: '2. Condicional en Portugal: Condicional (-ria) vs Imperfeito (-ava/-ia)',
          points: [
            'Escrito formal: "Se eu tivesse férias em maio, visitaria os Açores."',
            'Hablado y neutro en Portugal (¡muy frecuente!): "Se eu tivesse férias em maio, visitava os Açores" / "Se fosse a ti, aceitava a proposta!"',
            'Hipótesis pasada irreal: "Se tivéssemos saído mais cedo, não teríamos perdido o comboio."'
          ]
        },
        {
          heading: '3. Usos frecuentes en narración pasada',
          points: [
            'Tras verbos de deseo/orden/duda en pasado: "Queria que viesses", "Pedi-lhe que trouxesse os documentos", "Duvidei que desse tempo".',
            'Tras "como se" y "quem me dera que": "Fala português como se fosse de cá!", "Quem me dera que estivéssemos de férias!".'
          ]
        }
      ],
      pitfall: 'En Portugal la expresión "Se fosse a ti..." equivale exactamente al español "Si yo fuera tú...". Y recuerda: jamás digas *"Se eu pudera"* ni *"Se eu tivera"* — es siempre "pudesse / tivesse"!'
    },
    exercises: [
      {
        id: 'e6_01', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 1,
        prompt: 'Se eu ___ um trabalho remoto, ___ para uma vila tranquila perto do mar no Alentejo.',
        options: ['tivera / mudaria', 'tivesse / mudava-me', 'tenha / mudava-me', 'tinha / mudava-me'],
        answer: 1,
        speak: 'Se eu tivesse um trabalho remoto, mudava-me para uma vila tranquila perto do mar no Alentejo.',
        explanation: 'Se + Imperfeito do Conjuntivo (-sse: "tivesse") + Imperfeito coloquial PT-PT ("mudava-me") o Condicional ("mudar-me-ia").'
      },
      {
        id: 'e6_02', moduleId: 6, type: 'fill', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Completa con "ser" y "poder" en Imperfeito do Conjuntivo (eu):',
        sentence: 'Se eu ___ (ser) rico e ___ (poder) viajar o ano inteiro, conheceria todos os países lusófonos.',
        answers: ['fosse / pudesse', 'fosse, pudesse', 'fosse pudesse'],
        hint: 'foram → ? | puderam → ?',
        speak: 'Se eu fosse rico e pudesse viajar o ano inteiro, conheceria todos os países lusófonos.',
        explanation: 'ser → fosse; poder → pudesse.'
      },
      {
        id: 'e6_03', moduleId: 6, type: 'error_hunt', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 1,
        prompt: 'Detecta la forma española en "-ra" que es incorrecta en condicionales portuguesas:',
        segments: ['Se nós soubéramos', 'que a estrada estava cortada,', 'teríamos ido', 'pela autoestrada A1.'],
        errorIndex: 0,
        correction: 'Se nós soubéssemos (ou: tivéssemos sabido)',
        speak: 'Se nós soubéssemos que a estrada estava cortada, teríamos ido pela autoestrada A um.',
        explanation: 'En portugués, "soubéramos" es Mais-que-perfeito de indicativo (= tínhamos sabido). En condicionales es SIEMPRE -sse ("soubéssemos" / "tivéssemos sabido").'
      },
      {
        id: 'e6_04', moduleId: 6, type: 'mcq', skillTag: 'como_se_pt', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'O meu colega espanhol já fala com um sotaque tão natural como se ___ crescido no Porto!',
        options: ['tem', 'tenha', 'tivesse', 'teve'],
        answer: 2,
        speak: 'O meu colega espanhol já fala com um sotaque tão natural como se tivesse crescido no Porto!',
        explanation: '"Como se" exige siempre Imperfeito o Mais-que-perfeito do Conjuntivo ("tivesse crescido").'
      },
      {
        id: 'e6_05', moduleId: 6, type: 'fill', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Completa en Imperfeito do Conjuntivo (vir / trazer, 3.ª sing.):',
        sentence: 'A professora pediu ao aluno que ___ (vir) à hora marcada e ___ (trazer) o trabalho impresso.',
        answers: ['viesse / trouxesse', 'viesse, trouxesse', 'viesse trouxesse'],
        hint: 'vieram → ? | trouxeram → ?',
        speak: 'A professora pediu ao aluno que viesse à hora marcada e trouxesse o trabalho impresso.',
        explanation: 'vir → viesse; trazer → trouxesse.'
      },
      {
        id: 'e6_06', moduleId: 6, type: 'mcq', skillTag: 'se_fosse_a_ti', errorId: 'ext_imp_conj_sse', difficulty: 1,
        prompt: 'Expressão típica em Portugal para dar um conselho a um amigo: "___, reservava já o bilhete de comboio!"',
        options: ['Se fosse a ti', 'Se eu fora tu', 'Se era a ti', 'Se seja tu'],
        answer: 0,
        speak: 'Se fosse a ti, reservava já o bilhete de comboio!',
        explanation: '"Se fosse a ti..." (o "Se eu fosse tu...") es la expresión más escuchada en Portugal para aconsejar.'
      },
      {
        id: 'e6_07', moduleId: 6, type: 'match', skillTag: 'imp_conj_irreg', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Empareja cada verbo con su Imperfeito do Conjuntivo de "nós" (atención a las tildes!):',
        pairs: [
          ['ir / ser', 'fôssemos'],
          ['ter', 'tivéssemos'],
          ['fazer', 'fizéssemos'],
          ['poder', 'pudéssemos']
        ],
        explanation: 'Todas las formas de "nós" en Imperfeito do Conjuntivo llevan acento gráfico: fôssemos, tivéssemos, fizéssemos, pudéssemos.'
      },
      {
        id: 'e6_08', moduleId: 6, type: 'error_hunt', skillTag: 'como_se_pt', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Detecta el error verbal en esta frase:',
        segments: ['Embora o apartamento', 'estava um bocado antigo,', 'decidimos arrendá-lo', 'porque tinha ótima luz.'],
        errorIndex: 1,
        correction: 'estivesse um bocado antigo,',
        speak: 'Embora o apartamento estivesse um bocado antigo, decidimos arrendá-lo porque tinha ótima luz.',
        explanation: '"Embora" en relato pasado exige Imperfeito do Conjuntivo ("estivesse"), nunca Indicativo ("estava").'
      },
      {
        id: 'e6_09', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Quem me dera que o fim de semana ___ três dias todas as semanas!',
        options: ['tem', 'tenha', 'tivesse', 'teve'],
        answer: 2,
        speak: 'Quem me dera que o fim de semana tivesse três dias todas as semanas!',
        explanation: '"Quem me dera que" expresa un deseo difícil o irreal → Imperfeito do Conjuntivo ("tivesse").'
      },
      {
        id: 'e6_10', moduleId: 6, type: 'order', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Ordena esta hipótesis cotidiana:',
        tokens: ['Se', 'houvesse', 'metro até à praia,', 'eu', 'iria lá', 'todos os domingos.'],
        speak: 'Se houvesse metro até à praia, eu iria lá todos os domingos.',
        explanation: 'haver (impessoal) → "Se houvesse".'
      },
      {
        id: 'e6_11', moduleId: 6, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Completa diferenciando "ver" y "vir" en Imperfeito do Conjuntivo (tu):',
        sentence: 'Se tu ___ (vir) a Lisboa na sexta e ___ (ver) a exposição, ias adorar!',
        answers: ['viesses / visses', 'viesses, visses', 'viesses visses'],
        hint: 'vir (vieram) → ? | ver (viram) → ?',
        speak: 'Se tu viesses a Lisboa na sexta e visses a exposição, ias adorar!',
        explanation: 'vir → viesses; ver → visses.'
      },
      {
        id: 'e6_12', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Os vizinhos pediram que nós não ___ barulho depois das dez da noite.',
        options: ['fazemos', 'façamos', 'fizéssemos', 'faríamos'],
        answer: 2,
        speak: 'Os vizinhos pediram que nós não fizéssemos barulho depois das dez da noite.',
        explanation: 'Verbo de petición en pasado ("pediram") → Imperfeito do Conjuntivo ("fizéssemos").'
      },
      {
        id: 'e6_13', moduleId: 6, type: 'transform', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Pasa esta frase de presente a pasado (cambiando ambos verbos):',
        source: 'Espero que eles tenham tempo de visitar Sintra.',
        instruction: 'Empieza por "Eu esperava que eles..."',
        answers: ['Eu esperava que eles tivessem tempo de visitar Sintra.', 'Eu esperava que eles tivessem tempo de visitar Sintra'],
        hint: 'tenham → tivessem',
        speak: 'Eu esperava que eles tivessem tempo de visitar Sintra.',
        explanation: 'espero/tenham → esperava/tivessem.'
      },
      {
        id: 'e6_14', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_irreg', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Se tu ___ mais atenção às placas na rotunda, não nos teríamos enganado na saída.',
        options: ['tivesses prestado', 'prestaste', 'tinhas prestado', 'prestaras'],
        answer: 0,
        speak: 'Se tu tivesses prestado mais atenção às placas na rotunda, não nos teríamos enganado na saída.',
        explanation: 'Condicional irreal del pasado: Se + tivesses prestado, não teríamos enganado.'
      },
      {
        id: 'e6_15', moduleId: 6, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Completa con "pôr" y "dar" en Imperfeito do Conjuntivo (ele/ela):',
        sentence: 'Não acreditava que ela ___ (pôr) tanta dedicação e que o projeto ___ (dar) tantos frutos.',
        answers: ['pusesse / desse', 'pusesse, desse', 'pusesse desse'],
        hint: 'puseram → ? | deram → ?',
        speak: 'Não acreditava que ela pusesse tanta dedicação e que o projeto desse tantos frutos.',
        explanation: 'pôr → pusesse; dar → desse.'
      },
      {
        id: 'e6_16', moduleId: 6, type: 'error_hunt', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Detecta la forma verbal incorrecta:',
        segments: ['Se o comboio', 'não atrasara', 'quarenta minutos,', 'tínhamos chegado a tempo do concerto.'],
        errorIndex: 1,
        correction: 'não se tivesse atrasado (ou: não atrasasse)',
        speak: 'Se o comboio não se tivesse atrasado quarenta minutos, tínhamos chegado a tempo do concerto.',
        explanation: 'En condicionales tras "se" jamás se usa "-ra" (*atrasara); siempre "-sse".'
      },
      {
        id: 'e6_17', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Eu tinha pena que a minha prima ___ tão longe da família.',
        options: ['vive', 'viva', 'vivesse', 'viverá'],
        answer: 2,
        speak: 'Eu tinha pena que a minha prima vivesse tão longe da família.',
        explanation: '"Tinha pena que" (pasado) exige Imperfeito do Conjuntivo ("vivesse").'
      },
      {
        id: 'e6_18', moduleId: 6, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Completa con "querer" y "dizer" en Imperfeito do Conjuntivo (eles):',
        sentence: 'Mesmo que eles ___ (querer) mudar o contrato, duvidava que ___ (dizer) isso ao chefe.',
        answers: ['quisessem / dissessem', 'quisessem, dissessem', 'quisessem dissessem'],
        hint: 'quiseram → ? | disseram → ?',
        speak: 'Mesmo que eles quisessem mudar o contrato, duvidava que dissessem isso ao chefe.',
        explanation: 'querer → quisessem; dizer → dissessem.'
      },
      {
        id: 'e6_19', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Fechei todas as janelas antes que a chuva ___ o soalho da sala.',
        options: ['molha', 'molhe', 'molhasse', 'molhou'],
        answer: 2,
        speak: 'Fechei todas as janelas antes que a chuva molhasse o soalho da sala.',
        explanation: '"Fechei" (pasado) + "antes que" → Imperfeito do Conjuntivo ("molhasse").'
      },
      {
        id: 'e6_20', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Se eu ___ cozinhar bacalhau à Brás como a minha avó, convidava-vos todos os domingos!',
        options: ['saber', 'saiba', 'soubesse', 'sabia'],
        answer: 2,
        speak: 'Se eu soubesse cozinhar bacalhau à Brás como a minha avó, convidava-vos todos os domingos!',
        explanation: 'saber (souberam) → soubesse.'
      },
      {
        id: 'e6_21', moduleId: 6, type: 'order', skillTag: 'como_se_pt', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Ordena esta frase con "como se":',
        tokens: ['Ele conhece', 'cada rua', 'de Lisboa', 'como se', 'tivesse nascido lá.'],
        speak: 'Ele conhece cada rua de Lisboa como se tivesse nascido lá.',
        explanation: '"Como se + tivesse nascido" expresa una comparación hipotética referida al pasado.'
      },
      {
        id: 'e6_22', moduleId: 6, type: 'fill', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Completa con "estar" y "fazer" en Imperfeito do Conjuntivo (nós — ¡con acento!):',
        sentence: 'Se ___ (estar) de férias na Madeira, ___ (fazer) caminhadas pelas levadas todos os dias.',
        answers: ['estivéssemos / faríamos', 'estivéssemos / fazíamos', 'estivéssemos, faríamos'],
        hint: 'estiveram → estivéssemos | Condicional o Imperfeito',
        speak: 'Se estivéssemos de férias na Madeira, faríamos caminhadas pelas levadas todos os dias.',
        explanation: 'estivéssemos (con tilde aguda) + faríamos/fazíamos. ("Levadas" son los famosos canales y senderos de Madeira).'
      },
      {
        id: 'e6_23', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'A empregada recomendou-nos que ___ o bolo ainda morno para que ___ melhor o sabor da canela.',
        options: ['provámos / sentíamos', 'provássemos / sentíssemos', 'provemos / sintamos', 'provaríamos / sentiríamos'],
        answer: 1,
        speak: 'A empregada recomendou-nos que provássemos o bolo ainda morno para que sentíssemos melhor o sabor da canela.',
        explanation: '"Recomendou-nos" (pasado) activa Imperfeito do Conjuntivo en ambas subordinadas ("provássemos / sentíssemos").'
      },
      {
        id: 'e6_24', moduleId: 6, type: 'error_hunt', skillTag: 'como_se_pt', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Identifica el error verbal:',
        segments: ['O professor falou', 'devagar', 'para que todos os alunos', 'entendem bem a explicação.'],
        errorIndex: 3,
        correction: 'entendessem bem a explicação.',
        speak: 'O professor falou devagar para que todos os alunos entendessem bem a explicação.',
        explanation: '"Falou" (pasado) + "para que" → Imperfeito do Conjuntivo ("entendessem").'
      },
      {
        id: 'e6_25', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_irreg', errorId: 'ext_imp_conj_sse', difficulty: 3,
        prompt: 'Se todas as malas ___ na bagageira, não precisaríamos de chamar dois táxis.',
        options: ['cabessem', 'coubessem', 'cabiam', 'couberam'],
        answer: 1,
        speak: 'Se todas as malas coubessem na bagageira, não precisaríamos de chamar dois táxis.',
        explanation: 'caber (couberam) → coubessem.'
      },
      {
        id: 'e6_26', moduleId: 6, type: 'match', skillTag: 'imp_conj_usos', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Une cada inicio con la continuación correcta en Imperfeito do Conjuntivo:',
        pairs: [
          ['Se fosse a ti,', 'aceitava logo essa bolsa!'],
          ['Quem me dera que', 'não chovesse no feriado!'],
          ['O guia explicou tudo para que', 'ninguém se perdesse no trilho.'],
          ['Fala de futebol como se', 'fosse treinador profissional.']
        ],
        explanation: 'Los 4 usos más habituales del Imperfeito do Conjuntivo en Portugal.'
      },
      {
        id: 'e6_27', moduleId: 6, type: 'fill', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Completa con "haver" impersonal en Imperfeito do Conjuntivo:',
        sentence: 'Não saímos do hotel sem que ___ (haver) certeza de que o temporal tinha passado.',
        answers: ['houvesse'],
        hint: 'houveram → ?',
        speak: 'Não saímos do hotel sem que houvesse certeza de que o temporal tinha passado.',
        explanation: 'haver → houvesse.'
      },
      {
        id: 'e6_28', moduleId: 6, type: 'transform', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Transforma esta realidad en una hipótesis ("Se eu morasse..."):',
        source: 'Não moro perto do trabalho, por isso apanho dois autocarros.',
        instruction: 'Empieza por "Se eu morasse perto do trabalho, ..."',
        answers: ['Se eu morasse perto do trabalho, não apanharia dois autocarros.', 'Se eu morasse perto do trabalho, não apanhava dois autocarros.', 'Se eu morasse perto do trabalho, não apanharia dois autocarros'],
        hint: 'não apanharia / não apanhava',
        speak: 'Se eu morasse perto do trabalho, não apanharia dois autocarros.',
        explanation: 'Hipótesis contraria a la realidad presente.'
      },
      {
        id: 'e6_29', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_passado', errorId: 'ext_como_se_quem_me_dera', difficulty: 2,
        prompt: 'Talvez os bilhetes ___ esgotado se tivéssemos esperado por domingo.',
        options: ['tinham', 'tivessem', 'tenham', 'terão'],
        answer: 1,
        speak: 'Talvez os bilhetes tivessem esgotado se tivéssemos esperado por domingo.',
        explanation: '"Talvez" en hipótesis pasada condicional → "tivessem esgotado".'
      },
      {
        id: 'e6_30', moduleId: 6, type: 'mcq', skillTag: 'imp_conj_sse', errorId: 'ext_imp_conj_sse', difficulty: 2,
        prompt: 'Se eu ___ escolher entre o norte e o sul de Portugal, ficava seis meses em cada um!',
        options: ['possa', 'pudesse', 'podia', 'pude'],
        answer: 1,
        speak: 'Se eu pudesse escolher entre o norte e o sul de Portugal, ficava seis meses em cada um!',
        explanation: 'Se + pudesse + ficava (o ficaria).'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E7: FUTURO DO CONJUNTIVO E INFINITIVO PESSOAL NA PRÁTICA
  // =========================================================================
  {
    id: 7,
    code: 'E7',
    title: 'Futuro do Conjuntivo e Infinitivo Pessoal',
    subtitle: 'Usos diarios en Portugal: "quando vieres", "se puderes", "antes de sairmos"',
    estMinutes: 55,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'En Portugal estas dos formas se usan a cada minuto en la calle, en correos y en el examen DEPLE. Practica sus contextos reales y el contraste clave entre ambas.',
      blocks: [
        {
          heading: '1. Futuro do Conjuntivo (acciones futuras o eventuales)',
          points: [
            'Obligatorio tras: quando, se, assim que, logo que, enquanto, sempre que, conforme, quem, o que (con sentido futuro).',
            'Irregulares que salen en TODOS los exámenes DEPLE: ir/ser→for, ter→tiver, estar→estiver, fazer→fizer, poder→puder, pôr→puser, querer→quiser, dizer→disser, trazer→trouxer, saber→souber, dar→der, haver→houver, VIR→vier, VER→vir.',
            'Ejemplos cotidianos en Portugal: "Quando chegares a casa, envia mensagem!", "Se puder, passe cá amanhã", "Assim que souber a nota, aviso-te!".'
          ]
        },
        {
          heading: '2. Infinitivo Pessoal (flexionado, ¡SIN irregulares!)',
          points: [
            'Formación: Infinitivo + Ø (eu/ele), -es (tu), -mos (nós), -em (vocês/eles). ¡Incluso "ser, ir, ter, fazer, pôr" son 100% regulares: sermos, irem, termos, fazeres, porem!',
            'Cuándo se usa en Portugal: tras preposiciones ("antes de sairmos", "depois de chegares", "para eles saberem", "sem pagarmos", "apesar de estarem cansados", "ao entrares no metro") y con sujeto propio ("É melhor irmos já").'
          ]
        },
        {
          heading: '3. Contraste de examen: Infinitivo Pessoal vs Futuro do Conjuntivo',
          points: [
            'Tras PREPOSICIÓN (para, sem, antes de, depois de, apesar de, ao) → INFINITIVO PESSOAL (regular: "Antes de eles irem", "Para vocês fazerem").',
            'Tras CONJUNCIÓN FUTURA (quando, se, assim que, enquanto) → FUTURO DO CONJUNTIVO (irregular: "Quando eles forem", "Se vocês fizerem").'
          ]
        }
      ],
      pitfall: '¡No mezcles las dos formas de "ir", "fazer", "ter" y "ver/vir"! "Antes de nós irmos" (Inf. Pessoal) vs "Quando nós formos" (Fut. Conj.); "Se eu vir o filme" (ver) vs "Se eu vier amanhã" (vir).'
    },
    exercises: [
      {
        id: 'e7_01', moduleId: 7, type: 'mcq', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 1,
        prompt: 'Numa mensagem a um amigo português: "Quando ___ a Lisboa, avisa-me; se ___ tempo, vamos comer pastéis de Belém!"',
        options: ['venhas / tens', 'vieres / tiveres', 'vir / teres', 'vieres / tens'],
        answer: 1,
        speak: 'Quando vieres a Lisboa, avisa-me; se tiveres tempo, vamos comer pastéis de Belém!',
        explanation: 'Tras "quando" y "se" (futuro, "tu") → Futuro do Conjuntivo: vir → vieres; ter → tiveres.'
      },
      {
        id: 'e7_02', moduleId: 7, type: 'fill', skillTag: 'vir_ver_pt', errorId: 'ext_vir_ver_fut_conj_pt', difficulty: 2,
        prompt: 'Distingue VER y VIR en Futuro do Conjuntivo (tu):',
        sentence: 'Se ___ (ver) a Sofia na faculdade, diz-lhe que quando eu ___ (vir) a Coimbra lhe pago um café.',
        answers: ['vires / vier', 'vires, vier', 'vires vier'],
        hint: 'ver (tu) → ? | vir (eu) → ?',
        speak: 'Se vires a Sofia na faculdade, diz-lhe que quando eu vier a Coimbra lhe pago um café.',
        explanation: 'ver → vires; vir → vier.'
      },
      {
        id: 'e7_03', moduleId: 7, type: 'mcq', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 1,
        prompt: 'Antes de nós ___ o contrato de arrendamento, é importante ___ todas as cláusulas com calma.',
        options: ['assinamos / lemos', 'assinarmos / lermos', 'assinemos / leiamos', 'assinarmos / lermos-o'],
        answer: 1,
        speak: 'Antes de nós assinarmos o contrato de arrendamento, é importante lermos todas as cláusulas com calma.',
        explanation: 'Infinitivo Pessoal de "nós" tras "antes de" y "é importante": assinarmos / lermos.'
      },
      {
        id: 'e7_04', moduleId: 7, type: 'error_hunt', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 1,
        prompt: 'Detecta el calco del español tras "assim que":',
        segments: ['Assim que', 'recebas o código', 'por SMS,', 'introduz os seis dígitos no ecrã.'],
        errorIndex: 1,
        correction: 'receberes o código',
        speak: 'Assim que receberes o código por SMS, introduz os seis dígitos no ecrã.',
        explanation: 'Tras "assim que" con valor futuro se usa SIEMPRE Futuro do Conjuntivo ("receberes"), no Presente do Conjuntivo (*recebas).'
      },
      {
        id: 'e7_05', moduleId: 7, type: 'mcq', skillTag: 'contraste_inf_fut', errorId: 'ext_inf_pessoal_pt', difficulty: 3,
        prompt: 'Contraste "ter": "Apesar de eles ___ pouco tempo livre, quando ___ férias vêm sempre à Madeira."',
        options: ['tiverem / terem', 'terem / tiverem', 'tenham / tiverem', 'terem / terem'],
        answer: 1,
        speak: 'Apesar de eles terem pouco tempo livre, quando tiverem férias vêm sempre à Madeira.',
        explanation: '"Apesar de" + Infinitivo Pessoal ("terem"); "quando" (futuro) + Futuro do Conjuntivo ("tiverem").'
      },
      {
        id: 'e7_06', moduleId: 7, type: 'fill', skillTag: 'fut_conj_irreg', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Completa con "poder" y "querer" en Futuro do Conjuntivo (3.ª sing. formal):',
        sentence: 'Se ___ (poder) enviar o NIF ainda hoje e ___ (querer) fatura digital, indique-nos o e-mail.',
        answers: ['puder / quiser', 'puder, quiser', 'puder quiser'],
        hint: 'puderam → ? | quiseram → ?',
        speak: 'Se puder enviar o NIF ainda hoje e quiser fatura digital, indique-nos o e-mail.',
        explanation: 'poder → puder; querer → quiser.'
      },
      {
        id: 'e7_07', moduleId: 7, type: 'match', skillTag: 'fut_conj_irreg', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Une cada verbo con su Futuro do Conjuntivo para "nós":',
        pairs: [
          ['fazer', 'fizermos'],
          ['ir / ser', 'formos'],
          ['pôr', 'pusermos'],
          ['trazer', 'trouxermos']
        ],
        explanation: 'Todas se forman desde la 3.ª plural del Pretérito Perfeito + "-mos".'
      },
      {
        id: 'e7_08', moduleId: 7, type: 'error_hunt', skillTag: 'vir_ver_pt', errorId: 'ext_vir_ver_fut_conj_pt', difficulty: 2,
        prompt: 'Detecta la confusión entre "ver" y "vir":',
        segments: ['Quando tu vieres', 'o pôr do sol', 'no Cabo da Roca,', 'vais ficar sem palavras!'],
        errorIndex: 0,
        correction: 'Quando tu vires',
        speak: 'Quando tu vires o pôr do sol no Cabo da Roca, vais ficar sem palavras!',
        explanation: 'El atardecer se VE (ver → vires), no se viene (vir → vieres).'
      },
      {
        id: 'e7_09', moduleId: 7, type: 'mcq', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 2,
        prompt: 'Depois de vocês ___ do comboio em São Bento, sigam pela Avenida dos Aliados.',
        options: ['saírem', 'saiam', 'saem', 'sairão'],
        answer: 0,
        speak: 'Depois de vocês saírem do comboio em São Bento, sigam pela Avenida dos Aliados.',
        explanation: '"Depois de" + Infinitivo Pessoal ("saírem", con acento agudo en la í por hiato!).'
      },
      {
        id: 'e7_10', moduleId: 7, type: 'order', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Ordena esta frase práctica con Futuro do Conjuntivo:',
        tokens: ['Logo que', 'o exame', 'estiver corrigido,', 'as notas', 'serão publicadas no portal.'],
        speak: 'Logo que o exame estiver corrigido, as notas serão publicadas no portal.',
        explanation: '"Logo que" + Futuro do Conjuntivo ("estiver corrigido").'
      },
      {
        id: 'e7_11', moduleId: 7, type: 'fill', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 2,
        prompt: 'Completa con Infinitivo Pessoal (nós) de "ir" y "fazer" (¡sin irregularidades!):',
        sentence: 'Antes de ___ (ir) para o aeroporto, temos tempo para ___ (fazer) o check-in online.',
        answers: ['irmos / fazermos', 'irmos, fazermos', 'irmos / fazer'],
        hint: 'ir → irmos | fazer → fazermos (o impersonal "fazer")',
        speak: 'Antes de irmos para o aeroporto, temos tempo para fazermos o check-in online.',
        explanation: 'En Infinitivo Pessoal nunca hay cambio de raíz: irmos / fazermos.'
      },
      {
        id: 'e7_12', moduleId: 7, type: 'mcq', skillTag: 'fut_conj_irreg', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Sempre que ___ greve nos transportes, a empresa permite-nos trabalhar a partir de casa.',
        options: ['há', 'haja', 'houver', 'haver'],
        answer: 2,
        speak: 'Sempre que houver greve nos transportes, a empresa permite-nos trabalhar a partir de casa.',
        explanation: '"Sempre que" con sentido eventual/futuro → "houver".'
      },
      {
        id: 'e7_13', moduleId: 7, type: 'mcq', skillTag: 'contraste_inf_fut', errorId: 'ext_inf_pessoal_pt', difficulty: 3,
        prompt: 'Contraste "pôr": "Comprei estas prateleiras para vocês ___ os livros; onde os ___, vai ficar ótimo."',
        options: ['puserem / porem', 'porem / puserem', 'ponham / puserem', 'porem / porem'],
        answer: 1,
        speak: 'Comprei estas prateleiras para vocês porem os livros; onde os puserem, vai ficar ótimo.',
        explanation: 'Tras "para + sujeito" → Infinitivo Pessoal regular ("porem"). Relativo futuro ("onde os...") → Futuro do Conjuntivo irregular ("puserem").'
      },
      {
        id: 'e7_14', moduleId: 7, type: 'error_hunt', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 2,
        prompt: 'Localiza el error en la forma verbal tras "sem":',
        segments: ['Não podemos reservar', 'os voos para os Açores', 'sem eles confirmam', 'as datas das férias.'],
        errorIndex: 2,
        correction: 'sem eles confirmarem',
        speak: 'Não podemos reservar os voos para os Açores sem eles confirmarem as datas das férias.',
        explanation: '"Sem" (sin "que") exige Infinitivo Pessoal ("confirmarem"), no Indicativo ("confirmam").'
      },
      {
        id: 'e7_15', moduleId: 7, type: 'fill', skillTag: 'fut_conj_irreg', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Completa con "dizer" y "saber" en Futuro do Conjuntivo (tu):',
        sentence: 'Assim que ___ (saber) o horário do comboio e me ___ (dizer) a estação, vou buscar-te.',
        answers: ['souberes / disseres', 'souberes, disseres', 'souberes disseres'],
        hint: 'souberam → ? | disseram → ?',
        speak: 'Assim que souberes o horário do comboio e me disseres a estação, vou buscar-te.',
        explanation: 'saber → souberes; dizer → disseres.'
      },
      {
        id: 'e7_16', moduleId: 7, type: 'mcq', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 2,
        prompt: 'Ao ___ no autocarro em Lisboa, validem o cartão Navegante na máquina amarela.',
        options: ['entrarem', 'entram', 'entrem', 'entrando'],
        answer: 0,
        speak: 'Ao entrarem no autocarro em Lisboa, validem o cartão Navegante na máquina amarela.',
        explanation: '"Ao + Infinitivo Pessoal" ("Ao entrarem") = al subir al autobús.'
      },
      {
        id: 'e7_17', moduleId: 7, type: 'transform', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Corrige esta frase escrita en portuñol:',
        source: 'Se tu podes amanhã e quando chegues a casa, liga-me.',
        instruction: 'Pasa ambos verbos a Futuro do Conjuntivo (tu):',
        answers: ['Se tu puderes amanhã e quando chegares a casa, liga-me.', 'Se puderes amanhã e quando chegares a casa, liga-me.', 'Se tu puderes amanhã e quando chegares a casa, liga-me'],
        hint: 'podes → puderes; chegues → chegares',
        speak: 'Se tu puderes amanhã e quando chegares a casa, liga-me.',
        explanation: 'poder → puderes; chegar → chegares.'
      },
      {
        id: 'e7_18', moduleId: 7, type: 'mcq', skillTag: 'fut_conj_irreg', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Enquanto nós ___ em férias no Gerês, os nossos vizinhos vão regar as plantas da varanda.',
        options: ['estamos', 'estejamos', 'estivermos', 'estarmos'],
        answer: 2,
        speak: 'Enquanto nós estivermos em férias no Gerês, os nossos vizinhos vão regar as plantas da varanda.',
        explanation: '"Enquanto" referido al futuro exige Futuro do Conjuntivo: estar (nós) → estivermos.'
      },
      {
        id: 'e7_19', moduleId: 7, type: 'fill', skillTag: 'fut_conj_irreg', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Completa con "dar" e "ir" en Futuro do Conjuntivo (3.ª sing. / nós):',
        sentence: 'Se ___ (dar) jeito no sábado e se nós ___ (ir) de manhã cedo, evitamos as filas.',
        answers: ['der / formos', 'der, formos', 'der formos'],
        hint: 'deram → ? | foram → ?',
        speak: 'Se der jeito no sábado e se nós formos de manhã cedo, evitamos as filas.',
        explanation: 'dar → der ("se der jeito"); ir (nós) → formos.'
      },
      {
        id: 'e7_20', moduleId: 7, type: 'mcq', skillTag: 'inf_pessoal_proibido', errorId: 'ext_inf_pessoal_pt', difficulty: 3,
        prompt: 'Em qual destas frases NÃO devemos flexionar o infinitivo (porque forma perífrase com o mesmo sujeito)?',
        options: [
          'Os estudantes querem ___ (participar) no intercâmbio.',
          'Comprei mapas para os turistas ___ (orientar-se).',
          'É pena eles ___ (partir) já amanhã.',
          'Antes de nós ___ (almoçar), vamos ao mercado.'
        ],
        answer: 0,
        speak: 'Os estudantes querem participar no intercâmbio.',
        explanation: 'En "querem participar" hay un único sujeto y perífrasis directa → infinitivo impersonal ("participar").'
      },
      {
        id: 'e7_21', moduleId: 7, type: 'error_hunt', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Localiza el error de Futuro do Conjuntivo:',
        segments: ['Se vocês fazerem', 'a reserva online', 'com antecedência,', 'têm 20% de desconto na CP.'],
        errorIndex: 0,
        correction: 'Se vocês fizerem',
        speak: 'Se vocês fizerem a reserva online com antecedência, têm vinte por cento de desconto na CP.',
        explanation: 'Tras "se" (futuro) va Futuro do Conjuntivo irregular: fazer → fizerem (no el infinitivo "fazerem").'
      },
      {
        id: 'e7_22', moduleId: 7, type: 'order', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 2,
        prompt: 'Ordena esta frase muy natural en Portugal:',
        tokens: ['É melhor', 'sairmos', 'já de casa', 'para não', 'apanharmos trânsito.'],
        speak: 'É melhor sairmos já de casa para não apanharmos trânsito.',
        explanation: 'Doble Infinitivo Pessoal de "nós": sairmos / apanharmos.'
      },
      {
        id: 'e7_23', moduleId: 7, type: 'mcq', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Quem ___ mais informações sobre as inscrições do DEPLE deve consultar o site do CAPLE.',
        options: ['deseja', 'deseje', 'desejar', 'desejaria'],
        answer: 2,
        speak: 'Quem desejar mais informações sobre as inscrições do DEPLE deve consultar o site do CAPLE.',
        explanation: '"Quem + Futuro do Conjuntivo" ("Quem desejar", "Quem quiser", "Quem precisar") es habitual en avisos y webs oficiales portuguesas.'
      },
      {
        id: 'e7_24', moduleId: 7, type: 'fill', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 2,
        prompt: 'Completa con Infinitivo Pessoal de "ser" y "estar" (eles):',
        sentence: 'Apesar de ___ (ser) estrangeiros e de ___ (estar) em Portugal há pouco tempo, falam muito bem.',
        answers: ['serem / estarem', 'serem, estarem', 'serem estarem'],
        hint: 'Infinitivo + -em',
        speak: 'Apesar de serem estrangeiros e de estarem em Portugal há pouco tempo, falam muito bem.',
        explanation: 'Tras "apesar de": serem / estarem.'
      },
      {
        id: 'e7_25', moduleId: 7, type: 'match', skillTag: 'contraste_inf_fut', errorId: 'ext_inf_pessoal_pt', difficulty: 3,
        prompt: 'Empareja cada conector con la forma correcta del verbo "fazer" (nós):',
        pairs: [
          ['Antes de nós...', 'fazermos (Inf. Pessoal)'],
          ['Quando nós...', 'fizermos (Fut. Conj.)'],
          ['Embora nós...', 'façamos (Pres. Conj.)'],
          ['Se ontem nós...', 'fizéssemos (Imp. Conj.)']
        ],
        explanation: 'Los 4 subordinados clave de "fazer" (nós) en una sola tabla.'
      },
      {
        id: 'e7_26', moduleId: 7, type: 'mcq', skillTag: 'vir_ver_pt', errorId: 'ext_vir_ver_fut_conj_pt', difficulty: 2,
        prompt: 'Quando vocês ___ cá passar o Natal, vamos mostrar-vos a iluminação da Baixa!',
        options: ['virem', 'vierem', 'venham', 'veem'],
        answer: 1,
        speak: 'Quando vocês vierem cá passar o Natal, vamos mostrar-vos a iluminação da Baixa!',
        explanation: 'VIR (venir) en Futuro do Conjuntivo plural = "vierem".'
      },
      {
        id: 'e7_27', moduleId: 7, type: 'fill', skillTag: 'fut_conj_irreg', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Completa con "trazer" en Futuro do Conjuntivo (eles) y "pôr" en Infinitivo Pessoal (eles):',
        sentence: 'Se eles ___ (trazer) as bicicletas, há espaço na garagem para eles as ___ (pôr).',
        answers: ['trouxerem / porem', 'trouxerem, porem', 'trouxerem porem'],
        hint: 'Fut. Conj. (irregular) | Inf. Pessoal (regular, sin acento!)',
        speak: 'Se eles trouxerem as bicicletas, há espaço na garagem para eles as porem.',
        explanation: 'trouxerem (Fut. Conj.) / porem (Inf. Pessoal).'
      },
      {
        id: 'e7_28', moduleId: 7, type: 'mcq', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Conforme ___ o tempo no domingo, decidimos se vamos à praia ou ao museu.',
        options: ['está', 'esteja', 'estiver', 'estará'],
        answer: 2,
        speak: 'Conforme estiver o tempo no domingo, decidimos se vamos à praia ou ao museu.',
        explanation: '"Conforme" (= según) con sentido futuro rige Futuro do Conjuntivo ("estiver").'
      },
      {
        id: 'e7_29', moduleId: 7, type: 'error_hunt', skillTag: 'fut_conj_pt', errorId: 'ext_fut_conj_quando_se', difficulty: 2,
        prompt: 'Detecta el error verbal en esta frase cotidiana:',
        segments: ['Quando tu fores', 'às Finanças,', 'se houverem muitas filas,', 'podes marcar atendimento online.'],
        errorIndex: 2,
        correction: 'se houver muitas filas,',
        speak: 'Quando tu fores às Finanças, se houver muitas filas, podes marcar atendimento online.',
        explanation: '"Haver" existencial es IMPERSONAL incluso en Futuro do Conjuntivo: siempre singular ("se houver muitas filas")!'
      },
      {
        id: 'e7_30', moduleId: 7, type: 'mcq', skillTag: 'inf_pessoal_pt', errorId: 'ext_inf_pessoal_pt', difficulty: 2,
        prompt: 'Fico muito agradecido por ___ tão pacientes comigo enquanto pratico português!',
        options: ['serem', 'forem', 'sejam', 'são'],
        answer: 0,
        speak: 'Fico muito agradecido por serem tão pacientes comigo enquanto pratico português!',
        explanation: 'Tras preposición "por" → Infinitivo Pessoal ("serem").'
      }
    ]
  },

  // =========================================================================
  // MÓDULO E8: COLOCAÇÃO PRONOMINAL NO PORTUGUÊS EUROPEU
  // =========================================================================
  {
    id: 8,
    code: 'E8',
    title: 'Colocação Pronominal no Português Europeu',
    subtitle: 'Ênclise por defeito, próclise com atratores, -lo/-no, lhe vs o/a e connosco',
    estMinutes: 55,
    level: 'B1 PT-PT',
    lesson: {
      summary: 'En Portugal la colocación de los pronombres átonos no es solo una regla de gramática escrita: ¡se aplica exactamente así al hablar cada día! Dominarla transforma tu fluidez europea.',
      blocks: [
        {
          heading: '1. En Portugal: Ênclise es la regla por defecto',
          points: [
            'En frases afirmativas neutras (incluso con sujeto delante!), el pronombre va DETRÁS del verbo con guion:',
            '• "Chamo-me Marta", "O Pedro deu-me o livro", "Eu envio-lhe os documentos", "A minha irmã levantou-se cedo".'
          ]
        },
        {
          heading: '2. Próclise obligatoria (cuando hay un atractor ANTES del verbo)',
          points: [
            'Negativas: não, nunca, jamais, nada, ninguém, nem ("Não te preocupes", "Ninguém me avisou").',
            'Adverbios (sin coma): já, ainda, também, sempre, só, apenas, talvez, aqui ("Já o vi", "Também me parece", "Ainda te lembras?").',
            'Relativos, interrogativos e indefinidos: que, quem, onde, todos, alguém, tudo ("O filme que te recomendei", "Quem lhe disse?", "Todos se riram").',
            'Subordinativas: porque, quando, se, embora, como, para que ("Quando o vir, digo-lhe").'
          ]
        },
        {
          heading: '3. Transformaciones -lo/-no, Lhe vs O/A y Connosco/Consigo',
          points: [
            '-R/-S/-Z + o/a → -lo/-la (comprá-lo, fazê-la, pô-los, vimo-la, fê-lo). Nasal (-m/-ão/-õe) + o/a → -no/-na (viram-no, dão-nas, põem-no).',
            'Evita el leísmo: ver, conhecer, convidar, ajudar, chamar, visitar usan O/A ("Conheci-o ontem"). LHE solo para OI ("Escrevi-lhe", "Pedi-lhe").',
            'En PT-PT: comigo, contigo, consigo (= con usted!), connosco (¡con 2 N!), convosco.'
          ]
        }
      ],
      pitfall: 'En Portugal, decir *"Eu te ligo depois"* o *"Ele me disse"* suena inmediatamente brasileño. En PT-PT estándar di y escribe: "Eu ligo-te depois" y "Ele disse-me" (¡y con negación: "Não te ligo", "Não me disse"!).'
    },
    exercises: [
      {
        id: 'e8_01', moduleId: 8, type: 'mcq', skillTag: 'enclise_pt', errorId: 'ext_enclise_pt_padrao', difficulty: 1,
        prompt: 'Em português europeu padrão (sem palavra atratora): "O meu colega ___ o ficheiro e eu ___ logo de seguida."',
        options: [
          'me enviou / lhe respondi',
          'enviou-me / respondi-lhe',
          'enviou-me / lhe respondi',
          'me enviou / respondi-lhe'
        ],
        answer: 1,
        speak: 'O meu colega enviou-me o ficheiro e eu respondi-lhe logo de seguida.',
        explanation: 'En PT-PT, en oraciones afirmativas neutras sin atractor se usa ênclise: "enviou-me", "respondi-lhe".'
      },
      {
        id: 'e8_02', moduleId: 8, type: 'mcq', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 1,
        prompt: 'Ainda não ___ a carta do banco, mas também não ___ nada por e-mail.',
        options: [
          'recebi-a / enviaram-me',
          'a recebi / me enviaram',
          'a recebi / enviaram-me',
          'recebi-a / me enviaram'
        ],
        answer: 1,
        speak: 'Ainda não a recebi, mas também não me enviaram nada por e-mail.',
        explanation: '"Ainda", "não" y "também" son atractores obligatorios de próclise ("a recebi", "me enviaram").'
      },
      {
        id: 'e8_03', moduleId: 8, type: 'fill', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 2,
        prompt: 'Une verbo + pronombre objeto directo ("entregar + o" | "trouxeram + as"):',
        sentence: 'O relatório está pronto para ___ (entregar + o); quanto às chaves, eles ___ (trouxeram + as) ontem.',
        answers: ['entregá-lo / trouxeram-nas', 'entregá-lo, trouxeram-nas', 'entregá-lo trouxeram-nas'],
        hint: '-ar + o → á-lo | -m nasal + as → -nas',
        speak: 'O relatório está pronto para entregá-lo; quanto às chaves, eles trouxeram-nas ontem.',
        explanation: 'entregar + o = entregá-lo; trouxeram + as = trouxeram-nas.'
      },
      {
        id: 'e8_04', moduleId: 8, type: 'error_hunt', skillTag: 'lhe_vs_o_pt', errorId: 'ext_lhe_vs_o_pt', difficulty: 2,
        prompt: 'Detecta el leísmo español:',
        segments: ['O meu primo chegou', 'de comboio ontem à noite', 'e eu fui buscar-lhe', 'à estação de Santa Apolónia.'],
        errorIndex: 2,
        correction: 'e eu fui buscá-lo',
        speak: 'O meu primo chegou de comboio ontem à noite e eu fui buscá-lo à estação de Santa Apolónia.',
        explanation: '"Buscar alguém" es transitivo directo → "buscá-lo" (nunca "buscar-lhe").'
      },
      {
        id: 'e8_05', moduleId: 8, type: 'mcq', skillTag: 'connosco_consigo', errorId: 'ext_connosco_consigo', difficulty: 1,
        prompt: 'Em Portugal, queres perguntar formalmente a uma diretora se podes falar com ela um momento:',
        options: [
          'Desculpe, posso falar consigo um minuto?',
          'Desculpe, posso falar com si um minuto?',
          'Desculpe, posso falar contigo um minuto?',
          'Desculpe, posso falar com você mim?'
        ],
        answer: 0,
        speak: 'Desculpe, posso falar consigo um minuto?',
        explanation: 'En Portugal, "consigo" se usa con total naturalidad para "con usted".'
      },
      {
        id: 'e8_06', moduleId: 8, type: 'fill', skillTag: 'connosco_consigo', errorId: 'ext_connosco_consigo', difficulty: 1,
        prompt: 'Completa en ortografía PT-PT ("com + nós" y "com + mim"):',
        sentence: 'Vem almoçar ___ (com nós) no domingo! Podes ir ___ (com mim) no meu carro.',
        answers: ['connosco / comigo', 'connosco, comigo', 'connosco comigo'],
        hint: 'En PT-PT "connosco" lleva DOBLE N!',
        speak: 'Vem almoçar connosco no domingo! Podes ir comigo no meu carro.',
        explanation: 'En Portugués Europeo se escribe "connosco" (con 2 N).'
      },
      {
        id: 'e8_07', moduleId: 8, type: 'error_hunt', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 1,
        prompt: 'Detecta el error de colocación pronominal en esta relativa:',
        segments: ['A pastelaria', 'que recomendaste-me', 'em Belém', 'tem uns pastéis incríveis!'],
        errorIndex: 1,
        correction: 'que me recomendaste',
        speak: 'A pastelaria que me recomendaste em Belém tem uns pastéis incríveis!',
        explanation: 'El relativo "que" atrae obligatoriamente el pronombre antes del verbo ("que me recomendaste").'
      },
      {
        id: 'e8_08', moduleId: 8, type: 'mcq', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 2,
        prompt: 'Os bilhetes para o concerto já estão à venda? — Sim, nós ___ hoje de manhã! (comprámos + os)',
        options: ['comprámos-os', 'comprámo-los', 'comprámos-los', 'comprámos-nos'],
        answer: 1,
        speak: 'Sim, nós comprámo-los hoje de manhã!',
        explanation: 'comprámos (termina en -s) + os → cae la -s y pasa a "-los": comprámo-los!'
      },
      {
        id: 'e8_09', moduleId: 8, type: 'match', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 2,
        prompt: 'Une cada combinación con su resultado normativo:',
        pairs: [
          ['fazer + o', 'fazê-lo'],
          ['pôr + a', 'pô-la'],
          ['viram + os', 'viram-nos'],
          ['ouvir + a', 'ouvi-la']
        ],
        explanation: 'Recuerda: -ar→á-lo, -er→ê-lo, -or→ô-lo, -ir→i-lo (sin tilde tras consonante), nasal→-no.'
      },
      {
        id: 'e8_10', moduleId: 8, type: 'order', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Ordena esta frase con atractor "já":',
        tokens: ['Já', 'lhe', 'enviei', 'a fatura', 'com o número de contribuinte.'],
        speak: 'Já lhe enviei a fatura com o número de contribuinte.',
        explanation: '"Já" atrae el pronombre "lhe" delante del verbo.'
      },
      {
        id: 'e8_11', moduleId: 8, type: 'mcq', skillTag: 'enclise_pt', errorId: 'ext_enclise_pt_padrao', difficulty: 2,
        prompt: 'Como se diz em português europeu: "Me levanté temprano, me duché y salí"?',
        options: [
          'Me levantei cedo, me tomei duche e saí.',
          'Levantei-me cedo, tomei duche e saí.',
          'Levantei-me cedo, tomei-me duche e saí.',
          'Eu me levantei cedo e saí.'
        ],
        answer: 1,
        speak: 'Levantei-me cedo, tomei duche e saí.',
        explanation: 'Ênclise al inicio ("Levantei-me cedo") y ¡ojo!: "tomar duche / tomar banho" NO es reflexivo en portugués!'
      },
      {
        id: 'e8_12', moduleId: 8, type: 'transform', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Pasa esta frase afirmativa a negativa (recuerda mover el pronombre):',
        source: 'A Ana telefonou-me ontem à noite.',
        instruction: 'Reescribe en negativo con "não":',
        answers: ['A Ana não me telefonou ontem à noite.', 'A Ana não me telefonou ontem à noite'],
        hint: 'não + me + telefonou',
        speak: 'A Ana não me telefonou ontem à noite.',
        explanation: 'Afirmativa PT-PT: telefonou-me. Negativa: não me telefonou.'
      },
      {
        id: 'e8_13', moduleId: 8, type: 'mcq', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Todos ___ que o norte de Portugal é lindo, mas ninguém ___ o frio que faz no inverno!',
        options: [
          'disseram-me / contou-me',
          'me disseram / me contou',
          'me disseram / contou-me',
          'disseram-me / me contou'
        ],
        answer: 1,
        speak: 'Todos me disseram que o norte de Portugal é lindo, mas ninguém me contou o frio que faz no inverno!',
        explanation: 'Los indefinidos "todos" y "ninguém" exigen próclise en ambas cláusulas.'
      },
      {
        id: 'e8_14', moduleId: 8, type: 'fill', skillTag: 'lhe_vs_o_pt', errorId: 'ext_lhe_vs_o_pt', difficulty: 2,
        prompt: 'Completa con "o", "a" o "lhe" según el verbo ("conhecer" OD vs "perguntar" OI):',
        sentence: 'A nova professora é de Braga: conheci-___ hoje e perguntei-___ qual era o manual do curso.',
        answers: ['a / lhe', 'a, lhe', 'a lhe'],
        hint: 'conhecer alguém (OD) | perguntar A alguém (OI)',
        speak: 'A nova professora é de Braga: conheci-a hoje e perguntei-lhe qual era o manual do curso.',
        explanation: 'conheci-a (OD femenino) / perguntei-lhe (OI).'
      },
      {
        id: 'e8_15', moduleId: 8, type: 'error_hunt', skillTag: 'enclise_pt', errorId: 'ext_enclise_pt_padrao', difficulty: 2,
        prompt: 'Adapta al PT-PT estándar corrigiendo el inicio con clítico:',
        segments: ['Te agradeço muito', 'o convite', 'e prometo chegar', 'a horas ao jantar!'],
        errorIndex: 0,
        correction: 'Agradeço-te muito',
        speak: 'Agradeço-te muito o convite e prometo chegar a horas ao jantar!',
        explanation: 'Al inicio de oración en PT-PT siempre ênclise: "Agradeço-te muito".'
      },
      {
        id: 'e8_16', moduleId: 8, type: 'mcq', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 2,
        prompt: 'Estes documentos são confidenciais: só o diretor pode ___ e só os técnicos ___ no arquivo.',
        options: ['vê-los / põem-nos', 'ver-os / põem-os', 'vê-los / põem-los', 'ver-los / põem-nos'],
        answer: 0,
        speak: 'Só o diretor pode vê-los e só os técnicos põem-nos no arquivo.',
        explanation: 'ver + os = vê-los; põem (nasal) + os = põem-nos.'
      },
      {
        id: 'e8_17', moduleId: 8, type: 'mcq', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Onde ___ este dicionário tão completo? — ___ numa alfarrabista no Chiado!',
        options: [
          'compraste-o / Comprei-o',
          'o compraste / Comprei-o',
          'o compraste / O comprei',
          'compraste-o / O comprei'
        ],
        answer: 1,
        speak: 'Onde o compraste? Comprei-o numa alfarrabista no Chiado!',
        explanation: 'Interrogativo "Onde" atrae próclise ("Onde o compraste?"); respuesta sin atractor usa ênclise ("Comprei-o"). ("Alfarrabista" = librería de libros antiguos/segunda mano en Portugal!).'
      },
      {
        id: 'e8_18', moduleId: 8, type: 'fill', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Coloca correctamente el pronombre "se" en ambas frases (con "nunca" vs inicio de frase):',
        sentence: 'Ele nunca ___ (esquecer) das chaves, mas ontem ___ (enganar) na saída do metro.',
        answers: ['se esquece / enganou-se', 'se esquece, enganou-se'],
        hint: 'nunca → próclise | tras "mas ontem" sin atractor fuerte → ênclise',
        speak: 'Ele nunca se esquece das chaves, mas ontem enganou-se na saída do metro.',
        explanation: '"Nunca" exige próclise ("nunca se esquece"); "ontem" no exige próclise obligatoria en PT-PT ("enganou-se").'
      },
      {
        id: 'e8_19', moduleId: 8, type: 'mcq', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Só ___ a conta quando ___ o café! (pedir + a | terminar + o)',
        options: [
          'peço-a / terminar-o',
          'a peço / o terminar',
          'a peço / terminar-o',
          'peço-a / o terminar'
        ],
        answer: 1,
        speak: 'Só a peço quando o terminar!',
        explanation: '"Só" y "quando" son atractores de próclise → "Só a peço quando o terminar".'
      },
      {
        id: 'e8_20', moduleId: 8, type: 'error_hunt', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 2,
        prompt: 'Detecta el error en la unión verbo + pronombre:',
        segments: ['O prato típico', 'cheirava tão bem', 'que os turistas', 'comeram-o num instante!'],
        errorIndex: 3,
        correction: 'comeram-no num instante!',
        speak: 'O prato típico cheirava tão bem que os turistas comeram-no num instante!',
        explanation: 'Tras terminación nasal (-m: comeram), "o" pasa obligatoriamente a "-no": comeram-no.'
      },
      {
        id: 'e8_21', moduleId: 8, type: 'order', skillTag: 'enclise_pt', errorId: 'ext_enclise_pt_padrao', difficulty: 2,
        prompt: 'Ordena esta frase de correo formal PT-PT:',
        tokens: ['Informo-o', 'de que', 'a sua reserva', 'se encontra', 'totalmente confirmada.'],
        speak: 'Informo-o de que a sua reserva se encontra totalmente confirmada.',
        explanation: 'Ênclise inicial ("Informo-o") + próclise tras "que" ("se encontra").'
      },
      {
        id: 'e8_22', moduleId: 8, type: 'mcq', skillTag: 'lhe_vs_o_pt', errorId: 'ext_lhe_vs_o_pt', difficulty: 2,
        prompt: 'O meu avô precisava de ir à farmácia, por isso eu ___ de carro e depois ___ os medicamentos.',
        options: [
          'levei-lhe / trouxe-o',
          'levei-o / trouxe-lhe',
          'levei-o / trouxe-o',
          'lhe levei / trouxe-lhe'
        ],
        answer: 1,
        speak: 'Eu levei-o de carro e depois trouxe-lhe os medicamentos.',
        explanation: 'levar alguém (OD → levei-o); trazer algo A alguém (OI → trouxe-lhe os medicamentos).'
      },
      {
        id: 'e8_23', moduleId: 8, type: 'transform', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 2,
        prompt: 'Sustituye "a fatura" por el pronombre unido al verbo "trazer":',
        source: 'O empregado vai trazer a fatura.',
        instruction: 'Reescribe sustituyendo "a fatura":',
        answers: ['O empregado vai trazê-la.', 'O empregado vai trazê-la'],
        hint: 'trazer + a → trazê-la',
        speak: 'O empregado vai trazê-la.',
        explanation: 'trazer + a = trazê-la (cae la -r y lleva circunflejo en la ê).'
      },
      {
        id: 'e8_24', moduleId: 8, type: 'mcq', skillTag: 'connosco_consigo', errorId: 'ext_connosco_consigo', difficulty: 2,
        prompt: 'Na ortografia europeia, qual frase está correta para "con nosotros" e "con nosotros todos"?',
        options: [
          'Vem connosco! / Vem com nós todos!',
          'Vem conosco! / Vem connosco todos!',
          'Vem com nós! / Vem connosco todos!',
          'Vem connosco! / Vem connosco todos!'
        ],
        answer: 0,
        speak: 'Vem connosco! Vem com nós todos!',
        explanation: 'Solo = "connosco" (PT-PT con 2 N); seguido de "todos / próprios / mesmos / dois" se separa: "com nós todos".'
      },
      {
        id: 'e8_25', moduleId: 8, type: 'fill', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 3,
        prompt: 'Une "fez + o" y "dão + as" correctamente:',
        sentence: 'O relatório ficou excelente: a Inês ___ (fez + o) sozinha; quanto às chaves, eles ___ (dão + as) à chegada.',
        answers: ['fê-lo / dão-nas', 'fê-lo, dão-nas', 'fê-lo dão-nas'],
        hint: 'fez → fê-lo | dão (nasal) → dão-nas',
        speak: 'A Inês fê-lo sozinha; quanto às chaves, eles dão-nas à chegada.',
        explanation: 'fez + o = fê-lo; dão + as = dão-nas.'
      },
      {
        id: 'e8_26', moduleId: 8, type: 'mcq', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Alguém ___ onde fica a entrada do Museu Nacional de Arte Antiga?',
        options: ['sabe dizer-me', 'me sabe dizer / sabe dizer-me (ambas corretas)', 'sabe-me dizer', 'dizer-me sabe'],
        answer: 1,
        speak: 'Alguém me sabe dizer onde fica a entrada do museu?',
        explanation: 'Con indefinido "Alguém" + locución verbal, en PT-PT son válidas "Alguém me sabe dizer" y "Alguém sabe dizer-me".'
      },
      {
        id: 'e8_27', moduleId: 8, type: 'error_hunt', skillTag: 'enclise_pt', errorId: 'ext_enclise_pt_padrao', difficulty: 2,
        prompt: 'Detecta la colocación no normativa en un correo formal DEPLE:',
        segments: ['Exmo. Senhor,', 'lhe peço o favor', 'de confirmar a receção', 'destes documentos.'],
        errorIndex: 1,
        correction: 'peço-lhe o favor',
        speak: 'Exmo. Senhor, peço-lhe o favor de confirmar a receção destes documentos.',
        explanation: 'Tras el saludo y coma, se inicia oración con ênclise: "peço-lhe o favor".'
      },
      {
        id: 'e8_28', moduleId: 8, type: 'match', skillTag: 'atratores_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Clasifica si cada frase pide Próclise o Ênclise en PT-PT:',
        pairs: [
          ['Eu ___ (ligar + te) amanhã.', 'Ênclise: ligo-te'],
          ['Já ___ (ligar + te) duas vezes.', 'Próclise: te liguei'],
          ['Se ___ (ver + o), avisa!', 'Próclise: o vires'],
          ['Ontem, ___ (enviar + lhe) a carta.', 'Ênclise (tras coma): enviei-lhe']
        ],
        explanation: 'Estas 4 reglas cubren el 95% de los casos de colocación pronominal en el DEPLE.'
      },
      {
        id: 'e8_29', moduleId: 8, type: 'mcq', skillTag: 'clitico_lo_no', errorId: 'ext_clitico_lo_no_pt', difficulty: 2,
        prompt: 'Comprei dois pastéis de nata e ___ imediatamente ainda quentes! (comi + os)',
        options: ['comi-los', 'comi-os', 'comi-nos', 'os comi'],
        answer: 1,
        speak: 'Comprei dois pastéis de nata e comi-os imediatamente ainda quentes!',
        explanation: '¡Ojo! "Comi" termina en vocal oral ("i"), NO en r/s/z ni en nasal → el pronombre NO cambia: "comi-os"!'
      },
      {
        id: 'e8_30', moduleId: 8, type: 'mcq', skillTag: 'proclise_pt', errorId: 'ext_proclise_atratores_pt', difficulty: 2,
        prompt: 'Quem ___ a este curso vai sentir uma enorme evolução no seu português europeu!',
        options: ['dedicar-se', 'se dedicar', 'dedica-se', 'dedicar-se-á'],
        answer: 1,
        speak: 'Quem se dedicar a este curso vai sentir uma enorme evolução no seu português europeu!',
        explanation: '"Quem" atrae el pronombre ("se") delante del Futuro do Conjuntivo ("dedicar"): "Quem se dedicar".'
      }
    ]
  }
];
