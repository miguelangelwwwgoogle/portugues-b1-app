// Módulos 9 a 12: Teoría compilada + 122 ejercicios variados B1

export const MODULES_9_12 = [
  // =========================================================================
  // MÓDULO 9: CONECTORES DISCURSIVOS Y COHESIÓN B1
  // =========================================================================
  {
    id: 9,
    code: 'M9',
    title: 'Conectores Discursivos e Coesão B1',
    subtitle: 'Oposición, concesión, causa, consecuencia y trampas ("todavia", "apesar de")',
    estMinutes: 50,
    level: 'B1 Avanzado',
    lesson: {
      summary: 'En la prueba de expresión escrita y comprensión lectora B1, usar conectores variados y precisos (en vez de repetir "e", "mas", "porque") marca la diferencia entre aprobado justo y sobresaliente.',
      blocks: [
        {
          heading: '1. Oposición vs Concesión (¡Ojo con "todavia" y "apesar de"!)',
          points: [
            'Oposición (= pero / sin embargo): mas, porém, contudo, todavia (¡NO significa "todavía"!), no entanto, entretanto, pelo contrário.',
            'Concesión con Conjuntivo: embora, ainda que, mesmo que ("Embora chova, saio").',
            'Concesión con Infinitivo o Sustantivo: apesar de ("Apesar da chuva / Apesar de chover, saio").'
          ]
        },
        {
          heading: '2. Causa, Consecuencia y Finalidad',
          points: [
            'Causa: porque, pois, visto que, já que, uma vez que, como (al inicio de frase: "Como estava tarde, fomos embora"), devido a (+ nome), por causa de (+ nome).',
            'Consecuencia: portanto, por isso, logo, assim, consequentemente, de modo que, por conseguinte.',
            'Finalidad: para (+ inf.), a fim de (+ inf.), para que (+ conj.), com o intuito de (+ inf.).'
          ]
        },
        {
          heading: '3. Adición, Reformulación y Estructura del texto',
          points: [
            'Adición: além disso, também, ainda por cima, não só... mas também, por outro lado.',
            'Reformulación / Ejemplos: ou seja, isto é, por exemplo, nomeadamente, em particular.',
            'Ordenación del texto: em primeiro lugar, em seguida, por um lado... por outro lado, por fim, em suma, em conclusão.'
          ]
        }
      ],
      pitfall: 'Trampa n.º 1: "Todavia" significa "sin embargo", NUNCA "todavía" (que es "ainda"). Y "enquanto" significa "mientras" (NO "en cuanto", que es "assim que / logo que")!'
    },
    exercises: [
      {
        id: 'm9_01', moduleId: 9, type: 'mcq', skillTag: 'todavia_falso', errorId: 'err_todavia_falso_conector', difficulty: 1,
        prompt: 'A proposta é interessante; ___, o orçamento disponível não chega para a concretizar.',
        options: ['ainda', 'todavia', 'portanto', 'visto que'],
        answer: 1,
        speak: 'A proposta é interessante; todavia, o orçamento disponível não chega para a concretizar.',
        explanation: '"Todavia" es un conector adversativo (= sin embargo / contudo / no entanto). ¡No significa "todavía"!'
      },
      {
        id: 'm9_02', moduleId: 9, type: 'error_hunt', skillTag: 'todavia_falso', errorId: 'err_todavia_falso_conector', difficulty: 1,
        prompt: 'Detecta el falso amigo conector en esta frase:',
        segments: ['O João saiu cedo,', 'mas todavia', 'não chegou', 'à estação de comboios.'],
        errorIndex: 1,
        correction: 'mas ainda',
        speak: 'O João saiu cedo, mas ainda não chegou à estação de comboios.',
        explanation: 'Para decir "todavía / aún" en portugués se usa SIEMPRE "ainda" (nunca "todavia").'
      },
      {
        id: 'm9_03', moduleId: 9, type: 'mcq', skillTag: 'apesar_embora', errorId: 'err_apesar_de_vs_embora', difficulty: 1,
        prompt: '___ do mau tempo, o festival de música realizou-se com casa cheia.',
        options: ['Embora', 'Apesar', 'Ainda que', 'Contudo'],
        answer: 1,
        speak: 'Apesar do mau tempo, o festival de música realizou-se com casa cheia.',
        explanation: 'Ante un sustantivo ("o mau tempo") usamos "Apesar de" (apesar + de + o = apesar do). "Embora" y "ainda que" exigen verbo en conjuntivo.'
      },
      {
        id: 'm9_04', moduleId: 9, type: 'fill', skillTag: 'conectores_causa', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Completa con un conector de consecuencia formal (sinónimo de "por isso"):',
        sentence: 'Não cumpriram as regras do contrato; ___, o acordo foi cancelado.',
        answers: ['portanto', 'consequentemente', 'logo', 'assim'],
        hint: 'conector conclusivo de una palabra (empieza por p- o c-)',
        speak: 'Não cumpriram as regras do contrato; portanto, o acordo foi cancelado.',
        explanation: '"Portanto" (= por lo tanto) es uno de los conectores conclusivos más útiles y elegantes del nivel B1.'
      },
      {
        id: 'm9_05', moduleId: 9, type: 'mcq', skillTag: 'conectores_portunhol', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: '___ eu estudava na biblioteca, a minha colega preparava a apresentação.',
        options: ['Assim que', 'Enquanto', 'Logo que', 'Todavia'],
        answer: 1,
        speak: 'Enquanto eu estudava na biblioteca, a minha colega preparava a apresentação.',
        explanation: '"Enquanto" = mientras (simultaneidad). "¡Ojo!": "en cuanto" en español se traduce por "assim que / logo que".'
      },
      {
        id: 'm9_06', moduleId: 9, type: 'match', skillTag: 'conectores_funcoes', errorId: 'err_pero_entonces_portunhol', difficulty: 1,
        prompt: 'Empareja cada conector B1 con su función discursiva:',
        pairs: [
          ['além disso', 'Adición (además)'],
          ['visto que', 'Causa (puesto que)'],
          ['no entanto', 'Oposición (sin embargo)'],
          ['portanto', 'Consecuencia (por lo tanto)']
        ],
        explanation: 'Estos cuatro conectores estructuran cualquier redacción argumentativa de B1.'
      },
      {
        id: 'm9_07', moduleId: 9, type: 'error_hunt', skillTag: 'apesar_embora', errorId: 'err_apesar_de_vs_embora', difficulty: 2,
        prompt: 'Detecta el error estructural con el conector concesivo:',
        segments: ['Apesar de que', 'estava muito cansado,', 'ele conseguiu terminar', 'a maratona de Lisboa.'],
        errorIndex: 0,
        correction: 'Embora estivesse (ou: Apesar de estar)',
        speak: 'Embora estivesse muito cansado, ele conseguiu terminar a maratona de Lisboa.',
        explanation: 'Evita el calco español *"apesar de que + indicativo"*: en portugués correcto es "Apesar de + infinitivo/nome" ("Apesar de estar cansado") o "Embora + Conjuntivo" ("Embora estivesse cansado").'
      },
      {
        id: 'm9_08', moduleId: 9, type: 'mcq', skillTag: 'conectores_causa', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'O voo foi adiado ___ condições meteorológicas adversas.',
        options: ['porque', 'devido às', 'visto que as', 'portanto as'],
        answer: 1,
        speak: 'O voo foi adiado devido às condições meteorológicas adversas.',
        explanation: '"Devido a" (= debido a) rige sustantivo (y con "as condições" produce crase: "devido às"). "Porque" y "visto que" requieren verbo.'
      },
      {
        id: 'm9_09', moduleId: 9, type: 'order', skillTag: 'conectores_adicao', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Ordena esta oración correlativa B1:',
        tokens: ['O curso', 'não só', 'melhora a gramática,', 'mas também', 'aumenta a fluência.'],
        speak: 'O curso não só melhora a gramática, mas também aumenta a fluência.',
        explanation: 'Correlación muy valorada en escritura B1: "não só..., mas também..." (o "como também").'
      },
      {
        id: 'm9_10', moduleId: 9, type: 'fill', skillTag: 'conectores_adicao', errorId: 'err_pero_entonces_portunhol', difficulty: 1,
        prompt: 'Completa con el equivalente portugués de "además":',
        sentence: 'A casa tem ótima localização; ___, o prédio dispõe de garagem e elevador.',
        answers: ['além disso'],
        hint: 'dos palabras (empieza por a-)',
        speak: 'A casa tem ótima localização; além disso, o prédio dispõe de garagem e elevador.',
        explanation: '"Además" se dice "além disso" (nunca "además" ni "além de isso" sin contraer).'
      },
      {
        id: 'm9_11', moduleId: 9, type: 'mcq', skillTag: 'conectores_reformulacao', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'O prazo termina na sexta-feira, ___ temos apenas dois dias úteis para entregar o trabalho.',
        options: ['ou seja', 'contudo', 'embora', 'apesar de'],
        answer: 0,
        speak: 'O prazo termina na sexta-feira, ou seja, temos apenas dois dias úteis para entregar o trabalho.',
        explanation: '"Ou seja" (= es decir / o sea) y "isto é" sirven para explicar o reformular una idea.'
      },
      {
        id: 'm9_12', moduleId: 9, type: 'error_hunt', skillTag: 'conectores_portunhol', errorId: 'err_pero_entonces_portunhol', difficulty: 1,
        prompt: 'Detecta el conector en español infiltrado en la frase:',
        segments: ['Queria comprar', 'o bilhete ontem,', 'pero o site estava', 'em manutenção.'],
        errorIndex: 2,
        correction: 'mas o site estava',
        speak: 'Queria comprar o bilhete ontem, mas o site estava em manutenção.',
        explanation: 'En portugués "pero" no existe: es siempre "mas" (sin tilde; ¡"mais" = más!).'
      },
      {
        id: 'm9_13', moduleId: 9, type: 'mcq', skillTag: 'conectores_causa', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: '___ não havia lugares disponíveis no comboio das oito, comprámos bilhete para as nove.',
        options: ['Porque', 'Como', 'Portanto', 'Contudo'],
        answer: 1,
        speak: 'Como não havia lugares disponíveis no comboio das oito, comprámos bilhete para as nove.',
        explanation: 'Al inicio absoluto de frase causal, el conector más natural es "Como" (o "Uma vez que / Visto que").'
      },
      {
        id: 'm9_14', moduleId: 9, type: 'transform', skillTag: 'apesar_embora', errorId: 'err_apesar_de_vs_embora', difficulty: 2,
        prompt: 'Reescribe sustituyendo "Apesar de" por "Embora" (recuerda activar el Conjuntivo):',
        source: 'Apesar de ser difícil, gosto deste desafio.',
        instruction: 'Empieza por "Embora..."',
        answers: ['Embora seja difícil, gosto deste desafio.', 'Embora seja difícil, gosto deste desafio'],
        hint: 'ser → seja',
        speak: 'Embora seja difícil, gosto deste desafio.',
        explanation: 'Apesar de + infinitivo ("ser") ↔ Embora + Conjuntivo ("seja").'
      },
      {
        id: 'm9_15', moduleId: 9, type: 'mcq', skillTag: 'conectores_oposicao', errorId: 'err_todavia_falso_conector', difficulty: 2,
        prompt: 'A região norte tem um clima mais húmido, ___ o sul é geralmente mais seco e ensolarado.',
        options: ['ao passo que', 'portanto', 'visto que', 'a fim de'],
        answer: 0,
        speak: 'A região norte tem um clima mais húmido, ao passo que o sul é geralmente mais seco e ensolarado.',
        explanation: '"Ao passo que" (= mientras que / en cambio) contrasta dos realidades paralelas — gran recurso B1!'
      },
      {
        id: 'm9_16', moduleId: 9, type: 'fill', skillTag: 'conectores_finalidade', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Completa con "a fim de" o "para que" según el verbo siguiente:',
        sentence: 'Organizámos um debate ___ esclarecer dúvidas e ___ todos possam participar.',
        answers: ['a fim de / para que', 'a fim de, para que', 'para / para que', 'a fim de para que'],
        hint: '+ infinitivo vs + conjuntivo',
        speak: 'Organizámos um debate a fim de esclarecer dúvidas e para que todos possam participar.',
        explanation: '"A fim de" / "para" + infinitivo; "para que" + Conjuntivo ("possam").'
      },
      {
        id: 'm9_17', moduleId: 9, type: 'mcq', skillTag: 'conectores_conclusao', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Qual destes conectores é adequado para abrir o último parágrafo de um artigo de opinião?',
        options: ['Em primeiro lugar,', 'Em suma, / Em conclusão,', 'Por exemplo,', 'Apesar disso,'],
        answer: 1,
        explanation: '"Em suma", "Em conclusão", "Em resumo" o "Concluindo" cierran la argumentación de forma clara.'
      },
      {
        id: 'm9_18', moduleId: 9, type: 'match', skillTag: 'conectores_falsos', errorId: 'err_todavia_falso_conector', difficulty: 2,
        prompt: 'Asocia cada expresión española con su traducción REAL al portugués:',
        pairs: [
          ['todavía / aún', 'ainda'],
          ['sin embargo', 'todavia / no entanto'],
          ['mientras', 'enquanto'],
          ['en cuanto (tan pronto como)', 'assim que / logo que']
        ],
        explanation: 'Cuatro trampas de traducción que aparecen constantemente en exámenes B1 de hispanohablantes.'
      },
      {
        id: 'm9_19', moduleId: 9, type: 'mcq', skillTag: 'conectores_causa', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Decidi inscrever-me na escola de línguas ___ precisava de praticar a expressão oral.',
        options: ['uma vez que', 'contudo', 'apesar de', 'portanto'],
        answer: 0,
        speak: 'Decidi inscrever-me na escola de línguas uma vez que precisava de praticar a expressão oral.',
        explanation: '"Uma vez que" (= dado que / puesto que) introduce una causa con estilo más cuidado que repetir "porque".'
      },
      {
        id: 'm9_20', moduleId: 9, type: 'error_hunt', skillTag: 'conectores_portunhol', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Detecta la palabra española mal usada como conector:',
        segments: ['A cidade oferece', 'muitos espaços verdes,', 'ademais de ter', 'uma excelente rede de metro.'],
        errorIndex: 2,
        correction: 'além de ter',
        speak: 'A cidade oferece muitos espaços verdes, além de ter uma excelente rede de metro.',
        explanation: 'En portugués se dice "além de + infinitivo/nome" o "além disso" (nunca "ademais de").'
      },
      {
        id: 'm9_21', moduleId: 9, type: 'fill', skillTag: 'conectores_oposicao', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Completa el par de contraste "Por um lado..., ___":',
        sentence: 'Por um lado, o teletrabalho poupa tempo nas deslocações; ___, pode aumentar o isolamento.',
        answers: ['por outro lado', 'por outro'],
        hint: 'estructura simétrica para ensayos de pros y contras',
        speak: 'Por um lado, o teletrabalho poupa tempo nas deslocações; por outro lado, pode aumentar o isolamento.',
        explanation: '"Por um lado..., por outro lado..." es la estructura perfecta para redacciones de ventajas y desventajas en B1.'
      },
      {
        id: 'm9_22', moduleId: 9, type: 'mcq', skillTag: 'conectores_mas_mais', errorId: 'err_pero_entonces_portunhol', difficulty: 1,
        prompt: 'O apartamento é pequeno, ___ é ___ económico do que os outros da mesma rua.',
        options: ['mais / mas', 'mas / mais', 'mas / mas', 'mais / mais'],
        answer: 1,
        speak: 'O apartamento é pequeno, mas é mais económico do que os outros da mesma rua.',
        explanation: '¡Error ortográfico muy común! "Mas" = pero (oposición); "Mais" = más (cantidad/comparación).'
      },
      {
        id: 'm9_23', moduleId: 9, type: 'order', skillTag: 'conectores_oposicao', errorId: 'err_todavia_falso_conector', difficulty: 2,
        prompt: 'Ordena esta frase argumentativa:',
        tokens: ['O plano', 'tem riscos;', 'no entanto,', 'os benefícios', 'são maiores.'],
        speak: 'O plano tem riscos; no entanto, os benefícios são maiores.',
        explanation: '"No entanto" (= sin embargo) suele ir entre comas o tras punto y coma.'
      },
      {
        id: 'm9_24', moduleId: 9, type: 'mcq', skillTag: 'conectores_consequencia', errorId: 'err_pero_entonces_portunhol', difficulty: 3,
        prompt: 'O trânsito estava totalmente bloqueado, ___ chegámos atrasados à cerimónia.',
        options: ['embora', 'de modo que', 'apesar de que', 'visto que'],
        answer: 1,
        speak: 'O trânsito estava totalmente bloqueado, de modo que chegámos atrasados à cerimónia.',
        explanation: '"De modo que" (+ indicativo) introduce una consecuencia real (= de manera que / así que).'
      },
      {
        id: 'm9_25', moduleId: 9, type: 'fill', skillTag: 'apesar_embora', errorId: 'err_apesar_de_vs_embora', difficulty: 2,
        prompt: 'Completa con "apesar de" o "embora":',
        sentence: '___ a distância seja grande, mantemos contacto diário, ___ termos horários diferentes.',
        answers: ['Embora / apesar de', 'Embora, apesar de', 'Embora apesar de'],
        hint: '1.º + Conjuntivo ("seja") | 2.º + Infinitivo Pessoal ("termos")',
        speak: 'Embora a distância seja grande, mantemos contacto diário, apesar de termos horários diferentes.',
        explanation: 'Aunque ambos expresan concesión, "Embora" rige Conjuntivo ("seja") y "apesar de" rige Infinitivo ("termos").'
      },
      {
        id: 'm9_26', moduleId: 9, type: 'mcq', skillTag: 'conectores_exemplificacao', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Portugal destaca-se pelas energias renováveis, ___ a energia eólica e a solar.',
        options: ['nomeadamente', 'contudo', 'todavia', 'portanto'],
        answer: 0,
        speak: 'Portugal destaca-se pelas energias renováveis, nomeadamente a energia eólica e a solar.',
        explanation: '"Nomeadamente" (= concretamente / en particular / entre ellas) da un salto de calidad léxica en B1.'
      },
      {
        id: 'm9_27', moduleId: 9, type: 'error_hunt', skillTag: 'conectores_mas_mais', errorId: 'err_pero_entonces_portunhol', difficulty: 1,
        prompt: 'Encuentra la confusión entre "mas" y "mais":',
        segments: ['Estudei bastante', 'para a prova oral,', 'mais ainda fico', 'um pouco nervoso.'],
        errorIndex: 2,
        correction: 'mas ainda fico',
        speak: 'Estudei bastante para a prova oral, mas ainda fico um pouco nervoso.',
        explanation: 'Aquí hay oposición (= pero), por lo que debe escribirse "mas" (sin "i").'
      },
      {
        id: 'm9_28', moduleId: 9, type: 'mcq', skillTag: 'conectores_condicao', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Podes usar a minha bicicleta ___ a devolvas antes do jantar.',
        options: ['desde que', 'visto que', 'já que', 'portanto'],
        answer: 0,
        speak: 'Podes usar a minha bicicleta desde que a devolvas antes do jantar.',
        explanation: '"Desde que" (+ Conjuntivo) significa "siempre y cuando / con tal de que". ¡Muy útil en B1!'
      },
      {
        id: 'm9_29', moduleId: 9, type: 'transform', skillTag: 'conectores_causa', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Sustituye "por causa da greve" usando "devido a":',
        source: 'A aula foi cancelada por causa da greve.',
        instruction: 'Reescribe con "devido à greve":',
        answers: ['A aula foi cancelada devido à greve.', 'A aula foi cancelada devido à greve'],
        hint: 'devido a + a greve = devido à greve',
        speak: 'A aula foi cancelada devido à greve.',
        explanation: 'Recuerda la crase en "devido à greve" (devido a + a).'
      },
      {
        id: 'm9_30', moduleId: 9, type: 'mcq', skillTag: 'conectores_conclusao', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'A meu ver, devemos investir na educação pública; ___, é a base do desenvolvimento social.',
        options: ['afinal', 'embora', 'contudo', 'apesar disso'],
        answer: 0,
        speak: 'A meu ver, devemos investir na educação pública; afinal, é a base do desenvolvimento social.',
        explanation: '"Afinal" (= al fin y al cabo / después de todo) refuerza una justificación o conclusión.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 10: FALSOS AMIGOS, HETEROGENÉRICOS Y ORTOGRAFÍA AO90
  // =========================================================================
  {
    id: 10,
    code: 'M10',
    title: 'Falsos Amigos, Género y Ortografía',
    subtitle: 'Trampas del portuñol, palabras con género opuesto, "muito" y reglas AO90',
    estMinutes: 55,
    level: 'B1 Clave',
    lesson: {
      summary: 'La cercanía entre español y portugués ayuda a comprender, pero tiende trampas léxicas, de género y ortográficas muy visibles en un examen B1.',
      blocks: [
        {
          heading: '1. Falsos Amigos que provocan malentendidos reales',
          points: [
            'esquisito = raro/extraño (delicioso = delicioso/ótimo) | escritório = oficina | oficina = taller mecánico.',
            'acordar = despertarse | embaraçada = avergonzada (embarazada = grávida) | borracha = goma de borrar.',
            'puxar = tirar/halar (empujar = empurrar) | largo = ancho (largo = comprido) | polvo = pulpo (polvo suciedad = pó).',
            'almoço = comida del mediodía (desayuno = pequeno-almoço PT / café da manhã BR) | sobremesa = postre | presunto = jamón curado.'
          ]
        },
        {
          heading: '2. Heterogenéricos (género opuesto al español)',
          points: [
            'FEMENINOS en PT (masculinos en ES): todas las palabras en -AGEM (a viagem, a mensagem, a paisagem, a garagem, a coragem), además de: a árvore, a ponte, a dor, a cor, a origem, a estreia, a análise, a síndrome.',
            'MASCULINOS en PT (femeninos en ES): o leite, o sal, o mel, o nariz, o sangue, o costume, o sorriso, o alarme, o protesto, o baralho.'
          ]
        },
        {
          heading: '3. Regla de "muito" y Ortografía clave (AO90)',
          points: [
            'Nunca existe "muy": siempre "muito". Antes de adjetivo/adverbio es INVARIABLE ("muito bonitas", "muito cansados"); antes de sustantivo varía ("muitos amigos", "muitas ideias").',
            'Plurais em -ão: la mayoría hacen -ões (informação→informações), algunos -ães (pão→pães, cão→cães, alemão→alemães) y otros -ãos (irmão→irmãos, mão→mãos, cidadão→cidadãos).',
            'Acordo Ortográfico (AO90): sin tilde en ditongos abertos paroxítonos (ideia, europeia, assembleia, apoio), sin tilde en hiatos ee/oo (leem, veem, voo), sin diéresis (tranquilo, cinquenta). La cedilla "ç" jamás va antes de E ni I!'
          ]
        }
      ],
      pitfall: '¡Cuidado al escribir "o viagem", "a leite", "muy bom" o "muitos cansados"! Son las señales instantáneas que bajan la nota de corrección lingüística en B1.'
    },
    exercises: [
      {
        id: 'm10_01', moduleId: 10, type: 'mcq', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 1,
        prompt: 'Levei o meu carro à ___ porque fazia um barulho muito ___ no motor.',
        options: ['escritório / delicioso', 'oficina / esquisito', 'oficina / delicioso', 'loja / largo'],
        answer: 1,
        speak: 'Levei o meu carro à oficina porque fazia um barulho muito esquisito no motor.',
        explanation: '"Oficina" = taller mecánico; "esquisito" = raro/extraño. (Oficina de trabajo = escritório).'
      },
      {
        id: 'm10_02', moduleId: 10, type: 'mcq', skillTag: 'heterogenericos', errorId: 'err_ortografia_genero', difficulty: 1,
        prompt: 'Escolhe a frase com TODOS os géneros gramaticais corretos:',
        options: [
          'A viagem foi longa, mas a paisagem compensou o esforço.',
          'O viagem foi longo, mas o paisagem compensou o esforço.',
          'A viagem foi longa, mas a leite estava fria.',
          'O árvore é muito alto e a ponte é estreito.'
        ],
        answer: 0,
        speak: 'A viagem foi longa, mas a paisagem compensou o esforço.',
        explanation: 'Las palabras acabadas en -agem (a viagem, a paisagem, a mensagem) son femeninas en portugués. "O leite" es masculino y "a árvore / a ponte" son femeninas.'
      },
      {
        id: 'm10_03', moduleId: 10, type: 'error_hunt', skillTag: 'muito_invariavel', errorId: 'err_muito_vs_muy', difficulty: 1,
        prompt: 'Detecta el error de concordancia con "muito":',
        segments: ['As praias do Algarve', 'são muitas bonitas,', 'embora a água seja', 'bastante fria.'],
        errorIndex: 1,
        correction: 'são muito bonitas,',
        speak: 'As praias do Algarve são muito bonitas, embora a água seja bastante fria.',
        explanation: 'Delante de un adjetivo ("bonitas"), "muito" funciona como adverbio y es SIEMPRE INVARIABLE: "muito bonitas" (nunca "muitas bonitas").'
      },
      {
        id: 'm10_04', moduleId: 10, type: 'fill', skillTag: 'heterogenericos', errorId: 'err_ortografia_genero', difficulty: 1,
        prompt: 'Completa con los artículos definidos correctos (o / a):',
        sentence: 'Quero comprar ___ leite, ___ sal e ___ mel; também recebi ___ tua mensagem.',
        answers: ['o / o / o / a', 'o, o, o, a', 'o o o a'],
        hint: '3 masculinos + 1 femenino en -agem',
        speak: 'Quero comprar o leite, o sal e o mel; também recebi a tua mensagem.',
        explanation: 'Masculinos en portugués: o leite, o sal, o mel. Femenino en portugués: a mensagem.'
      },
      {
        id: 'm10_05', moduleId: 10, type: 'mcq', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 1,
        prompt: 'Na porta de vidro da loja diz "PUXE". O que deves fazer?',
        options: [
          'Empujar la puerta hacia dentro.',
          'Tirar (halar) de la puerta hacia ti.',
          'Tocar el timbre.',
          'Deslizar la puerta lateralmente.'
        ],
        answer: 1,
        explanation: '"Puxar" = tirar / halar (de la puerta). "Empujar" se dice "empurrar"!'
      },
      {
        id: 'm10_06', moduleId: 10, type: 'match', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 1,
        prompt: 'Empareja cada falso amigo portugués con su significado REAL en español:',
        pairs: [
          ['acordar', 'despertarse'],
          ['borracha', 'goma de borrar'],
          ['sobremesa', 'postre'],
          ['presunto', 'jamón curado (serrano)']
        ],
        explanation: 'Cuatro falsos amigos que aparecen casi a diario en la vida cotidiana lusófona.'
      },
      {
        id: 'm10_07', moduleId: 10, type: 'mcq', skillTag: 'ortografia_ao90', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Segundo o Acordo Ortográfico atual (AO90), qual grupo de palavras está 100% bem escrito?',
        options: [
          'idéia, europeia, tranqüilo, vôo',
          'ideia, europeia, tranquilo, voo',
          'ideia, européia, tranquilo, vôo',
          'idéia, europeia, tranquilo, voo'
        ],
        answer: 1,
        explanation: 'Con el AO90 perdieron la tilde los diptongos abiertos paroxítonos (ideia, europeia, assembleia), los hiatos oo/ee (voo, leem, veem) y desapareció la diéresis (tranquilo, cinquenta).'
      },
      {
        id: 'm10_08', moduleId: 10, type: 'error_hunt', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'Detecta el falso amigo que cambia por completo el sentido de la frase:',
        segments: ['A minha prima', 'está embaraçada', 'de seis meses', 'e vai ter uma menina.'],
        errorIndex: 1,
        correction: 'está grávida',
        speak: 'A minha prima está grávida de seis meses e vai ter uma menina.',
        explanation: '"Embaraçada" significa avergonzada o enredada. "Embarazada" en portugués es siempre "grávida"!'
      },
      {
        id: 'm10_09', moduleId: 10, type: 'fill', skillTag: 'plurais_ao', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Escribe el plural de "pão", "cidadão" e "informação":',
        sentence: 'Comprei dois ___ (pão); os ___ (cidadão) pediram mais ___ (informação).',
        answers: ['pães / cidadãos / informações', 'pães, cidadãos, informações', 'pães cidadãos informações'],
        hint: '-ães | -ãos | -ões',
        speak: 'Comprei dois pães; os cidadãos pediram mais informações.',
        explanation: 'Los tres patrones del plural en -ão: pão→pães, cidadão→cidadãos, informação→informações.'
      },
      {
        id: 'm10_10', moduleId: 10, type: 'mcq', skillTag: 'heterogenericos', errorId: 'err_ortografia_genero', difficulty: 2,
        prompt: 'Aquele cão tem ___ nariz húmido e ___ cor do pelo dele é muito bonita.',
        options: ['a / o', 'o / a', 'o / o', 'a / a'],
        answer: 1,
        speak: 'Aquele cão tem o nariz húmido e a cor do pelo dele é muito bonita.',
        explanation: '"O nariz" es masculino y "a cor" (el color) es femenino en portugués.'
      },
      {
        id: 'm10_11', moduleId: 10, type: 'error_hunt', skillTag: 'ortografia_ao90', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Detecta el error de ortografía (cedilla o acento):',
        segments: ['Os estudantes lêem', 'muitos artigos científicos', 'para preparar a', 'apresentação final.'],
        errorIndex: 0,
        correction: 'Os estudantes leem',
        speak: 'Os estudantes leem muitos artigos científicos para preparar a apresentação final.',
        explanation: 'Desde el AO90, los verbos "crer, dar, ler, ver" en 3.ª plural (creem, deem, leem, veem) NO llevan acento circunflejo!'
      },
      {
        id: 'm10_12', moduleId: 10, type: 'mcq', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'O corredor deste apartamento é muito ___ (estrecho no, lo contrario) mas pouco ___ (de longitud).',
        options: ['comprido / largo', 'largo / comprido', 'grande / longo', 'ancho / largo'],
        answer: 1,
        speak: 'O corredor deste apartamento é muito largo mas pouco comprido.',
        explanation: '"Largo" en portugués significa ANCHO. "Largo" (de longitud) es "comprido" o "longo".'
      },
      {
        id: 'm10_13', moduleId: 10, type: 'fill', skillTag: 'muito_invariavel', errorId: 'err_muito_vs_muy', difficulty: 1,
        prompt: 'Completa con "muito" o "muitos/muitas":',
        sentence: 'Temos ___ (sust.) livros interessantes e todos são ___ (adj.) úteis.',
        answers: ['muitos / muito', 'muitos, muito', 'muitos muito'],
        hint: 'variable con sustantivo | invariable con adjetivo',
        speak: 'Temos muitos livros interessantes e todos são muito úteis.',
        explanation: 'Antes de sustantivo concuerda ("muitos livros"); antes de adjetivo es invariable ("muito úteis").'
      },
      {
        id: 'm10_14', moduleId: 10, type: 'mcq', skillTag: 'variantes_pt_br', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'No transporte e na tecnologia, qual é a correspondência correta entre PT-PT e PT-BR?',
        options: [
          'autocarro = ônibus | comboio = trem | telemóvel = celular',
          'autocarro = trem | comboio = ônibus | ecrã = rato',
          'pequeno-almoço = almoço | gelado = café',
          'propina = gorjeta | apelido = nome próprio'
        ],
        answer: 0,
        explanation: 'Conocer las equivalencias PT-PT / PT-BR te permite entender textos y audios de todo el mundo lusófono sin confusiones.'
      },
      {
        id: 'm10_15', moduleId: 10, type: 'match', skillTag: 'heterogenericos', errorId: 'err_ortografia_genero', difficulty: 2,
        prompt: 'Clasifica estas palabras según su género real en portugués:',
        pairs: [
          ['a ponte / a árvore', 'Femenino en portugués'],
          ['o sorriso / o costume', 'Masculino en portugués'],
          ['a dor / a origem', 'Femenino en portugués'],
          ['o sangue / o alarme', 'Masculino en portugués']
        ],
        explanation: 'Memorizar estos 8 sustantivos evita los errores de concordancia más frecuentes en B1.'
      },
      {
        id: 'm10_16', moduleId: 10, type: 'error_hunt', skillTag: 'ortografia_cedilha', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Encuentra la falta de ortografía imposible en portugués:',
        segments: ['É preciso que', 'você começe', 'a estudar hoje', 'com atenção.'],
        errorIndex: 1,
        correction: 'você comece',
        speak: 'É preciso que você comece a estudar hoje com atenção.',
        explanation: 'Regla absoluta de ortografía portuguesa: la cedilla "ç" NUNCA se escribe antes de E ni de I (solo antes de a, o, u: começo, começa, açúcar).'
      },
      {
        id: 'm10_17', moduleId: 10, type: 'mcq', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'Comi ___ à lagareiro num restaurante em Lisboa e, para beber, pedi um ___ de água fresca.',
        options: ['pó / taça', 'polvo / copo', 'pulpo / vaso', 'polvo / floco'],
        answer: 1,
        speak: 'Comi polvo à lagareiro num restaurante em Lisboa e, para beber, pedi um copo de água fresca.',
        explanation: '"Polvo" = pulpo (¡plato típico portugués!) y "copo" = vaso. ("Vaso" en PT es una maceta!).'
      },
      {
        id: 'm10_18', moduleId: 10, type: 'fill', skillTag: 'ortografia_ao90', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Completa diferenciando "pôr" (verbo) / "por" (prep.) y "têm" (pl.) / "tem" (sing.):',
        sentence: 'Os alunos ___ de ___ os livros na mesa ___ ordem alfabética.',
        answers: ['têm / pôr / por', 'têm, pôr, por', 'têm pôr por'],
        hint: '3.ª plural de ter | verbo poner (con acento) | preposición (sin acento)',
        speak: 'Os alunos têm de pôr os livros na mesa por ordem alfabética.',
        explanation: 'Dos acentos diferenciales que SIGUEN OBLIGATORIOS tras el AO90: "têm / vêm" (plural) vs "tem / vem" (singular) y "pôr" (verbo) vs "por" (preposición).'
      },
      {
        id: 'm10_19', moduleId: 10, type: 'mcq', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'Em Portugal, pagar as "propinas" da universidade significa pagar:',
        options: [
          'La matrícula / tasas académicas universitarias',
          'La propina a los camareros (eso es "gorjeta")',
          'Una multa de tráfico',
          'El alquiler de la residencia'
        ],
        answer: 0,
        explanation: 'En Portugal, "propinas" son las tasas universitarias (¡en Brasil significa soborno!). La propina de un restaurante es siempre "gorjeta".'
      },
      {
        id: 'm10_20', moduleId: 10, type: 'order', skillTag: 'heterogenericos', errorId: 'err_ortografia_genero', difficulty: 2,
        prompt: 'Ordena esta frase cuidando los géneros correctos:',
        tokens: ['Aquela', 'ponte antiga', 'tem', 'uma origem', 'romana.'],
        speak: 'Aquela ponte antiga tem uma origem romana.',
        explanation: 'Tanto "ponte" como "origem" son femeninos en portugués: aquela ponte antiga, uma origem romana.'
      },
      {
        id: 'm10_21', moduleId: 10, type: 'mcq', skillTag: 'ortografia_ss_c', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Cuál es la escritura correcta en portugués de estas palabras cognadas?',
        options: [
          'profissão, necessário, comunicação, exercício',
          'profesão, nesesário, comunicacão, ejercício',
          'profisão, necessário, comunicação, ezercício',
          'profissão, necesário, comunicação, exercício'
        ],
        answer: 0,
        explanation: 'Entre vocales, el sonido /s/ sordo se escribe con "ss" (profissão, necessário, possível, pessoa) o "ç" (comunicação, atenção). "Exercício" lleva "x" con sonido /z/.'
      },
      {
        id: 'm10_22', moduleId: 10, type: 'error_hunt', skillTag: 'muito_invariavel', errorId: 'err_muito_vs_muy', difficulty: 1,
        prompt: 'Detecta la interferencia española:',
        segments: ['Este bairro é', 'muy tranquilo', 'e fica perto', 'de vários jardins.'],
        errorIndex: 1,
        correction: 'muito tranquilo',
        speak: 'Este bairro é muito tranquilo e fica perto de vários jardins.',
        explanation: 'La palabra "muy" no existe en portugués: siempre es "muito".'
      },
      {
        id: 'm10_23', moduleId: 10, type: 'fill', skillTag: 'plurais_l', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Escribe el plural de "hotel", "fácil" y "animal":',
        sentence: 'Os ___ (hotel) da zona têm acessos ___ (fácil) e aceitam ___ (animal).',
        answers: ['hotéis / fáceis / animais', 'hotéis, fáceis, animais', 'hotéis fáceis animais'],
        hint: '-el→-éis | -il átono→-eis | -al→-ais',
        speak: 'Os hotéis da zona têm acessos fáceis e aceitam animais.',
        explanation: 'Plural de palabras en -l: -al→-ais (animais), -el→-éis (hotéis, papéis), -il átono→-eis (fáceis, úteis), -il tónico→-is (barril→barris).'
      },
      {
        id: 'm10_24', moduleId: 10, type: 'mcq', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'Se um colega português te diz "Espera só um bocado, vou buscar a minha pasta", o que vai buscar?',
        options: [
          'Un plato de macarrones',
          'Su maletín o carpeta de documentos',
          'Un bocadillo de jamón',
          'Una pastilla para el dolor de cabeza'
        ],
        answer: 1,
        explanation: '"Pasta" = carpeta / maletín (la comida pasta es "massa"). Y "um bocado" en Portugal = un rato / un poco (no un mordisco!).'
      },
      {
        id: 'm10_25', moduleId: 10, type: 'mcq', skillTag: 'ortografia_porque', errorId: 'err_ortografia_acentos_ao90', difficulty: 3,
        prompt: 'No sabes ___ ele saiu mais cedo? — Saiu ___ tinha uma consulta médica.',
        options: ['porque / por que', 'por que / porque', 'porquê / porque', 'porque / porquê'],
        answer: 1,
        speak: 'Não sabes por que ele saiu mais cedo? Saiu porque tinha uma consulta médica.',
        explanation: 'En pregunta indirecta o directa ("por qué motivo"): "por que" (o "porque" en PT-PT ante pregunta, aunque al final de frase siempre "porquê?"). En respuesta causal: "porque" junto y sin tilde.'
      },
      {
        id: 'm10_26', moduleId: 10, type: 'transform', skillTag: 'heterogenericos', errorId: 'err_ortografia_genero', difficulty: 2,
        prompt: 'Corrige todos los errores de género en esta frase:',
        source: 'O viagem de comboio teve um paisagem incrível e o ponte era enorme.',
        instruction: 'Reescribe con artículos y concordancias correctas:',
        answers: ['A viagem de comboio teve uma paisagem incrível e a ponte era enorme.', 'A viagem de comboio teve uma paisagem incrível e a ponte era enorme'],
        hint: 'viagem (f), paisagem (f), ponte (f)',
        speak: 'A viagem de comboio teve uma paisagem incrível e a ponte era enorme.',
        explanation: 'Los tres sustantivos son femeninos en portugués.'
      },
      {
        id: 'm10_27', moduleId: 10, type: 'mcq', skillTag: 'lexico_b1', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'No meu currículo escrevi o meu nome completo e o meu ___ (apellido em Portugal).',
        options: ['apelido', 'alcunha', 'sobrenome (só PT)', 'chamado'],
        answer: 0,
        speak: 'No meu currículo escrevi o meu nome completo e o meu apelido.',
        explanation: 'En Portugal: "apelido" = apellido y "alcunha" = apodo. En Brasil: "sobrenome" = apellido y "apelido" = apodo! ¡Importantísimo distinguirlos!'
      },
      {
        id: 'm10_28', moduleId: 10, type: 'fill', skillTag: 'ortografia_ao90', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Completa diferenciando "mal" (adv., contrario de bem) y "mau" (adj., contrario de bom):',
        sentence: 'Hoje o tempo está muito ___ e eu dormi ___ durante a noite.',
        answers: ['mau / mal', 'mau, mal', 'mau mal'],
        hint: 'bom ↔ mau | bem ↔ mal',
        speak: 'Hoje o tempo está muito mau e eu dormi mal durante a noite.',
        explanation: 'Truco infalible: si puedes sustituir por "bom" → "mau" (tempo mau). Si puedes sustituir por "bem" → "mal" (dormi mal).'
      },
      {
        id: 'm10_29', moduleId: 10, type: 'error_hunt', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'Detecta el falso amigo léxico:',
        segments: ['O cliente pediu', 'uma salada mista', 'mas reclamou porque', 'a sopa estava salada.'],
        errorIndex: 3,
        correction: 'a sopa estava salgada.',
        speak: 'O cliente pediu uma salada mista mas reclamou porque a sopa estava salgada.',
        explanation: '"Salada" = ensalada. "Salada" (con mucha sal) se dice "salgada"!'
      },
      {
        id: 'm10_30', moduleId: 10, type: 'mcq', skillTag: 'lexico_saudade', errorId: 'err_falsos_amigos_lexico', difficulty: 1,
        prompt: 'Como se diz naturalmente "Te echo de menos" em português?',
        options: [
          'Te echo de menos.',
          'Tenho saudades tuas / Estou com saudades de você.',
          'Falto-te muito.',
          'Tenho falta de saudade.'
        ],
        answer: 1,
        speak: 'Tenho saudades tuas.',
        explanation: '"Ter saudades de..." o "Estar com saudades de..." (y también "Sentir a tua falta") son las formas auténticas en portugués.'
      },
      {
        id: 'm10_31', moduleId: 10, type: 'match', skillTag: 'ortografia_homofonos', errorId: 'err_ortografia_acentos_ao90', difficulty: 2,
        prompt: 'Relaciona cada palabra con su uso correcto:',
        pairs: [
          ['mas', 'pero (conjunción adversativa)'],
          ['mais', 'más (cantidad / grado)'],
          ['mau', 'malo (opuesto a "bom")'],
          ['mal', 'mal (opuesto a "bem")']
        ],
        explanation: 'Dominar mas/mais y mau/mal evita errores muy visibles en escritura B1.'
      },
      {
        id: 'm10_32', moduleId: 10, type: 'mcq', skillTag: 'falsos_amigos', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'No restaurante, o prato principal era bacalhau e, de ___, serviram arroz-doce.',
        options: ['postre', 'sobremesa', 'lanche', 'almoço'],
        answer: 1,
        speak: 'No restaurante, o prato principal era bacalhau e, de sobremesa, serviram arroz-doce.',
        explanation: 'Postre = sobremesa; merienda = lanche; comida del mediodía = almoço.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 11: VOZ PASSIVA, DISCURSO INDIRETO E PERÍFRASES VERBAIS
  // =========================================================================
  {
    id: 11,
    code: 'M11',
    title: 'Voz Passiva, Discurso Indireto e Perífrases',
    subtitle: 'Pasiva analítica y con "se", estilo indirecto y perífrasis verbales B1',
    estMinutes: 55,
    level: 'B1 Avanzado',
    lesson: {
      summary: 'Estas tres estructuras son imprescindibles para resumir noticias, redactar informes formales, relatar conversaciones y expresar matices temporales con precisión.',
      blocks: [
        {
          heading: '1. Voz Passiva (Analítica e Sintética)',
          points: [
            'Passiva analítica: SER (en el tiempo correspondiente) + particípio concordado + por/pelo/pela: "A ponte foi inaugurada em 1998", "Os relatórios serão analisados pela equipa".',
            '¡Con "ser/estar", usa el participio corto en verbos abundantes!: "A carta foi entregue", "O pedido foi aceite (PT) / aceito (BR)", "A luz está acesa", "A conta está paga".',
            'Passiva sintética (con "se"): el verbo CONCUERDA con el sujeto paciente: "Aluga-se apartamento" / "Alugam-se apartamentos"; "Vendem-se casas".'
          ]
        },
        {
          heading: '2. Discurso Indireto (Relatar lo que alguien dijo)',
          points: [
            'Cambios verbales (cuando el verbo introductorio está en pasado: disse que, perguntou se, explicou que):',
            '• Presente → Imperfeito ("Estou cansado" → disse que estava cansado).',
            '• Pretérito Perfeito → Mais-que-perfeito ("Comprei o carro" → disse que tinha comprado o carro).',
            '• Futuro → Condicional / ia + inf. ("Irei amanhã" → disse que iria no dia seguinte).',
            '• Imperativo → Imperfeito do Conjuntivo ("Fecha a porta!" → pediu que fechasse a porta).',
            'Cambios de tiempo y lugar: hoje→nesse/naquele dia, ontem→no dia anterior, amanhã→no dia seguinte, aqui→ali/lá, este→aquele.'
          ]
        },
        {
          heading: '3. Perífrases Verbais clave en B1',
          points: [
            'Progresivo: "estar a + infinitivo" (PT-PT: "estou a ler") OU "estar + gerúndio" (PT-BR: "estou lendo") — ¡NUNCA mezclar *"estou a lendo"!',
            'Passado imediato: "acabar de + inf." ("Acabei de chegar").',
            'Repetição: "voltar a + inf." ("Voltei a estudar"). Interrupção: "deixar de + inf." ("Deixei de fumar").',
            'Hábito / Continuidade: "costumar + inf." (sin prep.!), "andar a + inf. / andar + gerúndio", "continuar a + inf.", "começar a + inf.".'
          ]
        }
      ],
      pitfall: 'Dos errores clásicos: 1) *"Costumo de ir" → ✅ "Costumo ir" (sin preposición); 2) *"Vende-se casas" en avisos → ✅ "Vendem-se casas" (concordancia plural en pasiva sintética).'
    },
    exercises: [
      {
        id: 'm11_01', moduleId: 11, type: 'mcq', skillTag: 'voz_passiva', errorId: 'err_perifrase_gerundio', difficulty: 1,
        prompt: 'O novo museu de arte contemporânea ___ pelo arquiteto no ano passado.',
        options: ['foi projetado', 'foi projetar', 'estava projetando', 'projetou-se pelo'],
        answer: 0,
        speak: 'O novo museu de arte contemporânea foi projetado pelo arquiteto no ano passado.',
        explanation: 'Voz passiva analítica en pasado: foi + particípio concordado ("projetado") + agente ("pelo arquiteto").'
      },
      {
        id: 'm11_02', moduleId: 11, type: 'mcq', skillTag: 'passiva_sintetica', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Num anúncio imobiliário correto segundo a norma:',
        options: [
          'Arrenda-se dois quartos perto da universidade.',
          'Arrendam-se dois quartos perto da universidade.',
          'Se arrenda dois quartos perto da universidade.',
          'Arrendam-nos dois quartos perto da universidade.'
        ],
        answer: 1,
        speak: 'Arrendam-se dois quartos perto da universidade.',
        explanation: 'En la pasiva con "se", "dois quartos" es el sujeto paciente plural, por lo que el verbo concuerda en plural: "Arrendam-se dois quartos" (= Dois quartos são arrendados).'
      },
      {
        id: 'm11_03', moduleId: 11, type: 'fill', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'Pasa a Discurso Indireto: A Ana disse: "Amanhã vou a Coimbra."',
        sentence: 'A Ana disse que ___ (no dia seguinte) ___ (ir) a Coimbra.',
        answers: ['no dia seguinte / ia', 'no dia seguinte / iria', 'no dia seguinte, ia', 'no dia seguinte, iria'],
        hint: 'amanhã → ? | vou → ia / iria',
        speak: 'A Ana disse que no dia seguinte iria a Coimbra.',
        explanation: 'En discurso indirecto pasado: amanhã → no dia seguinte; vou → iria / ia.'
      },
      {
        id: 'm11_04', moduleId: 11, type: 'error_hunt', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 1,
        prompt: 'Detecta la mezcla incorrecta en la perífrasis progresiva:',
        segments: ['Neste momento,', 'estou a preparando', 'uma apresentação', 'sobre energias renováveis.'],
        errorIndex: 1,
        correction: 'estou a preparar (PT) / estou preparando (BR)',
        speak: 'Neste momento, estou a preparar uma apresentação sobre energias renováveis.',
        explanation: 'Usa "estar a + infinitivo" (PT-PT) o "estar + gerúndio" (PT-BR), nunca ambos juntos!'
      },
      {
        id: 'm11_05', moduleId: 11, type: 'mcq', skillTag: 'participios_passiva', errorId: 'err_mais_que_perfeito', difficulty: 2,
        prompt: 'Todas as faturas já estão ___ e a encomenda foi ___ esta manhã.',
        options: ['pagadas / entregado', 'pagas / entregue', 'pagos / entregada', 'pagando / entregue'],
        answer: 1,
        speak: 'Todas as faturas já estão pagas e a encomenda foi entregue esta manhã.',
        explanation: 'Con "ser" y "estar" se usa el participio corto/irregular concordado: faturas pagas, encomenda entregue.'
      },
      {
        id: 'm11_06', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'O diretor pediu: "Enviem o relatório hoje!" → Em discurso indireto:',
        options: [
          'O diretor pediu que enviam o relatório hoje.',
          'O diretor pediu que enviassem o relatório nesse dia.',
          'O diretor pediu que enviem o relatório nesse dia.',
          'O diretor pediu que tinham enviado o relatório hoje.'
        ],
        answer: 1,
        speak: 'O diretor pediu que enviassem o relatório nesse dia.',
        explanation: 'Imperativo ("enviem") → Imperfeito do Conjuntivo ("enviassem"); "hoje" → "nesse/naquele dia".'
      },
      {
        id: 'm11_07', moduleId: 11, type: 'match', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 1,
        prompt: 'Empareja cada perífrasis verbal con el matiz que expresa:',
        pairs: [
          ['acabar de + infinitivo', 'Acción recién terminada'],
          ['deixar de + infinitivo', 'Abandonar un hábito'],
          ['voltar a + infinitivo', 'Repetir una acción'],
          ['costumar + infinitivo', 'Hábito frecuente (sin preposición)']
        ],
        explanation: 'Fíjate en las preposiciones: acabar DE, deixar DE, voltar A, costumar Ø.'
      },
      {
        id: 'm11_08', moduleId: 11, type: 'error_hunt', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Detecta el error de preposición en la perífrasis:',
        segments: ['Aos fins de semana,', 'eu costumo de', 'fazer caminhadas', 'na serra de Sintra.'],
        errorIndex: 1,
        correction: 'eu costumo',
        speak: 'Aos fins de semana, eu costumo fazer caminhadas na serra de Sintra.',
        explanation: 'El verbo "costumar" (= soler) va SIEMPRE seguido de infinitivo directo, SIN preposición: "costumo fazer" (como "costumo ir", "costumávamos jantar").'
      },
      {
        id: 'm11_09', moduleId: 11, type: 'transform', skillTag: 'voz_passiva', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Pasa esta oración activa a voz pasiva analítica:',
        source: 'Os alunos organizaram a exposição.',
        instruction: 'Empieza por "A exposição..."',
        answers: ['A exposição foi organizada pelos alunos.', 'A exposição foi organizada pelos alunos'],
        hint: 'foi + particípio feminino + pelos alunos',
        speak: 'A exposição foi organizada pelos alunos.',
        explanation: 'organizaram (Perfeito) → foi organizada; por + os alunos = pelos alunos.'
      },
      {
        id: 'm11_10', moduleId: 11, type: 'fill', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'Transforma a Discurso Indireto: Ele disse: "Ontem vi o teu irmão aqui."',
        sentence: 'Ele disse que no dia anterior ___ (ver) o meu irmão ___ (aqui → ?).',
        answers: ['tinha visto / ali', 'tinha visto / lá', 'tinha visto, ali', 'tinha visto, lá'],
        hint: 'Pretérito Perfeito → Mais-que-perfeito; aqui → ali/lá',
        speak: 'Ele disse que no dia anterior tinha visto o meu irmão ali.',
        explanation: 'vi → tinha visto; ontem → no dia anterior; aqui → ali/lá; teu → meu.'
      },
      {
        id: 'm11_11', moduleId: 11, type: 'mcq', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Depois da lesão, o jogador ___ treinar durante dois meses, mas já ___ jogar esta semana.',
        options: ['deixou a / voltou de', 'deixou de / voltou a', 'acabou a / tornou de', 'parou a / voltou em'],
        answer: 1,
        speak: 'Depois da lesão, o jogador deixou de treinar durante dois meses, mas já voltou a jogar esta semana.',
        explanation: 'deixar DE + infinitivo; voltar A + infinitivo.'
      },
      {
        id: 'm11_12', moduleId: 11, type: 'mcq', skillTag: 'participios_passiva', errorId: 'err_mais_que_perfeito', difficulty: 3,
        prompt: 'A luz da cozinha ficou ___ toda a noite, mas a janela já estava ___.',
        options: ['acendida / fechada', 'acesa / fechada', 'acendida / fecho', 'aceso / fechado'],
        answer: 1,
        speak: 'A luz da cozinha ficou acesa toda a noite, mas a janela já estava fechada.',
        explanation: 'Participio irregular de "acender" con estar/ficar/ser: "aceso/acesa". (Igual: apagar→apagado, prender→preso, soltar→solto, enxugar→enxuto).'
      },
      {
        id: 'm11_13', moduleId: 11, type: 'order', skillTag: 'voz_passiva', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Ordena esta oración en voz pasiva futura:',
        tokens: ['Os resultados', 'serão', 'publicados', 'no portal', 'na segunda-feira.'],
        speak: 'Os resultados serão publicados no portal na segunda-feira.',
        explanation: 'Futuro en pasiva: serão + participio concordado en masculino plural ("publicados").'
      },
      {
        id: 'm11_14', moduleId: 11, type: 'error_hunt', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'Detecta la falta de adaptación temporal en discurso indirecto:',
        segments: ['A Marta explicou-me', 'ontem que', 'não pode vir', 'à reunião da semana passada.'],
        errorIndex: 2,
        correction: 'não pôde vir (ou: não tinha podido vir)',
        speak: 'A Marta explicou-me ontem que não tinha podido vir à reunião da semana passada.',
        explanation: 'Relatando un hecho anterior a "explicou-me ontem", el verbo no puede ir en presente ("pode"), debe ir en pasado ("tinha podido / pôde").'
      },
      {
        id: 'm11_15', moduleId: 11, type: 'fill', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Completa con las preposiciones correctas de estas perífrasis:',
        sentence: 'Acabei ___ ler o livro, comecei ___ escrever o resumo e continuo ___ estudar para o exame.',
        answers: ['de / a / a', 'de, a, a', 'de a a'],
        hint: 'acabar + ?, começar + ?, continuar + ?',
        speak: 'Acabei de ler o livro, comecei a escrever o resumo e continuo a estudar para o exame.',
        explanation: 'acabar DE + inf.; começar A + inf.; continuar A + inf. (en BR también "continuo estudando").'
      },
      {
        id: 'm11_16', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'Ela perguntou-me: "Vais viajar este verão?" → Em discurso indireto:',
        options: [
          'Ela perguntou-me que ia viajar este verão.',
          'Ela perguntou-me se eu ia viajar naquele verão.',
          'Ela perguntou-me se eu vou viajar este verão.',
          'Ela perguntou-me quando ia viajar este verão.'
        ],
        answer: 1,
        speak: 'Ela perguntou-me se eu ia viajar naquele verão.',
        explanation: 'Preguntas totales (sí/no) pasan con "se": perguntou-me SE + Imperfeito ("ia") + demostrativo adaptado ("naquele verão").'
      },
      {
        id: 'm11_17', moduleId: 11, type: 'mcq', skillTag: 'voz_passiva', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'A ponte estava a ser ___ quando ocorreu a tempestade.',
        options: ['reparar', 'reparada', 'reparado', 'reparando'],
        answer: 1,
        speak: 'A ponte estava a ser reparada quando ocorreu a tempestade.',
        explanation: 'Pasiva progresiva: "estar a ser + participio concordado" ("reparada", femenino porque "a ponte" es femenina!).'
      },
      {
        id: 'm11_18', moduleId: 11, type: 'transform', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'Pasa a Discurso Indireto:',
        source: 'O Rui disse: "Eu gosto muito deste filme."',
        instruction: 'Empieza por "O Rui disse que..."',
        answers: ['O Rui disse que gostava muito daquele filme.', 'O Rui disse que ele gostava muito daquele filme.', 'O Rui disse que gostava muito daquele filme'],
        hint: 'gosto → gostava; deste → daquele',
        speak: 'O Rui disse que gostava muito daquele filme.',
        explanation: 'Presente → Imperfeito (gostava); deste → daquele.'
      },
      {
        id: 'm11_19', moduleId: 11, type: 'mcq', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Qual é o sentido de "andar a + infinitivo" em: "Ultimamente ando a procurar uma casa maior"?',
        options: [
          'Caminar físicamente buscando una casa.',
          'Acción prolongada o repetida en el periodo actual ("llevo tiempo buscando").',
          'Acción que ya terminó definitivamente.',
          'Obligación legal.'
        ],
        answer: 1,
        speak: 'Ultimamente ando a procurar uma casa maior.',
        explanation: '"Andar a + inf." (PT) / "andar + gerúndio" (BR) expresa una actividad en curso durante una temporada.'
      },
      {
        id: 'm11_20', moduleId: 11, type: 'fill', skillTag: 'passiva_sintetica', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Completa el cartel aplicando concordancia de pasiva sintética (vender / reparar):',
        sentence: 'Aqui ___ (vender-se) bicicletas elétricas e ___ (reparar-se) qualquer modelo.',
        answers: ['vendem-se / repara-se', 'vendem-se, repara-se', 'se vendem / se repara'],
        hint: '1.º sujeto plural ("bicicletas") | 2.º sujeto singular ("qualquer modelo")',
        speak: 'Aqui vendem-se bicicletas elétricas e repara-se qualquer modelo.',
        explanation: 'bicicletas elétricas (plural) → vendem-se; qualquer modelo (singular) → repara-se.'
      },
      {
        id: 'm11_21', moduleId: 11, type: 'mcq', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'A minha irmã ___ (está a ponto de) terminar o mestrado em Arquitetura.',
        options: ['está para', 'está prestes a', 'está a acabar em', 'acaba a'],
        answer: 1,
        speak: 'A minha irmã está prestes a terminar o mestrado em Arquitetura.',
        explanation: '"Estar prestes a + infinitivo" = estar a punto de (expresión muy elegante para B1/B2).'
      },
      {
        id: 'm11_22', moduleId: 11, type: 'match', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'Empareja cada marcador del Discurso Direto con su cambio al Discurso Indireto (pasado):',
        pairs: [
          ['hoje', 'nesse / naquele dia'],
          ['amanhã', 'no dia seguinte'],
          ['ontem', 'no dia anterior'],
          ['aqui', 'ali / lá']
        ],
        explanation: 'Estos cuatro cambios deícticos son clave para relatar conversaciones correctamente.'
      },
      {
        id: 'm11_23', moduleId: 11, type: 'mcq', skillTag: 'participios_passiva', errorId: 'err_mais_que_perfeito', difficulty: 3,
        prompt: 'A candidatura da Sofia foi ___ pela comissão, embora o formulário tivesse sido ___ à mão.',
        options: ['aceite / preenchido', 'aceitado / preenchido', 'aceite / preenchendo', 'aceita / preencheu'],
        answer: 0,
        speak: 'A candidatura da Sofia foi aceite pela comissão, embora o formulário tivesse sido preenchido à mão.',
        explanation: 'Con "ser" en PT-PT se usa "aceite" (invariable) y en PT-BR "aceita/aceito". Además observa la pasiva en pluscuamperfecto de subjuntivo: "tivesse sido preenchido".'
      },
      {
        id: 'm11_24', moduleId: 11, type: 'error_hunt', skillTag: 'passiva_sintetica', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Detecta el error de concordancia en este anuncio:',
        segments: ['Precisa-se de técnicos', 'com experiência,', 'mas também aceita-se', 'candidaturas espontâneas.'],
        errorIndex: 2,
        correction: 'mas também se aceitam (ou: aceitam-se)',
        speak: 'Precisa-se de técnicos com experiência, mas também se aceitam candidaturas espontâneas.',
        explanation: '¡Contraste de oro! "Precisa-se DE técnicos" lleva preposición ("de") → sujeto indeterminado, verbo SIEMPRE singular. "Aceitam-se candidaturas" NO lleva preposición → pasiva sintética, concuerda en plural ("se aceitam" por atractor "também").'
      },
      {
        id: 'm11_25', moduleId: 11, type: 'fill', skillTag: 'voz_passiva', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Completa en voz pasiva (Pretérito Perfeito de "construir" + agente):',
        sentence: 'Estas casas tradicionais ___ (construir) ___ (por + os) pescadores no século XIX.',
        answers: ['foram construídas / pelos', 'foram construídas, pelos', 'foram construídas pelos'],
        hint: 'ser (3.ª pl. perfeito) + particípio fem. pl. + por+os',
        speak: 'Estas casas tradicionais foram construídas pelos pescadores no século dezanove.',
        explanation: 'foram construídas (con tilde en í por hiato) + pelos (por + os).'
      },
      {
        id: 'm11_26', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 2,
        prompt: 'Ele garantiu: "Nunca mais cometerei esse erro." → Em discurso indireto:',
        options: [
          'Ele garantiu que nunca mais cometeria aquele erro.',
          'Ele garantiu que nunca mais cometeu esse erro.',
          'Ele garantiu que nunca mais cometerá aquele erro.',
          'Ele garantiu que nunca mais cometesse esse erro.'
        ],
        answer: 0,
        speak: 'Ele garantiu que nunca mais cometeria aquele erro.',
        explanation: 'Futuro ("cometerei") → Condicional ("cometeria"); "esse" → "aquele".'
      },
      {
        id: 'm11_27', moduleId: 11, type: 'order', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Ordena esta frase con perífrasis de repetición:',
        tokens: ['Depois', 'das férias,', 'voltei', 'a praticar', 'natação regularmente.'],
        speak: 'Depois das férias, voltei a praticar natação regularmente.',
        explanation: '"Voltar a + infinitivo" = volver a hacer algo.'
      },
      {
        id: 'm11_28', moduleId: 11, type: 'mcq', skillTag: 'perifrases', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Ao longo do curso, os estudantes ___ melhorar muito a pronúncia.',
        options: ['foram a', 'têm vindo a', 'vieram de', 'estão de'],
        answer: 1,
        speak: 'Ao longo do curso, os estudantes têm vindo a melhorar muito a pronúncia.',
        explanation: '"Vir a + inf." / "ter vindo a + inf." indica un proceso gradual que evoluciona hasta el presente.'
      },
      {
        id: 'm11_29', moduleId: 11, type: 'transform', skillTag: 'voz_passiva', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: 'Pasa a voz pasiva en presente:',
        source: 'Milhões de pessoas falam português no mundo.',
        instruction: 'Empieza por "O português..."',
        answers: ['O português é falado por milhões de pessoas no mundo.', 'O português é falado por milhões de pessoas no mundo'],
        hint: 'é falado por...',
        speak: 'O português é falado por milhões de pessoas no mundo.',
        explanation: 'Presente activo ("falam") → Presente pasivo ("é falado por...").'
      },
      {
        id: 'm11_30', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto', errorId: 'err_discurso_indireto', difficulty: 3,
        prompt: 'A professora perguntou: "Onde compraste este dicionário?" → Em discurso indireto:',
        options: [
          'A professora perguntou-me onde eu tinha comprado aquele dicionário.',
          'A professora perguntou-me se onde eu comprei este dicionário.',
          'A professora perguntou-me onde eu comprava este dicionário.',
          'A professora perguntou-me que onde tinha comprado aquele dicionário.'
        ],
        answer: 0,
        speak: 'A professora perguntou-me onde eu tinha comprado aquele dicionário.',
        explanation: 'Preguntas parciales conservan el interrogativo ("onde", SIN "se" ni "que"), pasan Perfeito → Mais-que-perfeito ("tinha comprado") y "este" → "aquele".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 12: REGISTRO FORMAL/INFORMAL, CULTURA E INTEGRACIÓN B1
  // =========================================================================
  {
    id: 12,
    code: 'M12',
    title: 'Registro Formal, Cultura e Integración B1',
    subtitle: 'Correspondencia oficial, pragmática lusófona y repaso integrador de examen',
    estMinutes: 55,
    level: 'B1 Examen',
    lesson: {
      summary: 'En el examen oficial B1 (DEPLE / Celpe-Bras / EOI) no basta la gramática: se evalúa la adecuación pragmática (saludos, despedidas, cortesía, tono formal vs informal) y la integración de todas las estructuras.',
      blocks: [
        {
          heading: '1. Correspondencia Formal B1 (Reclamación, Solicitud, Trabajo)',
          points: [
            'Saludos: "Exmo.(a) Senhor(a) Diretor(a)," / "Caro(a) Senhor(a)..." / "Prezado(a)..." (BR).',
            'Apertura: "Venho por este meio solicitar / apresentar uma reclamação relativa a...", "Escrevo-lhe com o objetivo de...".',
            'Petición educada: "Gostaria de solicitar...", "Agradecia que me informasse sobre...", "Solicito a vossa melhor atenção para este assunto."',
            'Despedidas formales: "Com os melhores cumprimentos," (PT-PT estándar), "Atenciosamente," (BR/PT), "Sem outro assunto de momento, subscrevo-me atenciosamente,".'
          ]
        },
        {
          heading: '2. Correspondencia Informal B1 (Amigos y Familia)',
          points: [
            'Saludos: "Olá, Ana!" / "Querido Pedro," / "Tudo bem contigo?".',
            'Cuerpo cercano: "Espero que estejas ótimo!", "Escrevo-te para te contar as novidades...", "Que saudades tuas!".',
            'Despedidas: "Um grande abraço,", "Beijinhos,", "Até breve!", "Responde-me assim que puderes!".'
          ]
        },
        {
          heading: '3. Checklist Final Pre-Examen B1',
          points: [
            '1) ¿He mantenido el mismo tratamiento ("tu" o "você") en todo el texto?',
            '2) ¿He contraído todas las preposiciones (no/na/do/da/pelo/pela/à)?',
            '3) ¿He usado Futuro do Conjuntivo tras "quando/se/assim que" y Conjuntivo tras "embora/talvez/para que"?',
            '4) ¿He evitado los 5 falsos amigos mortales (todavia, exquisito, oficina, muy, pero)?'
          ]
        }
      ],
      pitfall: 'En un correo formal NUNCA te despidas con "Beijinhos" ni empieces con "Olá tudo bem?". Y en una carta a tu mejor amigo evita "Venho por este meio subscrever-me"!'
    },
    exercises: [
      {
        id: 'm12_01', moduleId: 12, type: 'mcq', skillTag: 'registro_formal', errorId: 'err_enclise_inicio', difficulty: 1,
        prompt: 'Estás a escrever um e-mail formal ao diretor de uma escola de línguas. Qual é a despedida mais adequada?',
        options: [
          'Beijinhos e até logo!',
          'Com os melhores cumprimentos,',
          'Um abraço forte, amigo,',
          'Tchau, obrigado!'
        ],
        answer: 1,
        speak: 'Com os melhores cumprimentos.',
        explanation: '"Com os melhores cumprimentos," (PT) y "Atenciosamente," (PT/BR) son las despedidas formales por excelencia en B1.'
      },
      {
        id: 'm12_02', moduleId: 12, type: 'mcq', skillTag: 'registro_formal', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Numa carta de reclamação a uma companhia aérea, qual é a abertura mais profissional?',
        options: [
          'Olá pessoal, estou muito chateado com o vosso voo!',
          'Venho por este meio apresentar uma reclamação relativa ao atraso do voo TP402.',
          'Quero dizer-te que o avião atrasou e isso não se faz.',
          'Me escrevo para reclamar do avião ontem.'
        ],
        answer: 1,
        speak: 'Venho por este meio apresentar uma reclamação relativa ao atraso do voo TP402.',
        explanation: '"Venho por este meio + infinitivo" es una fórmula oficial y sumamente natural para cartas formales B1.'
      },
      {
        id: 'm12_03', moduleId: 12, type: 'match', skillTag: 'registro_formal', errorId: 'err_imperativo_tu_voce', difficulty: 1,
        prompt: 'Empareja cada fórmula informal con su equivalente formal B1:',
        pairs: [
          ['Olá, tudo bem?', 'Exmo. Senhor / Caro Senhor,'],
          ['Podes mandar-me o ficheiro?', 'Poderia enviar-me o documento em anexo?'],
          ['Obrigado por tudo!', 'Agradeço desde já a sua atenção.'],
          ['Um abraço, até já!', 'Com os melhores cumprimentos,']
        ],
        explanation: 'Dominar este cambio de registro te permite resolver las dos tareas escritas del examen B1 (una informal y una formal).'
      },
      {
        id: 'm12_04', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_fut_conj_irregulares', difficulty: 3,
        prompt: '[Integración B1] Assim que nós ___ os resultados, ___ uma decisão definitiva, embora alguns colegas ___ dúvidas.',
        options: [
          'recebermos / tomaremos / tenham',
          'recebamos / tomaremos / têm',
          'receberemos / tomamos / tenham',
          'recebermos / tomávamos / tivessem'
        ],
        answer: 0,
        speak: 'Assim que nós recebermos os resultados, tomaremos uma decisão definitiva, embora alguns colegas tenham dúvidas.',
        explanation: 'Combina 3 pilares B1: "assim que" + Futuro do Conjuntivo ("recebermos"), futuro principal ("tomaremos") y "embora" + Presente do Conjuntivo ("tenham").'
      },
      {
        id: 'm12_05', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1', errorId: 'err_proclise_negacao', difficulty: 2,
        prompt: '[Integración B1] Encuentra el único error en este fragmento de correo formal:',
        segments: ['Caro Senhor,', 'envio-lhe em anexo o meu currículo', 'e espero que considere-me', 'para a vaga anunciada.'],
        errorIndex: 2,
        correction: 'e espero que me considere',
        speak: 'Caro Senhor, envio-lhe em anexo o meu currículo e espero que me considere para a vaga anunciada.',
        explanation: 'La conjunción "que" atrae obligatoriamente el pronombre antes del verbo: "que me considere" (próclise).'
      },
      {
        id: 'm12_06', moduleId: 12, type: 'fill', skillTag: 'integracao_b1', errorId: 'err_crase', difficulty: 2,
        prompt: '[Integración B1] Completa con la contracción con crase y el verbo "poder" en Futuro do Conjuntivo:',
        sentence: 'Se ___ (você, poder) comparecer ___ reunião de amanhã, confirme por favor.',
        answers: ['puder / à', 'puder, à', 'puder à'],
        hint: 'poder → ? | comparecer A + A reunião → ?',
        speak: 'Se puder comparecer à reunião de amanhã, confirme por favor.',
        explanation: 'poder → puder (Fut. Conj.); comparecer A + a reunião = à reunião (crase).'
      },
      {
        id: 'm12_07', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: '[Integración B1] Nos últimos dois anos ___ vários cursos online, mas na semana passada ___ uma aula presencial pela primeira vez.',
        options: [
          'fiz / tenho feito',
          'tenho feito / fiz',
          'tinha feito / fazia',
          'faço / tenho feito'
        ],
        answer: 1,
        speak: 'Nos últimos dois anos tenho feito vários cursos online, mas na semana passada fiz uma aula presencial pela primeira vez.',
        explanation: 'Continuidad reciente ("nos últimos dois anos") → Perfeito Composto ("tenho feito"); evento puntual cerrado ("na semana passada") → Perfeito Simples ("fiz").'
      },
      {
        id: 'm12_08', moduleId: 12, type: 'mcq', skillTag: 'pragmatica', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Precisas de recusar educadamente um convite para jantar. Qual é a resposta mais natural e cortês?',
        options: [
          'Não quero ir, estou ocupado.',
          'Adoraria ir, mas infelizmente já tenho um compromisso nesse dia. Fica para a próxima!',
          'Impossível, não vou poder.',
          'Recuso o teu convite por motivos pessoais.'
        ],
        answer: 1,
        speak: 'Adoraria ir, mas infelizmente já tenho um compromisso nesse dia. Fica para a próxima!',
        explanation: '"Adoraria..., mas infelizmente..." + "Fica para a próxima!" es la fórmula idiomática perfecta en situaciones sociales.'
      },
      {
        id: 'm12_09', moduleId: 12, type: 'order', skillTag: 'registro_formal', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Ordena esta frase de cierre de correo formal:',
        tokens: ['Fico', 'ao dispor', 'para', 'qualquer', 'esclarecimento adicional.'],
        speak: 'Fico ao dispor para qualquer esclarecimento adicional.',
        explanation: '"Fico ao dispor" (PT) / "Fico à disposição" (PT/BR) es un cierre impecable para cartas y correos formales.'
      },
      {
        id: 'm12_10', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1', errorId: 'err_haver_impessoal', difficulty: 2,
        prompt: '[Integración B1] Localiza el error gramatical en esta noticia:',
        segments: ['Apesar de terem havido', 'vários atrasos nos voos,', 'todos os passageiros', 'chegaram ao destino em segurança.'],
        errorIndex: 0,
        correction: 'Apesar de ter havido',
        speak: 'Apesar de ter havido vários atrasos nos voos, todos os passageiros chegaram ao destino em segurança.',
        explanation: '"Haver" existencial es IMPERSONAL y contagia su singular al auxiliar "ter": "Apesar de TER havido vários atrasos" (nunca "terem havido")!'
      },
      {
        id: 'm12_11', moduleId: 12, type: 'mcq', skillTag: 'cultura_lusofona', errorId: 'err_falsos_amigos_lexico', difficulty: 1,
        prompt: 'A CPLP (Comunidade dos Países de Língua Portuguesa) reúne países de vários continentes. Qual destes grupos pertence integralmente à CPLP?',
        options: [
          'Portugal, Brasil, Angola, Moçambique, Cabo Verde',
          'Portugal, Brasil, Argentina, Angola, Macau',
          'Portugal, Espanha, Brasil, Cabo Verde, Timor-Leste',
          'Brasil, Angola, Uruguai, Guiné-Bissau, São Tomé e Príncipe'
        ],
        answer: 0,
        explanation: 'Los 9 estados miembros de la CPLP son Portugal, Brasil, Angola, Moçambique, Cabo Verde, Guiné-Bissau, São Tomé e Príncipe, Timor-Leste y Guiné Equatorial.'
      },
      {
        id: 'm12_12', moduleId: 12, type: 'fill', skillTag: 'integracao_b1', errorId: 'err_imp_conjuntivo_ra', difficulty: 3,
        prompt: '[Integración B1] Completa la condicional irreal (saber / evitar):',
        sentence: 'Se nós ___ (saber) antes do encerramento da estrada, ___ (evitar) este desvio.',
        answers: ['soubéssemos / teríamos evitado', 'soubéssemos / evitaríamos', 'tivéssemos sabido / teríamos evitado', 'soubéssemos, evitaríamos'],
        hint: 'Se + Imp. Conj. (nós) + Condicional',
        speak: 'Se nós tivéssemos sabido antes do encerramento da estrada, teríamos evitado este desvio.',
        explanation: 'Acepta Tipo 2 ("soubéssemos / evitaríamos") o Tipo 3 ("tivéssemos sabido / teríamos evitado"). ¡Nunca "-ra"!'
      },
      {
        id: 'm12_13', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_todavia_falso_conector', difficulty: 2,
        prompt: '[Integración B1] O restaurante tem ótimas críticas; ___, ___ não consegui reservar mesa para sábado.',
        options: ['ainda / todavia', 'todavia / ainda', 'portanto / todavia', 'mas / todavia'],
        answer: 1,
        speak: 'O restaurante tem ótimas críticas; todavia, ainda não consegui reservar mesa para sábado.',
        explanation: 'Prueba de fuego del doble falso amigo: "todavia" (= sin embargo) + "ainda" (= todavía/aún).'
      },
      {
        id: 'm12_14', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_clitico_lo_no', difficulty: 3,
        prompt: '[Integración B1] Comprámos os bilhetes online, imprimimo-___ em casa e guardámo-___ na mochila.',
        options: ['os / os', 'los / los', 'nos / nos', 'lhes / lhes'],
        answer: 1,
        speak: 'Comprámos os bilhetes online, imprimimo-los em casa e guardámo-los na mochila.',
        explanation: 'imprimimos + os = imprimimo-los; guardámos + os = guardámo-los (cae la -s final y "os" pasa a "-los").'
      },
      {
        id: 'm12_15', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1', errorId: 'err_vir_vs_ver_fut_conj', difficulty: 3,
        prompt: '[Integración B1] Detecta el error verbal en esta frase:',
        segments: ['Quando vocês', 'vierem a minha nova', 'exposição de fotografia,', 'digam-me o que acharam!'],
        errorIndex: 1,
        correction: 'virem a minha nova',
        speak: 'Quando vocês virem a minha nova exposição de fotografia, digam-me o que acharam!',
        explanation: 'Una exposición se VE (ver → virem), no se viene (vir → vierem). Sin preposición "a" porque "exposição" es objeto directo de "ver"!'
      },
      {
        id: 'm12_16', moduleId: 12, type: 'fill', skillTag: 'integracao_b1', errorId: 'err_infinitivo_pessoal', difficulty: 2,
        prompt: '[Integración B1] Completa con Infinitivo Pessoal ("ir") y Futuro do Conjuntivo ("ir"):',
        sentence: 'Antes de vocês ___ (ir) de férias, avisem-me quando ___ (ir) voltar ao trabalho.',
        answers: ['irem / forem', 'irem, forem', 'irem forem'],
        hint: 'Antes de + Inf. Pessoal | quando (futuro) + Fut. Conj.',
        speak: 'Antes de vocês irem de férias, avisem-me quando forem voltar ao trabalho.',
        explanation: 'Infinitivo Pessoal es regular ("irem"); Futuro do Conjuntivo es irregular ("forem").'
      },
      {
        id: 'm12_17', moduleId: 12, type: 'mcq', skillTag: 'pragmatica', errorId: 'err_falsos_amigos_lexico', difficulty: 2,
        prompt: 'Num diálogo oral B1, queres expressar acordo parcial antes de dar um contra-argumento. Qual é a melhor frase?',
        options: [
          'Tens razão em parte; contudo, convém considerar também os custos.',
          'Estás errado e não concordo nada.',
          'Sim, portanto não concordo contigo.',
          'Embora tens razão, eu penso diferente.'
        ],
        answer: 0,
        speak: 'Tens razão em parte; contudo, convém considerar também os custos.',
        explanation: 'Expresar acuerdo parcial ("Tens razão em parte / Concordo até certo ponto; contudo...") demuestra madurez comunicativa B1.'
      },
      {
        id: 'm12_18', moduleId: 12, type: 'transform', skillTag: 'registro_formal', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Transforma esta frase informal en registro formal (usando "Gostaria de" y "informações"):',
        source: 'Quero saber mais coisas sobre o curso.',
        instruction: 'Reescribe empezando por "Gostaria de obter..."',
        answers: ['Gostaria de obter mais informações sobre o curso.', 'Gostaria de obter mais informações sobre o curso'],
        hint: 'Gostaria de obter mais informações sobre o curso.',
        speak: 'Gostaria de obter mais informações sobre o curso.',
        explanation: 'Cambiar "quero saber coisas" por "gostaria de obter informações" eleva de inmediato el registro al nivel B1.'
      },
      {
        id: 'm12_19', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_regencia_verbos', difficulty: 2,
        prompt: '[Integración B1] Ainda me lembro ___ dia em que assistimos ___ primeiro concerto juntos.',
        options: ['o / o', 'do / ao', 'no / pelo', 'do / o'],
        answer: 1,
        speak: 'Ainda me lembro do dia em que assistimos ao primeiro concerto juntos.',
        explanation: 'lembrar-se DE + o = do; assistir (presenciar) A + o = ao.'
      },
      {
        id: 'm12_20', moduleId: 12, type: 'match', skillTag: 'pragmatica', errorId: 'err_pero_entonces_portunhol', difficulty: 2,
        prompt: 'Asocia cada función comunicativa B1 con la expresión más natural:',
        pairs: [
          ['Dar una opinión matizada', 'A meu ver, ... / Na minha opinião, ...'],
          ['Pedir aclaración', 'Importa-se de explicar melhor esse ponto?'],
          ['Agradecer formalmente', 'Agradeço desde já a sua colaboração.'],
          ['Proponer una solución', 'Que tal se adotássemos uma medida mista?']
        ],
        explanation: 'Fórmulas pragmáticas listas para usar tanto en la expresión escrita como en la prueba oral.'
      },
      {
        id: 'm12_21', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: '[Integración B1] Detecta la incoherencia en esta carta a un amigo (registro "tu"):',
        segments: ['Querido Tiago,', 'espero que estejas bem!', 'Quando vieres a Lisboa,', 'traga o teu livro de fotografias.'],
        errorIndex: 3,
        correction: 'traz o teu livro de fotografias.',
        speak: 'Querido Tiago, espero que estejas bem! Quando vieres a Lisboa, traz o teu livro de fotografias.',
        explanation: 'Todo el mensaje está en "tu" (estejas, vieres, teu), así que el imperativo debe ser "traz" (tu), no "traga" (você).'
      },
      {
        id: 'm12_22', moduleId: 12, type: 'fill', skillTag: 'integracao_b1', errorId: 'err_ha_vs_a_tempo', difficulty: 2,
        prompt: '[Integración B1] Completa con "há", "fica" y "daqui a":',
        sentence: 'O hotel ___ junto ao mar; abriu ___ cinco anos e vamos lá ___ duas semanas.',
        answers: ['fica / há / daqui a', 'fica, há, daqui a', 'fica há daqui a'],
        hint: 'ubicación fija | tiempo pasado | tiempo futuro',
        speak: 'O hotel fica junto ao mar; abriu há cinco anos e vamos lá daqui a duas semanas.',
        explanation: 'Tres pilares del Módulo 8 integrados en una sola frase.'
      },
      {
        id: 'm12_23', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: '[Integración B1] Não acredito que o técnico ___ resolver a avaria sem que nós ___ o aparelho à loja.',
        options: ['consegue / levamos', 'consiga / levemos', 'conseguirá / levarmos', 'consiga / levamos'],
        answer: 1,
        speak: 'Não acredito que o técnico consiga resolver a avaria sem que nós levemos o aparelho à loja.',
        explanation: 'Tanto "Não acredito que" como "sem que" activan Presente do Conjuntivo: consiga / levemos.'
      },
      {
        id: 'm12_24', moduleId: 12, type: 'order', skillTag: 'integracao_b1', errorId: 'err_apesar_de_vs_embora', difficulty: 2,
        prompt: '[Integración B1] Ordena esta frase compleja:',
        tokens: ['Apesar de', 'terem surgido', 'alguns obstáculos,', 'concluímos o projeto', 'dentro do prazo.'],
        speak: 'Apesar de terem surgido alguns obstáculos, concluímos o projeto dentro do prazo.',
        explanation: '"Apesar de" + Infinitivo Pessoal Composto ("terem surgido") es una estructura de nivel B1 sólido.'
      },
      {
        id: 'm12_25', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_ortografia_genero', difficulty: 2,
        prompt: '[Integración B1] Qual destas frases NÃO tem nenhum erro de género, ortografia ou gramática?',
        options: [
          'A viagem de comboio foi muito tranquila e a paisagem era deslumbrante.',
          'O viagem de comboio foi muy tranquila e a paisagem era deslumbrante.',
          'A viagem de comboio foi muita tranquila e o paisagem era deslumbrante.',
          'A viagem de comboio foi muito tranqüila e a paisagem era deslumbrante.'
        ],
        answer: 0,
        speak: 'A viagem de comboio foi muito tranquila e a paisagem era deslumbrante.',
        explanation: 'Reúne 4 aciertos: "a viagem" (fem.), "muito" (invariable), "tranquila" (sin diéresis, AO90) y "a paisagem" (fem.).'
      },
      {
        id: 'm12_26', moduleId: 12, type: 'fill', skillTag: 'integracao_b1', errorId: 'err_discurso_indireto', difficulty: 3,
        prompt: '[Integración B1] Pasa a discurso indirecto: O médico disse-me: "Tome este xarope hoje."',
        sentence: 'O médico disse-me que ___ (tomar) ___ (aquele) xarope ___ (nesse dia).',
        answers: ['tomasse / aquele / nesse dia', 'tomasse, aquele, nesse dia', 'tomasse / aquele / naquele dia'],
        hint: 'Imperativo → Imp. Conj.; este → aquele; hoje → nesse/naquele dia',
        speak: 'O médico disse-me que tomasse aquele xarope nesse dia.',
        explanation: 'Transformación completa de discurso indirecto con imperativo y deícticos.'
      },
      {
        id: 'm12_27', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_lhe_vs_o', difficulty: 2,
        prompt: '[Integración B1] Quando ___ a diretora no corredor, ___ os parabéns pelo prémio.',
        options: ['vi / dei-lhe', 'ver / dei-a', 'vi / dei-a', 'vejo / lhe dei'],
        answer: 0,
        speak: 'Quando vi a diretora no corredor, dei-lhe os parabéns pelo prémio.',
        explanation: 'Pasado puntual ("Quando vi") + "dar os parabéns A alguém" (OI → "dei-lhe").'
      },
      {
        id: 'm12_28', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1', errorId: 'err_contracao_em', difficulty: 2,
        prompt: '[Integración B1] Encuentra el error oculto:',
        segments: ['O museu fica', 'na praça central,', 'mas infelizmente fecha', 'em os dias de feriado.'],
        errorIndex: 3,
        correction: 'nos dias de feriado.',
        speak: 'O museu fica na praça central, mas infelizmente fecha nos dias de feriado.',
        explanation: 'em + os = nos (contracción obligatoria).'
      },
      {
        id: 'm12_29', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_talvez_indicativo', difficulty: 2,
        prompt: '[Integración B1] Talvez nós ___ de mudar a data da viagem caso os bilhetes ___ demasiado caros.',
        options: ['temos / ficam', 'tenhamos / fiquem', 'teremos / ficarem', 'tenhamos / ficam'],
        answer: 1,
        speak: 'Talvez nós tenhamos de mudar a data da viagem caso os bilhetes fiquem demasiado caros.',
        explanation: 'Tanto "talvez" (antepuesto) como "caso" exigen Presente do Conjuntivo: tenhamos / fiquem.'
      },
      {
        id: 'm12_30', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1', errorId: 'err_perifrase_gerundio', difficulty: 2,
        prompt: '[Integración B1] Eles já ___ trabalhar juntos há cinco anos e nunca ___ de colaborar em novos projetos.',
        options: ['costumam / deixaram', 'costumam de / deixaram', 'estão a / voltaram de', 'têm / deixaram a'],
        answer: 0,
        speak: 'Eles já costumam trabalhar juntos há cinco anos e nunca deixaram de colaborar em novos projetos.',
        explanation: '"Costumar + inf." (sin preposición) + "deixar de + inf.".'
      }
    ]
  }
];
