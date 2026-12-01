// B1 Intensivo — Módulos 5 a 8: Teoría avanzada + 120 ejercicios exigentes B1+

export const MODULES_INT_5_8 = [
  // =========================================================================
  // MÓDULO 5+: INFINITIVO PESSOAL AVANÇADO E ORAÇÕES REDUZIDAS
  // =========================================================================
  {
    id: 5,
    code: 'M5+',
    title: 'Infinitivo Pessoal Avançado e Reduzidas',
    subtitle: 'Contração proibida ante sujeito, causativos/perceptivos e equivalências sem "que"',
    estMinutes: 50,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'En el nivel B1+/B2 el Infinitivo Pessoal permite escribir frases mucho más ágiles y elegantes ("Ao chegarem", "Apesar de os custos subirem"), pero exige respetar reglas finas sobre contracciones y verbos perceptivos.',
      blocks: [
        {
          heading: '1. Contracción PROHIBIDA ante el sujeto del infinitivo',
          points: [
            'En portugués normativo culto, una preposición NO se contrae con el artículo que forma parte del SUJETO de un infinitivo:',
            '✅ "O facto de os clientes reclamarem levou à mudança." (❌ "dos clientes reclamarem").',
            '✅ "Apesar de a reunião terminar tarde, jantámos juntos." (❌ "da reunião terminar").',
            '✅ "Está na hora de o governo agir." (❌ "do governo agir").'
          ]
        },
        {
          heading: '2. Verbos causativos y perceptivos (mandar, deixar, fazer, ver, ouvir)',
          points: [
            'Si el sujeto del infinitivo es un PRONOMBRE ÁTONO (me, te, o, a, os, as, nos), el infinitivo queda IMPERSONAL: "Vi-os sair" (❌ "Vi-os saírem"), "Deixei-as entrar", "Ouvi-os discutir".',
            'Si el sujeto es un SUSTANTIVO en plural, la gramática admite ambas, pero con verbo lejos o énfasis se suele flexionar: "Vi os alunos saírem da sala" / "Vi os alunos sair da sala".'
          ]
        },
        {
          heading: '3. Transformar subordinadas con "que" en oraciones reducidas de Infinitivo',
          points: [
            'Aunque / embora + Conjuntivo ↔ apesar de + Infinitivo Pessoal ("Embora cheguem cedo" ↔ "Apesar de chegarem cedo").',
            'Para que + Conjuntivo ↔ para + Infinitivo Pessoal ("Para que eles saibam" ↔ "Para eles saberem").',
            'Antes que + Conjuntivo ↔ antes de + Infinitivo Pessoal ("Antes que partamos" ↔ "Antes de partirmos"). ¡JAMÁS *"antes de que"*!',
            'Sem que + Conjuntivo ↔ sem + Infinitivo Pessoal ("Sem que nós notássemos" ↔ "Sem notarmos").',
            'Quando / Se + verbo ↔ ao / por + Infinitivo Pessoal ("Ao entrarem no museu, desliguem o som").'
          ]
        }
      ],
      pitfall: '¡Cuidado con *"antes de que"* y *"apesar de que"*! En portugués correcto elimina el "de" si usas "que" ("antes que cheguem") o elimina el "que" si usas "de" ("antes de chegarem").'
    },
    exercises: [
      {
        id: 'i5_01', moduleId: 5, type: 'mcq', skillTag: 'contracao_proibida', errorId: 'int_inf_pessoal_contracao_proibida', difficulty: 3,
        prompt: 'Segundo a norma culta escrita, qual é a forma correta?',
        options: [
          'Chegou o momento dos cidadãos participarem ativamente.',
          'Chegou o momento de os cidadãos participarem ativamente.',
          'Chegou o momento de os cidadãos participar ativamente.',
          'Chegou o momento nos cidadãos participarem ativamente.'
        ],
        answer: 1,
        speak: 'Chegou o momento de os cidadãos participarem ativamente.',
        explanation: 'Como "os cidadãos" es el sujeto del infinitivo "participarem", no se contrae "de + os": "de os cidadãos participarem".'
      },
      {
        id: 'i5_02', moduleId: 5, type: 'mcq', skillTag: 'inf_causativos', errorId: 'int_inf_causativos', difficulty: 3,
        prompt: 'Quando passámos pelo auditório, ___ (ver + os) ___ o discurso final com grande entusiasmo.',
        options: ['vimo-los / aplaudirem', 'vimo-los / aplaudir', 'vimos-os / aplaudir', 'vimo-nos / aplaudirem'],
        answer: 1,
        speak: 'Quando passámos pelo auditório, vimo-los aplaudir o discurso final com grande entusiasmo.',
        explanation: 'Con pronombre clítico ("vimo-los") tras verbo perceptivo ("ver"), el infinitivo NO se flexiona ("aplaudir").'
      },
      {
        id: 'i5_03', moduleId: 5, type: 'error_hunt', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Detecta el calco del español en esta subordinada:',
        segments: ['Convém verificar', 'os bilhetes e os passaportes', 'antes de que', 'cheguemos ao aeroporto.'],
        errorIndex: 2,
        correction: 'antes que (ou: antes de chegarmos)',
        speak: 'Convém verificar os bilhetes e os passaportes antes de chegarmos ao aeroporto.',
        explanation: 'En portugués estándar no se dice *"antes de que"*: es "antes que cheguemos" (+ Conj.) o "antes de chegarmos" (+ Inf. Pessoal).'
      },
      {
        id: 'i5_04', moduleId: 5, type: 'fill', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Transforma usando "sem + Infinitivo Pessoal" (en vez de "sem que eles notassem"):',
        sentence: 'Saímos da sala silenciosamente ___ (eles, notar) a nossa ausência.',
        answers: ['sem eles notarem', 'sem notarem'],
        hint: 'sem + sujeito + infinitivo flexionado',
        speak: 'Saímos da sala silenciosamente sem eles notarem a nossa ausência.',
        explanation: '"Sem que eles notassem" equivale exactamente a "sem eles notarem".'
      },
      {
        id: 'i5_05', moduleId: 5, type: 'mcq', skillTag: 'inf_pessoal_passivo', errorId: 'int_reduzidas_equivalencia', difficulty: 3,
        prompt: 'O diretor pediu-nos para ___ os dados antes de os relatórios ___ publicados.',
        options: ['confirmar / forem', 'confirmarmos / serem', 'confirmemos / serem', 'confirmarmos / forem'],
        answer: 1,
        speak: 'O diretor pediu-nos para confirmarmos os dados antes de os relatórios serem publicados.',
        explanation: 'Tanto "para" como "antes de" exigen Infinitivo Pessoal (siempre regular: "confirmarmos", "serem", nunca "forem"!).'
      },
      {
        id: 'i5_06', moduleId: 5, type: 'error_hunt', skillTag: 'inf_causativos', errorId: 'int_inf_causativos', difficulty: 3,
        prompt: 'Detecta la flexión prohibida tras pronombre clítico:',
        segments: ['O segurança', 'deixou-as entrarem', 'pela porta lateral', 'para evitar a multidão.'],
        errorIndex: 1,
        correction: 'deixou-as entrar',
        speak: 'O segurança deixou-as entrar pela porta lateral para evitar a multidão.',
        explanation: 'Con causativos ("deixar, mandar, fazer") + pronombre átono ("as"), el infinitivo queda impersonal ("deixou-as entrar").'
      },
      {
        id: 'i5_07', moduleId: 5, type: 'transform', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Reduce esta oración sustituyendo "Para que vocês possam" por "Para vocês + Inf. Pessoal":',
        source: 'Deixei a chave na receção para que vocês possam entrar.',
        instruction: 'Reescribe usando Infinitivo Pessoal:',
        answers: ['Deixei a chave na receção para vocês poderem entrar.', 'Deixei a chave na receção para vocês poderem entrar'],
        hint: 'poder → poderem (regular)',
        speak: 'Deixei a chave na receção para vocês poderem entrar.',
        explanation: 'Observa que el Infinitivo Pessoal de "poder" es "poderem" (no "puderem", que es Futuro do Conjuntivo).'
      },
      {
        id: 'i5_08', moduleId: 5, type: 'mcq', skillTag: 'ao_infinitivo', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Que valor semântico tem "Ao" na frase: "Ao concluírem a tarefa, entreguem a folha ao vigilante"?',
        options: ['Causa', 'Tempo (= Quando concluírem)', 'Concessão', 'Finalidade'],
        answer: 1,
        speak: 'Ao concluírem a tarefa, entreguem a folha ao vigilante.',
        explanation: '"Ao + Infinitivo Pessoal" equivale a una oración temporal ("Quando concluírem...").'
      },
      {
        id: 'i5_09', moduleId: 5, type: 'fill', skillTag: 'contracao_proibida', errorId: 'int_inf_pessoal_contracao_proibida', difficulty: 3,
        prompt: 'Completa SIN contraer la preposición ante el sujeto del infinitivo:',
        sentence: 'Apesar ___ as negociações ___ (durar) meses, não houve acordo.',
        answers: ['de / durarem', 'de, durarem', 'de / terem durado', 'de durarem'],
        hint: 'de (separado de "as") + Inf. Pessoal de durar',
        speak: 'Apesar de as negociações durarem meses, não houve acordo.',
        explanation: 'En escritura culta: "Apesar de as negociações durarem / terem durado..."'
      },
      {
        id: 'i5_10', moduleId: 5, type: 'match', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Empareja cada subordinada desarrollada con su equivalente reducida de Infinitivo Pessoal:',
        pairs: [
          ['Embora tenham pouco tempo,', 'Apesar de terem pouco tempo,'],
          ['Antes que eles saiam,', 'Antes de eles saírem,'],
          ['Sem que nós soubéssemos,', 'Sem nós sabermos,'],
          ['Porque não cumpriram o prazo,', 'Por não terem cumprido o prazo,']
        ],
        explanation: 'Dominar estas 4 equivalencias te da gran variedad estilística en redacciones B1+.'
      },
      {
        id: 'i5_11', moduleId: 5, type: 'mcq', skillTag: 'inf_impessoal_obrigatorio', errorId: 'int_inf_causativos', difficulty: 3,
        prompt: 'Em qual destas frases o infinitivo DEVE ficar IMPESSOAL (sem flexão)?',
        options: [
          'Os exercícios são difíceis de resolver.',
          'É importante os alunos resolverem os exercícios.',
          'Antes de resolvermos o problema, lemos os dados.',
          'Sem eles resolverem a falha, não avançamos.'
        ],
        answer: 0,
        speak: 'Os exercícios são difíceis de resolver.',
        explanation: 'En "adjetivo (fácil/difícil/bom/digno) + de + infinitivo" con sentido pasivo ("difíceis de resolver" = de ser resolvidos), el infinitivo queda SIEMPRE impersonal (nunca *"difíceis de resolverem"*).'
      },
      {
        id: 'i5_12', moduleId: 5, type: 'error_hunt', skillTag: 'inf_impessoal_obrigatorio', errorId: 'int_inf_causativos', difficulty: 3,
        prompt: 'Detecta la hipercorrección (infinitivo mal flexionado):',
        segments: ['Essas instruções técnicas', 'são muito difíceis', 'de compreenderem', 'sem um diagrama visual.'],
        errorIndex: 2,
        correction: 'de compreender',
        speak: 'Essas instruções técnicas são muito difíceis de compreender sem um diagrama visual.',
        explanation: '"Difíceis de compreender" lleva infinitivo impersonal porque "instruções" es el objeto lógico (no el sujeto que comprende!).'
      },
      {
        id: 'i5_13', moduleId: 5, type: 'mcq', skillTag: 'inf_pessoal_composto', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Os funcionários foram elogiados por ___ todo o trabalho antes da data limite.',
        options: ['terem concluído', 'tenham concluído', 'tiverem concluído', 'ter concluído eles'],
        answer: 0,
        speak: 'Os funcionários foram elogiados por terem concluído todo o trabalho antes da data limite.',
        explanation: '"Por + Infinitivo Pessoal Composto" ("por terem concluído") expresa causa anterior.'
      },
      {
        id: 'i5_14', moduleId: 5, type: 'order', skillTag: 'contracao_proibida', errorId: 'int_inf_pessoal_contracao_proibida', difficulty: 3,
        prompt: 'Ordena esta frase respetando la no contracción normativa:',
        tokens: ['O facto', 'de', 'os preços', 'terem subido', 'preocupa as famílias.'],
        speak: 'O facto de os preços terem subido preocupa as famílias.',
        explanation: 'Estructura periodística de primer nivel: "O facto de + sujeito + Infinitivo Pessoal Composto".'
      },
      {
        id: 'i5_15', moduleId: 5, type: 'fill', skillTag: 'inf_pessoal_irregular_nao', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Completa con Infinitivo Pessoal de "pôr", "vir" y "dar" (eles):',
        sentence: 'Agradeço o facto de eles ___ (vir) cedo, ___ (pôr) ordem na sala e ___ (dar) apoio.',
        answers: ['virem / porem / darem', 'virem, porem, darem', 'virem porem darem'],
        hint: 'El Infinitivo Pessoal NO tiene irregularidades (infinitivo + -em)',
        speak: 'Agradeço o facto de eles virem cedo, porem ordem na sala e darem apoio.',
        explanation: 'vir → virem (¡ojo: en Fut. Conj. es "vierem"!); pôr → porem (sin tilde); dar → darem.'
      },
      {
        id: 'i5_16', moduleId: 5, type: 'mcq', skillTag: 'inf_pessoal_vs_fut', errorId: 'int_reduzidas_equivalencia', difficulty: 3,
        prompt: 'Contraste de "vir": "Agradeço por vocês ___ ontem; quando ___ novamente, avisem-me!"',
        options: ['vierem / virem', 'virem / vierem', 'terem vindo / vierem', 'terem vindo / virem'],
        answer: 2,
        speak: 'Agradeço por vocês terem vindo ontem; quando vierem novamente, avisem-me!',
        explanation: 'Ayer (pasado tras "por") → Infinitivo Pessoal Composto ("terem vindo"). Futuro tras "quando" → Futuro do Conjuntivo ("vierem").'
      },
      {
        id: 'i5_17', moduleId: 5, type: 'mcq', skillTag: 'inf_sujeito_distante', errorId: 'int_inf_causativos', difficulty: 2,
        prompt: 'Os atletas treinaram durante meses na serra para, no campeonato europeu, ___ alcançar a final.',
        options: ['conseguirem', 'conseguiram', 'consigam', 'conseguissem'],
        answer: 0,
        speak: 'Os atletas treinaram durante meses na serra para, no campeonato europeu, conseguirem alcançar a final.',
        explanation: 'Aunque el sujeto es el mismo ("os atletas"), cuando el infinitivo queda lejos del verbo principal, flexionar ("conseguirem") aporta gran claridad.'
      },
      {
        id: 'i5_18', moduleId: 5, type: 'error_hunt', skillTag: 'inf_impessoal_obrigatorio', errorId: 'int_inf_causativos', difficulty: 2,
        prompt: 'Localiza el error de flexión en perífrasis verbal:',
        segments: ['Os estudantes', 'devem entregarem', 'os relatórios finais', 'até sexta-feira à tarde.'],
        errorIndex: 1,
        correction: 'devem entregar',
        speak: 'Os estudantes devem entregar os relatórios finais até sexta-feira à tarde.',
        explanation: 'En una locución verbal con el mismo sujeto ("devem entregar", "podem falar", "querem viajar"), el verbo principal queda SIEMPRE impersonal.'
      },
      {
        id: 'i5_19', moduleId: 5, type: 'transform', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Sustituye "Quando chegarem a casa" por una oración reducida con "Ao":',
        source: 'Quando chegarem a casa, telefonem aos vossos pais.',
        instruction: 'Reescribe empezando por "Ao..."',
        answers: ['Ao chegarem a casa, telefonem aos vossos pais.', 'Ao chegarem a casa, telefonem aos vossos pais'],
        hint: 'Ao + Infinitivo Pessoal (vocês)',
        speak: 'Ao chegarem a casa, telefonem aos vossos pais.',
        explanation: '"Quando chegarem" = "Ao chegarem".'
      },
      {
        id: 'i5_20', moduleId: 5, type: 'fill', skillTag: 'inf_causativos', errorId: 'int_inf_causativos', difficulty: 2,
        prompt: 'Completa con el infinitivo adecuado de "falar" (con pronombre clítico "os"):',
        sentence: 'A professora mandou-os ___ (falar) mais devagar durante a apresentação oral.',
        answers: ['falar'],
        hint: 'Tras pronombre clítico con "mandar" → impersonal!',
        speak: 'A professora mandou-os falar mais devagar durante a apresentação oral.',
        explanation: 'mandou-os + infinitivo impersonal ("falar").'
      },
      {
        id: 'i5_21', moduleId: 5, type: 'mcq', skillTag: 'inf_sem_sujeito', errorId: 'int_reduzidas_equivalencia', difficulty: 3,
        prompt: 'Qual é o valor de "sem + Infinitivo Pessoal" em: "É impossível evoluirmos sem cometermos erros"?',
        options: ['Condição / modo (= se não cometermos erros)', 'Finalidade', 'Consequência', 'Tempo futuro'],
        answer: 0,
        speak: 'É impossível evoluirmos sem cometermos erros.',
        explanation: '"Sem + infinitivo" funciona con valor condicional negativo o modal (= sin cometer / si no cometemos).'
      },
      {
        id: 'i5_22', moduleId: 5, type: 'mcq', skillTag: 'contracao_proibida', errorId: 'int_inf_pessoal_contracao_proibida', difficulty: 3,
        prompt: 'Indica a frase correta na norma culta:',
        options: [
          'Não gosto da ideia dos meus colegas desistirem do projeto.',
          'Não gosto da ideia de os meus colegas desistirem do projeto.',
          'Não gosto da ideia de os meus colegas desistir do projeto.',
          'Não gosto da ideia nos meus colegas desistirem do projeto.'
        ],
        answer: 1,
        speak: 'Não gosto da ideia de os meus colegas desistirem do projeto.',
        explanation: '"os meus colegas" es sujeto de "desistirem", así que "de" no se contrae con "os".'
      },
      {
        id: 'i5_23', moduleId: 5, type: 'fill', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Completa con "antes de" o "antes que" según el verbo siguiente:',
        sentence: 'Fechem as janelas ___ começar a chover e ___ a tempestade chegue à costa.',
        answers: ['antes de / antes que', 'antes de, antes que'],
        hint: '+ infinitivo vs + conjuntivo',
        speak: 'Fechem as janelas antes de começar a chover e antes que a tempestade chegue à costa.',
        explanation: 'antes de + infinitivo ("começar"); antes que + conjuntivo ("chegue").'
      },
      {
        id: 'i5_24', moduleId: 5, type: 'mcq', skillTag: 'inf_pessoal_impessoal', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Qual a diferença entre "É proibido fumar aqui" e "É importante fumarmos menos"?',
        options: [
          'A primeira é uma norma geral impessoal (infinitivo impessoal); a segunda dirige-se a um grupo específico ("nós" → infinitivo pessoal).',
          'Ambas estão erradas.',
          'A primeira deveria ser "fumarem".',
          'Não existe qualquer diferença de sujeito.'
        ],
        answer: 0,
        explanation: 'Cuando la frase tiene alcance universal sin sujeto concreto se usa infinitivo impersonal; cuando especifica sujeto ("nós", "vocês") se flexiona.'
      },
      {
        id: 'i5_25', moduleId: 5, type: 'error_hunt', skillTag: 'contracao_proibida', errorId: 'int_inf_pessoal_contracao_proibida', difficulty: 3,
        prompt: 'Encuentra la contracción indebida en un texto formal de examen:',
        segments: ['O atraso na obra', 'resultou do facto', 'da empresa fornecedora', 'não ter entregue o material.'],
        errorIndex: 2,
        correction: 'de a empresa fornecedora',
        speak: 'O atraso na obra resultou do facto de a empresa fornecedora não ter entregue o material.',
        explanation: '"a empresa fornecedora" es el sujeto del infinitivo "não ter entregue" → "de a empresa fornecedora".'
      },
      {
        id: 'i5_26', moduleId: 5, type: 'order', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Ordena esta oración con infinitivo personal de valor causal:',
        tokens: ['Por', 'termos chegado', 'com antecedência,', 'conseguimos', 'os melhores lugares.'],
        speak: 'Por termos chegado com antecedência, conseguimos os melhores lugares.',
        explanation: '"Por + Infinitivo Pessoal Composto" (= Porque chegámos...) es muy elegante en escritos B1+.'
      },
      {
        id: 'i5_27', moduleId: 5, type: 'mcq', skillTag: 'inf_pessoal_ter_de', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Apesar de ___ de acordar às seis da manhã, os voluntários mostraram sempre boa disposição.',
        options: ['tiverem', 'terem', 'tenham', 'tivessem'],
        answer: 1,
        speak: 'Apesar de terem de acordar às seis da manhã, os voluntários mostraram sempre boa disposição.',
        explanation: 'Tras "Apesar de" va Infinitivo Pessoal ("terem"), jamás Futuro do Conjuntivo ("tiverem").'
      },
      {
        id: 'i5_28', moduleId: 5, type: 'match', skillTag: 'inf_contrastes', errorId: 'int_inf_causativos', difficulty: 3,
        prompt: 'Clasifica cada oración según si el infinitivo debe ser Pessoal o Impessoal:',
        pairs: [
          ['Vi-os ___ (partir) de manhã.', 'Impessoal: partir'],
          ['Estes textos são fáceis de ___ (ler).', 'Impessoal: ler'],
          ['Antes de eles ___ (partir), despedimo-nos.', 'Pessoal: partirem'],
          ['Fiz tudo para nós ___ (ganhar) tempo.', 'Pessoal: ganharmos']
        ],
        explanation: 'Resumen de oro de los 4 casos que más dudan los estudiantes avanzados.'
      },
      {
        id: 'i5_29', moduleId: 5, type: 'fill', skillTag: 'reduzidas', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Completa con Infinitivo Pessoal de "saber" y "tomar" (vocês):',
        sentence: 'Enviei o resumo para vocês ___ (saber) os detalhes antes de ___ (tomar) uma decisão.',
        answers: ['saberem / tomarem', 'saberem, tomarem', 'saberem tomarem'],
        hint: 'Infinitivo + -em',
        speak: 'Enviei o resumo para vocês saberem os detalhes antes de tomarem uma decisão.',
        explanation: 'saberem / tomarem (ambos regulares en Infinitivo Pessoal).'
      },
      {
        id: 'i5_30', moduleId: 5, type: 'mcq', skillTag: 'inf_pessoal_ate', errorId: 'int_reduzidas_equivalencia', difficulty: 2,
        prompt: 'Continuámos a discutir a proposta até ___ a um consenso satisfatório para todos.',
        options: ['chegamos', 'chegarmos', 'cheguemos', 'chegávamos'],
        answer: 1,
        speak: 'Continuámos a discutir a proposta até chegarmos a um consenso satisfatório para todos.',
        explanation: '"Até" (sin "que") + infinitivo flexionado ("até chegarmos"); con "que" sería Conjuntivo ("até que chegássemos").'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 6+: COLOCAÇÃO PRONOMINAL AVANÇADA E MESÓCLISE
  // =========================================================================
  {
    id: 6,
    code: 'M6+',
    title: 'Colocação Pronominal Avançada e Mesóclise',
    subtitle: 'Locuções verbais, tempos compostos, mesóclise formal e valores do "se"',
    estMinutes: 55,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Colocar correctamente los clíticos en verbos compuestos, locuciones con infinitivo/gerundio y futuros formales demuestra un dominio sólido del portugués estándar.',
      blocks: [
        {
          heading: '1. Tiempos compuestos (auxiliar + particípio)',
          points: [
            'REGLA ABSOLUTA: ¡NUNCA se coloca un pronombre unido al participio (*tinha falado-me ❌, *havia dito-lhe ❌)!',
            'Sin atractor: unido al auxiliar ("Tinha-me avisado", "Havia-lhe pedido").',
            'Con atractor (não, já, que, porque...): antes del auxiliar ("Não me tinha avisado", "Já lhe havia pedido"). En Brasil también se admite "Não tinha me avisado" (sin guion).'
          ]
        },
        {
          heading: '2. Locuciones con Infinitivo o Gerundio',
          points: [
            'Sin atractor (2 opciones): "Quero dizer-te" / "Posso ajudá-lo" (preferida) o "Devo-te dizer" (PT-PT).',
            'Con atractor: antes del auxiliar ("Não te posso ajudar", "Já o vou chamar") O unido al infinitivo ("Não posso ajudar-te", "Vou chamá-lo"). ¡En ambos casos con infinitivo tras preposición se admiten ambas: "para o ver" / "para vê-lo"!'
          ]
        },
        {
          heading: '3. Mesóclise formal y valores del "se"',
          points: [
            'En Futuro do Presente y Futuro do Pretérito (Condicional), si NO hay atractor delante, está prohibida la ênclise (*farei-o ❌, *diria-lhe ❌): se usa MESÓCLISE (fá-lo-ei, dir-lhe-ia, realizar-se-á, enviar-lhe-emos).',
            'Si hay atractor antes del futuro/condicional, gana la PRÓCLISE: "Não o farei", "Nunca lhe diria", "A cerimónia não se realizará".',
            'Valores del "se": Passiva sintética (sin prep. → concuerda: "Vendem-se casas") vs Indeterminação do sujeito (con prep. o intransitivo → SIEMPRE singular: "Precisa-se de técnicos", "Trata-se de casos graves", "Vive-se bem aqui").'
          ]
        }
      ],
      pitfall: 'Dos errores de examen instantáneos: *"Ele tinha dito-me"* (¡nunca clítico tras participio!) y *"Realizará-se o evento"* (¡nunca ênclise en futuro: "Realizar-se-á" o "O evento vai realizar-se"!).'
    },
    exercises: [
      {
        id: 'i6_01', moduleId: 6, type: 'mcq', skillTag: 'locucao_participio', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Qual das frases com tempo composto (ter + particípio) está gramaticalmente CORRETA?',
        options: [
          'Ele não tinha contado-me o que aconteceu.',
          'Ele não me tinha contado o que aconteceu.',
          'Ele tinha contado-me tudo ontem.',
          'Não tinha-me contado nada ainda.'
        ],
        answer: 1,
        speak: 'Ele não me tinha contado o que aconteceu.',
        explanation: 'Jamás se coloca un clítico enclítico tras un participio; y habiendo atractor "não", el pronombre pasa delante del auxiliar ("não me tinha contado").'
      },
      {
        id: 'i6_02', moduleId: 6, type: 'mcq', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Num comunicado oficial sem palavra atratora antes do verbo: "___ os resultados da auditoria na próxima semana." (divulgar + se + ão)',
        options: [
          'Divulgarão-se',
          'Divulgar-se-ão',
          'Se divulgarão',
          'Divulgá-los-ão se'
        ],
        answer: 1,
        speak: 'Divulgar-se-ão os resultados da auditoria na próxima semana.',
        explanation: 'Futuro al inicio de oración formal → mesóclise: divulgar + se + ão = Divulgar-se-ão (y concuerda en plural con "os resultados").'
      },
      {
        id: 'i6_03', moduleId: 6, type: 'error_hunt', skillTag: 'se_valores', errorId: 'int_se_valores', difficulty: 2,
        prompt: 'Detecta el error de concordancia con el pronombre "se":',
        segments: ['No novo departamento', 'precisam-se de engenheiros', 'que dominem português', 'e gestão de projetos.'],
        errorIndex: 1,
        correction: 'precisa-se de engenheiros',
        speak: 'No novo departamento precisa-se de engenheiros que dominem português e gestão de projetos.',
        explanation: '"Precisar DE" es transitivo indirecto: con "se" indica sujeto indeterminado y el verbo queda SIEMPRE en 3.ª persona singular ("precisa-se de engenheiros").'
      },
      {
        id: 'i6_04', moduleId: 6, type: 'fill', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Forma la mesóclise formal de "dizer + lhe + ia" (Condicional, eu):',
        sentence: 'Se soubesse a resposta exata, ___ imediatamente.',
        answers: ['dir-lhe-ia'],
        hint: 'dizer → dir- + lhe + ia',
        speak: 'Se soubesse a resposta exata, dir-lhe-ia imediatamente.',
        explanation: 'Los 3 verbos irregulares del futuro/condicional usan su raíz corta en mesóclise: far-te-ei, dir-lhe-ia, trar-nos-ão!'
      },
      {
        id: 'i6_05', moduleId: 6, type: 'mcq', skillTag: 'mesoclise_vs_proclise', errorId: 'int_mesoclise_formal', difficulty: 2,
        prompt: 'Com a palavra negativa "nunca" antes do futuro/condicional, o que acontece à mesóclise?',
        options: [
          'Mantém-se: "Nunca dir-lhe-ia isso."',
          'A próclise vence sempre: "Nunca lhe diria isso."',
          'Usa-se ênclise: "Nunca diria-lhe isso."',
          'Elimina-se o pronome.'
        ],
        answer: 1,
        speak: 'Nunca lhe diria isso.',
        explanation: 'Regla jerárquica absoluta: si hay palabra atractora (não, nunca, já, que, quando...), SIEMPRE vence la PRÓCLISE sobre la mesóclise ("Nunca lhe diria").'
      },
      {
        id: 'i6_06', moduleId: 6, type: 'match', skillTag: 'se_valores', errorId: 'int_se_valores', difficulty: 2,
        prompt: 'Clasifica el valor del "se" y la concordancia en cada oración:',
        pairs: [
          ['Vendem-se apartamentos novos.', 'Pasiva sintética (concuerda plural)'],
          ['Trata-se de questões urgentes.', 'Sujeto indeterminado (siempre singular)'],
          ['Eles abraçaram-se na chegada.', 'Pronombre recíproco (uno al otro)'],
          ['Confia-se pouco em promessas.', 'Sujeto indeterminado (con prep. "em")']
        ],
        explanation: 'Distinguir pasiva sintética vs sujeto indeterminado resuelve el 90% de los errores con "se".'
      },
      {
        id: 'i6_07', moduleId: 6, type: 'mcq', skillTag: 'locucao_infinitivo', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Temos de resolver o problema hoje; não podemos deixar de ___.',
        options: ['o resolver / resolvê-lo (ambas corretas)', 'resolver-o', 'resolver-lhe', 'lo resolver'],
        answer: 0,
        speak: 'Não podemos deixar de resolvê-lo.',
        explanation: 'Tras preposición + infinitivo ("de", "para", "sem", "a") se aceptan ambas colocaciones: "deixar de o resolver" y "deixar de resolvê-lo"!'
      },
      {
        id: 'i6_08', moduleId: 6, type: 'error_hunt', skillTag: 'locucao_participio', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Identifica la colocación prohibida en el tiempo compuesto:',
        segments: ['Os organizadores', 'já haviam enviado-nos', 'o programa atualizado', 'por correio eletrónico.'],
        errorIndex: 1,
        correction: 'já nos haviam enviado',
        speak: 'Os organizadores já nos haviam enviado o programa atualizado por correio eletrónico.',
        explanation: 'Nunca se une el clítico al participio (*enviado-nos ❌); además "já" atrae el pronombre antes del auxiliar ("já nos haviam enviado").'
      },
      {
        id: 'i6_09', moduleId: 6, type: 'fill', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Completa con mesóclise de "fazer + o + ei" (atención al acento en "fá"):',
        sentence: 'Não posso terminar o relatório hoje, mas ___ amanhã de manhã sem falta.',
        answers: ['fá-lo-ei', 'vou fazê-lo'],
        hint: 'far- + o → fá-lo-ei (o perífrasis "vou fazê-lo")',
        speak: 'Não posso terminar o relatório hoje, mas fá-lo-ei amanhã de manhã sem falta.',
        explanation: 'fazer + o + ei → cae la -r de "far-", "o" pasa a "lo" y "fa" lleva tilde aguda: "fá-lo-ei"!'
      },
      {
        id: 'i6_10', moduleId: 6, type: 'mcq', skillTag: 'se_valores', errorId: 'int_se_valores', difficulty: 3,
        prompt: 'Qual das frases abaixo apresenta concordância verbal CORRETA?',
        options: [
          'Assistem-se a muitos filmes estrangeiros neste festival.',
          'Assiste-se a muitos filmes estrangeiros neste festival.',
          'Acredita-se que existam poucos erros mas tratam-se de detalhes.',
          'Conserta-se relógios antigos nesta oficina.'
        ],
        answer: 1,
        speak: 'Assiste-se a muitos filmes estrangeiros neste festival.',
        explanation: '"Assistir A" lleva preposición → "Assiste-se a muitos filmes" (singular obligatorio). "Consertar" NO lleva preposición → "Consertam-se relógios".'
      },
      {
        id: 'i6_11', moduleId: 6, type: 'transform', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Pasa esta frase de presente formal a Futuro Simples con mesóclise:',
        source: 'Envio-lhe os certificados em anexo.',
        instruction: 'Transforma "Envio-lhe" al Futuro Simples (eu):',
        answers: ['Enviar-lhe-ei os certificados em anexo.', 'Enviar-lhe-ei os certificados em anexo'],
        hint: 'enviar + lhe + ei',
        speak: 'Enviar-lhe-ei os certificados em anexo.',
        explanation: 'Fórmula clásica de correspondencia formal lusófona: "Enviar-lhe-ei".'
      },
      {
        id: 'i6_12', moduleId: 6, type: 'order', skillTag: 'locucao_infinitivo', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Ordena esta frase con locución verbal y negación:',
        tokens: ['Infelizmente,', 'não', 'lhes', 'posso', 'garantir', 'essa data.'],
        speak: 'Infelizmente, não lhes posso garantir essa data.',
        explanation: 'Con "não" delante de locución verbal, la próclise antes del auxiliar ("não lhes posso garantir") es elegante y natural (también vale "não posso garantir-lhes").'
      },
      {
        id: 'i6_13', moduleId: 6, type: 'mcq', skillTag: 'pronomes_preposicao_inf', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'No português europeu e na escrita cuidada, qual forma está INCORRETA?',
        options: [
          'Estou a preparar-me para a entrevista.',
          'Não me estou a sentir muito bem hoje.',
          'Estou a me preparar-me para a entrevista.',
          'Estava a vê-lo pela janela.'
        ],
        answer: 2,
        explanation: 'Nunca se duplica el pronombre reflexivo (*a me preparar-me ❌).'
      },
      {
        id: 'i6_14', moduleId: 6, type: 'fill', skillTag: 'se_valores', errorId: 'int_se_valores', difficulty: 2,
        prompt: 'Completa diferenciando pasiva sintética ("exigir") y sujeto indeterminado ("tratar de"):',
        sentence: '___ (exigir-se) comprovativos originais porque ___ (tratar-se) de documentos oficiais.',
        answers: ['Exigem-se / se trata', 'Exigem-se, se trata'],
        hint: '1.º sin prep. + plural | 2.º "porque" atrae "se" + preposición "de" (singular!)',
        speak: 'Exigem-se comprovativos originais porque se trata de documentos oficiais.',
        explanation: '¡Doble prueba! "Exigem-se comprovativos" (pasiva plural) + "porque se trata de" (próclise por "porque" + singular por "tratar de").'
      },
      {
        id: 'i6_15', moduleId: 6, type: 'mcq', skillTag: 'clitico_combinacao', errorId: 'int_locucao_pronomes', difficulty: 3,
        prompt: 'Em textos portugueses (PT-PT) mais formais ou literários, "me + o" contrai-se em "mo" e "lhe + as" em "lhas". O que significa "Prometeu enviar-mo amanhã"?',
        options: [
          'Prometeu enviar-me isso (o objeto) amanhã.',
          'Prometeu enviar-nos ontem.',
          'Prometeu enviar-se a si mesmo.',
          'É um erro tipográfico.'
        ],
        answer: 0,
        speak: 'Prometeu enviar-mo amanhã.',
        explanation: 'Contracciones clíticas (muy vivas en PT-PT culto): me+o=mo, te+a=ta, lhe+os=lhos, nos+a=no-la. Saber reconocerlas es clave para leer textos B1+/B2.'
      },
      {
        id: 'i6_16', moduleId: 6, type: 'error_hunt', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 2,
        prompt: 'Detecta la ênclise prohibida tras condicional:',
        segments: ['Sem o vosso apoio,', 'tornaria-se impossível', 'concluir o restauro', 'da biblioteca histórica.'],
        errorIndex: 1,
        correction: 'tornar-se-ia impossível',
        speak: 'Sem o vosso apoio, tornar-se-ia impossível concluir o restauro da biblioteca histórica.',
        explanation: 'Tras condicional jamás se pone ênclise (*tornaria-se ❌): usa mesóclise ("tornar-se-ia") o cambia el orden ("seria impossível").'
      },
      {
        id: 'i6_17', moduleId: 6, type: 'mcq', skillTag: 'proclise_subordinada', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Embora ___ a situação com calma, ninguém ___ uma solução imediata.',
        options: [
          'tivessem-lhe explicado / ofereceu-lhe',
          'lhe tivessem explicado / lhe ofereceu',
          'tivessem explicado-lhe / lhe ofereceu',
          'lhe tivessem explicado / ofereceu-lhe'
        ],
        answer: 1,
        speak: 'Embora lhe tivessem explicado a situação com calma, ninguém lhe ofereceu uma solução imediata.',
        explanation: '"Embora" (subordinativa) y "ninguém" (negativa) exigen próclise en ambas cláusulas.'
      },
      {
        id: 'i6_18', moduleId: 6, type: 'fill', skillTag: 'locucao_participio', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Completa colocando el pronombre "me" en la posición correcta (sin atractor vs con "nunca"):',
        sentence: 'Eles ___ (tinham + me + avisado) antes, mas eu nunca ___ (tinha + me + preocupado).',
        answers: ['tinham-me avisado / me tinha preocupado', 'tinham-me avisado, me tinha preocupado', 'me tinham avisado / me tinha preocupado'],
        hint: 'auxiliar-pronome + particípio | nunca + pronome + auxiliar + particípio',
        speak: 'Eles tinham-me avisado antes, mas eu nunca me tinha preocupado.',
        explanation: 'Sin atractor: tinham-me avisado. Con "nunca": nunca me tinha preocupado.'
      },
      {
        id: 'i6_19', moduleId: 6, type: 'mcq', skillTag: 'proclise_exclamativa', errorId: 'int_locucao_pronomes', difficulty: 3,
        prompt: 'Em frases optativas/exclamativas de desejo (ex.: "Deus ___ proteja! / Bons ventos ___ levem!"), qual colocação é obrigatória?',
        options: ['Ênclise ("Deus proteja-te!")', 'Próclise ("Deus te proteja! / Bons ventos o levem!")', 'Mesóclise', 'Qualquer uma'],
        answer: 1,
        speak: 'Bons ventos o levem!',
        explanation: 'Las oraciones exclamativas/optativas que expresan deseo exigen PRÓCLISE obligatoria ("Deus te abençoe!", "Que tudo te corra bem!").'
      },
      {
        id: 'i6_20', moduleId: 6, type: 'mcq', skillTag: 'se_valores', errorId: 'int_se_valores', difficulty: 2,
        prompt: 'Escolhe o cartaz 100% correto segundo a gramática normativa:',
        options: [
          'Aceita-se cartões de crédito e precisa-se de empregados.',
          'Aceitam-se cartões de crédito e precisa-se de empregados.',
          'Aceitam-se cartões de crédito e precisam-se de empregados.',
          'Aceita-se cartões de crédito e precisam-se de empregados.'
        ],
        answer: 1,
        speak: 'Aceitam-se cartões de crédito e precisa-se de empregados.',
        explanation: 'aceitar (sin prep.) → pasiva plural ("Aceitam-se cartões"); precisar DE (con prep.) → indeterminado singular ("precisa-se de empregados").'
      },
      {
        id: 'i6_21', moduleId: 6, type: 'transform', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Reescribe en negativa (recuerda que "não" deshace la mesóclise y obliga a próclise):',
        source: 'Dar-lhe-emos uma resposta amanhã.',
        instruction: 'Pasa a frase negativa con "Não":',
        answers: ['Não lhe daremos uma resposta amanhã.', 'Não lhe daremos uma resposta amanhã'],
        hint: 'Não + lhe + daremos...',
        speak: 'Não lhe daremos uma resposta amanhã.',
        explanation: 'Con "Não" delante, la mesóclise desaparece y pasa a próclise: "Não lhe daremos".'
      },
      {
        id: 'i6_22', moduleId: 6, type: 'mcq', skillTag: 'clitico_enclise_s_n', errorId: 'int_locucao_pronomes', difficulty: 3,
        prompt: 'Forma correta de "nós + vimos + a" e "eles + propõem + os":',
        options: ['vimo-la / propõem-nos', 'vimos-a / propõem-os', 'vimo-na / propõem-los', 'vimos-la / propõem-nos'],
        answer: 0,
        speak: 'Vimo-la ontem. Eles propõem-nos hoje.',
        explanation: 'vimos (acaba en -s) + a = vimo-la; propõem (acaba en nasal -m) + os = propõem-nos.'
      },
      {
        id: 'i6_23', moduleId: 6, type: 'error_hunt', skillTag: 'se_valores', errorId: 'int_se_valores', difficulty: 2,
        prompt: 'Detecta el error de concordancia:',
        segments: ['Durante a auditoria,', 'verificou-se várias falhas', 'no sistema de faturação', 'da filial norte.'],
        errorIndex: 1,
        correction: 'verificaram-se várias falhas',
        speak: 'Durante a auditoria, verificaram-se várias falhas no sistema de faturação da filial norte.',
        explanation: '"Verificar" es transitivo directo (sin preposición) → pasiva sintética plural: "verificaram-se várias falhas".'
      },
      {
        id: 'i6_24', moduleId: 6, type: 'fill', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Completa con mesóclise de "trazer + nos + á" (Futuro, 3.ª sing.):',
        sentence: 'Este investimento ___ (trazer + nos + á) benefícios duradouros.',
        answers: ['trar-nos-á', 'vai trazer-nos'],
        hint: 'trazer → trar- + nos + á',
        speak: 'Este investimento trar-nos-á benefícios duradouros.',
        explanation: 'trar-nos-á (raíz irregular de "trazer" en futuro).'
      },
      {
        id: 'i6_25', moduleId: 6, type: 'mcq', skillTag: 'proclise_preposicao_em', errorId: 'int_locucao_pronomes', difficulty: 3,
        prompt: 'Com "em + gerúndio" (ex.: "Em ___ tratando de saúde, todo o cuidado é pouco"), qual é a colocação obrigatória?',
        options: ['Ênclise ("Em tratando-se")', 'Próclise ("Em se tratando")', 'Mesóclise', 'Nenhuma'],
        answer: 1,
        speak: 'Em se tratando de saúde, todo o cuidado é pouco.',
        explanation: 'Regla clásica de norma culta: "em + pronome + gerúndio" exige PRÓCLISE ("Em se tratando de...").'
      },
      {
        id: 'i6_26', moduleId: 6, type: 'order', skillTag: 'mesoclise', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Ordena esta frase de acta institucional:',
        tokens: ['Proceder-se-á', 'à votação', 'assim que', 'todos os membros', 'estiverem presentes.'],
        speak: 'Proceder-se-á à votação assim que todos os membros estiverem presentes.',
        explanation: 'Combina mesóclise impersonal ("Proceder-se-á" — de "proceder a"), crase ("à votação") y Futuro do Conjuntivo ("estiverem").'
      },
      {
        id: 'i6_27', moduleId: 6, type: 'mcq', skillTag: 'locucao_gerundio', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Como o projeto ainda estava em curso, os técnicos ___ todos os dias.',
        options: ['foram-no aperfeiçoando / foram aperfeiçoando-o', 'foram aperfeiçoando-no', 'aperfeiçoaram-no foram', 'foram-o aperfeiçoando'],
        answer: 0,
        speak: 'Os técnicos foram-no aperfeiçoando todos os dias.',
        explanation: 'En "foram + o", la -m nasal exige "-no" ("foram-no aperfeiçoando"); unido al gerundio acabado en vocal es "-o" ("aperfeiçoando-o").'
      },
      {
        id: 'i6_28', moduleId: 6, type: 'match', skillTag: 'mesoclise_formas', errorId: 'int_mesoclise_formal', difficulty: 3,
        prompt: 'Empareja cada combinación formal con su mesóclise correcta:',
        pairs: [
          ['fazer + a + emos', 'fá-la-emos'],
          ['dizer + te + ei', 'dir-te-ei'],
          ['realizar + se + ia', 'realizar-se-ia'],
          ['pôr + o + ei', 'pô-lo-ei']
        ],
        explanation: 'Fíjate en las reducciones fonéticas: fá-la-emos, pô-lo-ei (cae la -r y se acentúa).'
      },
      {
        id: 'i6_29', moduleId: 6, type: 'error_hunt', skillTag: 'locucao_participio', errorId: 'int_locucao_pronomes', difficulty: 2,
        prompt: 'Localiza el error en la colocación pronominal:',
        segments: ['A colega', 'tinha emprestado-me', 'o manual de gramática', 'antes das férias.'],
        errorIndex: 1,
        correction: 'tinha-me emprestado',
        speak: 'A colega tinha-me emprestado o manual de gramática antes das férias.',
        explanation: 'Jamás clítico enclítico tras participio: "tinha-me emprestado".'
      },
      {
        id: 'i6_30', moduleId: 6, type: 'mcq', skillTag: 'se_valores', errorId: 'int_se_valores', difficulty: 2,
        prompt: 'Na frase "Obedece-se às leis", porque está o verbo no singular apesar de "leis" estar no plural?',
        options: [
          'Porque "obedecer a" é transitivo indireto, logo "se" é índice de indeterminação do sujeito.',
          'Porque é um erro de concordância.',
          'Porque "leis" é uma palavra invariável.',
          'Porque está na voz passiva sintética.'
        ],
        answer: 0,
        explanation: 'Con verbos transitivos indirectos (obedecer a, assistir a, precisar de, confiar em), el "se" indetermina al sujeto y obliga al verbo a permanecer en 3.ª singular.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 7+: PRONOMES RELATIVOS AVANÇADOS (CUJO, ONDE/AONDE, PREPOSIÇÃO + QUE)
  // =========================================================================
  {
    id: 7,
    code: 'M7+',
    title: 'Pronomes Relativos Avançados',
    subtitle: 'cujo/cuja, onde vs aonde vs em que, preposição + que/quem/o qual',
    estMinutes: 50,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Construir oraciones relativas precisas sin "queísmo" ni mal uso de "onde" y "cujo" es una de las marcas más claras de un texto B1+/B2 de alta calidad.',
      blocks: [
        {
          heading: '1. CUJO / CUJA / CUJOS / CUJAS (Posesión)',
          points: [
            'Indica relación de posesión entre dos sustantivos y CONCUERDA en género y número con el sustantivo QUE VIENE DESPUÉS: "O autor cuja obra li", "A empresa cujos funcionários protestaram".',
            'REGLA ABSOLUTA: ¡NUNCA lleva artículo después (*cujo o ❌, *cuja a ❌)!',
            'Si el verbo de la relativa rige una preposición, esta va ANTES de "cujo": "O bairro em cujas ruas cresci", "O colega de cujas ideias discordo", "A instituição a cujo apoio recorremos".'
          ]
        },
        {
          heading: '2. ONDE vs AONDE vs EM QUE / NO QUAL',
          points: [
            'ONDE: SOLO para lugares físicos concretos con verbos estáticos ("A cidade onde nasci", "O café onde nos encontrámos").',
            'AONDE: para lugares con verbos de movimiento/destino que rigen "a" ("O destino aonde vamos", "Não sei aonde ele quer chegar").',
            'EM QUE / NO QUAL / NA QUAL: obligatorio para TIEMPO, SITUACIONES, REUNIONES, LIBROS, PELÍCULAS, PROCESOS ("O ano em que nos conhecemos", "A reunião em que debatemos o plano", "O artigo no qual li essa estatística" — ¡NUNCA uses *"onde"* para tiempo o situaciones!).'
          ]
        },
        {
          heading: '3. Regencia verbal dentro de la relativa (evitar el "queísmo")',
          points: [
            'Mira qué preposición pide el verbo subordinado y colócala ANTES de "que / quem / o qual":',
            '• gostar DE → "O livro de que gostei" / "do qual gostei".',
            '• assistir A → "O concerto a que assisti" / "ao qual assisti".',
            '• confiar EM → "A amiga em quem confio" / "na qual confio".',
            '• simpatizar COM → "Os colegas com quem trabalho" / "com os quais trabalho".'
          ]
        }
      ],
      pitfall: 'Tres errores ultra comunes incluso en niveles avanzados: 1) *"A casa cuja a porta..."* (sobra "a"); 2) *"Numa época onde..."* (usa "em que"); 3) *"O filme que assistimos"* (falta "a": "a que assistimos").'
    },
    exercises: [
      {
        id: 'i7_01', moduleId: 7, type: 'mcq', skillTag: 'cujo', errorId: 'int_cujo_artigo', difficulty: 2,
        prompt: 'A investigadora, ___ descobertas revolucionaram a medicina, dará uma palestra em Coimbra.',
        options: ['cujas as', 'que as suas', 'cujas', 'das quais as'],
        answer: 2,
        speak: 'A investigadora, cujas descobertas revolucionaram a medicina, dará uma palestra em Coimbra.',
        explanation: '"Cujas" concuerda con "descobertas" (fem. pl.) y nunca admite artículo detrás.'
      },
      {
        id: 'i7_02', moduleId: 7, type: 'mcq', skillTag: 'onde_vs_em_que', errorId: 'int_onde_aonde', difficulty: 2,
        prompt: 'Vivemos numa época ___ a informação circula instantaneamente, mas é difícil saber ___ este ritmo nos levará.',
        options: ['onde / onde', 'em que / aonde', 'aonde / em que', 'onde / aonde'],
        answer: 1,
        speak: 'Vivemos numa época em que a informação circula instantaneamente, mas é difícil saber aonde este ritmo nos levará.',
        explanation: '"Época" es tiempo (no lugar físico) → "em que". "Levar A algum lugar" (destino) → "aonde".'
      },
      {
        id: 'i7_03', moduleId: 7, type: 'fill', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Completa con la preposición regida antes del relativo (gostar / confiar):',
        sentence: 'O romance ___ que te falei é do mesmo autor ___ quem tanto confio.',
        answers: ['de / em', 'de, em', 'de em'],
        hint: 'falar DE | confiar EM',
        speak: 'O romance de que te falei é do mesmo autor em quem tanto confio.',
        explanation: 'falar de → "de que te falei"; confiar em → "em quem confio".'
      },
      {
        id: 'i7_04', moduleId: 7, type: 'error_hunt', skillTag: 'cujo', errorId: 'int_cujo_artigo', difficulty: 2,
        prompt: 'Detecta el error típico con el relativo "cujo":',
        segments: ['Visitámos uma quinta', 'no Douro', 'cujo o vinho', 'ganhou vários prémios internacionais.'],
        errorIndex: 2,
        correction: 'cujo vinho',
        speak: 'Visitámos uma quinta no Douro cujo vinho ganhou vários prémios internacionais.',
        explanation: 'JAMÁS se pone artículo definido después de "cujo/cuja/cujos/cujas": es "cujo vinho".'
      },
      {
        id: 'i7_05', moduleId: 7, type: 'mcq', skillTag: 'cujo_preposicao', errorId: 'int_cujo_artigo', difficulty: 3,
        prompt: 'Esta é a arquiteta ___ projetos nos inspirámos para renovar o bairro.',
        options: ['em cujos', 'cujos nos', 'nos cujos', 'em cujos os'],
        answer: 0,
        speak: 'Esta é a arquiteta em cujos projetos nos inspirámos para renovar o bairro.',
        explanation: '"Inspirar-se EM" coloca "em" delante de "cujos" (sin contraer nunca y sin artículo detrás): "em cujos projetos".'
      },
      {
        id: 'i7_06', moduleId: 7, type: 'error_hunt', skillTag: 'onde_vs_em_que', errorId: 'int_onde_aonde', difficulty: 2,
        prompt: 'Identifica el uso impropio de "onde" en texto formal:',
        segments: ['Participámos numa reunião', 'muito produtiva,', 'onde foram definidas', 'as metas do próximo trimestre.'],
        errorIndex: 2,
        correction: 'em que foram definidas (ou: na qual foram definidas)',
        speak: 'Participámos numa reunião muito produtiva, na qual foram definidas as metas do próximo trimestre.',
        explanation: 'Una "reunião" es un evento, no un lugar físico: en norma culta usa "em que" o "na qual", nunca "onde".'
      },
      {
        id: 'i7_07', moduleId: 7, type: 'fill', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 3,
        prompt: 'Completa usando "o qual / a qual / os quais" contraído con la preposición regida (lutar por / assistir a):',
        sentence: 'Os ideais ___ lutamos e a peça ___ assistimos ontem emocionaram o público.',
        answers: ['pelos quais / à qual', 'pelos quais, à qual'],
        hint: 'por + os quais | a + a qual (con crase!)',
        speak: 'Os ideais pelos quais lutamos e a peça à qual assistimos ontem emocionaram o público.',
        explanation: 'lutar por → pelos quais; assistir a → à qual.'
      },
      {
        id: 'i7_08', moduleId: 7, type: 'match', skillTag: 'relativos_uso', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Une cada antecedente y verbo con el relativo más adecuado:',
        pairs: [
          ['A aldeia ___ nasci (lugar estático)', 'onde'],
          ['A praia ___ vamos amanhã (destino)', 'aonde'],
          ['O processo ___ participei (evento)', 'em que / no qual'],
          ['O escritor ___ livros leio (posesión)', 'cujos']
        ],
        explanation: 'Estos cuatro relativos estructuran con claridad cualquier redacción B1+/B2.'
      },
      {
        id: 'i7_09', moduleId: 7, type: 'mcq', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'As ferramentas ___ precisamos para concluir a reparação ainda não chegaram.',
        options: ['que', 'de que', 'em que', 'a que'],
        answer: 1,
        speak: 'As ferramentas de que precisamos para concluir a reparação ainda não chegaram.',
        explanation: 'Como "precisar" rige "de" ("precisamos de ferramentas"), la relativa formal es "As ferramentas de que precisamos" (o "das quais precisamos").'
      },
      {
        id: 'i7_10', moduleId: 7, type: 'transform', skillTag: 'cujo', errorId: 'int_cujo_artigo', difficulty: 2,
        prompt: 'Une estas dos frases en una sola usando "cuja":',
        source: 'Conheci uma pintora. A exposição dela abre amanhã.',
        instruction: 'Reescribe como una única oración con "cuja":',
        answers: ['Conheci uma pintora cuja exposição abre amanhã.', 'Conheci uma pintora cuja exposição abre amanhã'],
        hint: 'Sin artículo después de "cuja" y sin "dela"',
        speak: 'Conheci uma pintora cuja exposição abre amanhã.',
        explanation: 'Sustituye "A ... dela" por "cuja" concordando con "exposição".'
      },
      {
        id: 'i7_11', moduleId: 7, type: 'mcq', skillTag: 'relativo_quem', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Regra do pronome relativo "quem": qual frase está CORRETA?',
        options: [
          'A empresa com quem assinámos contrato é espanhola.',
          'O colega a quem emprestei o dicionário já o devolveu.',
          'O livro de quem gostei esgotou na livraria.',
          'O professor quem me ensinou aposentou-se.'
        ],
        answer: 1,
        speak: 'O colega a quem emprestei o dicionário já o devolveu.',
        explanation: 'Como relativo con antecedente, "quem" SOLO se refiere a PERSONAS y va SIEMPRE precedido de preposición ("a quem", "com quem", "em quem", "de quem"). Sin preposición se usa "que" ("O professor que me ensinou").'
      },
      {
        id: 'i7_12', moduleId: 7, type: 'error_hunt', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Detecta el "queísmo" (preposición omitida antes del relativo):',
        segments: ['O departamento', 'que ele pertence', 'foi premiado', 'pela sua inovação tecnológica.'],
        errorIndex: 1,
        correction: 'a que ele pertence (ou: ao qual ele pertence)',
        speak: 'O departamento a que ele pertence foi premiado pela sua inovação tecnológica.',
        explanation: '"Pertencer" exige la preposición "a" ("pertence ao departamento") → "O departamento a que ele pertence".'
      },
      {
        id: 'i7_13', moduleId: 7, type: 'order', skillTag: 'cujo_preposicao', errorId: 'int_cujo_artigo', difficulty: 3,
        prompt: 'Ordena esta oración culta con "de cujo":',
        tokens: ['Este é', 'o documento', 'de cujo conteúdo', 'depende', 'a aprovação final.'],
        speak: 'Este é o documento de cujo conteúdo depende a aprovação final.',
        explanation: '"Depender DE" proyecta "de" delante de "cujo conteúdo".'
      },
      {
        id: 'i7_14', moduleId: 7, type: 'mcq', skillTag: 'onde_donde', errorId: 'int_onde_aonde', difficulty: 2,
        prompt: 'A região ___ provêm estes vinhos fica no norte de Portugal.',
        options: ['aonde', 'donde / de onde', 'em onde', 'onde a'],
        answer: 1,
        speak: 'A região de onde provêm estes vinhos fica no norte de Portugal.',
        explanation: '"Provir DE" (origen/procedencia) pide "de onde" o su contracción "donde".'
      },
      {
        id: 'i7_15', moduleId: 7, type: 'fill', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Completa con la preposición regida antes de "que" (simpatizar / aludir):',
        sentence: 'As colegas ___ que simpatizei e o episódio ___ que aludiste são inesquecíveis.',
        answers: ['com / a', 'com, a', 'com a'],
        hint: 'simpatizar COM | aludir A',
        speak: 'As colegas com que simpatizei e o episódio a que aludiste são inesquecíveis.',
        explanation: 'simpatizar COM ("com quem / com que"); aludir A ("a que / ao qual").'
      },
      {
        id: 'i7_16', moduleId: 7, type: 'mcq', skillTag: 'cujo_preposicao', errorId: 'int_cujo_artigo', difficulty: 3,
        prompt: 'A lei ___ cumprimento todos estamos obrigados entra em vigor amanhã.',
        options: ['cujo', 'a cujo', 'ao cujo', 'para cujo o'],
        answer: 1,
        speak: 'A lei a cujo cumprimento todos estamos obrigados entra em vigor amanhã.',
        explanation: '"Estar obrigado A" coloca "a" delante de "cujo" (SIN contraer en *"ao cujo"* porque "cujo" nunca admite artículo!).'
      },
      {
        id: 'i7_17', moduleId: 7, type: 'mcq', skillTag: 'relativo_o_qual_ambiguo', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Para evitar ambiguidade em "A irmã do diretor, ___ vive em Braga, chegou ontem", qual relativo deixa claro que se refere à irmã?',
        options: ['que', 'a qual', 'o qual', 'quem'],
        answer: 1,
        speak: 'A irmã do diretor, a qual vive em Braga, chegou ontem.',
        explanation: 'Como "o qual / a qual" marca género y número, deshace ambigüedades: "a qual" remite inequívocamente a "a irmã".'
      },
      {
        id: 'i7_18', moduleId: 7, type: 'error_hunt', skillTag: 'onde_vs_em_que', errorId: 'int_onde_aonde', difficulty: 2,
        prompt: 'Detecta la confusión entre "onde" y "aonde":',
        segments: ['O museu aonde', 'ficam expostos', 'os azulejos do século XVII', 'encerra às segundas-feiras.'],
        errorIndex: 0,
        correction: 'O museu onde',
        speak: 'O museu onde ficam expostos os azulejos do século dezassete encerra às segundas-feiras.',
        explanation: '"Ficar exposto" es estático (sin movimiento hacia un destino) → "onde" (no "aonde").'
      },
      {
        id: 'i7_19', moduleId: 7, type: 'transform', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Corrige esta relativa coloquial aplicando la regencia correcta de "assistir":',
        source: 'O concerto que assistimos no sábado foi memorável.',
        instruction: 'Coloca la preposición regida antes de "que" (o usa "ao qual"):',
        answers: ['O concerto a que assistimos no sábado foi memorável.', 'O concerto ao qual assistimos no sábado foi memorável.', 'O concerto a que assistimos no sábado foi memorável'],
        hint: 'assistir A → a que / ao qual',
        speak: 'O concerto a que assistimos no sábado foi memorável.',
        explanation: 'assistir A + concerto → "O concerto a que assistimos".'
      },
      {
        id: 'i7_20', moduleId: 7, type: 'fill', skillTag: 'cujo', errorId: 'int_cujo_artigo', difficulty: 2,
        prompt: 'Completa con la forma concordada de "cujo" (con preposición si el verbo la pide):',
        sentence: 'A cidade ___ habitantes nos acolheram e o hotel ___ (em) varanda jantámos ficam no Minho.',
        answers: ['cujos / em cuja', 'cujos, em cuja'],
        hint: 'habitantes (m. pl.) | jantar EM + varanda (f. sing.)',
        speak: 'A cidade cujos habitantes nos acolheram e o hotel em cuja varanda jantámos ficam no Minho.',
        explanation: 'cujos habitantes; em cuja varanda.'
      },
      {
        id: 'i7_21', moduleId: 7, type: 'mcq', skillTag: 'relativo_quanto', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Ele ofereceu tudo ___ tinha para ajudar a reconstruir a escola da aldeia.',
        options: ['o qual', 'quanto', 'cujo', 'onde'],
        answer: 1,
        speak: 'Ele ofereceu tudo quanto tinha para ajudar a reconstruir a escola da aldeia.',
        explanation: '"Tudo quanto / Todos quantos / Tanto quanto" es un relativo culto muy frecuente en textos B1+/B2.'
      },
      {
        id: 'i7_22', moduleId: 7, type: 'mcq', skillTag: 'relativo_explicativa', errorId: 'int_relativo_preposicao', difficulty: 3,
        prompt: 'Que diferença de sentido existe entre "Os alunos que estudaram passaram" e "Os alunos, que estudaram, passaram"?',
        options: [
          'A 1.ª (restritiva, sem vírgulas) indica que só os que estudaram passaram; a 2.ª (explicativa, com vírgulas) indica que TODOS os alunos estudaram e passaram.',
          'Significam exatamente o mesmo.',
          'A 2.ª está gramaticalmente incorreta.',
          'A 1.ª refere-se ao futuro.'
        ],
        answer: 0,
        explanation: 'La puntuación en relativas (restrictivas sin comas vs explicativas entre comas) cambia por completo el significado lógico de la frase.'
      },
      {
        id: 'i7_23', moduleId: 7, type: 'error_hunt', skillTag: 'cujo', errorId: 'int_cujo_artigo', difficulty: 2,
        prompt: 'Localiza el uso coloquial que debes sustituir por "cujo/cuja" en un examen B1+:',
        segments: ['O candidato', 'que o seu currículo', 'mais impressionou o júri', 'foi convidado para a entrevista.'],
        errorIndex: 1,
        correction: 'cujo currículo',
        speak: 'O candidato cujo currículo mais impressionou o júri foi convidado para a entrevista.',
        explanation: '*"Que o seu"* es un error clásico en escritura formal; sustitúyelo siempre por "cujo/cuja" ("cujo currículo").'
      },
      {
        id: 'i7_24', moduleId: 7, type: 'fill', skillTag: 'onde_vs_em_que', errorId: 'int_onde_aonde', difficulty: 2,
        prompt: 'Completa con "onde", "aonde" o "em que":',
        sentence: 'Não conheço a vila ___ (destino) eles vão, nem o dia ___ (tiempo) regressam.',
        answers: ['aonde / em que', 'aonde, em que'],
        hint: 'ir A (destino) | día (tiempo)',
        speak: 'Não conheço a vila aonde eles vão, nem o dia em que regressam.',
        explanation: 'Destino con "ir" → "aonde"; tiempo → "em que".'
      },
      {
        id: 'i7_25', moduleId: 7, type: 'mcq', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 3,
        prompt: 'A política habitacional ___ muitos especialistas discordam será revista no Parlamento.',
        options: ['que', 'da qual / de que', 'à qual', 'pela qual'],
        answer: 1,
        speak: 'A política habitacional da qual muitos especialistas discordam será revista no Parlamento.',
        explanation: '"Discordar DE" exige "de que / da qual".'
      },
      {
        id: 'i7_26', moduleId: 7, type: 'order', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Ordena esta oración relativa formal:',
        tokens: ['As razões', 'pelas quais', 'tomámos esta medida', 'estão explicadas', 'no comunicado.'],
        speak: 'As razões pelas quais tomámos esta medida estão explicadas no comunicado.',
        explanation: '"As razões pelas quais" (= los motivos por los cuales) es un recurso estrella en textos argumentativos.'
      },
      {
        id: 'i7_27', moduleId: 7, type: 'mcq', skillTag: 'relativo_o_que', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'O trânsito ficou parado durante duas horas, ___ nos fez perder o início do espetáculo.',
        options: ['que', 'o que', 'cujo', 'onde'],
        answer: 1,
        speak: 'O trânsito ficou parado durante duas horas, o que nos fez perder o início do espetáculo.',
        explanation: 'Cuando el antecedente es TODA la oración anterior (un hecho completo), se usa ", o que" (= lo cual / lo que).'
      },
      {
        id: 'i7_28', moduleId: 7, type: 'match', skillTag: 'relativo_regencias', errorId: 'int_relativo_preposicao', difficulty: 3,
        prompt: 'Relaciona cada verbo con la forma relativa que le corresponde:',
        pairs: [
          ['obedecer (às regras)', 'as regras às quais obedecemos'],
          ['discordar (da ideia)', 'a ideia da qual discordamos'],
          ['passar (pelas dificuldades)', 'as dificuldades pelas quais passámos'],
          ['insistir (no ponto)', 'o ponto no qual insistimos']
        ],
        explanation: 'Cada verbo proyecta su preposición (a, de, por, em) directamente sobre "o qual / a qual".'
      },
      {
        id: 'i7_29', moduleId: 7, type: 'fill', skillTag: 'relativo_prep', errorId: 'int_relativo_preposicao', difficulty: 2,
        prompt: 'Completa con el relativo neutro que retoma toda la frase anterior ("o que"):',
        sentence: 'A escola reduziu as turmas para doze alunos, ___ melhorou muito o aproveitamento.',
        answers: ['o que'],
        hint: 'lo cual = ?',
        speak: 'A escola reduziu as turmas para doze alunos, o que melhorou muito o aproveitamento.',
        explanation: '", o que" resume toda la cláusula previa y da gran cohesión a tus ensayos.'
      },
      {
        id: 'i7_30', moduleId: 7, type: 'error_hunt', skillTag: 'onde_vs_em_que', errorId: 'int_onde_aonde', difficulty: 2,
        prompt: 'Encuentra el uso incorrecto de "onde":',
        segments: ['O contrato inclui', 'uma cláusula especial', 'onde o inquilino', 'pode renovar automaticamente por dois anos.'],
        errorIndex: 2,
        correction: 'segundo a qual o inquilino (ou: na qual o inquilino)',
        speak: 'O contrato inclui uma cláusula especial na qual o inquilino pode renovar automaticamente por dois anos.',
        explanation: 'Una cláusula legal no es un lugar físico: usa "na qual / em que / segundo a qual".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 8+: CONECTORES CULTOS, ARGUMENTAÇÃO E MATIZES DISCURSIVOS
  // =========================================================================
  {
    id: 8,
    code: 'M8+',
    title: 'Conectores Cultos e Matizes Discursivos',
    subtitle: 'conquanto, porquanto, não obstante, senão vs se não, quanto mais... mais',
    estMinutes: 50,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Aprende a interpretar y usar conectores de prensa, ensayos y cartas institucionales, distinguiendo matices que deciden la comprensión en el nivel B1+/B2.',
      blocks: [
        {
          heading: '1. Conectores cultos y qué modo verbal exigen',
          points: [
            'CONQUANTO / POSTO QUE (= embora, concesión) → exigen CONJUNTIVO ("Conquanto seja difícil, tentaremos").',
            'PORQUANTO (= porque / visto que, causa) → exigen INDICATIVO ("Apoiamos o plano, porquanto traz benefícios claros").',
            'NÃO OBSTANTE (= apesar de / contudo): con sustantivo/infinitivo equivale a "apesar de"; entre comas equivale a "contudo".',
            'A MENOS QUE / A NÃO SER QUE / SALVO SE (= a menos que, condición negativa): "a menos que + Conjuntivo"; "salvo se + Fut./Imp. Conjuntivo".'
          ]
        },
        {
          heading: '2. Trampas ortográficas y semánticas: SENÃO vs SE NÃO / ENTRETANTO',
          points: [
            'SE NÃO (separado = caso não): condición negativa ("Se não estudares, não passas").',
            'SENÃO (junto): 1) de lo contrario ("Apressa-te, senão perdes o voo"); 2) sino ("Não queria criticar, senão ajudar"); 3) defecto ("O único senão do hotel é o ruído").',
            'ENTRETANTO: en PT-PT suele significar "mientras tanto", y en prensa culta / PT-BR significa también "sin embargo" (= no entanto).'
          ]
        },
        {
          heading: '3. Correlativos argumentativos de alto nivel',
          points: [
            'QUANTO MAIS..., (TANTO) MAIS / MELHOR ("Quanto mais praticares, melhor falarás" — ¡nunca *"entre mais"*!).',
            'QUER... QUER / SEJA... SEJA (alternancia indiferente: "Quer chova, quer faça sol").',
            'ORA... ORA (alternancia temporal: "Ora trabalha em Lisboa, ora em Madrid").',
            'EM CONTRAPARTIDA (= en cambio / como contrapartida), NEM SEQUER (= ni siquiera), HAJA VISTA (= en vista de).'
          ]
        }
      ],
      pitfall: 'No confundas "conquanto" (= aunque + Conj.) con "porquanto" (= porque + Ind.), ni escribas *"entre mais"* (calco español) en vez de "quanto mais"!'
    },
    exercises: [
      {
        id: 'i8_01', moduleId: 8, type: 'mcq', skillTag: 'senao_se_nao', errorId: 'int_entretanto_falso', difficulty: 2,
        prompt: '___ apresentares o documento hoje, a inscrição será anulada; entrega-o já, ___ perdes a vaga!',
        options: ['Senão / se não', 'Se não / senão', 'Se não / se não', 'Senão / senão'],
        answer: 1,
        speak: 'Se não apresentares o documento hoje, a inscrição será anulada; entrega-o já, senão perdes a vaga!',
        explanation: '1.º hueco = "caso não" (condición) → "Se não". 2.º hueco = "do contrário" → "senão".'
      },
      {
        id: 'i8_02', moduleId: 8, type: 'mcq', skillTag: 'conquanto_porquanto', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: '___ a proposta apresente alguns riscos, merece ser debatida, ___ responde a um problema real.',
        options: ['Porquanto / conquanto', 'Conquanto / porquanto', 'Conquanto / embora', 'Portanto / porquanto'],
        answer: 1,
        speak: 'Conquanto a proposta apresente alguns riscos, merece ser debatida, porquanto responde a um problema real.',
        explanation: '"Conquanto" = aunque (+ Conjuntivo "apresente"). "Porquanto" = porque/puesto que (+ Indicativo "responde").'
      },
      {
        id: 'i8_03', moduleId: 8, type: 'error_hunt', skillTag: 'correlativos', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'Detecta el calco del español en esta frase correlativa:',
        segments: ['Com a prática diária,', 'entre mais ouves', 'podcasts em português,', 'mais depressa compreendes o sotaque.'],
        errorIndex: 1,
        correction: 'quanto mais ouves',
        speak: 'Com a prática diária, quanto mais ouves podcasts em português, mais depressa compreendes o sotaque.',
        explanation: 'En portugués "mientras más / cuanto más" es SIEMPRE "quanto mais..." (nunca *"entre mais"*).'
      },
      {
        id: 'i8_04', moduleId: 8, type: 'fill', skillTag: 'senao_se_nao', errorId: 'int_entretanto_falso', difficulty: 2,
        prompt: 'Completa con "senão" o "se não":',
        sentence: 'A casa é espaçosa e luminosa; o único ___ é ficar longe do metro. ___ te importares de caminhar, é perfeita.',
        answers: ['senão / Se não', 'senão, Se não', 'senão / se não'],
        hint: '1.º = defecto/inconveniente (sustantivo) | 2.º = caso não',
        speak: 'A casa é espaçosa e luminosa; o único senão é ficar longe do metro. Se não te importares de caminhar, é perfeita.',
        explanation: '"O único senão" = el único pero/inconveniente; "Se não te importares" = si no te importa.'
      },
      {
        id: 'i8_05', moduleId: 8, type: 'mcq', skillTag: 'nao_obstante', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'Em "Não obstante as dificuldades orçamentais, o hospital manteve todos os serviços", "Não obstante" pode ser substituído por:',
        options: ['Por causa das', 'Apesar das', 'Portanto as', 'Visto que as'],
        answer: 1,
        speak: 'Não obstante as dificuldades orçamentais, o hospital manteve todos os serviços.',
        explanation: '"Não obstante" ante sustantivo equivale a "apesar de".'
      },
      {
        id: 'i8_06', moduleId: 8, type: 'match', skillTag: 'conectores_cultos', errorId: 'int_conectores_cultos_modo', difficulty: 2,
        prompt: 'Empareja cada conector culto con su equivalente más transparente:',
        pairs: [
          ['conquanto', 'embora (+ Conjuntivo)'],
          ['porquanto', 'porque / visto que (+ Indicativo)'],
          ['em contrapartida', 'por outro lado / em compensação'],
          ['a menos que', 'salvo se / exceto se (+ Conjuntivo)']
        ],
        explanation: 'Estos conectores aparecen con mucha frecuencia en textos de examen B1+ y B2.'
      },
      {
        id: 'i8_07', moduleId: 8, type: 'mcq', skillTag: 'condicao_negativa', errorId: 'int_conectores_cultos_modo', difficulty: 2,
        prompt: 'O concerto realiza-se ao ar livre no sábado, ___ haja alerta de tempestade.',
        options: ['a menos que', 'porque', 'portanto', 'haja vista'],
        answer: 0,
        speak: 'O concerto realiza-se ao ar livre no sábado, a menos que haja alerta de tempestade.',
        explanation: '"A menos que" (= a no ser que) introduce una condición excluyente y exige Conjuntivo ("haja").'
      },
      {
        id: 'i8_08', moduleId: 8, type: 'fill', skillTag: 'correlativos', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'Completa con el correlativo disyuntivo "quer ... quer" (o "seja ... seja"):',
        sentence: '___ escolha o exame em Lisboa, ___ prefira fazê-lo no Porto, o certificado tem o mesmo valor.',
        answers: ['Quer / quer', 'Quer, quer', 'Quer quer'],
        hint: 'misma palabra repetida (con verbo en Conjuntivo)',
        speak: 'Quer escolha o exame em Lisboa, quer prefira fazê-lo no Porto, o certificado tem o mesmo valor.',
        explanation: '"Quer... quer..." + Presente do Conjuntivo es una correlación disyuntiva muy elegante.'
      },
      {
        id: 'i8_09', moduleId: 8, type: 'mcq', skillTag: 'nem_sequer', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'O candidato chegou atrasado e ___ pediu desculpa ao júri.',
        options: ['tampouco que', 'nem sequer', 'tão pouco', 'senão'],
        answer: 1,
        speak: 'O candidato chegou atrasado e nem sequer pediu desculpa ao júri.',
        explanation: '"Nem sequer" = ni siquiera (expresión enfática indispensable en B1+).'
      },
      {
        id: 'i8_10', moduleId: 8, type: 'error_hunt', skillTag: 'conquanto_porquanto', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'Detecta el error de modo verbal tras el conector concesivo culto:',
        segments: ['Conquanto o relatório', 'apresentou dados positivos,', 'a administração pediu', 'uma revisão mais aprofundada.'],
        errorIndex: 1,
        correction: 'tenha apresentado dados positivos (ou: apresentasse)',
        speak: 'Conquanto o relatório tenha apresentado dados positivos, a administração pediu uma revisão mais aprofundada.',
        explanation: '"Conquanto" (= embora) rige SIEMPRE Conjuntivo ("tenha apresentado / apresentasse"), nunca Indicativo ("apresentou").'
      },
      {
        id: 'i8_11', moduleId: 8, type: 'order', skillTag: 'correlativos', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'Ordena esta frase con "em contrapartida":',
        tokens: ['O emprego exige', 'muitas viagens;', 'em contrapartida,', 'oferece', 'um salário excelente.'],
        speak: 'O emprego exige muitas viagens; em contrapartida, oferece um salário excelente.',
        explanation: '"Em contrapartida" (= por el contrario / a cambio) compensa un aspecto negativo con uno positivo.'
      },
      {
        id: 'i8_12', moduleId: 8, type: 'mcq', skillTag: 'haja_vista', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'A direção decidiu reforçar a equipa, ___ o aumento repentino de encomendas.',
        options: ['haja vista', 'embora', 'senão', 'ora'],
        answer: 0,
        speak: 'A direção decidiu reforçar a equipa, haja vista o aumento repentino de encomendas.',
        explanation: '"Haja vista" (= en vista de / considerando) es una locución causal culta muy usada en informes y ensayos.'
      },
      {
        id: 'i8_13', moduleId: 8, type: 'mcq', skillTag: 'ora_ora', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'O clima nesta ilha é muito imprevisível: ___ faz um sol radiante, ___ cai uma chuva intensa.',
        options: ['quer / quer', 'ora / ora', 'senão / senão', 'quanto / tanto'],
        answer: 1,
        speak: 'O clima nesta ilha é muito imprevisível: ora faz um sol radiante, ora cai uma chuva intensa.',
        explanation: '"Ora... ora..." expresa alternancia en el tiempo (= unas veces... otras veces...).'
      },
      {
        id: 'i8_14', moduleId: 8, type: 'fill', skillTag: 'condicao_negativa', errorId: 'int_conectores_cultos_modo', difficulty: 2,
        prompt: 'Completa con "caso contrário" (sinónimo formal de "senão"):',
        sentence: 'É essencial poupar água este verão; ___, haverá restrições no outono.',
        answers: ['caso contrário', 'senão'],
        hint: 'dos palabras ("en caso contrario")',
        speak: 'É essencial poupar água este verão; caso contrário, haverá restrições no outono.',
        explanation: '"Caso contrário" estructura consecuencias negativas en textos formales y periodísticos.'
      },
      {
        id: 'i8_15', moduleId: 8, type: 'mcq', skillTag: 'posto_que', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'Na gramática normativa tradicional, "posto que" tem valor CONCESSIVO (= embora). Qual frase segue esse uso culto?',
        options: [
          'Posto que estivesse doente, compareceu à cerimónia.',
          'Posto que é domingo, o banco está fechado.',
          'Posto que choverá amanhã, vamos à praia.',
          'Posto que para estudar mais.'
        ],
        answer: 0,
        speak: 'Posto que estivesse doente, compareceu à cerimónia.',
        explanation: '¡Falso amigo con el español! En español "puesto que" es causal, pero en portugués culto "posto que" es CONCESIVO (= embora + Conjuntivo). Para causa en portugués usa "visto que / já que / uma vez que".'
      },
      {
        id: 'i8_16', moduleId: 8, type: 'transform', skillTag: 'senao_se_nao', errorId: 'int_entretanto_falso', difficulty: 2,
        prompt: 'Reescribe sustituyendo "Se não reservares hoje" usando "senão" en medio de la frase:',
        source: 'Se não reservares hoje, ficarás sem bilhete.',
        instruction: 'Empieza por "Reserva hoje, ..."',
        answers: ['Reserva hoje, senão ficarás sem bilhete.', 'Reserva hoje, senão ficarás sem bilhete', 'Reserva hoje, senão ficas sem bilhete.'],
        hint: 'senão (junto) = de lo contrario',
        speak: 'Reserva hoje, senão ficarás sem bilhete.',
        explanation: '"Reserva hoje, senão ficarás sem bilhete."'
      },
      {
        id: 'i8_17', moduleId: 8, type: 'mcq', skillTag: 'entretanto_uso', errorId: 'int_entretanto_falso', difficulty: 2,
        prompt: 'Na frase brasileira/jornalística "Os custos aumentaram; entretanto, o preço final manteve-se igual", "entretanto" significa:',
        options: ['Portanto', 'No entanto / contudo', 'Porque', 'Antes disso'],
        answer: 1,
        speak: 'Os custos aumentaram; entretanto, o preço final manteve-se igual.',
        explanation: 'Aquí "entretanto" equivale a "no entanto / contudo" (adversativo). En PT-PT también significa "mientras tanto" ("Fui à loja; entretanto, a Ana preparou o jantar").'
      },
      {
        id: 'i8_18', moduleId: 8, type: 'error_hunt', skillTag: 'senao_se_nao', errorId: 'int_entretanto_falso', difficulty: 2,
        prompt: 'Detecta la confusión entre "senão" y "se não":',
        segments: ['A reunião começa às dez;', 'senão conseguires', 'chegar a horas,', 'envia uma mensagem à equipa.'],
        errorIndex: 1,
        correction: 'se não conseguires',
        speak: 'A reunião começa às dez; se não conseguires chegar a horas, envia uma mensagem à equipa.',
        explanation: 'Como equivale a "caso não conseguires" (condición negativa), debe ir SEPARADO: "se não conseguires".'
      },
      {
        id: 'i8_19', moduleId: 8, type: 'mcq', skillTag: 'da_mesma_forma', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'Não só o transporte ferroviário precisa de investimento, ___ a rede rodoviária secundária.',
        options: ['como também', 'porém também', 'senão também', 'conquanto'],
        answer: 0,
        speak: 'Não só o transporte ferroviário precisa de investimento, como também a rede rodoviária secundária.',
        explanation: 'Par correlativo culto: "não só..., como também..." (o "mas também").'
      },
      {
        id: 'i8_20', moduleId: 8, type: 'fill', skillTag: 'correlativos', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'Completa la correlación proporcional ("Quanto mais... menos"):',
        sentence: '___ tempo perdemos em tarefas secundárias, ___ energia nos resta para o essencial.',
        answers: ['Quanto mais / menos', 'Quanto mais, menos'],
        hint: 'proporción inversa',
        speak: 'Quanto mais tempo perdemos em tarefas secundárias, menos energia nos resta para o essencial.',
        explanation: 'Correlación proporcional inversa: "Quanto mais..., menos...".'
      },
      {
        id: 'i8_21', moduleId: 8, type: 'mcq', skillTag: 'malgrado', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'Num editorial lê-se: "Malgrado os esforços diplomáticos, o impasse continuou." Qual é o sinónimo exato de "Malgrado"?',
        options: ['Graças aos', 'Apesar dos', 'Devido aos', 'Segundo os'],
        answer: 1,
        speak: 'Malgrado os esforços diplomáticos, o impasse continuou.',
        explanation: '"Malgrado" (= a pesar de) es un conector concesivo frecuente en prensa y ensayos cultos.'
      },
      {
        id: 'i8_22', moduleId: 8, type: 'match', skillTag: 'conectores_matiz', errorId: 'int_entretanto_falso', difficulty: 2,
        prompt: 'Une cada expresión con su función en un texto argumentativo:',
        pairs: [
          ['em suma / em síntese', 'Resumir y concluir'],
          ['isto é / por outras palavras', 'Aclarar o reformular'],
          ['salvo se / a menos que', 'Introducir una excepción'],
          ['pelo contrário / ao invés', 'Introducir un contraste total']
        ],
        explanation: 'Cuatro grupos esenciales para lograr nota máxima en Cohesión Textual.'
      },
      {
        id: 'i8_23', moduleId: 8, type: 'mcq', skillTag: 'ao_inves_em_vez', errorId: 'int_correlativos_avancados', difficulty: 3,
        prompt: 'Distinção fina: "ao invés de" (oposição exata: subir/descer) vs "em vez de" (substituição simples). Qual frase usa "ao invés de" com rigor máximo?',
        options: [
          'Ao invés de diminuir, o consumo elétrico aumentou 12%.',
          'Ao invés de café, bebi chá verde.',
          'Em vez de subir, desceu (incorreto).',
          'Ao invés que chovesse, nevou.'
        ],
        answer: 0,
        speak: 'Ao invés de diminuir, o consumo elétrico aumentou doze por cento.',
        explanation: '"Ao invés de" indica contrariedad exacta (diminuir ↔ aumentar). Para sustitución simple (café ↔ chá) usa "em vez de".'
      },
      {
        id: 'i8_24', moduleId: 8, type: 'error_hunt', skillTag: 'posto_que', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'Detecta el falso amigo español ("posto que" usado mal como causal):',
        segments: ['Decidimos adiar', 'a caminhada na montanha,', 'posto que estava', 'a chover torrencialmente.'],
        errorIndex: 2,
        correction: 'visto que estava (ou: uma vez que estava)',
        speak: 'Decidimos adiar a caminhada na montanha, visto que estava a chover torrencialmente.',
        explanation: 'En portugués normativo, "posto que" es concesivo (= aunque), NO causal! Para decir "puesto que" (causa), usa "visto que / uma vez que / já que".'
      },
      {
        id: 'i8_25', moduleId: 8, type: 'fill', skillTag: 'condicao_negativa', errorId: 'int_conectores_cultos_modo', difficulty: 2,
        prompt: 'Completa con "salvo se" y el verbo "haver" en Futuro do Conjuntivo:',
        sentence: 'A sessão começa pontualmente às 18h, ___ (salvo se + haver) um imprevisto grave.',
        answers: ['salvo se houver'],
        hint: 'salvo se + Futuro do Conjuntivo de haver',
        speak: 'A sessão começa pontualmente às dezoito horas, salvo se houver um imprevisto grave.',
        explanation: '"Salvo se" rige Futuro do Conjuntivo ("salvo se houver") o Imperfeito do Conjuntivo en pasado.'
      },
      {
        id: 'i8_26', moduleId: 8, type: 'mcq', skillTag: 'consequencia_dai_que', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'O investimento em formação foi reduzido; daí que os resultados ___ abaixo do esperado.',
        options: ['ficam', 'tenham ficado', 'ficaram', 'ficarão'],
        answer: 1,
        speak: 'O investimento em formação foi reduzido; daí que os resultados tenham ficado abaixo do esperado.',
        explanation: '¡Ojo! "Daí que" (= de ahí que) exige SIEMPRE Conjuntivo ("daí que fiquem / tenham ficado").'
      },
      {
        id: 'i8_27', moduleId: 8, type: 'order', skillTag: 'nao_obstante', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'Ordena esta oración con conector adversativo culto:',
        tokens: ['O projeto', 'teve atrasos;', 'não obstante,', 'foi concluído', 'com enorme qualidade.'],
        speak: 'O projeto teve atrasos; não obstante, foi concluído com enorme qualidade.',
        explanation: 'Entre punto y coma y coma, "não obstante" equivale a "contudo / no entanto".'
      },
      {
        id: 'i8_28', moduleId: 8, type: 'mcq', skillTag: 'outrossim', errorId: 'int_conectores_cultos_modo', difficulty: 3,
        prompt: 'Num texto jurídico ou formal, a palavra "outrossim" significa:',
        options: ['Pelo contrário', 'Igualmente / além disso', 'Portanto', 'Anteriormente'],
        answer: 1,
        explanation: '"Outrossim" (= asimismo / además / igualmente) es frecuente en textos legales, actas y cartas institucionales.'
      },
      {
        id: 'i8_29', moduleId: 8, type: 'fill', skillTag: 'ao_inves_em_vez', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'Completa con "em vez de" (sustitución) o "ao invés de" (oposición directa):',
        sentence: '___ poupar energia, o aparelho antigo gastava o dobro; por isso comprei um modelo A+ ___ reparar o velho.',
        answers: ['Ao invés de / em vez de', 'Ao invés de, em vez de'],
        hint: 'poupar ↔ gastar (oposición) | comprar ↔ reparar (sustitución)',
        speak: 'Ao invés de poupar energia, o aparelho antigo gastava o dobro; por isso comprei um modelo A mais em vez de reparar o velho.',
        explanation: 'Oposición directa (poupar vs gastar) → "Ao invés de"; elección alternativa → "em vez de".'
      },
      {
        id: 'i8_30', moduleId: 8, type: 'mcq', skillTag: 'toda_a_gente_nem', errorId: 'int_correlativos_avancados', difficulty: 2,
        prompt: 'Não só não respondeu ao aviso, como ___ compareceu à reunião marcada.',
        options: ['nem sequer', 'senão', 'tão pouco', 'porquanto'],
        answer: 0,
        speak: 'Não só não respondeu ao aviso, como nem sequer compareceu à reunião marcada.',
        explanation: 'Combinación enfática muy natural: "Não só não..., como nem sequer...".'
      }
    ]
  }
];
