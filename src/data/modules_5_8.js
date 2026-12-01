// Módulos 5 a 8: Teoría compilada + 122 ejercicios variados B1

export const MODULES_5_8 = [
  // =========================================================================
  // MÓDULO 5: IMPERFEITO DO CONJUNTIVO E ORAÇÕES CONDICIONAIS
  // =========================================================================
  {
    id: 5,
    code: 'M5',
    title: 'Imperfeito do Conjuntivo e Condicionais',
    subtitle: 'Hipótesis (-sse), "se eu tivesse...", "como se", "quem me dera"',
    estMinutes: 50,
    level: 'B1 Intermedio',
    lesson: {
      summary: 'Aprende a formular hipótesis irreales, deseos difíciles y subordinadas en pasado sin caer en la trampa española de "-ra".',
      blocks: [
        {
          heading: '1. Formación infalible (¡SOLO en -sse!)',
          points: [
            'Toma la 3.ª persona plural del Pretérito Perfeito Simples, quita "-ram" y añade: -sse, -sses, -sse, -ssemos, -ssem.',
            'Regulares: falaram → falasse; comeram → comesse; partiram → partisse.',
            'Irregulares: tiveram → tivesse; foram → fosse; estiveram → estivesse; fizeram → fizesse; puderam → pudesse; puseram → pusesse; vieram → viesse; viram → visse; trouxeram → trouxesse; souberam → soubesse; quiseram → quisesse.',
            '¡JAMÁS uses "-ra" (*tivera, *pudera) como subjuntivo! En portugués "-ra" es Mais-que-perfeito de indicativo (= tinha tido).'
          ]
        },
        {
          heading: '2. Oraciones Condicionales (Tipo 2 y Tipo 3)',
          points: [
            'Hipótesis presente/futura (Tipo 2): Se + Imperfeito do Conjuntivo + Condicional (ou Imperfeito do Indicativo coloquial): "Se eu tivesse tempo, viajaria (ou viajava) mais."',
            'Hipótesis pasada irreal (Tipo 3): Se + tivesse + particípio + teria + particípio: "Se tivesses saído mais cedo, não terias perdido o comboio."',
            'Expresiones clave: "como se + Imp. Conj." ("Fala como se soubesse tudo"), "quem me dera que + Imp. Conj." ("Quem me dera que estivesses aqui!").'
          ]
        },
        {
          heading: '3. Concordancia en el pasado',
          points: [
            'Si el verbo principal está en pasado (queria que, pediu que, duvidei que, embora...), la subordinada pasa al Imperfeito do Conjuntivo.',
            'Presente: "Quero que venhas." → Pasado: "Queria que viesses." | "Embora esteja cansado, vou." → "Embora estivesse cansado, fui."'
          ]
        }
      ],
      pitfall: 'El error n.º 1 de hispanohablantes aquí es escribir "Se eu pudera / Se ele estivera". En portugués correcto es SIEMPRE -sse: "Se eu pudesse / Se ele estivesse".'
    },
    exercises: [
      {
        id: 'm5_01', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 1,
        prompt: 'Se eu ___ mais tempo livre, aprenderia a tocar guitarra portuguesa.',
        options: ['tivera', 'tivesse', 'tenha', 'tinha'],
        answer: 1,
        speak: 'Se eu tivesse mais tempo livre, aprenderia a tocar guitarra portuguesa.',
        explanation: 'Condicional hipotética: Se + Imperfeito do Conjuntivo (siempre en -sse: "tivesse"). Nunca "tivera"!'
      },
      {
        id: 'm5_02', moduleId: 5, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 1,
        prompt: 'Conjuga "poder" y "fazer" en Imperfeito do Conjuntivo:',
        sentence: 'Se nós ___ (poder) escolher, ___ (fazer) a reunião na sexta-feira.',
        answers: ['pudéssemos / faríamos', 'pudéssemos, faríamos', 'pudéssemos / fazíamos', 'pudéssemos faríamos'],
        hint: 'Se + Imp. Conj. (nós) + Condicional (nós)',
        speak: 'Se nós pudéssemos escolher, faríamos a reunião na sexta-feira.',
        explanation: 'puderam → pudéssemos (¡con acento agudo en la é!); fazer → faríamos (o fazíamos).'
      },
      {
        id: 'm5_03', moduleId: 5, type: 'error_hunt', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 1,
        prompt: 'Detecta la forma verbal incorrecta del portuñol:',
        segments: ['Se ele fora', 'mais pontual,', 'não teria perdido', 'a entrevista de emprego.'],
        errorIndex: 0,
        correction: 'Se ele fosse',
        speak: 'Se ele fosse mais pontual, não teria perdido a entrevista de emprego.',
        explanation: '"Fora" es Mais-que-perfeito de indicativo (= tinha sido). En condicional irreal debe ser "Se ele fosse".'
      },
      {
        id: 'm5_04', moduleId: 5, type: 'mcq', skillTag: 'como_se', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'O João gasta dinheiro como se ___ milionário.',
        options: ['é', 'seja', 'fosse', 'for'],
        answer: 2,
        speak: 'O João gasta dinheiro como se fosse milionário.',
        explanation: 'La locución "como se" rige SIEMPRE Imperfeito do Conjuntivo ("como se fosse", "como se soubesse").'
      },
      {
        id: 'm5_05', moduleId: 5, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Completa en Imperfeito do Conjuntivo (vir / trazer):',
        sentence: 'Eu pedi-lhe que ___ (vir) cedo e que ___ (trazer) os contratos.',
        answers: ['viesse / trouxesse', 'viesse, trouxesse', 'viesse trouxesse'],
        hint: 'vieram → ?, trouxeram → ?',
        speak: 'Eu pedi-lhe que viesse cedo e que trouxesse os contratos.',
        explanation: 'vir (vieram) → viesse; trazer (trouxeram) → trouxesse.'
      },
      {
        id: 'm5_06', moduleId: 5, type: 'mcq', skillTag: 'concordancia_passado', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Embora o hotel ___ longe do centro, gostámos muito da estadia.',
        options: ['fica', 'fique', 'ficasse', 'ficaria'],
        answer: 2,
        speak: 'Embora o hotel ficasse longe do centro, gostámos muito da estadia.',
        explanation: 'Como el verbo principal está en pasado ("gostámos"), "embora" lleva Imperfeito do Conjuntivo ("ficasse").'
      },
      {
        id: 'm5_07', moduleId: 5, type: 'match', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Une cada verbo con su Imperfeito do Conjuntivo (3.ª sing.):',
        pairs: [
          ['pôr', 'pusesse'],
          ['saber', 'soubesse'],
          ['querer', 'quisesse'],
          ['dizer', 'dissesse']
        ],
        explanation: 'Todos siguen exactamente la raíz del Pretérito Perfeito (puseram, souberam, quiseram, disseram).'
      },
      {
        id: 'm5_08', moduleId: 5, type: 'mcq', skillTag: 'condicional_tipo3', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Se tu me ___ avisado ontem, eu ___ esperado por ti no aeroporto.',
        options: ['tinhas / tinha', 'tivesses / teria', 'tiveras / teria', 'tenhas / terei'],
        answer: 1,
        speak: 'Se tu me tivesses avisado ontem, eu teria esperado por ti no aeroporto.',
        explanation: 'Condicional irreal del pasado (Tipo 3): Se + tivesses + particípio, teria + particípio.'
      },
      {
        id: 'm5_09', moduleId: 5, type: 'order', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Ordena esta expresión de deseo:',
        tokens: ['Quem me dera', 'que', 'as férias', 'durassem', 'mais um mês!'],
        speak: 'Quem me dera que as férias durassem mais um mês!',
        explanation: '"Quem me dera (que)..." equivale a "¡Ojalá / quién pudiera...!" y exige Imperfeito do Conjuntivo.'
      },
      {
        id: 'm5_10', moduleId: 5, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Completa diferenciando "ver" y "vir" en Imperfeito do Conjuntivo:',
        sentence: 'Se eu ___ (ver) a Ana, convidava-a; mas duvidava que ela ___ (vir).',
        answers: ['visse / viesse', 'visse, viesse', 'visse viesse'],
        hint: 'ver (viram) → ?, vir (vieram) → ?',
        speak: 'Se eu visse a Ana, convidava-a; mas duvidava que ela viesse.',
        explanation: 'Par clásico de examen: ver → visse; vir → viesse.'
      },
      {
        id: 'm5_11', moduleId: 5, type: 'error_hunt', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Identifica el error en esta subordinada:',
        segments: ['O médico recomendou', 'que eu bebera', 'pelo menos dois litros', 'de água por dia.'],
        errorIndex: 1,
        correction: 'que eu bebesse',
        speak: 'O médico recomendou que eu bebesse pelo menos dois litros de água por dia.',
        explanation: 'Verbo de recomendación en pasado ("recomendou") → Imperfeito do Conjuntivo en -sse ("bebesse").'
      },
      {
        id: 'm5_12', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Não havia nenhum bilhete que ___ para o concerto de sábado.',
        options: ['sobra', 'sobrasse', 'sobrara', 'sobrava'],
        answer: 1,
        speak: 'Não havia nenhum bilhete que sobrasse para o concerto de sábado.',
        explanation: 'Antecedente negado en pasado ("Não havia nenhum...") → Imperfeito do Conjuntivo ("sobrasse").'
      },
      {
        id: 'm5_13', moduleId: 5, type: 'transform', skillTag: 'concordancia_passado', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Pasa esta frase del presente al pasado (cambiando ambos verbos):',
        source: 'Espero que eles saibam o caminho.',
        instruction: 'Empieza por "Eu esperava que..."',
        answers: ['Eu esperava que eles soubessem o caminho.', 'Eu esperava que eles soubessem o caminho'],
        hint: 'saibam → soubessem',
        speak: 'Eu esperava que eles soubessem o caminho.',
        explanation: 'Presente do Conjuntivo ("saibam") pasa a Imperfeito do Conjuntivo ("soubessem") al cambiar "espero" por "esperava".'
      },
      {
        id: 'm5_14', moduleId: 5, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Conjuga "haver" y "estar" en Imperfeito do Conjuntivo:',
        sentence: 'Se não ___ (haver) nevoeiro e se o mar ___ (estar) calmo, faríamos o passeio de barco.',
        answers: ['houvesse / estivesse', 'houvesse, estivesse', 'houvesse estivesse'],
        hint: 'houveram → ?, estiveram → ?',
        speak: 'Se não houvesse nevoeiro e se o mar estivesse calmo, faríamos o passeio de barco.',
        explanation: 'haver (impessoal) → houvesse; estar → estivesse.'
      },
      {
        id: 'm5_15', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'O professor explicou tudo duas vezes para que todos os alunos ___ o tema.',
        options: ['compreendem', 'compreendessem', 'compreendiam', 'compreenderam'],
        answer: 1,
        speak: 'O professor explicou tudo duas vezes para que todos os alunos compreendessem o tema.',
        explanation: '"Para que" dependiente de un verbo en pasado ("explicou") exige Imperfeito do Conjuntivo ("compreendessem").'
      },
      {
        id: 'm5_16', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 3,
        prompt: 'Se tu ___ menos açúcar no café, sentir-te-ias com mais energia.',
        options: ['punhas', 'pusesses', 'porias', 'ponhas'],
        answer: 1,
        speak: 'Se tu pusesses menos açúcar no café, sentir-te-ias com mais energia.',
        explanation: 'pôr (puseram) → tu pusesses.'
      },
      {
        id: 'm5_17', moduleId: 5, type: 'error_hunt', skillTag: 'como_se', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Detecta el error verbal tras "como se":',
        segments: ['Ele falou do Brasil', 'com tantos detalhes', 'como se morou lá', 'toda a vida.'],
        errorIndex: 2,
        correction: 'como se tivesse morado lá (ou: como se morasse lá)',
        speak: 'Ele falou do Brasil com tantos detalhes como se tivesse morado lá toda a vida.',
        explanation: '"Como se" jamás lleva Indicativo; exige Imperfeito do Conjuntivo ("morasse" o compuesto "tivesse morado").'
      },
      {
        id: 'm5_18', moduleId: 5, type: 'fill', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Completa con acento gráfico correcto (nós, falar / viver):',
        sentence: 'Eles queriam que nós ___ (falar) português e ___ (viver) perto deles.',
        answers: ['falássemos / vivêssemos', 'falássemos, vivêssemos', 'falássemos vivêssemos'],
        hint: 'Todas las formas de "nós" en Imp. Conj. son esdrújulas → llevan tilde!',
        speak: 'Eles queriam que nós falássemos português e vivêssemos perto deles.',
        explanation: 'En 1.ª plural (-ássemos, -êssemos, -íssemos) siempre llevan tilde por ser esdrújulas: falássemos, vivêssemos, partíssemos.'
      },
      {
        id: 'm5_19', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Ainda que me ___ o dobro do salário, não aceitaria trabalhar sem férias.',
        options: ['oferecem', 'ofereceram', 'oferecessem', 'ofereceriam'],
        answer: 2,
        speak: 'Ainda que me oferecessem o dobro do salário, não aceitaria trabalhar sem férias.',
        explanation: '"Ainda que" + hipótesis con condicional ("não aceitaria") → Imperfeito do Conjuntivo ("oferecessem").'
      },
      {
        id: 'm5_20', moduleId: 5, type: 'transform', skillTag: 'condicional_tipo2', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Transforma esta situación real en una hipótesis contraria a la realidad:',
        source: 'Não tenho carro, por isso vou de metro.',
        instruction: 'Empieza por "Se eu tivesse carro, ..." (usa "não iria" o "não ia"):',
        answers: ['Se eu tivesse carro, não iria de metro.', 'Se eu tivesse carro, não ia de metro.', 'Se eu tivesse carro, não iria de metro', 'Se eu tivesse carro, não ia de metro'],
        hint: 'Se + Imp. Conj. + Condicional/Imperfeito',
        speak: 'Se eu tivesse carro, não iria de metro.',
        explanation: 'Estructura hipotética clave en expresión oral y escrita B1.'
      },
      {
        id: 'm5_21', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Se ele ___ a verdade desde o início, teríamos resolvido tudo rapidamente.',
        options: ['tivesse dito', 'tivesse dizido', 'tinha dito', 'disse'],
        answer: 0,
        speak: 'Se ele tivesse dito a verdade desde o início, teríamos resolvido tudo rapidamente.',
        explanation: 'Pluscuamperfecto de subjuntivo = tivesse + participio irregular ("dito").'
      },
      {
        id: 'm5_22', moduleId: 5, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Completa con "dar" e "ir" en Imperfeito do Conjuntivo:',
        sentence: 'Não acreditava que ___ (dar) tempo de chegar, mesmo que nós ___ (ir) de táxi.',
        answers: ['desse / fôssemos', 'desse, fôssemos', 'desse fôssemos'],
        hint: 'deram → ?, foram → ? (con circunflejo en nós)',
        speak: 'Não acreditava que desse tempo de chegar, mesmo que nós fôssemos de táxi.',
        explanation: 'dar → desse; ir/ser (nós) → fôssemos (acento circunflejo por vocal cerrada + esdrújula).'
      },
      {
        id: 'm5_23', moduleId: 5, type: 'order', skillTag: 'condicional_tipo2', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Ordena esta frase condicional:',
        tokens: ['Se', 'soubesse', 'o número dele,', 'telefonar-lhe-ia', 'agora mesmo.'],
        speak: 'Se soubesse o número dele, telefonar-lhe-ia agora mesmo.',
        explanation: 'Ejemplo de condicional formal B1/B2 con mesóclise ("telefonar-lhe-ia", o en tono neutro "ligava-lhe").'
      },
      {
        id: 'm5_24', moduleId: 5, type: 'mcq', skillTag: 'concordancia_passado', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Duvidei que aquela empresa ___ cumprir o prazo em tão poucos dias.',
        options: ['consegue', 'consiga', 'conseguisse', 'conseguiu'],
        answer: 2,
        speak: 'Duvidei que aquela empresa conseguisse cumprir o prazo em tão poucos dias.',
        explanation: '"Duvidei" (pasado) pide Imperfeito do Conjuntivo ("conseguisse").'
      },
      {
        id: 'm5_25', moduleId: 5, type: 'error_hunt', skillTag: 'condicional_tipo3', errorId: 'err_imp_conjuntivo_ra', difficulty: 3,
        prompt: 'Encuentra el error en esta condicional del pasado:',
        segments: ['Se tivéssemos reservado', 'o restaurante antes,', 'não teríamos que', 'esperar tanto na fila.'],
        errorIndex: 2,
        correction: 'não teríamos de (ou: não teríamos tido de)',
        speak: 'Se tivéssemos reservado o restaurante antes, não teríamos tido de esperar tanto na fila.',
        explanation: 'En portugués formal/europeo se prefiere "ter de" (y para acción ya concluida en el pasado, "não teríamos tido de esperar").'
      },
      {
        id: 'm5_26', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Talvez ele ___ razão quando disse que o projeto precisava de revisão.',
        options: ['tem', 'tivesse', 'teve', 'terá'],
        answer: 1,
        speak: 'Talvez ele tivesse razão quando disse que o projeto precisava de revisão.',
        explanation: '"Talvez" referido al pasado ("quando disse") exige Imperfeito do Conjuntivo ("tivesse").'
      },
      {
        id: 'm5_27', moduleId: 5, type: 'fill', skillTag: 'imp_conj_irreg', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Completa con "caber" y "querer" en Imperfeito do Conjuntivo:',
        sentence: 'Mesmo que todas as caixas ___ (caber) na carrinha, ninguém ___ (querer) conduzir à noite.',
        answers: ['coubessem / queria', 'coubessem / quereria', 'coubessem, queria', 'coubessem, quereria'],
        hint: 'caber (couberam) → Imp. Conj.; principal → Imperfeito ou Condicional',
        speak: 'Mesmo que todas as caixas coubessem na carrinha, ninguém queria conduzir à noite.',
        explanation: 'caber → coubessem; principal con "queria" o "quereria".'
      },
      {
        id: 'm5_28', moduleId: 5, type: 'match', skillTag: 'condicional_tipo2', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Empareja cada condición con su consecuencia lógica:',
        pairs: [
          ['Se eu vivesse no Porto,', 'iria à Ribeira todos os fins de semana.'],
          ['Se tivesses estudado mais,', 'terias tirado melhor nota.'],
          ['Embora estivesse cansado,', 'acabou o relatório a tempo.'],
          ['Fala português tão bem', 'como se tivesse nascido em Lisboa.']
        ],
        explanation: 'Cuatro estructuras de Imperfeito do Conjuntivo que garantizan puntuación alta en B1.'
      },
      {
        id: 'm5_29', moduleId: 5, type: 'mcq', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Antes que a tempestade ___, decidimos regressar à aldeia.',
        options: ['começa', 'comece', 'começasse', 'começava'],
        answer: 2,
        speak: 'Antes que a tempestade começasse, decidimos regressar à aldeia.',
        explanation: '"Antes que" + pasado ("decidimos") → Imperfeito do Conjuntivo ("começasse").'
      },
      {
        id: 'm5_30', moduleId: 5, type: 'fill', skillTag: 'imp_conj_forma', errorId: 'err_imp_conjuntivo_ra', difficulty: 2,
        prompt: 'Completa con "ser" (eu) en Imperfeito do Conjuntivo:',
        sentence: 'Se eu ___ tu, aceitava essa bolsa de estudos sem pensar duas vezes.',
        answers: ['fosse'],
        hint: 'fórmula de consejo hipotético',
        speak: 'Se eu fosse tu, aceitava essa bolsa de estudos sem pensar duas vezes.',
        explanation: '"Se eu fosse tu" (PT) / "Se eu fosse você" (BR) = Si yo fuera tú.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 6: FUTURO DO CONJUNTIVO E INFINITIVO PESSOAL
  // =========================================================================
  {
    id: 6,
    code: 'M6',
    title: 'Futuro do Conjuntivo e Infinitivo Pessoal',
    subtitle: 'Las dos estructuras estrella del portugués B1 ("quando eu vier", "para eles saberem")',
    estMinutes: 60,
    level: 'B1 Clave',
    lesson: {
      summary: 'Estas dos formas verbales NO existen (o están en desuso) en español, pero en portugués se usan todos los días. Dominarlas es lo que separa a un A2 de un verdadero B1.',
      blocks: [
        {
          heading: '1. Futuro do Conjuntivo: cuándo usarlo',
          points: [
            'Se usa SIEMPRE para acciones futuras o eventuales tras: QUANDO, SE, ASSIM QUE, LOGO QUE, ENQUANTO, SEMPRE QUE, CONFORME, QUEM, O QUE.',
            'Español: "Cuando llegues / Si puedes / En cuanto venga" → Portugués: "Quando chegares / Se puderes / Assim que vier".',
            'Formación: 3.ª plural del Pretérito Perfeito SIN "-am" + Ø, -es, Ø, -mos, -em.',
            'Regulares coinciden con el infinitivo personal: falar, falares, falar, falarmos, falarem.',
            'IRREGULARES (¡imprescindibles!): ser/ir→for, ter→tiver, estar→estiver, fazer→fizer, poder→puder, pôr→puser, querer→quiser, dizer→disser, trazer→trouxer, saber→souber, dar→der, haver→houver, VIR→vier, VER→vir!'
          ]
        },
        {
          heading: '2. Trampa mortal: VER vs VIR en Futuro do Conjuntivo',
          points: [
            'VER (eles viram) → se eu VIR, vires, vir, virmos, virem ("Quando eu vir o Pedro, aviso-te").',
            'VIR / venir (eles vieram) → se eu VIER, vieres, vier, viermos, vierem ("Quando eu vier a Lisboa, visito-te").'
          ]
        },
        {
          heading: '3. Infinitivo Pessoal (flexionado)',
          points: [
            'Formación: Infinitivo + Ø, -es, Ø, -mos, -em (sin ningún verbo irregular!: sermos, termos, irmos, fazerem, porem!).',
            'Cuándo se flexiona: 1) Cuando el infinitivo tiene sujeto explícito ("Antes de eles chegarem", "É melhor nós irmos"); 2) Después de preposiciones (para, por, sem, antes de, depois de, apesar de, ao) cuando el sujeto es distinto o se quiere aclarar quién hace la acción.',
            'Cuándo NO se flexiona: en perífrasis con un solo sujeto ("Eles podem falar", "Queremos viajar", nunca *"podem falarem").'
          ]
        }
      ],
      pitfall: 'Nunca digas *"Quando eu chegue" ni *"Se eu posso amanhã" ni *"Se eu poder"! Di: "Quando eu chegar", "Se eu puder amanhã". Y recuerda: Infinitivo Pessoal NO tiene irregulares (para eles irem), mientras que Futuro do Conjuntivo SÍ (quando eles forem)!'
    },
    exercises: [
      {
        id: 'm6_01', moduleId: 6, type: 'mcq', skillTag: 'futuro_conjuntivo', errorId: 'err_condicional_se_futuro', difficulty: 1,
        prompt: 'Quando eu ___ a casa, telefono-te imediatamente.',
        options: ['chegue', 'chegar', 'chego', 'chegarei'],
        answer: 1,
        speak: 'Quando eu chegar a casa, telefono-te imediatamente.',
        explanation: 'Tras "quando" con valor futuro, el portugués usa SIEMPRE Futuro do Conjuntivo ("chegar"), nunca Presente do Conjuntivo (*chegue).'
      },
      {
        id: 'm6_02', moduleId: 6, type: 'mcq', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 1,
        prompt: 'Se tu ___ tempo amanhã, vamos tomar café juntos.',
        options: ['tens', 'tenhas', 'tiveres', 'ter'],
        answer: 2,
        speak: 'Se tu tiveres tempo amanhã, vamos tomar café juntos.',
        explanation: 'Condicional futura ("se") exige Futuro do Conjuntivo: ter (tiveram) → tu tiveres.'
      },
      {
        id: 'm6_03', moduleId: 6, type: 'fill', skillTag: 'vir_vs_ver', errorId: 'err_vir_vs_ver_fut_conj', difficulty: 2,
        prompt: 'Distingue VER y VIR en Futuro do Conjuntivo (eu):',
        sentence: 'Quando eu ___ (vir) ao Porto no verão e ___ (ver) os meus amigos, vou ficar muito feliz.',
        answers: ['vier / vir', 'vier, vir', 'vier vir'],
        hint: 'vir (vieram) → ? | ver (viram) → ?',
        speak: 'Quando eu vier ao Porto no verão e vir os meus amigos, vou ficar muito feliz.',
        explanation: '¡Clásico de examen! vir (venir) → vier; ver → vir.'
      },
      {
        id: 'm6_04', moduleId: 6, type: 'error_hunt', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Detecta el error en el Futuro do Conjuntivo:',
        segments: ['Assim que nós', 'fazeremos a inscrição,', 'receberemos o código', 'por correio eletrónico.'],
        errorIndex: 1,
        correction: 'fizermos a inscrição,',
        speak: 'Assim que nós fizermos a inscrição, receberemos o código por correio eletrónico.',
        explanation: '"Assim que" (= en cuanto) exige Futuro do Conjuntivo: fazer (fizeram) → nós fizermos (no futuro de indicativo *fazeremos).'
      },
      {
        id: 'm6_05', moduleId: 6, type: 'mcq', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 1,
        prompt: 'É fundamental nós ___ o vocabulário antes de ___ o exame.',
        options: ['revisar / fazer', 'revisarmos / fazermos', 'revisemos / fizermos', 'revisamos / fazemos'],
        answer: 1,
        speak: 'É fundamental nós revisarmos o vocabulário antes de fazermos o exame.',
        explanation: 'Infinitivo Pessoal flexionado con "nós": revisarmos / fazermos. ¡Ojo! El Infinitivo Pessoal es regular: "fazermos" (no *fizermos).'
      },
      {
        id: 'm6_06', moduleId: 6, type: 'fill', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "poder" y "ir" en Futuro do Conjuntivo:',
        sentence: 'Se você ___ (poder) ajudar-nos quando nós ___ (ir) mudar de casa, agradecemos muito.',
        answers: ['puder / formos', 'puder, formos', 'puder formos'],
        hint: 'puderam → ? | foram → ?',
        speak: 'Se você puder ajudar-nos quando nós formos mudar de casa, agradecemos muito.',
        explanation: 'poder → puder; ir (nós) → formos.'
      },
      {
        id: 'm6_07', moduleId: 6, type: 'mcq', skillTag: 'contraste_inf_fut', errorId: 'err_fut_conj_irregulares', difficulty: 3,
        prompt: '¡Contraste clave! Completa con Infinitivo Pessoal (1.º) y Futuro do Conjuntivo (2.º) del verbo "ir": "Antes de eles ___, avisa-me quando ___."',
        options: ['forem / irem', 'irem / forem', 'irem / irem', 'forem / forem'],
        answer: 1,
        speak: 'Antes de eles irem, avisa-me quando forem.',
        explanation: 'Tras "antes de" va INFINITIVO PESSOAL (siempre regular: "irem"). Tras "quando" (futuro) va FUTURO DO CONJUNTIVO (irregular: "forem")!'
      },
      {
        id: 'm6_08', moduleId: 6, type: 'error_hunt', skillTag: 'vir_vs_ver', errorId: 'err_vir_vs_ver_fut_conj', difficulty: 2,
        prompt: 'Detecta la confusión entre "ver" y "vir":',
        segments: ['Se tu vieres', 'um bom apartamento', 'para arrendar,', 'envia-me o anúncio!'],
        errorIndex: 0,
        correction: 'Se tu vires',
        speak: 'Se tu vires um bom apartamento para arrendar, envia-me o anúncio!',
        explanation: 'Aquí el verbo es VER (ver un anuncio): ver → vires. "Vieres" es de VIR (venir).'
      },
      {
        id: 'm6_09', moduleId: 6, type: 'match', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Empareja cada infinitivo con su Futuro do Conjuntivo (eu/ele):',
        pairs: [
          ['pôr', 'puser'],
          ['saber', 'souber'],
          ['querer', 'quiser'],
          ['trazer', 'trouxer']
        ],
        explanation: 'puseram → puser; souberam → souber; quiseram → quiser; trouxeram → trouxer.'
      },
      {
        id: 'm6_10', moduleId: 6, type: 'fill', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'Completa flexionando el Infinitivo Pessoal (eles):',
        sentence: 'O diretor pediu silêncio para os candidatos ___ (poder) concentrar-se sem ___ (perder) tempo.',
        answers: ['poderem / perderem', 'poderem, perderem', 'poderem perderem'],
        hint: 'Infinitivo + -em (¡sin irregularidades!)',
        speak: 'O diretor pediu silêncio para os candidatos poderem concentrar-se sem perderem tempo.',
        explanation: 'Con "para" y "sem" + sujeto plural ("os candidatos"), usamos Infinitivo Pessoal: poderem / perderem.'
      },
      {
        id: 'm6_11', moduleId: 6, type: 'mcq', skillTag: 'futuro_conjuntivo', errorId: 'err_condicional_se_futuro', difficulty: 2,
        prompt: 'Logo que ___ notícias do consulado, envio-te uma mensagem.',
        options: ['tenha', 'tenho', 'tiver', 'terei'],
        answer: 2,
        speak: 'Logo que tiver notícias do consulado, envio-te uma mensagem.',
        explanation: '"Logo que" (= tan pronto como) + futuro exige Futuro do Conjuntivo: ter → tiver.'
      },
      {
        id: 'm6_12', moduleId: 6, type: 'order', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Ordena esta frase con Futuro do Conjuntivo:',
        tokens: ['Se', 'houver', 'algum imprevisto,', 'avisamos', 'com antecedência.'],
        speak: 'Se houver algum imprevisto, avisamos com antecedência.',
        explanation: '"Se houver" (de haver, impessoal) es indispensable en correos y situaciones prácticas B1.'
      },
      {
        id: 'm6_13', moduleId: 6, type: 'mcq', skillTag: 'infinitivo_pessoal_proibido', errorId: 'err_infinitivo_pessoal', difficulty: 3,
        prompt: '¿En cuál de estas frases NO se debe flexionar el infinitivo?',
        options: [
          'Os alunos precisam de ___ (estudar) mais.',
          'É necessário eles ___ (estudar) mais.',
          'Sem nós ___ (estudar), não passamos.',
          'Comprei livros para vocês ___ (estudar).'
        ],
        answer: 0,
        speak: 'Os alunos precisam de estudar mais.',
        explanation: 'Cuando el verbo principal y el infinitivo forman una perífrasis con el MISMO sujeto ("Os alunos precisam de estudar"), el infinitivo queda IMPERSONAL (nunca *"precisam de estudarem").'
      },
      {
        id: 'm6_14', moduleId: 6, type: 'fill', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "dizer" y "estar" en Futuro do Conjuntivo:',
        sentence: 'Faça exatamente o que o médico ___ (dizer) enquanto ___ (estar) em recuperação.',
        answers: ['disser / estiver', 'disser, estiver', 'disser estiver'],
        hint: 'disseram → ? | estiveram → ?',
        speak: 'Faça exatamente o que o médico disser enquanto estiver em recuperação.',
        explanation: 'Relativo con valor futuro ("o que disser") y "enquanto" futuro ("estiver") usan Futuro do Conjuntivo.'
      },
      {
        id: 'm6_15', moduleId: 6, type: 'error_hunt', skillTag: 'futuro_conjuntivo', errorId: 'err_condicional_se_futuro', difficulty: 1,
        prompt: 'Encuentra el calco del español en esta frase:',
        segments: ['Quando tu termines', 'esse relatório,', 'envia-o por favor', 'à equipa financeira.'],
        errorIndex: 0,
        correction: 'Quando tu terminares',
        speak: 'Quando tu terminares esse relatório, envia-o por favor à equipa financeira.',
        explanation: 'En español: "Cuando termines"; en portugués: "Quando terminares" (Futuro do Conjuntivo, no presente de subjuntivo!).'
      },
      {
        id: 'm6_16', moduleId: 6, type: 'mcq', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'Apesar de ___ muito cansados, os atletas continuaram até à meta.',
        options: ['estiverem', 'estarem', 'estejam', 'estando'],
        answer: 1,
        speak: 'Apesar de estarem muito cansados, os atletas continuaram até à meta.',
        explanation: '"Apesar de" exige INFINITIVO (personal o impersonal): "apesar de estarem". ¡No confundir con "estiverem" (Futuro do Conjuntivo)!'
      },
      {
        id: 'm6_17', moduleId: 6, type: 'transform', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'Sustituye "Embora + Conjuntivo" por "Apesar de + Infinitivo Pessoal":',
        source: 'Embora tenham pouco dinheiro, são muito generosos.',
        instruction: 'Empieza por "Apesar de..." (sujeto "eles" implícito):',
        answers: ['Apesar de terem pouco dinheiro, são muito generosos.', 'Apesar de terem pouco dinheiro, são muito generosos'],
        hint: 'ter → terem',
        speak: 'Apesar de terem pouco dinheiro, são muito generosos.',
        explanation: 'Transformación clásica de examen B1: Embora tenham → Apesar de terem.'
      },
      {
        id: 'm6_18', moduleId: 6, type: 'mcq', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Sempre que ___ algum problema técnico, contacte o nosso apoio ao cliente.',
        options: ['haver', 'haja', 'houver', 'há'],
        answer: 2,
        speak: 'Sempre que houver algum problema técnico, contacte o nosso apoio ao cliente.',
        explanation: '"Sempre que" con sentido eventual/futuro pide Futuro do Conjuntivo: haver → houver.'
      },
      {
        id: 'm6_19', moduleId: 6, type: 'fill', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Completa con "dar" y "querer" en Futuro do Conjuntivo:',
        sentence: 'Se você ___ (querer) mudar a reserva, avise-nos assim que ___ (dar) jeito.',
        answers: ['quiser / der', 'quiser, der', 'quiser der'],
        hint: 'quiseram → ? | deram → ?',
        speak: 'Se você quiser mudar a reserva, avise-nos assim que der jeito.',
        explanation: 'querer → quiser; dar → der. ("Dar jeito" es una expresión lusófona muy útil = venir bien / ser conveniente).'
      },
      {
        id: 'm6_20', moduleId: 6, type: 'error_hunt', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'Encuentra el error de flexión del infinitivo:',
        segments: ['Depois de nós', 'chegamos ao hotel,', 'vamos jantar', 'num restaurante típico.'],
        errorIndex: 1,
        correction: 'chegarmos ao hotel,',
        speak: 'Depois de nós chegarmos ao hotel, vamos jantar num restaurante típico.',
        explanation: '"Depois de" exige Infinitivo Pessoal ("chegarmos"), no Presente/Perfeito de Indicativo ("chegamos").'
      },
      {
        id: 'm6_21', moduleId: 6, type: 'mcq', skillTag: 'futuro_conjuntivo', errorId: 'err_condicional_se_futuro', difficulty: 2,
        prompt: 'Quem ___ mais de 70% na prova receberá o certificado oficial.',
        options: ['obtém', 'obtenha', 'obtiver', 'obter'],
        answer: 2,
        speak: 'Quem obtiver mais de 70% na prova receberá o certificado oficial.',
        explanation: '"Obter" se conjuga como "ter": obtiveram → obtiver!'
      },
      {
        id: 'm6_22', moduleId: 6, type: 'fill', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'Completa con Infinitivo Pessoal (nós) de "sair" y "partir":',
        sentence: 'Antes de ___ (sair) de casa, convém verificarmos tudo para ___ (partir) tranquilos.',
        answers: ['sairmos / partirmos', 'sairmos, partirmos', 'sairmos partirmos'],
        hint: 'Infinitivo + -mos',
        speak: 'Antes de sairmos de casa, convém verificarmos tudo para partirmos tranquilos.',
        explanation: 'Infinitivo Pessoal de "nós": sairmos, partirmos.'
      },
      {
        id: 'm6_23', moduleId: 6, type: 'mcq', skillTag: 'contraste_inf_fut', errorId: 'err_fut_conj_irregulares', difficulty: 3,
        prompt: 'Contraste "fazer": "Trouxe estes exercícios para vocês ___ em casa; se os ___ todos, vão dominar o B1."',
        options: ['fizerem / fazerem', 'fazerem / fizerem', 'façam / fizerem', 'fazerem / fazem'],
        answer: 1,
        speak: 'Trouxe estes exercícios para vocês fazerem em casa; se os fizerem todos, vão dominar o B1.',
        explanation: 'Tras "para + sujeito" → Infinitivo Pessoal ("fazerem"). Tras "se" (futuro) → Futuro do Conjuntivo ("fizerem").'
      },
      {
        id: 'm6_24', moduleId: 6, type: 'match', skillTag: 'contraste_inf_fut', errorId: 'err_infinitivo_pessoal', difficulty: 3,
        prompt: 'Empareja cada conector con la forma verbal correcta de "eles" (verbo "ter"):',
        pairs: [
          ['Antes de eles...', 'terem (Inf. Pessoal)'],
          ['Quando eles...', 'tiverem (Fut. Conj.)'],
          ['Embora eles...', 'tenham (Pres. Conj.)'],
          ['Se ontem eles...', 'tivessem (Imp. Conj.)']
        ],
        explanation: 'Esta tabla resume los 4 modos subordinados clave del verbo "ter" en B1!'
      },
      {
        id: 'm6_25', moduleId: 6, type: 'order', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'Ordena esta frase con "ao + Infinitivo Pessoal":',
        tokens: ['Ao', 'chegarem', 'ao aeroporto,', 'dirijam-se', 'ao balcão quatro.'],
        speak: 'Ao chegarem ao aeroporto, dirijam-se ao balcão quatro.',
        explanation: '"Ao + Infinitivo Pessoal" (= al llegar ustedes) es una estructura muy elegante y frecuente en avisos e instrucciones B1.'
      },
      {
        id: 'm6_26', moduleId: 6, type: 'fill', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 3,
        prompt: 'Completa con el compuesto de "pôr" ("propor") y "ter" ("manter") en Futuro do Conjuntivo:',
        sentence: 'Se eles ___ (propor) um bom acordo e ___ (manter) a palavra, assinamos hoje.',
        answers: ['propuserem / mantiverem', 'propuserem, mantiverem', 'propuserem mantiverem'],
        hint: 'Los derivados siguen al verbo base: pôr→puserem, ter→tiverem',
        speak: 'Se eles propuserem um bom acordo e mantiverem a palavra, assinamos hoje.',
        explanation: 'Todos los derivados copian al verbo raíz: propor → propuserem; manter → mantiverem; prever → previrem; intervir → intervierem.'
      },
      {
        id: 'm6_27', moduleId: 6, type: 'mcq', skillTag: 'vir_vs_ver', errorId: 'err_vir_vs_ver_fut_conj', difficulty: 2,
        prompt: 'Assim que vocês ___ o sinal verde, podem atravessar a passadeira.',
        options: ['vierem', 'virem', 'vejam', 'verem'],
        answer: 1,
        speak: 'Assim que vocês virem o sinal verde, podem atravessar a passadeira.',
        explanation: 'VER (vocês) en Futuro do Conjuntivo = "virem" (de viram). "Vierem" es de VIR (venir).'
      },
      {
        id: 'm6_28', moduleId: 6, type: 'transform', skillTag: 'futuro_conjuntivo', errorId: 'err_condicional_se_futuro', difficulty: 2,
        prompt: 'Corrige esta frase escrita con estructura española:',
        source: 'Quando eu saiba a nota, te envio uma mensagem.',
        instruction: 'Reescribe usando Futuro do Conjuntivo y pronombre bien colocado:',
        answers: ['Quando eu souber a nota, envio-te uma mensagem.', 'Quando eu souber a nota, eu te envio uma mensagem.', 'Quando eu souber a nota, envio-te uma mensagem'],
        hint: 'saber → souber; evita empezar la segunda cláusula con "te"',
        speak: 'Quando eu souber a nota, envio-te uma mensagem.',
        explanation: 'saber → souber (Futuro do Conjuntivo) + ênclise tras pausa ("envio-te").'
      },
      {
        id: 'm6_29', moduleId: 6, type: 'error_hunt', skillTag: 'futuro_conj_irreg', errorId: 'err_fut_conj_irregulares', difficulty: 2,
        prompt: 'Identifica el error verbal:',
        segments: ['Enquanto tu', 'estares em férias,', 'eu tomo conta', 'das tuas plantas.'],
        errorIndex: 1,
        correction: 'estiveres em férias,',
        speak: 'Enquanto tu estiveres em férias, eu tomo conta das tuas plantas.',
        explanation: '"Enquanto" con valor futuro rige Futuro do Conjuntivo: estar → estiveres (¡"estares" es Infinitivo Pessoal!).'
      },
      {
        id: 'm6_30', moduleId: 6, type: 'fill', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'Completa con Infinitivo Pessoal de "pôr" y "ser" (eles):',
        sentence: 'Não podemos julgar as pessoas sem elas ___ (ser) ouvidas e sem ___ (pôr) as cartas na mesa.',
        answers: ['serem / porem', 'serem, porem', 'serem porem'],
        hint: 'Infinitivo Pessoal no tiene irregulares!',
        speak: 'Não podemos julgar as pessoas sem elas serem ouvidas e sem porem as cartas na mesa.',
        explanation: 'ser → serem; pôr → porem (sin acento circunflejo al añadir -em!).'
      },
      {
        id: 'm6_31', moduleId: 6, type: 'mcq', skillTag: 'futuro_conjuntivo', errorId: 'err_condicional_se_futuro', difficulty: 2,
        prompt: 'Faça como ___ melhor; apoiarei a sua decisão seja qual ___.',
        options: ['acha / é', 'achar / for', 'ache / seja', 'achará / será'],
        answer: 1,
        speak: 'Faça como achar melhor; apoiarei a sua decisão seja qual for.',
        explanation: 'Expresiones idiomáticas imprescindibles en B1: "como achar melhor" y "seja qual for" (sea cual sea).'
      },
      {
        id: 'm6_32', moduleId: 6, type: 'mcq', skillTag: 'infinitivo_pessoal', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: 'O tempo está a acabar: é melhor ___ agora mesmo para não ___ o último autocarro.',
        options: ['saímos / perdemos', 'sairmos / perdermos', 'sair / perderem', 'saiamos / percamos'],
        answer: 1,
        speak: 'O tempo está a acabar: é melhor sairmos agora mesmo para não perdermos o último autocarro.',
        explanation: 'Tras "é melhor" (sin "que") se usa Infinitivo Pessoal ("sairmos", "perdermos"). Con "que" sería Conjuntivo ("é melhor que saiamos").'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 7: PRONOMES CLÍTICOS E COLOCAÇÃO PRONOMINAL
  // =========================================================================
  {
    id: 7,
    code: 'M7',
    title: 'Pronomes Clíticos e Colocação',
    subtitle: 'Próclise, ênclise, -lo/-la, -no/-na, lhe vs o/a y consigo/connosco',
    estMinutes: 55,
    level: 'B1 Clave',
    lesson: {
      summary: 'La colocación de los pronombres átonos (me, te, se, o, a, lhe, nos) y sus transformaciones fonéticas (-lo/-la, -no/-na) son uno de los puntos más evaluados en B1.',
      blocks: [
        {
          heading: '1. Regla base: Ênclise vs Próclise',
          points: [
            'Por defecto (en frases afirmativas neutras y al inicio de oración en registro formal/PT-PT): ÊNCLISE (verbo + guion + pronombre): "Envio-lhe os dados", "Disse-me a verdade", "Chamo-me Ana".',
            'PRÓCLISE OBLIGATORIA (pronombre ANTES del verbo, sin guion) cuando hay un ATRACTOR delante:',
            '• Negación: não, nunca, jamais, nada, ninguém, nem ("Não lhe disse nada").',
            '• Adverbios sin coma: já, ainda, também, sempre, só, talvez, apenas, aqui ("Já o vi", "Também me parece").',
            '• Relativos, interrogativos e indefinidos: que, quem, onde, tudo, alguém, todos ("O livro que te emprestei", "Quem me chamou?").',
            '• Conjunciones subordinativas: porque, quando, se, embora, como, para que ("Quando o vir, aviso-o").'
          ]
        },
        {
          heading: '2. Transformaciones de O / A / OS / AS (Objeto Directo)',
          points: [
            'Verbo acabado en -R, -S, -Z → cae la consonante y o/a/os/as pasan a -lo, -la, -los, -las: comprar + o = comprá-lo; fazer + a = fazê-la; pôr + os = pô-los; fizemos + a = fizemo-la; fez + o = fê-lo.',
            'Verbo acabado en sonido nasal (-m, -ão, -õe) → o/a/os/as pasan a -no, -na, -nos, -nas: viram + o = viram-no; dão + as = dão-nas; põe + o = põe-no.'
          ]
        },
        {
          heading: '3. LHE (OI) vs O/A (OD) y contracciones con COM',
          points: [
            '¡Evita el leísmo español! Verbos transitivos directos (ver, conhecer, convidar, ajudar, visitar, chamar, abraçar) usan O / A: "Vi o Rui e convidei-o" (NO *convidei-lhe).',
            'LHE / LHES solo sustituye a "a ele / a ela / a você": "Escrevi à Ana" → "Escrevi-lhe"; "Dei o livro ao João" → "Dei-lhe o livro".',
            'Contracciones obligatorias con COM: comigo, contigo, consigo, connosco (PT) / conosco (BR).'
          ]
        }
      ],
      pitfall: 'En PT-BR hablado se oye "Me disseram" o "Vi ele", pero en el examen B1 escrito (tanto DEPLE como Celpe-Bras formal) evita iniciar oración con pronombre átono y usa siempre "Vi-o / Não o vi" en vez de "Vi ele".'
    },
    exercises: [
      {
        id: 'm7_01', moduleId: 7, type: 'mcq', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 1,
        prompt: 'Eu ainda ___ os resultados do exame, porque não ___ tempo de abrir o e-mail.',
        options: ['não vi-os / tive', 'não os vi / tive', 'vi-os não / tive', 'os não vi / tive'],
        answer: 1,
        speak: 'Eu ainda não os vi os resultados do exame.',
        explanation: '"Ainda" y "não" son atractores de próclise: el pronombre va ANTES del verbo ("não os vi").'
      },
      {
        id: 'm7_02', moduleId: 7, type: 'fill', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 1,
        prompt: 'Sustituye "o relatório" por el pronombre unido al infinitivo "enviar":',
        sentence: 'O relatório está pronto; vou ___ agora mesmo.',
        answers: ['enviá-lo'],
        hint: 'enviar + o (cae la -r y lleva tilde aguda en á)',
        speak: 'O relatório está pronto; vou enviá-lo agora mesmo.',
        explanation: 'Verbos en -ar + o/a → pierden la -r y llevan acento agudo en la "a": enviar + o = enviá-lo.'
      },
      {
        id: 'm7_03', moduleId: 7, type: 'mcq', skillTag: 'clitico_no', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Os vizinhos encontraram as chaves no jardim e ___ imediatamente.',
        options: ['devolveram-as', 'devolveram-las', 'devolveram-nas', 'as devolveram'],
        answer: 2,
        speak: 'Os vizinhos encontraram as chaves no jardim e devolveram-nas imediatamente.',
        explanation: 'Tras terminación nasal (-m: devolveram), el pronombre "as" pasa a "-nas": devolveram-nas.'
      },
      {
        id: 'm7_04', moduleId: 7, type: 'error_hunt', skillTag: 'lhe_vs_o', errorId: 'err_lhe_vs_o', difficulty: 2,
        prompt: 'Detecta el error de leísmo en esta frase:',
        segments: ['Encontrei o professor', 'na livraria', 'e cumprimentei-lhe', 'com muito respeito.'],
        errorIndex: 2,
        correction: 'e cumprimentei-o',
        speak: 'Encontrei o professor na livraria e cumprimentei-o com muito respeito.',
        explanation: '"Cumprimentar" (saludar) es transitivo directo ("cumprimentar alguém") → "cumprimentei-o" (nunca "cumprimentei-lhe").'
      },
      {
        id: 'm7_05', moduleId: 7, type: 'mcq', skillTag: 'enclise', errorId: 'err_enclise_inicio', difficulty: 1,
        prompt: 'Num e-mail formal de trabalho, qual é a abertura mais correta?',
        options: [
          'Lhe escrevo para confirmar a nossa reunião.',
          'Escrevo-lhe para confirmar a nossa reunião.',
          'Me escrevo para confirmar a nossa reunião.',
          'Escrevo-o para confirmar a nossa reunião.'
        ],
        answer: 1,
        speak: 'Escrevo-lhe para confirmar a nossa reunião.',
        explanation: 'No se empieza una frase formal con pronombre átono ("Escrevo-lhe"). Y "escrever a alguém" es OI → "lhe".'
      },
      {
        id: 'm7_06', moduleId: 7, type: 'fill', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Une "fazer + a" y "pôr + os" (atención a los acentos):',
        sentence: 'A tarefa é difícil, mas vamos ___ (fazer + a); quanto aos livros, vou ___ (pôr + os) na prateleira.',
        answers: ['fazê-la / pô-los', 'fazê-la, pô-los', 'fazê-la pô-los'],
        hint: '-er → ê-la; pôr → pô-los',
        speak: 'A tarefa é difícil, mas vamos fazê-la; quanto aos livros, vou pô-los na prateleira.',
        explanation: 'fazer + a = fazê-la (circunflejo en ê); pôr + os = pô-los (circunflejo en ô). ¡Los verbos en -ir no llevan acento (abri-lo), salvo hiato (construí-lo)!'
      },
      {
        id: 'm7_07', moduleId: 7, type: 'mcq', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 2,
        prompt: 'Ninguém ___ a verdade, embora todos ___ a resposta.',
        options: ['disse-me / sabiam', 'me disse / soubessem', 'disse-me / soubessem', 'me disse / sabiam'],
        answer: 1,
        speak: 'Ninguém me disse a verdade, embora todos soubessem a resposta.',
        explanation: '"Ninguém" (indefinido negativo) exige próclise ("me disse") y "embora" en pasado exige Imperfeito do Conjuntivo ("soubessem").'
      },
      {
        id: 'm7_08', moduleId: 7, type: 'error_hunt', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 1,
        prompt: 'Encuentra el error de colocación pronominal:',
        segments: ['O apartamento', 'que mostraste-me ontem', 'é muito luminoso', 'e bem localizado.'],
        errorIndex: 1,
        correction: 'que me mostraste ontem',
        speak: 'O apartamento que me mostraste ontem é muito luminoso e bem localizado.',
        explanation: 'El pronombre relativo "que" es un atractor obligatorio de próclise: "que me mostraste".'
      },
      {
        id: 'm7_09', moduleId: 7, type: 'match', skillTag: 'comigo', errorId: 'err_comigo_consigo', difficulty: 1,
        prompt: 'Une cada expresión española con su equivalente obligatorio en portugués:',
        pairs: [
          ['conmigo', 'comigo'],
          ['contigo', 'contigo'],
          ['con nosotros', 'connosco / conosco'],
          ['con usted (PT formal)', 'consigo']
        ],
        explanation: 'En Portugal "consigo" se usa muchísimo para hablar de "usted" ("Posso falar consigo um minuto?").'
      },
      {
        id: 'm7_10', moduleId: 7, type: 'order', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 2,
        prompt: 'Ordena correctamente esta frase con atractor "já":',
        tokens: ['Já', 'te', 'devolvi', 'o livro', 'na semana passada.'],
        speak: 'Já te devolvi o livro na semana passada.',
        explanation: 'El adverbio "já" atrae el pronombre antes del verbo: "Já te devolvi".'
      },
      {
        id: 'm7_11', moduleId: 7, type: 'mcq', skillTag: 'lhe_vs_o', errorId: 'err_lhe_vs_o', difficulty: 2,
        prompt: 'A tua prima é muito simpática! Conheci-___ na festa e dei-___ o meu contacto.',
        options: ['lhe / a', 'a / lhe', 'la / lhe', 'na / a'],
        answer: 1,
        speak: 'A tua prima é muito simpática! Conheci-a na festa e dei-lhe o meu contacto.',
        explanation: '"Conhecer" = transitivo directo → conheci-a (acaba en vocal "i", no cambia). "Dar algo A alguém" = OI → dei-lhe.'
      },
      {
        id: 'm7_12', moduleId: 7, type: 'fill', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 3,
        prompt: 'Une el verbo con el pronombre (compramos + o | fez + a):',
        sentence: 'O quadro era caro, mas nós ___ (compramos + o); quanto à reserva, a Ana ___ (fez + a) ontem.',
        answers: ['compramo-lo / fê-la', 'compramo-lo, fê-la', 'compramo-lo fê-la'],
        hint: 'Cae la -s y la -z final; fez → fê-la',
        speak: 'O quadro era caro, mas nós compramo-lo; quanto à reserva, a Ana fê-la ontem.',
        explanation: 'Cuando el verbo acaba en -s (compramos) o -z (fez), cae la consonante y o/a pasan a lo/la: compramo-lo, fê-la.'
      },
      {
        id: 'm7_13', moduleId: 7, type: 'mcq', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 2,
        prompt: 'Também ___ muito daquela peça de teatro, mas infelizmente não ___ o nome do autor.',
        options: ['lembro-me / recordo-me', 'me lembro / me recordo', 'me lembro / recordo-me', 'lembro-me / me recordo'],
        answer: 1,
        speak: 'Também me lembro muito daquela peça de teatro, mas infelizmente não me recordo do nome do autor.',
        explanation: 'Tanto "também" como "não" exigen próclise ("me lembro", "me recordo").'
      },
      {
        id: 'm7_14', moduleId: 7, type: 'transform', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 2,
        prompt: 'Pasa esta frase afirmativa a negativa (moviendo el pronombre):',
        source: 'Ele ofereceu-me um café.',
        instruction: 'Reescribe en negativo con "não":',
        answers: ['Ele não me ofereceu um café.', 'Ele não me ofereceu um café'],
        hint: '"não" atrae "me" antes del verbo',
        speak: 'Ele não me ofereceu um café.',
        explanation: 'Sin atractor: ofereceu-me. Con "não": não me ofereceu.'
      },
      {
        id: 'm7_15', moduleId: 7, type: 'error_hunt', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Identifica el error con el pronombre objeto directo:',
        segments: ['Estes sapatos', 'são muito confortáveis;', 'vou comprar-os', 'para a viagem.'],
        errorIndex: 2,
        correction: 'vou comprá-los',
        speak: 'Estes sapatos são muito confortáveis; vou comprá-los para a viagem.',
        explanation: 'comprar + os → comprá-los (cae la -r y se acentúa la "a"). Nunca "comprar-os".'
      },
      {
        id: 'm7_16', moduleId: 7, type: 'mcq', skillTag: 'clitico_no', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Eles têm vários documentos antigos e ___ num cofre seguro.',
        options: ['põem-os', 'põem-los', 'põem-nos', 'os põem'],
        answer: 2,
        speak: 'Eles têm vários documentos antigos e põem-nos num cofre seguro.',
        explanation: 'Verbo terminado en sonido nasal (-m: põem) → pronombre toma "n": põem-nos.'
      },
      {
        id: 'm7_17', moduleId: 7, type: 'fill', skillTag: 'comigo', errorId: 'err_comigo_consigo', difficulty: 1,
        prompt: 'Completa con las contracciones correctas de "com":',
        sentence: 'Não te preocupes: eu falo ___ (com + ti) amanhã e podes contar ___ (com + mim).',
        answers: ['contigo / comigo', 'contigo, comigo', 'contigo comigo'],
        hint: 'formas obligatorias con "com"',
        speak: 'Não te preocupes: eu falo contigo amanhã e podes contar comigo.',
        explanation: 'com + ti = contigo; com + mim = comigo.'
      },
      {
        id: 'm7_18', moduleId: 7, type: 'mcq', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 2,
        prompt: 'Todos ___ que este curso é excelente, mas poucos ___ o esforço diário.',
        options: ['dizem-me / fazem-no', 'me dizem / o fazem', 'dizem-me / o fazem', 'me dizem / fazem-no'],
        answer: 1,
        speak: 'Todos me dizem que este curso é excelente, mas poucos o fazem.',
        explanation: 'Los pronombres indefinidos ("todos", "poucos", "alguém", "tudo", "muitos") atraen el pronombre delante del verbo (próclise).'
      },
      {
        id: 'm7_19', moduleId: 7, type: 'transform', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Sustituye "a carta" por el pronombre clítico correspondiente:',
        source: 'Eles abriram a carta.',
        instruction: 'Reescribe sustituyendo "a carta" (atención al sonido nasal -m):',
        answers: ['Eles abriram-na.', 'Eles abriram-na'],
        hint: 'abriram + a → ?',
        speak: 'Eles abriram-na.',
        explanation: 'abriram (termina en -m nasal) + a = abriram-na.'
      },
      {
        id: 'm7_20', moduleId: 7, type: 'mcq', skillTag: 'lhe_vs_o', errorId: 'err_lhe_vs_o', difficulty: 2,
        prompt: 'A Maria precisava de ajuda com as malas, por isso eu ___ até ao táxi.',
        options: ['ajudei-lhe', 'ajudei-a', 'ajudei-na', 'lhe ajudei'],
        answer: 1,
        speak: 'A Maria precisava de ajuda com as malas, por isso eu ajudei-a até ao táxi.',
        explanation: '"Ajudar" es transitivo directo ("ajudar alguém") → "ajudei-a".'
      },
      {
        id: 'm7_21', moduleId: 7, type: 'error_hunt', skillTag: 'enclise', errorId: 'err_enclise_inicio', difficulty: 2,
        prompt: 'Identifica el inicio informal que conviene corregir en un texto formal B1:',
        segments: ['Me parece que', 'o prazo de entrega', 'deve ser alargado', 'em duas semanas.'],
        errorIndex: 0,
        correction: 'Parece-me que',
        speak: 'Parece-me que o prazo de entrega deve ser alargado em duas semanas.',
        explanation: 'En redacciones y cartas formales B1, evita iniciar la frase con clítico: "Parece-me que..." (o "A mim parece-me que...").'
      },
      {
        id: 'm7_22', moduleId: 7, type: 'fill', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Une "ver + o" y "abrir + as" (cuidado con la acentuación):',
        sentence: 'Quero ___ (ver + o) amanhã; quanto às janelas, podes ___ (abrir + as)?',
        answers: ['vê-lo / abri-las', 'vê-lo, abri-las', 'vê-lo abri-las'],
        hint: 'ver → vê-lo (con circunflejo); abrir → abri-las (sin tilde)',
        speak: 'Quero vê-lo amanhã; quanto às janelas, podes abri-las?',
        explanation: 'Monosílabos y palabras en -e/-a/-o tónicos llevan tilde (vê-lo, dá-lo, pô-lo), mientras que -i tónico tras consonante NO lleva tilde (abri-las, ouvi-lo).'
      },
      {
        id: 'm7_23', moduleId: 7, type: 'mcq', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 2,
        prompt: 'Quando ___ na rua, não ___ porque estava sem óculos.',
        options: ['vi-te / reconheci-te', 'te vi / te reconheci', 'te vi / reconheci-te', 'vi-te / te reconheci'],
        answer: 1,
        speak: 'Quando te vi na rua, não te reconheci porque estava sem óculos.',
        explanation: '"Quando" (conjunción subordinativa) y "não" (negación) atraen ambos el pronombre antes del verbo.'
      },
      {
        id: 'm7_24', moduleId: 7, type: 'order', skillTag: 'lhe_vs_o', errorId: 'err_lhe_vs_o', difficulty: 2,
        prompt: 'Ordena esta frase de correo formal:',
        tokens: ['Agradeço-lhe', 'desde já', 'a atenção', 'dispensada', 'a este assunto.'],
        speak: 'Agradeço-lhe desde já a atenção dispensada a este assunto.',
        explanation: 'Fórmula de cierre excelente para correos formales B1: "Agradeço-lhe desde já..."'
      },
      {
        id: 'm7_25', moduleId: 7, type: 'mcq', skillTag: 'proclise', errorId: 'err_proclise_negacao', difficulty: 3,
        prompt: 'Atención a la coma tras adverbio: "Ontem, ___ um e-mail muito importante."',
        options: ['me enviaram', 'enviaram-me', 'enviaram-no', 'te enviaram-me'],
        answer: 1,
        speak: 'Ontem, enviaram-me um e-mail muito importante.',
        explanation: 'Cuando hay una PAUSA (coma) después de un adverbio al inicio de frase ("Ontem,"), en norma estándar se rompe la atracción y se usa ênclise: "Ontem, enviaram-me".'
      },
      {
        id: 'm7_26', moduleId: 7, type: 'match', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Empareja cada combinación verbo + pronombre con su resultado correcto:',
        pairs: [
          ['dizer + o', 'dizê-lo'],
          ['dar + as', 'dá-las'],
          ['trazem + a', 'trazem-na'],
          ['construir + o', 'construí-lo']
        ],
        explanation: 'Atento a "construí-lo": lleva acento agudo en la "í" porque forma hiato tónico con la "u" anterior!'
      },
      {
        id: 'm7_27', moduleId: 7, type: 'error_hunt', skillTag: 'comigo', errorId: 'err_comigo_consigo', difficulty: 1,
        prompt: 'Encuentra el error en el pronombre preposicional:',
        segments: ['O diretor gostaria', 'de falar com si', 'antes do final', 'desta tarde.'],
        errorIndex: 1,
        correction: 'de falar consigo',
        speak: 'O diretor gostaria de falar consigo antes do final desta tarde.',
        explanation: 'com + si se contrae obligatoriamente en "consigo" (nunca "com si").'
      },
      {
        id: 'm7_28', moduleId: 7, type: 'fill', skillTag: 'lhe_vs_o', errorId: 'err_lhe_vs_o', difficulty: 2,
        prompt: 'Completa con "o", "a" o "lhe":',
        sentence: 'O cliente ligou hoje; já ___ (a ele) expliquei as condições e convidei-___ (ele) para visitar a loja.',
        answers: ['lhe / o', 'lhe, o', 'lhe o'],
        hint: 'explicar A alguém (OI) vs convidar alguém (OD)',
        speak: 'O cliente ligou hoje; já lhe expliquei as condições e convidei-o para visitar a loja.',
        explanation: 'explicar algo A alguém → "já lhe expliquei"; convidar alguém → "convidei-o".'
      },
      {
        id: 'm7_29', moduleId: 7, type: 'mcq', skillTag: 'mesoclise', errorId: 'err_enclise_inicio', difficulty: 3,
        prompt: 'Num contrato formal: "Os resultados ___ enviados por correio" vs "___ os resultados amanhã" (enviar + lhe + ei):',
        options: ['Enviar-lhe-ei', 'Enviarei-lhe', 'Lhe enviarei', 'Enviá-lo-ei lhe'],
        answer: 0,
        speak: 'Enviar-lhe-ei os resultados amanhã.',
        explanation: 'Con Futuro Simples al inicio de frase formal se usa MESÓCLISE: enviar-lhe-ei (o en estilo neutro se antepone el sujeto: "Eu vou enviar-lhe..."). Nunca *"Enviarei-lhe".'
      },
      {
        id: 'm7_30', moduleId: 7, type: 'transform', skillTag: 'clitico_lo', errorId: 'err_clitico_lo_no', difficulty: 2,
        prompt: 'Reescribe sustituyendo "os problemas" por el pronombre adecuado:',
        source: 'Vamos resolver os problemas juntos.',
        instruction: 'Une el pronombre a "resolver":',
        answers: ['Vamos resolvê-los juntos.', 'Vamos resolvê-los juntos'],
        hint: 'resolver + os → ?',
        speak: 'Vamos resolvê-los juntos.',
        explanation: 'resolver + os = resolvê-los (cae la -r y lleva circunflejo en la ê).'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 8: SER, ESTAR, FICAR, HAVER E TER
  // =========================================================================
  {
    id: 8,
    code: 'M8',
    title: 'Ser, Estar, Ficar, Haver e Ter',
    subtitle: 'Ubicación fija vs temporal, cambios de estado, impessoalidade y "há" vs "daqui a"',
    estMinutes: 45,
    level: 'B1 Base',
    lesson: {
      summary: 'El verbo "ficar" y el uso impersonal de "haver" marcan la diferencia inmediata entre hablar "portuñol" y hablar portugués auténtico.',
      blocks: [
        {
          heading: '1. Ubicación: SER / FICAR vs ESTAR',
          points: [
            'Lugares fijos (ciudades, edificios, calles, museos, farmacias): FICAR o SER → "Lisboa fica em Portugal", "A estação é/fica perto daqui". (¡NO uses "está" para edificios fijos!)',
            'Objetos móviles o personas (ubicación temporal): ESTAR → "As chaves estão na mesa", "A Ana está no escritório".'
          ]
        },
        {
          heading: '2. Los 4 superpoderes del verbo FICAR',
          points: [
            '1) Ubicación fija: "O hotel fica junto à praia."',
            '2) Quedarse (¡"quedar" no existe en PT!): "Fiquei em casa", "Quantos dias ficas em Coimbra?"',
            '3) Cambio de estado / resultado (= ponerse, volverse, quedarse): "Fiquei muito feliz", "Ela ficou doente", "O trânsito ficou parado".',
            '4) Sentar bien/mal la ropa o concertar cita: "Esse casaco fica-te muito bem!", "Ficou combinado às cinco."'
          ]
        },
        {
          heading: '3. HAVER (impessoal) vs TER y expresiones de tiempo',
          points: [
            'HAVER = existir o tiempo pasado ("hace X tiempo"): SIEMPRE 3.ª persona del SINGULAR: "Há muitas pessoas", "Houve vários problemas" (¡NUNCA "houveram"!), "Deve haver soluções".',
            'En Brasil coloquial se usa "tem" por "há" ("Tem muita gente"), pero en escritura formal B1 (DEPLE y Celpe-Bras) usa SIEMPRE "há / houve / havia".',
            'Tiempo pasado: HÁ ("Moro aqui há três anos" = hace 3 años). Tiempo futuro o distancia: DAQUI A / A ("Viajo daqui a dois dias", "Fica a 500 metros").'
          ]
        }
      ],
      pitfall: 'Tres errores ultra frecuentes: 1) *"Houveram problemas" → ✅ "Houve problemas"; 2) *"O museu está na avenida" → ✅ "O museu fica na avenida"; 3) *"Cheguei a três dias" → ✅ "Cheguei há três dias".'
    },
    exercises: [
      {
        id: 'm8_01', moduleId: 8, type: 'mcq', skillTag: 'ficar_local', errorId: 'err_ficar_localizacao', difficulty: 1,
        prompt: 'Desculpe, sabe onde ___ a estação de comboios? — Sim, ___ mesmo ao fundo desta rua.',
        options: ['está / está', 'fica / fica', 'fica / está', 'há / fica'],
        answer: 1,
        speak: 'Desculpe, sabe onde fica a estação de comboios? Sim, fica mesmo ao fundo desta rua.',
        explanation: 'Para edificios y lugares permanentes, el portugués usa "fica" (o "é"), nunca "está".'
      },
      {
        id: 'm8_02', moduleId: 8, type: 'fill', skillTag: 'ficar_mudanca', errorId: 'err_ficar_mudanca', difficulty: 1,
        prompt: 'Completa con el verbo "ficar" en Pretérito Perfeito:',
        sentence: 'Quando soubemos que passámos no exame, nós ___ muito contentes!',
        answers: ['ficámos', 'ficamos'],
        hint: 'cambio de estado = ponerse contentos',
        speak: 'Quando soubemos que passámos no exame, nós ficámos muito contentes!',
        explanation: 'Cambio de estado emocional ("ponerse contento") se expresa siempre con "ficar": ficámos (PT) / ficamos (BR).'
      },
      {
        id: 'm8_03', moduleId: 8, type: 'error_hunt', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 1,
        prompt: 'Detecta el error de concordancia con el verbo "haver":',
        segments: ['No concerto de ontem', 'houveram milhares', 'de pessoas a cantar', 'na praça principal.'],
        errorIndex: 1,
        correction: 'houve milhares',
        speak: 'No concerto de ontem houve milhares de pessoas a cantar na praça principal.',
        explanation: '"Haver" con sentido de existir es IMPERSONAL: siempre en singular ("houve milhares de pessoas").'
      },
      {
        id: 'm8_04', moduleId: 8, type: 'mcq', skillTag: 'ha_vs_a', errorId: 'err_ha_vs_a_tempo', difficulty: 1,
        prompt: 'Comecei a estudar português ___ dois anos e vou fazer o exame ___ três semanas.',
        options: ['a / há', 'há / daqui a', 'fazem / daqui a', 'há / há'],
        answer: 1,
        speak: 'Comecei a estudar português há dois anos e vou fazer o exame daqui a três semanas.',
        explanation: 'Tiempo transcurrido = "há dois anos". Tiempo futuro = "daqui a três semanas".'
      },
      {
        id: 'm8_05', moduleId: 8, type: 'fill', skillTag: 'ser_estar_ficar', errorId: 'err_ficar_localizacao', difficulty: 2,
        prompt: 'Completa con "fica" o "está" según si es fijo o temporal:',
        sentence: 'A farmácia ___ na esquina, mas hoje ___ fechada porque é feriado.',
        answers: ['fica / está', 'fica, está', 'fica está'],
        hint: 'ubicación fija vs estado temporal',
        speak: 'A farmácia fica na esquina, mas hoje está fechada porque é feriado.',
        explanation: 'La ubicación del edificio es permanente ("fica"), pero estar cerrada hoy es temporal ("está").'
      },
      {
        id: 'm8_06', moduleId: 8, type: 'mcq', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: 'Segundo os especialistas, ___ muitas mudanças no mercado de trabalho nos próximos anos.',
        options: ['devem haver', 'deve haver', 'haverão', 'têm de haverem'],
        answer: 1,
        speak: 'Segundo os especialistas, deve haver muitas mudanças no mercado de trabalho nos próximos anos.',
        explanation: 'La impersonalidad de "haver" se transmite al verbo auxiliar: "deve haver", "pode haver", "vai haver" — siempre en SINGULAR!'
      },
      {
        id: 'm8_07', moduleId: 8, type: 'error_hunt', skillTag: 'ficar_mudanca', errorId: 'err_ficar_mudanca', difficulty: 1,
        prompt: 'Detecta el error de portuñol:',
        segments: ['Como estava a chover,', 'preferimos quedarmos', 'em casa a ver', 'um filme português.'],
        errorIndex: 1,
        correction: 'preferimos ficar',
        speak: 'Como estava a chover, preferimos ficar em casa a ver um filme português.',
        explanation: 'El verbo "quedar" NO existe en portugués! "Quedarse en casa" = "ficar em casa" (y sin pronombre reflexivo!).'
      },
      {
        id: 'm8_08', moduleId: 8, type: 'mcq', skillTag: 'ha_vs_a', errorId: 'err_ha_vs_a_tempo', difficulty: 2,
        prompt: 'A praia mais próxima fica ___ dez minutos a pé do hotel.',
        options: ['há', 'a', 'em', 'por'],
        answer: 1,
        speak: 'A praia mais próxima fica a dez minutos a pé do hotel.',
        explanation: 'Para indicar distancia espacial o tiempo de desplazamiento se usa "a" (sin h), nunca "há".'
      },
      {
        id: 'm8_09', moduleId: 8, type: 'match', skillTag: 'ficar_usos', errorId: 'err_ficar_mudanca', difficulty: 2,
        prompt: 'Empareja cada frase con el significado que aporta el verbo "ficar":',
        pairs: [
          ['A Torre de Belém fica junto ao Tejo.', 'Ubicación permanente'],
          ['Esse vestido fica-te lindamente!', 'Sentar bien / quedar bien'],
          ['Ficámos três noites em Évora.', 'Permanecer / alojarse'],
          ['O céu ficou escuro de repente.', 'Cambio de estado']
        ],
        explanation: 'Estos son los 4 valores fundamentales de "ficar" que debes usar con soltura en B1.'
      },
      {
        id: 'm8_10', moduleId: 8, type: 'fill', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: 'Completa con el verbo "haver" en Imperfeito y "fazer" (tiempo transcurrido):',
        sentence: 'Antigamente ___ muitas livrarias nesta rua; ___ já dez anos que fechou a última.',
        answers: ['havia / faz', 'havia, faz', 'havia / há', 'havia faz'],
        hint: 'Ambos son impersonales → 3.ª pers. singular!',
        speak: 'Antigamente havia muitas livrarias nesta rua; faz já dez anos que fechou a última.',
        explanation: 'Tanto "haver" (existencial/tiempo) como "fazer" (tiempo transcurrido: "faz dez anos", nunca *"fazem dez anos") van siempre en singular!'
      },
      {
        id: 'm8_11', moduleId: 8, type: 'mcq', skillTag: 'ser_estar_estado', errorId: 'err_ficar_localizacao', difficulty: 2,
        prompt: 'Compara: "O Pedro ___ calmo" (personalidad) vs "Hoje o Pedro ___ calmo" (hoy en concreto).',
        options: ['está / é', 'é / está', 'fica / é', 'é / fica'],
        answer: 1,
        speak: 'O Pedro é calmo. Hoje o Pedro está calmo.',
        explanation: 'Característica esencial/permanente → "ser" (é). Estado circunstancial → "estar" (está).'
      },
      {
        id: 'm8_12', moduleId: 8, type: 'error_hunt', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: 'Localiza el error de concordancia temporal:',
        segments: ['Já fazem cinco anos', 'que não visito', 'a minha família', 'no norte do país.'],
        errorIndex: 0,
        correction: 'Já faz cinco anos (ou: Há já cinco anos)',
        speak: 'Já faz cinco anos que não visito a minha família no norte do país.',
        explanation: '"Fazer" indicando tiempo transcurrido es IMPERSONAL: "faz cinco anos" (nunca "fazem cinco anos").'
      },
      {
        id: 'm8_13', moduleId: 8, type: 'order', skillTag: 'ha_vs_a', errorId: 'err_ha_vs_a_tempo', difficulty: 1,
        prompt: 'Ordena esta frase sobre duración:',
        tokens: ['Trabalho', 'nesta empresa', 'há', 'mais de', 'quatro anos.'],
        speak: 'Trabalho nesta empresa há mais de quatro anos.',
        explanation: 'Presente + "há + período de tiempo" indica una acción que empezó en el pasado y continúa en el presente.'
      },
      {
        id: 'm8_14', moduleId: 8, type: 'mcq', skillTag: 'ter_vs_haver', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: 'Num texto formal de exame B1, qual é a frase mais adequada?',
        options: [
          'Têm muitos turistas em Lisboa no verão.',
          'Há muitos turistas em Lisboa no verão.',
          'Hão muitos turistas em Lisboa no verão.',
          'Existem há muitos turistas em Lisboa.'
        ],
        answer: 1,
        speak: 'Há muitos turistas em Lisboa no verão.',
        explanation: 'En escritura formal B1 se usa "Há" (o "Existem", que sí concuerda en plural). "Têm" con sentido existencial es incorrecto en registro escrito.'
      },
      {
        id: 'm8_15', moduleId: 8, type: 'fill', skillTag: 'ficar_mudanca', errorId: 'err_ficar_mudanca', difficulty: 2,
        prompt: 'Completa con "ficar" en el tiempo adecuado (cambio de estado):',
        sentence: 'Se não levares casaco, vais ___ constipado e depois ___ sem voz.',
        answers: ['ficar / ficas', 'ficar, ficas', 'ficar ficas'],
        hint: 'ir + infinitivo | presente de ficar (tu)',
        speak: 'Se não levares casaco, vais ficar constipado e depois ficas sem voz.',
        explanation: '"Ficar constipado" = resfriarse (¡en portugués "constipado" significa resfriado, otro falso amigo!).'
      },
      {
        id: 'm8_16', moduleId: 8, type: 'mcq', skillTag: 'ser_estar_eventos', errorId: 'err_ficar_localizacao', difficulty: 2,
        prompt: 'Onde ___ a conferência amanhã? — ___ no auditório principal da universidade.',
        options: ['está / Está', 'é / É', 'há / Fica', 'tem / Está'],
        answer: 1,
        speak: 'Onde é a conferência amanhã? É no auditório principal da universidade.',
        explanation: 'Para ubicar EVENTOS (conciertos, bodas, reuniones, clases, conferencias), al igual que en español, se usa SER ("Onde é a festa? É no parque").'
      },
      {
        id: 'm8_17', moduleId: 8, type: 'error_hunt', skillTag: 'ha_vs_a', errorId: 'err_ha_vs_a_tempo', difficulty: 2,
        prompt: 'Detecta la confusión entre "há" y "a":',
        segments: ['O autocarro partiu', 'a cinco minutos', 'e o próximo só passa', 'daqui a meia hora.'],
        errorIndex: 1,
        correction: 'há cinco minutos',
        speak: 'O autocarro partiu há cinco minutos e o próximo só passa daqui a meia hora.',
        explanation: 'Tiempo pasado ("hace 5 minutos") lleva SIEMPRE "há" (con h y acento).'
      },
      {
        id: 'm8_18', moduleId: 8, type: 'mcq', skillTag: 'ficar_usos', errorId: 'err_ficar_mudanca', difficulty: 2,
        prompt: 'Qual é o sentido de "ficar" na frase: "Fiquei a saber da notícia pela rádio"?',
        options: [
          'Quedarse en un lugar escuchando la radio.',
          'Enterarse / pasar a saber algo.',
          'Olvidarse de la noticia.',
          'Estar seguro de algo.'
        ],
        answer: 1,
        speak: 'Fiquei a saber da notícia pela rádio.',
        explanation: '"Ficar a saber" = enterarse; "ficar a conhecer" = llegar a conocer; "ficar a dever" = quedar debiendo.'
      },
      {
        id: 'm8_19', moduleId: 8, type: 'fill', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: 'Completa con "haver" o "existir" (atención a la concordancia con "várias opções"):',
        sentence: 'Embora ___ (haver) dificuldades, ___ (existir) várias opções para resolver o caso.',
        answers: ['haja / existem', 'haja, existem', 'haja existem'],
        hint: 'haver = impersonal singular (conjuntivo); existir = concuerda en plural!',
        speak: 'Embora haja dificuldades, existem várias opções para resolver o caso.',
        explanation: 'Contraste fundamental: "haver" es invariable ("haja dificuldades"), mientras que "existir" SÍ concuerda con el sujeto plural ("existem várias opções").'
      },
      {
        id: 'm8_20', moduleId: 8, type: 'transform', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: 'Sustituye "existem" por el verbo "haver" haciendo los ajustes necesarios:',
        source: 'Existem muitas pessoas interessadas no curso.',
        instruction: 'Reescribe usando "haver":',
        answers: ['Há muitas pessoas interessadas no curso.', 'Há muitas pessoas interessadas no curso'],
        hint: 'haver siempre en 3.ª sing.',
        speak: 'Há muitas pessoas interessadas no curso.',
        explanation: 'Existem (plural) → Há (singular impersonal).'
      },
      {
        id: 'm8_21', moduleId: 8, type: 'mcq', skillTag: 'ser_estar_ficar', errorId: 'err_ficar_localizacao', difficulty: 2,
        prompt: 'Os meus óculos ___ em cima da secretária, mas o meu escritório ___ no terceiro andar.',
        options: ['ficam / está', 'estão / fica', 'estão / está', 'são / fica'],
        answer: 1,
        speak: 'Os meus óculos estão em cima da secretária, mas o meu escritório fica no terceiro andar.',
        explanation: 'Gafas (objeto móvil) → "estão". Oficina/despacho (lugar fijo) → "fica".'
      },
      {
        id: 'm8_22', moduleId: 8, type: 'mcq', skillTag: 'ha_vs_a', errorId: 'err_ha_vs_a_tempo', difficulty: 2,
        prompt: 'Não devemos usar "há ... atrás" juntos por ser redundante. Qual é a forma mais elegante?',
        options: [
          'Visitei Macau há cinco anos atrás.',
          'Visitei Macau há cinco anos.',
          'Visitei Macau a cinco anos atrás.',
          'Visitei Macau daqui a cinco anos.'
        ],
        answer: 1,
        speak: 'Visitei Macau há cinco anos.',
        explanation: '"Há" ya indica pasado; añadir "atrás" es un pleonasmo que conviene evitar en redacciones B1 ("há cinco anos" o "cinco anos atrás").'
      },
      {
        id: 'm8_23', moduleId: 8, type: 'fill', skillTag: 'ter_obrigacao', errorId: 'err_haver_impessoal', difficulty: 1,
        prompt: 'Completa con "ter de" (o "ter que") en presente (nós):',
        sentence: 'Se queremos apanhar o comboio das oito, nós ___ sair de casa agora.',
        answers: ['temos de', 'temos que'],
        hint: 'obligación = ter de / ter que',
        speak: 'Se queremos apanhar o comboio das oito, nós temos de sair de casa agora.',
        explanation: 'Ambas formas existen; en Portugal y registro formal se prefiere "ter de" ("temos de sair").'
      },
      {
        id: 'm8_24', moduleId: 8, type: 'error_hunt', skillTag: 'ficar_local', errorId: 'err_ficar_localizacao', difficulty: 1,
        prompt: 'Encuentra el verbo menos natural/incorrecto para ubicación fija:',
        segments: ['O Castelo de São Jorge', 'está no alto', 'de uma colina', 'no centro histórico de Lisboa.'],
        errorIndex: 1,
        correction: 'fica no alto (ou: situa-se no alto)',
        speak: 'O Castelo de São Jorge fica no alto de uma colina no centro histórico de Lisboa.',
        explanation: 'Un castillo es una construcción permanente: usa "fica" o "situa-se" (nunca "está").'
      },
      {
        id: 'm8_25', moduleId: 8, type: 'mcq', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 3,
        prompt: 'Se ___ mais investimento nos transportes públicos, ___ menos poluição nas cidades.',
        options: ['houverem / haverá', 'houver / haverá', 'haja / haverá', 'houvessem / haveria'],
        answer: 1,
        speak: 'Se houver mais investimento nos transportes públicos, haverá menos poluição nas cidades.',
        explanation: 'Futuro do Conjuntivo impersonal ("Se houver") + Futuro do Presente impersonal ("haverá").'
      },
      {
        id: 'm8_26', moduleId: 8, type: 'order', skillTag: 'ficar_mudanca', errorId: 'err_ficar_mudanca', difficulty: 2,
        prompt: 'Ordena esta frase idiomática con "ficar":',
        tokens: ['Fiquei', 'muito', 'surpreendido', 'com', 'a rapidez do serviço.'],
        speak: 'Fiquei muito surpreendido com a rapidez do serviço.',
        explanation: 'Ficar + adjetivo/participio ("ficar surpreendido", "ficar aliviado", "ficar desiludido") es clave para expresar emociones en B1.'
      },
      {
        id: 'm8_27', moduleId: 8, type: 'fill', skillTag: 'ha_vs_a', errorId: 'err_ha_vs_a_tempo', difficulty: 2,
        prompt: 'Completa con "há" o "a":',
        sentence: 'O restaurante fica ___ dois quilómetros daqui e abriu ___ apenas um mês.',
        answers: ['a / há', 'a, há', 'a há'],
        hint: 'distancia vs tiempo pasado',
        speak: 'O restaurante fica a dois quilómetros daqui e abriu há apenas um mês.',
        explanation: 'Distancia = "a dois quilómetros"; pasado = "há apenas um mês".'
      },
      {
        id: 'm8_28', moduleId: 8, type: 'mcq', skillTag: 'ser_estar_adjetivos', errorId: 'err_ficar_localizacao', difficulty: 2,
        prompt: 'Que diferença há entre "A sopa é boa" e "A sopa está boa"?',
        options: [
          '"É boa" refere-se a um atributo geral (saudável/nutritiva); "está boa" refere-se ao sabor desta sopa em concreto.',
          'Significam exatamente o mesmo.',
          '"Está boa" é incorreto em português.',
          '"É boa" só se usa no passado.'
        ],
        answer: 0,
        explanation: 'Como en español: "A sopa é boa para a saúde" (general) vs "Esta sopa está deliciosa / está boa!" (experiencia concreta).'
      },
      {
        id: 'm8_29', moduleId: 8, type: 'match', skillTag: 'haver_impessoal', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: 'Empareja cada tiempo verbal de "haver" (impersonal) con su contexto:',
        pairs: [
          ['Hoje em dia...', 'há muitas opções online.'],
          ['Ontem à noite...', 'houve uma tempestade forte.'],
          ['Antigamente...', 'havia menos carros na cidade.'],
          ['Se amanhã...', 'houver greve, trabalho de casa.']
        ],
        explanation: 'Los 4 tiempos impersonales más usados de "haver": há, houve, havia, houver.'
      },
      {
        id: 'm8_30', moduleId: 8, type: 'mcq', skillTag: 'ficar_usos', errorId: 'err_ficar_mudanca', difficulty: 2,
        prompt: 'Combinámos o encontro: "Então ___ combinado para quinta-feira às 18h, certo?"',
        options: ['queda', 'fica', 'há', 'tem'],
        answer: 1,
        speak: 'Então fica combinado para quinta-feira às 18h, certo?',
        explanation: '"Fica combinado!" (= ¡Quedamos así / trato hecho!) es una expresión cotidiana esencial.'
      }
    ]
  }
];
