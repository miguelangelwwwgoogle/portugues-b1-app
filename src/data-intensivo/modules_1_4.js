// B1 Intensivo — Módulos 1 a 4: Teoría avanzada + 120 ejercicios exigentes B1+

export const MODULES_INT_1_4 = [
  // =========================================================================
  // MÓDULO 1+: REGÊNCIA AVANÇADA E CRASE COMPLEXA
  // =========================================================================
  {
    id: 1,
    code: 'M1+',
    title: 'Regência Avançada e Crase Complexa',
    subtitle: 'preferir X a Y, implicar, ao encontro vs de encontro, à medida que, à qual',
    estMinutes: 55,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Superado el B1 básico, los exámenes exigentes evalúan matices de regencia que cambian el significado del verbo y casos finos de crase ante pronombres y locuciones.',
      blocks: [
        {
          heading: '1. Verbos trampa de regencia en nivel B1+',
          points: [
            'preferir: SIEMPRE "preferir [algo] A [outra coisa]" y SIN intensificador (*preferir mais / do que ❌). Ej: "Prefiro ler a ver televisão."',
            'implicar (= acarrear/conllevar): transitivo directo, SIN "em" ("Esta decisão implica custos elevados").',
            'aspirar (= pretender un cargo): exige "a" ("Ele aspira ao cargo de diretor"). Sin "a" significa respirar/inhalar ("aspirar o pó").',
            'visar (= tener como objetivo): exige "a" ante sustantivo ("O plano visa à inclusão / ao crescimento").',
            'ir ao encontro de (= coincidir/favorecer) vs ir de encontro a (= chocar/oponerse).'
          ]
        },
        {
          heading: '2. Locuciones con y sin crase que confunden hasta a nativos',
          points: [
            'à medida que (SIEMPRE con crase = a medida que, proporción) vs na medida em que (causa = dado que). ¡Nunca *"à medida em que"*!',
            'Locuciones femeninas con crase: às custas de, à toa, à frente de, à disposição de, à altura de, à espera de, às avessas, à vontade.',
            'Sin crase: frente a, face a, graças a (salvo con art. femenino: "graças à equipa"), devido a (+ masc./sin art. vs "devido à greve"), dia a dia, cara a cara, gota a gota.'
          ]
        },
        {
          heading: '3. Crase ante demostrativos (àquele) y relativos (à qual)',
          points: [
            'Si el verbo rige "a" (referir-se a, aludir a, obedecer a, assistir a, recorrer a) + "aquele/aquela/aquilo" → lleva crase obligatoria: "Refiro-me àquele artigo", "Assisti àquela peça".',
            'Con el relativo "a qual / as quais": cambia el antecedente por masculino; si dice "ao qual", en femenino es "à qual": "A norma à qual obedecemos".'
          ]
        }
      ],
      pitfall: 'Dos trampas mortales en redacciones B1+: decir *"vai de encontro às nossas ideias"* creyendo que significa apoyo (¡significa exactamente lo contrario: oposición/choque!) y escribir *"prefiro mais X do que Y"*.'
    },
    exercises: [
      {
        id: 'i1_01', moduleId: 1, type: 'mcq', skillTag: 'preferir_regencia', errorId: 'int_preferir_a', difficulty: 2,
        prompt: 'Qual das frases segue rigorosamente a norma culta quanto ao verbo "preferir"?',
        options: [
          'Prefiro muito mais estudar de manhã do que à noite.',
          'Prefiro estudar de manhã do que à noite.',
          'Prefiro estudar de manhã a estudar à noite.',
          'Prefiro mais o inverno do que o verão.'
        ],
        answer: 2,
        speak: 'Prefiro estudar de manhã a estudar à noite.',
        explanation: '"Preferir" no admite "mais/muito mais" ni "do que": siempre "preferir X a Y".'
      },
      {
        id: 'i1_02', moduleId: 1, type: 'error_hunt', skillTag: 'implicar_regencia', errorId: 'int_implicar_sem_em', difficulty: 2,
        prompt: 'Detecta el error de regencia verbal:',
        segments: ['A adoção de energias limpas', 'implica em investimentos', 'elevados a curto prazo,', 'mas compensa no futuro.'],
        errorIndex: 1,
        correction: 'implica investimentos',
        speak: 'A adoção de energias limpas implica investimentos elevados a curto prazo, mas compensa no futuro.',
        explanation: 'Con el sentido de acarrear/suponer, "implicar" es transitivo directo (sin preposición "em").'
      },
      {
        id: 'i1_03', moduleId: 1, type: 'mcq', skillTag: 'encontro_regencia', errorId: 'int_encontro_a', difficulty: 2,
        prompt: 'A nova política ambiental satisfaz totalmente as nossas reivindicações; ou seja, vai ___ nossos objetivos.',
        options: ['de encontro aos', 'ao encontro dos', 'em encontro dos', 'de encontro dos'],
        answer: 1,
        speak: 'A nova política ambiental vai ao encontro dos nossos objetivos.',
        explanation: 'Coincidir / favorecer = "ir ao encontro de". Oponerse / chocar = "ir de encontro a".'
      },
      {
        id: 'i1_04', moduleId: 1, type: 'fill', skillTag: 'medida_que', errorId: 'int_a_medida_que', difficulty: 2,
        prompt: 'Completa diferenciando proporción y causa ("à medida que" / "na medida em que"):',
        sentence: '___ a tecnologia avança, surgem novos empregos, ___ a economia se digitaliza.',
        answers: ['À medida que / na medida em que', 'À medida que, na medida em que'],
        hint: 'proporción (con crase) | causa ("en la medida en que")',
        speak: 'À medida que a tecnologia avança, surgem novos empregos, na medida em que a economia se digitaliza.',
        explanation: '"À medida que" = progresión paralela; "na medida em que" = causa/justificación.'
      },
      {
        id: 'i1_05', moduleId: 1, type: 'mcq', skillTag: 'crase_relativo', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'A instituição ___ recorremos respondeu prontamente ___ solicitação enviada ontem.',
        options: ['a qual / a', 'à qual / à', 'na qual / à', 'à qual / a'],
        answer: 1,
        speak: 'A instituição à qual recorremos respondeu prontamente à solicitação enviada ontem.',
        explanation: 'recorrer A + a qual = à qual (masc.: "ao qual"); responder A + a solicitação = à solicitação.'
      },
      {
        id: 'i1_06', moduleId: 1, type: 'mcq', skillTag: 'visar_aspirar', errorId: 'int_visar_aspirar', difficulty: 2,
        prompt: 'Desde jovem, a Clara aspira ___ uma carreira diplomática e o seu mestrado visa ___ especialização europeia.',
        options: ['ø / a', 'a / à', 'à / a', 'em / à'],
        answer: 1,
        speak: 'Desde jovem, a Clara aspira a uma carreira diplomática e o seu mestrado visa à especialização europeia.',
        explanation: 'Ante indefinido "uma" NO hay crase ("aspira a uma carreira"); ante "a especialização" SÍ hay crase ("visa à especialização").'
      },
      {
        id: 'i1_07', moduleId: 1, type: 'error_hunt', skillTag: 'encontro_regencia', errorId: 'int_encontro_a', difficulty: 3,
        prompt: 'Identifica la expresión usada con el sentido opuesto al contexto:',
        segments: ['Ficámos muito satisfeitos', 'porque a proposta salarial', 'veio de encontro às', 'nossas expectativas iniciais.'],
        errorIndex: 2,
        correction: 'veio ao encontro das',
        speak: 'Ficámos muito satisfeitos porque a proposta salarial veio ao encontro das nossas expectativas iniciais.',
        explanation: 'Si quedaron satisfechos, la propuesta coincidió con sus expectativas → "ao encontro das" (no "de encontro às", que significa chocar contra!).'
      },
      {
        id: 'i1_08', moduleId: 1, type: 'fill', skillTag: 'crase_aquele', errorId: 'int_crase_relativo', difficulty: 2,
        prompt: 'Aplica crase o no según el verbo ("assistir" vs "visitar" + "aquele"):',
        sentence: 'Não assisti ___ debate, mas visitei ___ exposição no sábado passado.',
        answers: ['àquele / aquela', 'àquele, aquela', 'àquele aquela'],
        hint: 'assistir A + aquele | visitar (sin prep.) + aquela',
        speak: 'Não assisti àquele debate, mas visitei aquela exposição no sábado passado.',
        explanation: '"Assistir" (presenciar) rige "a" → "àquele debate". "Visitar" es transitivo directo → "aquela exposição" (sin crase).'
      },
      {
        id: 'i1_09', moduleId: 1, type: 'match', skillTag: 'regencia_pares', errorId: 'int_visar_aspirar', difficulty: 2,
        prompt: 'Relaciona cada construcción verbal con su significado exacto:',
        pairs: [
          ['aspirar o ar puro', 'respirar / inhalar'],
          ['aspirar ao cargo', 'pretender / desear un puesto'],
          ['assistir ao filme', 'ver / presenciar'],
          ['assistir o doente', 'prestar asistencia / cuidar']
        ],
        explanation: 'En portugués culto, la presencia o ausencia de la preposición "a" cambia totalmente el significado de "aspirar" y "assistir".'
      },
      {
        id: 'i1_10', moduleId: 1, type: 'mcq', skillTag: 'crase_locucoes', errorId: 'int_a_medida_que', difficulty: 2,
        prompt: 'Escolhe a opção em que o acento grave (crase) está 100% correto:',
        options: [
          'Ficámos cara à cara e falámos à vontade.',
          'Ficámos cara a cara e falámos à vontade.',
          'Ficámos à frente da loja à espera de uma amiga à pé.',
          'A loja vende à prazo mas entrega à domicílio.'
        ],
        answer: 1,
        speak: 'Ficámos cara a cara e falámos à vontade.',
        explanation: 'Palabras repetidas ("cara a cara", "dia a dia") y masculinos ("a pé", "a prazo", "a domicílio") NUNCA llevan crase. "À vontade" sí lleva crase.'
      },
      {
        id: 'i1_11', moduleId: 1, type: 'transform', skillTag: 'preferir_regencia', errorId: 'int_preferir_a', difficulty: 2,
        prompt: 'Corrige esta frase coloquial pasándola a norma culta B1+:',
        source: 'Eu prefiro mais o silêncio do campo do que o barulho da cidade.',
        instruction: 'Elimina "mais" y sustituye "do que" por "a/ao":',
        answers: ['Eu prefiro o silêncio do campo ao barulho da cidade.', 'Prefiro o silêncio do campo ao barulho da cidade.', 'Eu prefiro o silêncio do campo ao barulho da cidade'],
        hint: 'a + o barulho = ao barulho',
        speak: 'Eu prefiro o silêncio do campo ao barulho da cidade.',
        explanation: 'Con artículo masculino "o barulho", "preferir X a + o Y" forma "ao barulho".'
      },
      {
        id: 'i1_12', moduleId: 1, type: 'mcq', skillTag: 'crase_distancia_casa', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'Contraste de "casa" e "terra": "Regressei ___ casa cedo, mas ontem fui ___ casa dos meus avós."',
        options: ['à / a', 'a / à', 'à / à', 'a / a'],
        answer: 1,
        speak: 'Regressei a casa cedo, mas ontem fui à casa dos meus avós.',
        explanation: '"Casa" sin especificador (= mi propio hogar) NO lleva artículo ni crase ("voltei a casa"). Cuando va especificada ("a casa dos meus avós") SÍ lleva crase ("fui à casa dos meus avós").'
      },
      {
        id: 'i1_13', moduleId: 1, type: 'error_hunt', skillTag: 'medida_que', errorId: 'int_a_medida_que', difficulty: 2,
        prompt: 'Detecta la locución híbrida incorrecta:',
        segments: ['O trânsito melhorou', 'à medida em que', 'foram criadas', 'mais linhas de metro.'],
        errorIndex: 1,
        correction: 'à medida que (ou: na medida em que)',
        speak: 'O trânsito melhorou à medida que foram criadas mais linhas de metro.',
        explanation: 'La mezcla *"à medida em que"* no existe: es "à medida que" (proporción) o "na medida em que" (causa).'
      },
      {
        id: 'i1_14', moduleId: 1, type: 'fill', skillTag: 'regencia_nominal', errorId: 'int_visar_aspirar', difficulty: 2,
        prompt: 'Completa con las preposiciones correctas de regencia nominal (apto / favorável):',
        sentence: 'O candidato está apto ___ o cargo e mostrou-se favorável ___ reforma proposta.',
        answers: ['para / à', 'a / à', 'para, à', 'a, à'],
        hint: 'apto para/a | favorável A + A reforma',
        speak: 'O candidato está apto para o cargo e mostrou-se favorável à reforma proposta.',
        explanation: '"Apto a/para"; "favorável a" + "a reforma" = "favorável à reforma" (con crase).'
      },
      {
        id: 'i1_15', moduleId: 1, type: 'order', skillTag: 'crase_relativo', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'Ordena esta oración formal con crase en el pronombre relativo:',
        tokens: ['A cláusula', 'à qual', 'me referi', 'consta', 'no terceiro parágrafo.'],
        speak: 'A cláusula à qual me referi consta no terceiro parágrafo.',
        explanation: '"Referir-se a" proyecta la preposición delante de "a qual" → "à qual me referi".'
      },
      {
        id: 'i1_16', moduleId: 1, type: 'mcq', skillTag: 'regencia_esquecer', errorId: 'int_implicar_sem_em', difficulty: 2,
        prompt: 'Regra de "esquecer" e "lembrar": qual par está AMBOS corretos?',
        options: [
          'Esqueci do livro / Esqueci-me o livro.',
          'Esqueci o livro / Esqueci-me do livro.',
          'Lembrei do teu nome / Lembrei-me o teu nome.',
          'Esqueci-me a chave / Lembrei da reunião.'
        ],
        answer: 1,
        speak: 'Esqueci o livro. Esqueci-me do livro.',
        explanation: 'En norma culta hay simetría exacta: SIN pronombre → SIN "de" ("esqueci o livro"); CON pronombre → CON "de" ("esqueci-me do livro").'
      },
      {
        id: 'i1_17', moduleId: 1, type: 'fill', skillTag: 'encontro_regencia', errorId: 'int_encontro_a', difficulty: 3,
        prompt: 'Completa con "ao encontro de" o "de encontro a" (choque/oposición):',
        sentence: 'As declarações do ministro foram ___ que prometera na campanha, gerando fortes críticas.',
        answers: ['de encontro ao', 'de encontro àquilo'],
        hint: 'contradicción / oposición + o que',
        speak: 'As declarações do ministro foram de encontro ao que prometera na campanha, gerando fortes críticas.',
        explanation: 'Como contradijeron lo prometido y generaron críticas, es oposición → "de encontro ao que".'
      },
      {
        id: 'i1_18', moduleId: 1, type: 'mcq', skillTag: 'crase_facultativa', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'Em qual destas frases a crase é FACULTATIVA (tanto faz "a" como "à") segundo a gramática normativa?',
        options: [
          'Entreguei o relatório à diretora.',
          'Chegámos à uma hora da tarde.',
          'Enviei o convite à minha colega. (ou: a minha colega)',
          'O curso destina-se à jovens adultos.'
        ],
        answer: 2,
        speak: 'Enviei o convite à minha colega.',
        explanation: 'Los 3 casos clásicos de crase facultativa son: 1) antes de posesivo femenino singular ("a/à minha colega"), 2) antes de nombre propio femenino ("a/à Maria"), 3) después de "até" ("até a/à porta").'
      },
      {
        id: 'i1_19', moduleId: 1, type: 'error_hunt', skillTag: 'preferir_regencia', errorId: 'int_preferir_a', difficulty: 2,
        prompt: 'Localiza el error de regencia:',
        segments: ['Em geral,', 'os leitores jovens', 'preferem ler no ecrã', 'do que em papel.'],
        errorIndex: 3,
        correction: 'a ler em papel.',
        speak: 'Em geral, os leitores jovens preferem ler no ecrã a ler em papel.',
        explanation: 'Con "preferir", jamás "do que": siempre preposición "a".'
      },
      {
        id: 'i1_20', moduleId: 1, type: 'mcq', skillTag: 'regencia_pagar_perdoar', errorId: 'int_visar_aspirar', difficulty: 3,
        prompt: 'Regra culta de "pagar" e "perdoar" (coisa = OD, pessoa = OI):',
        options: [
          'Já paguei ao fornecedor e paguei a fatura ontem.',
          'Já paguei o fornecedor e paguei à fatura ontem.',
          'Perdoei o meu irmão e perdoei ao erro.',
          'Paguei-o ontem (ao médico).'
        ],
        answer: 0,
        speak: 'Já paguei ao fornecedor e paguei a fatura ontem.',
        explanation: 'Con "pagar" y "perdoar": la COSA va sin preposición ("paguei a fatura", "perdoei a ofensa") y la PERSONA lleva "a" ("paguei ao fornecedor / paguei-lhe", "perdoei ao amigo").'
      },
      {
        id: 'i1_21', moduleId: 1, type: 'match', skillTag: 'crase_locucoes', errorId: 'int_a_medida_que', difficulty: 2,
        prompt: 'Empareja cada locución con su significado o uso correcto:',
        pairs: [
          ['à toa', 'sin motivo / en vano'],
          ['às custas de', 'a expensas de'],
          ['à medida que', 'progresión proporcional'],
          ['na medida em que', 'causa (= dado que)']
        ],
        explanation: 'Cuatro locuciones de uso constante en artículos periodísticos y textos B1+.'
      },
      {
        id: 'i1_22', moduleId: 1, type: 'fill', skillTag: 'implicar_regencia', errorId: 'int_implicar_sem_em', difficulty: 2,
        prompt: 'Completa con el verbo "obedecer" (prep.) y "implicar" (sin prep.):',
        sentence: 'Quem não obedece ___ normas de segurança pode causar erros que implicam ___ sanções graves.',
        answers: ['às / ø', 'às / —', 'às'],
        hint: 'Escribe solo la contracción del primer hueco (el segundo NO lleva preposición!)',
        speak: 'Quem não obedece às normas de segurança pode causar erros que implicam sanções graves.',
        explanation: '"Obedecer" exige "a" → "obedece às normas". "Implicar" no lleva preposición → "implicam sanções graves".'
      },
      {
        id: 'i1_23', moduleId: 1, type: 'mcq', skillTag: 'crase_plural', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'Atenção ao "a" singular antes de palavra feminina plural: "Não me refiro ___ pessoas que conheço pouco."',
        options: ['à', 'a', 'as', 'àquelas a'],
        answer: 1,
        speak: 'Não me refiro a pessoas que conheço pouco.',
        explanation: 'Regla de oro de la crase: "A" en singular antes de sustantivo plural femenino ("a pessoas", "a empresas") NUNCA lleva crase (porque no hay artículo "as"; con artículo sería "às pessoas").'
      },
      {
        id: 'i1_24', moduleId: 1, type: 'transform', skillTag: 'regencia_esquecer', errorId: 'int_implicar_sem_em', difficulty: 2,
        prompt: 'Reescribe esta frase usando la forma pronominal "esquecer-se de":',
        source: 'Nunca esqueci o teu conselho.',
        instruction: 'Atención a la próclise por "nunca" y a la preposición "de":',
        answers: ['Nunca me esqueci do teu conselho.', 'Nunca me esqueci do teu conselho'],
        hint: 'nunca + me + esqueci + do...',
        speak: 'Nunca me esqueci do teu conselho.',
        explanation: 'Forma pronominal exige "me" antes del verbo (por "nunca") y preposición "de" ("do teu conselho").'
      },
      {
        id: 'i1_25', moduleId: 1, type: 'mcq', skillTag: 'regencia_chegar', errorId: 'int_visar_aspirar', difficulty: 2,
        prompt: 'Na escrita formal B1+, qual opção usa a regência normativa de "chegar" e "namorar"?',
        options: [
          'Cheguei no escritório cedo; o Rui namora com a Sofia.',
          'Cheguei ao escritório cedo; o Rui namora a Sofia.',
          'Cheguei em o escritório; o Rui namora à Sofia.',
          'Cheguei pelo escritório; o Rui namora de Sofia.'
        ],
        answer: 1,
        speak: 'Cheguei ao escritório cedo; o Rui namora a Sofia.',
        explanation: 'En norma culta escrita: "chegar A um lugar" ("cheguei ao escritório") y "namorar alguém" (sin "com", aunque en habla coloquial se oiga mucho "namorar com").'
      },
      {
        id: 'i1_26', moduleId: 1, type: 'error_hunt', skillTag: 'crase_plural', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'Encuentra el error de crase en este aviso profesional:',
        segments: ['O seminário destina-se', 'à profissionais de saúde', 'que trabalhem', 'em hospitais públicos.'],
        errorIndex: 1,
        correction: 'a profissionais de saúde',
        speak: 'O seminário destina-se a profissionais de saúde que trabalhem em hospitais públicos.',
        explanation: '"A" singular ante sustantivo plural sin artículo jamás lleva crase ("a profissionais").'
      },
      {
        id: 'i1_27', moduleId: 1, type: 'fill', skillTag: 'crase_aquele', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'Completa con crase en "aquele/aquilo" (referir-se a / obedecer a):',
        sentence: 'Não me referia ___ que disseste ontem, mas sim ___ regulamento antigo.',
        answers: ['àquilo / àquele', 'àquilo, àquele', 'àquilo àquele'],
        hint: 'a + aquilo | a + aquele',
        speak: 'Não me referia àquilo que disseste ontem, mas sim àquele regulamento antigo.',
        explanation: 'referir-se A + aquilo = àquilo; A + aquele = àquele.'
      },
      {
        id: 'i1_28', moduleId: 1, type: 'mcq', skillTag: 'regencia_nominal', errorId: 'int_visar_aspirar', difficulty: 2,
        prompt: 'Este modelo de telefone é compatível ___ o sistema atual, mas alheio ___ atualizações antigas.',
        options: ['a / de', 'com / às', 'em / pelas', 'com / das'],
        answer: 1,
        speak: 'Este modelo de telefone é compatível com o sistema atual, mas alheio às atualizações antigas.',
        explanation: 'Regencia nominal B1+: compatível COM; alheio A (+ as = às); análogo A; equivalente A; ávido DE/POR.'
      },
      {
        id: 'i1_29', moduleId: 1, type: 'order', skillTag: 'preferir_regencia', errorId: 'int_preferir_a', difficulty: 2,
        prompt: 'Ordena esta frase normativa con "preferir":',
        tokens: ['Muitos cidadãos', 'preferem', 'os transportes públicos', 'ao', 'automóvel privado.'],
        speak: 'Muitos cidadãos preferem os transportes públicos ao automóvel privado.',
        explanation: 'Estructura culta impecable: preferir X a/ao Y.'
      },
      {
        id: 'i1_30', moduleId: 1, type: 'mcq', skillTag: 'crase_distancia', errorId: 'int_crase_relativo', difficulty: 3,
        prompt: 'Contraste de "distância": "O curso pode ser feito ___ distância, e a escola fica ___ distância de dois quilómetros."',
        options: ['a / à', 'à / a', 'à / à', 'a / a'],
        answer: 0,
        speak: 'O curso pode ser feito a distância, e a escola fica à distância de dois quilómetros.',
        explanation: 'Cuando "distância" NO está determinada ("ensino a distância"), va sin crase; cuando se especifica la medida ("à distância de 2 km"), lleva crase.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 2+: MQP SIMPLES, ASPETO VERBAL E PARTICÍPIOS DUPLOS
  // =========================================================================
  {
    id: 2,
    code: 'M2+',
    title: 'MQP Simples, Aspeto e Particípios Duplos',
    subtitle: 'Formas em -ra (fizera/fora), particípios abundantes e perífrases aspetuais',
    estMinutes: 50,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Aprende a leer con total solvencia el Mais-que-perfeito Simples de la prensa y la literatura (-ra), a dominar los participios abundantes y a matizar procesos temporales.',
      blocks: [
        {
          heading: '1. Pretérito Mais-que-perfeito Simples (-ra)',
          points: [
            'Muy frecuente en noticias, biografías, novelas y textos de examen B1+/B2: equivale exactamente a "tinha + particípio".',
            'Formación: 3.ª plural del Pretérito Perfeito Simples sin "-m" → falaram→falara, tiveram→tivera, fizeram→fizera, foram→fora, vieram→viera, puseram→pusera.',
            '¡JAMAIS lo confundas con el subjuntivo español! "Ele dissera a verdade" = "Ele tinha dito a verdade" (había dicho, NO dijera).'
          ]
        },
        {
          heading: '2. Participios Abundantes (doble participio)',
          points: [
            'Algunos verbos tienen dos participios: uno regular (-ado/-ido) y otro irregular/corto.',
            'Con TER / HAVER (voz activa) → preferiblemente REGULAR: tinha aceitado, tinha elegido, tinha imprimido, tinha extinguido, tinha soltado, tinha acendido, tinha suspendido, tinha matado.',
            'Con SER / ESTAR / FICAR (voz pasiva / estado) → IRREGULAR: foi aceite (PT) / aceito (BR), foi eleito, está impresso, foi extinto, está solto, está aceso, foi suspenso, foi morto.',
            'Excepción de uso actual: con "pagar, ganhar, gastar" hoy se aceptan y prefieren mucho los cortos incluso con ter ("tinha pago/ganho/gasto"), aunque los regulares siguen existiendo.'
          ]
        },
        {
          heading: '3. Matices aspetuales de nivel B1+',
          points: [
            'ter vindo a + inf. ("O país tem vindo a investir"): proceso gradual continuado hasta hoy.',
            'ir + gerúndio / ir + particípio ("Vamos avançando" / "Vão-se acumulando"): progresión gradual.',
            'chegar a + inf. ("Chegou a viver em Macau"): culminación o hecho destacable; estar por + inf. ("O relatório está por concluir"): tarea aún pendiente.'
          ]
        }
      ],
      pitfall: 'En un examen B1+, si ves "Quando o diretor chegou, a reunião já começara", NO pienses en subjuntivo: "começara" significa "tinha começado" (había empezado).'
    },
    exercises: [
      {
        id: 'i2_01', moduleId: 2, type: 'mcq', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 2,
        prompt: 'Numa biografia lê-se: "Antes de se mudar para o Brasil, o escritor vivera cinco anos em Angola." A forma "vivera" equivale a:',
        options: ['vivesse', 'tinha vivido', 'viveria', 'tem vivido'],
        answer: 1,
        speak: 'Antes de se mudar para o Brasil, o escritor vivera cinco anos em Angola.',
        explanation: 'En portugués, "-ra" (vivera) es Pretérito Mais-que-perfeito Simples de indicativo (= tinha vivido).'
      },
      {
        id: 'i2_02', moduleId: 2, type: 'mcq', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Os bombeiros já tinham ___ o incêndio quando a imprensa chegou, mas a luz de emergência continuava ___.',
        options: ['extinto / acendida', 'extinguido / acesa', 'extinto / aceso', 'extinguido / acendida'],
        answer: 1,
        speak: 'Os bombeiros já tinham extinguido o incêndio quando a imprensa chegou, mas a luz de emergência continuava acesa.',
        explanation: 'Con "ter" (voz activa) → regular ("tinham extinguido"); con "estar/continuar" (estado) → irregular concordado ("acesa").'
      },
      {
        id: 'i2_03', moduleId: 2, type: 'fill', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Completa con el participio adecuado de "eleger" y "imprimir" (voz pasiva con SER/ESTAR):',
        sentence: 'A nova presidente foi ___ com maioria absoluta e o programa já está ___.',
        answers: ['eleita / impresso', 'eleita, impresso', 'eleita impresso'],
        hint: 'participios irregulares cortos concordados',
        speak: 'A nova presidente foi eleita com maioria absoluta e o programa já está impresso.',
        explanation: 'Con "ser/estar": eleger → eleito/eleita; imprimir → impresso/impressa.'
      },
      {
        id: 'i2_04', moduleId: 2, type: 'error_hunt', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Detecta el participio inadecuado en voz pasiva:',
        segments: ['Devido ao mau tempo,', 'o jogo de futebol', 'foi suspendido pelo árbitro', 'aos vinte minutos.'],
        errorIndex: 2,
        correction: 'foi suspenso pelo árbitro',
        speak: 'Devido ao mau tempo, o jogo de futebol foi suspenso pelo árbitro aos vinte minutos.',
        explanation: 'Con el auxiliar "ser" (pasiva), "suspender" usa el participio corto "suspenso" (con "ter": "o árbitro tinha suspendido").'
      },
      {
        id: 'i2_05', moduleId: 2, type: 'mcq', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 2,
        prompt: 'Substitui "tinha feito" e "tinha posto" pelo Mais-que-perfeito Simples (estilo jornalístico):',
        options: ['fizesse / pusesse', 'fizera / pusera', 'fazia / punha', 'fizer / puser'],
        answer: 1,
        explanation: 'De "fizeram" → "fizera"; de "puseram" → "pusera".'
      },
      {
        id: 'i2_06', moduleId: 2, type: 'match', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 2,
        prompt: 'Empareja cada forma culta del Mais-que-perfeito Simples con su equivalente compuesto:',
        pairs: [
          ['fora', 'tinha sido / tinha ido'],
          ['viera', 'tinha vindo'],
          ['trouxera', 'tinha trazido'],
          ['soubera', 'tinha sabido']
        ],
        explanation: 'Reconocer estas 4 formas es clave para comprender literatura y prensa lusófona B1+/B2.'
      },
      {
        id: 'i2_07', moduleId: 2, type: 'mcq', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'Nos últimos cinco anos, a cidade ___ investir fortemente em ciclovias e espaços pedonais.',
        options: ['acabou de', 'tem vindo a', 'esteve por', 'deixou a'],
        answer: 1,
        speak: 'Nos últimos cinco anos, a cidade tem vindo a investir fortemente em ciclovias e espaços pedonais.',
        explanation: '"Tem vindo a + infinitivo" expresa una tendencia o proceso continuo y gradual hasta la actualidad.'
      },
      {
        id: 'i2_08', moduleId: 2, type: 'fill', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 3,
        prompt: 'Contrasta el participio de "prender" con TER (activa) y con ESTAR (estado):',
        sentence: 'A polícia tinha ___ o suspeito de manhã, mas à noite ele já não estava ___.',
        answers: ['prendido / preso', 'prendido, preso', 'prendido preso'],
        hint: 'regular con "ter" | irregular con "estar"',
        speak: 'A polícia tinha prendido o suspeito de manhã, mas à noite ele já não estava preso.',
        explanation: 'Con "ter/haver" → prendido; con "ser/estar" → preso.'
      },
      {
        id: 'i2_09', moduleId: 2, type: 'mcq', skillTag: 'aspeto_estar_por', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'O que significa "O acordo ainda está por assinar"?',
        options: [
          'O acordo já foi assinado ontem.',
          'O acordo ainda não foi assinado (está pendente).',
          'O acordo está a ser rasgado.',
          'O acordo foi cancelado definitivamente.'
        ],
        answer: 1,
        speak: 'O acordo ainda está por assinar.',
        explanation: '"Estar por + infinitivo" (= estar pendiente de / quedar por hacer) es una perífrasis culta muy frecuente en contexto laboral y periodístico.'
      },
      {
        id: 'i2_10', moduleId: 2, type: 'error_hunt', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Detecta el participio incorrecto con "ter":',
        segments: ['Antes da conferência,', 'a secretária já', 'tinha impresso', 'todos os dossiês (norma estrita).'],
        errorIndex: 2,
        correction: 'tinha imprimido',
        speak: 'Antes da conferência, a secretária já tinha imprimido todos os dossiês.',
        explanation: 'En norma estricta de examen: con "ter/haver" se usa el regular ("tinha imprimido"); con "ser/estar" el corto ("os dossiês foram impressos").'
      },
      {
        id: 'i2_11', moduleId: 2, type: 'transform', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 2,
        prompt: 'Pasa esta frase de prensa a un tono más cotidiano sustituyendo el MQP Simples por el Composto:',
        source: 'A empresa anunciara a fusão no mês anterior.',
        instruction: 'Reescribe sustituyendo "anunciara" por "tinha + particípio":',
        answers: ['A empresa tinha anunciado a fusão no mês anterior.', 'A empresa tinha anunciado a fusão no mês anterior'],
        hint: 'anunciara → tinha anunciado',
        speak: 'A empresa tinha anunciado a fusão no mês anterior.',
        explanation: 'anunciara = tinha anunciado.'
      },
      {
        id: 'i2_12', moduleId: 2, type: 'mcq', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 3,
        prompt: 'Os animais tinham sido ___ na reserva natural depois de os veterinários os terem ___.',
        options: ['soltados / salvo', 'soltos / salvado', 'soltos / salvo', 'soltados / salvado'],
        answer: 1,
        speak: 'Os animais tinham sido soltos na reserva natural depois de os veterinários os terem salvado.',
        explanation: 'Con "ser" ("tinham sido") → participio corto ("soltos"). Con "ter" ("terem") → participio regular ("salvado").'
      },
      {
        id: 'i2_13', moduleId: 2, type: 'fill', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 3,
        prompt: 'Identifica el equivalente en MQP Simples (3.ª sing.) de "tinha visto" y "tinha vindo":',
        sentence: 'Ela nunca ___ (ver) aquela ilha, embora o avô ___ (vir) de lá nos anos 50.',
        answers: ['vira / viera', 'vira, viera', 'vira viera'],
        hint: 'viram → ? | vieram → ?',
        speak: 'Ela nunca vira aquela ilha, embora o avô viera de lá nos anos cinquenta.',
        explanation: '¡Atento al par clásico!: ver (viram) → vira (= tinha visto); vir (vieram) → viera (= tinha vindo).'
      },
      {
        id: 'i2_14', moduleId: 2, type: 'mcq', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'O investigador ___ publicar três livros antes de completar trinta anos.',
        options: ['chegou a', 'acabou em', 'veio de', 'andou por'],
        answer: 0,
        speak: 'O investigador chegou a publicar três livros antes de completar trinta anos.',
        explanation: '"Chegar a + infinitivo" destaca un logro o punto culminante ("llegó incluso a publicar").'
      },
      {
        id: 'i2_15', moduleId: 2, type: 'order', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'Ordena esta frase de prensa económica:',
        tokens: ['A procura', 'por habitação', 'tem vindo', 'a aumentar', 'nos últimos meses.'],
        speak: 'A procura por habitação tem vindo a aumentar nos últimos meses.',
        explanation: 'Perífrasis progresiva muy común en artículos de actualidad lusófonos.'
      },
      {
        id: 'i2_16', moduleId: 2, type: 'mcq', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'A roupa já está ___ ao sol e o cão está ___ no quintal.',
        options: ['enxugada / soltado', 'enxuta / solto', 'enxuta / soltado', 'enxugado / solto'],
        answer: 1,
        speak: 'A roupa já está enxuta ao sol e o cão está solto no quintal.',
        explanation: 'Con "estar": enxugar → enxuto/enxuta; soltar → solto/solta.'
      },
      {
        id: 'i2_17', moduleId: 2, type: 'error_hunt', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 3,
        prompt: 'Detecta la frase donde "-ra" está MAL usado (usado como subjuntivo español):',
        segments: ['Se o governo', 'reduzira os impostos', 'no próximo ano,', 'as pequenas empresas cresceriam.'],
        errorIndex: 1,
        correction: 'reduzisse os impostos',
        speak: 'Se o governo reduzisse os impostos no próximo ano, as pequenas empresas cresceriam.',
        explanation: 'En condicionales ("Se...") el portugués exige SIEMPRE "-sse" ("reduzisse"), nunca "-ra" ("reduzira" = había reducido).'
      },
      {
        id: 'i2_18', moduleId: 2, type: 'match', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Une cada verbo abundante con su participio irregular usado con SER / ESTAR:',
        pairs: [
          ['expulsar', 'expulso'],
          ['morrer / matar', 'morto'],
          ['isentarem (isentar)', 'isento'],
          ['entregar', 'entregue']
        ],
        explanation: 'Con "ser/estar": foi expulso, foi morto, está isento (exento), foi entregue.'
      },
      {
        id: 'i2_19', moduleId: 2, type: 'fill', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'Completa con la perífrasis de tarea pendiente ("estar por"):',
        sentence: 'Já terminámos a introdução, mas a conclusão ainda ___ escrever.',
        answers: ['está por'],
        hint: 'estar + preposición "por"',
        speak: 'Já terminámos a introdução, mas a conclusão ainda está por escrever.',
        explanation: '"Estar por + infinitivo" indica que algo queda pendiente.'
      },
      {
        id: 'i2_20', moduleId: 2, type: 'mcq', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Qual frase usa corretamente o verbo "isentar" (eximir) e "omitir"?',
        options: [
          'Os idosos estão isentos de taxa e os dados foram omissos no relatório.',
          'Os idosos estão isentados de taxa e os dados foram omitidos sempre.',
          'O banco tinha isento o cliente ontem.',
          'A taxa foi isentada pelo regulamento (única forma).'
        ],
        answer: 0,
        speak: 'Os idosos estão isentos de taxa e os dados foram omissos no relatório.',
        explanation: 'Con "estar": "isentos de taxa" (exentos de tasa); "omissos" (omitidos/ausentes).'
      },
      {
        id: 'i2_21', moduleId: 2, type: 'mcq', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 2,
        prompt: 'Em "Quem me dera ter mais tempo!", que forma verbal é "dera"?',
        options: [
          'Presente do Conjuntivo de dar.',
          'Mais-que-perfeito Simples de dar (com valor optativo/desejo cristalizado).',
          'Futuro do Conjuntivo de dar.',
          'Imperfeito do Indicativo de dar.'
        ],
        answer: 1,
        explanation: '"Quem me dera" conserva un uso antiguo optativo del Mais-que-perfeito Simples de "dar" (deram → dera).'
      },
      {
        id: 'i2_22', moduleId: 2, type: 'fill', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Completa con los participios de "fritar" (estar) y "aceitar" (ser, PT-PT o PT-BR):',
        sentence: 'As batatas já estão ___ e o teu projeto foi ___ pelo júri.',
        answers: ['fritas / aceite', 'fritas / aceito', 'fritas, aceite', 'fritas, aceito'],
        hint: 'frito/frita | aceite (PT) ou aceito (BR)',
        speak: 'As batatas já estão fritas e o teu projeto foi aceite pelo júri.',
        explanation: 'Con "estar/ser": fritas, aceite (PT-PT, invariable en género) / aceito-aceita (PT-BR).'
      },
      {
        id: 'i2_23', moduleId: 2, type: 'mcq', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'Depois de muitas horas de debate, a comissão ___ aprovar uma solução de compromisso.',
        options: ['acabou por', 'acabou de', 'deixou a', 'voltou de'],
        answer: 0,
        speak: 'Depois de muitas horas de debate, a comissão acabou por aprovar uma solução de compromisso.',
        explanation: '¡Gran contraste! "Acabar DE + inf." = recién terminar ("Acabei de jantar"). "Acabar POR + inf." = terminar haciendo algo finalmente ("Acabaram por concordar").'
      },
      {
        id: 'i2_24', moduleId: 2, type: 'error_hunt', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'Detecta la confusión entre "acabar de" y "acabar por":',
        segments: ['Não queria ir à festa,', 'mas os meus amigos', 'insistiram tanto que', 'acabei de aceitar o convite.'],
        errorIndex: 3,
        correction: 'acabei por aceitar o convite.',
        speak: 'Não queria ir à festa, mas os meus amigos insistiram tanto que acabei por aceitar o convite.',
        explanation: 'Resultado final tras insistencia = "acabei por aceitar" (no "acabei de aceitar", que significa "acabo de aceptar ahora mismo").'
      },
      {
        id: 'i2_25', moduleId: 2, type: 'transform', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 3,
        prompt: 'Transforma el MQP Composto al MQP Simples literario/periodístico:',
        source: 'O ministro tinha dito que não tinha tido tempo.',
        instruction: 'Cambia "tinha dito" y "tinha tido" a formas en -ra:',
        answers: ['O ministro dissera que não tivera tempo.', 'O ministro dissera que não tivera tempo'],
        hint: 'disseram → dissera; tiveram → tivera',
        speak: 'O ministro dissera que não tivera tempo.',
        explanation: 'dissera (= tinha dito) y tivera (= tinha tido).'
      },
      {
        id: 'i2_26', moduleId: 2, type: 'mcq', skillTag: 'participios_invariaveis', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Em voz ativa com "ter", o particípio concorda com o objeto? Ex.: "Ela tinha ___ todas as cartas."',
        options: ['escritas', 'escrito', 'escrevidas', 'escritos'],
        answer: 1,
        speak: 'Ela tinha escrito todas as cartas.',
        explanation: 'Con el auxiliar "ter" (tiempos compuestos activos), el participio es SIEMPRE INVARIABLE en masculino singular ("tinha escrito todas as cartas", nunca *"tinha escritas"*). Solo concuerda con "ser/estar/ficar" ("as cartas foram escritas").'
      },
      {
        id: 'i2_27', moduleId: 2, type: 'fill', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'Completa diferenciando "acabar de" (recién) y "acabar por" (finalmente):',
        sentence: '___ receber o teu e-mail; depois de pensar muito, ___ decidir ficar em Lisboa.',
        answers: ['Acabei de / acabei por', 'Acabei de, acabei por', 'Acabo de / acabei por'],
        hint: 'recién hecho vs decisión final',
        speak: 'Acabei de receber o teu e-mail; depois de pensar muito, acabei por decidir ficar em Lisboa.',
        explanation: 'acabar DE = acción inmediata recién acabada; acabar POR = desenlace final.'
      },
      {
        id: 'i2_28', moduleId: 2, type: 'mcq', skillTag: 'mqp_simples', errorId: 'int_mqp_simples_leitura', difficulty: 3,
        prompt: 'Qual é a 1.ª pessoa do plural (nós) do Mais-que-perfeito Simples de "fazer" e "ser"?',
        options: ['fizéramos / fôramos', 'fizemos / fomos', 'fizéssemos / fôssemos', 'faríamos / seríamos'],
        answer: 0,
        explanation: 'fizeram → nós fizéramos (= tínhamos feito); foram → nós fôramos (= tínhamos sido/ido). Siempre esdrújulas con acento gráfico.'
      },
      {
        id: 'i2_29', moduleId: 2, type: 'order', skillTag: 'participios_duplos', errorId: 'int_participios_duplos', difficulty: 2,
        prompt: 'Ordena esta oración pasiva con participio irregular:',
        tokens: ['O suspeito', 'foi', 'preso', 'depois de', 'ter sido identificado.'],
        speak: 'O suspeito foi preso depois de ter sido identificado.',
        explanation: 'Pasiva con participio corto ("foi preso") + infinitivo compuesto pasivo ("ter sido identificado").'
      },
      {
        id: 'i2_30', moduleId: 2, type: 'mcq', skillTag: 'aspeto_verbal', errorId: 'int_aspeto_vir_a', difficulty: 2,
        prompt: 'A expressão "dar por + particípio" em "Dou por encerrada a sessão" significa:',
        options: [
          'Considerar / declarar formalmente encerrada a sessão.',
          'Adiar a sessão para amanhã.',
          'Esquecer-se de encerrar a sessão.',
          'Começar a sessão com atraso.'
        ],
        answer: 0,
        speak: 'Dou por encerrada a sessão.',
        explanation: '"Dar por terminado / concluído / encerrado" es una fórmula formal muy útil en reuniones y textos B1+.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 3+: CONJUNTIVO COMPOSTO E CORRELAÇÃO TEMPORAL COMPLEXA
  // =========================================================================
  {
    id: 3,
    code: 'M3+',
    title: 'Conjuntivo Composto e Correlação Temporal',
    subtitle: 'tenha feito, tivesse sabido, quando tiver terminado e condicionais mistas',
    estMinutes: 55,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'En B1+ ya no basta con los tiempos simples del Conjuntivo: necesitas dominar los 3 tiempos compuestos del Conjuntivo para conectar pasado, presente y futuro con precisión quirúrgica.',
      blocks: [
        {
          heading: '1. Pretérito Perfeito do Conjuntivo (tenha + particípio)',
          points: [
            'Expresa duda, deseo, valoración o concesión en el PRESENTE sobre una acción YA CONCLUIDA en el pasado.',
            'Ejemplos: "Espero que tenhas gostado da visita", "Embora tenham estudado muito, acharam o exame difícil", "Duvido que ele já tenha chegado".'
          ]
        },
        {
          heading: '2. Pretérito Mais-que-perfeito do Conjuntivo (tivesse + particípio)',
          points: [
            'Expresa hipótesis irreales del PASADO y subordinadas anteriores a un verbo principal pasado.',
            'Condicional irreal pasada: "Se tivéssemos reservado antes, teríamos pago menos."',
            'Condicional MIXTA (pasado → presente): "Se eu tivesse aceitado aquele emprego (pasado), hoje viveria no Porto (presente)."',
            'Concesión/Deseo pasado: "Embora tivessem avisado, ninguém apareceu"; "Quem me dera que tivesses vindo!".'
          ]
        },
        {
          heading: '3. Futuro Composto do Conjuntivo (tiver + particípio)',
          points: [
            'Expresa una acción futura ya TERMINADA antes de otra acción futura, tras quando, se, assim que, logo que.',
            'Ejemplos: "Quando tiveres acabado o relatório, envia-mo", "Assim que eles tiverem chegado, começamos", "Se até sexta não tiver recebido resposta, volto a ligar".'
          ]
        }
      ],
      pitfall: '¡Cuidado al traducir *"Espero que llegaras bien ayer"*! En portugués, si el verbo principal es presente ("Espero que"), se usa Pretérito Perfeito do Conjuntivo ("Espero que tenhas chegado bem ontem"), NO imperfeito (*chegasses).'
    },
    exercises: [
      {
        id: 'i3_01', moduleId: 3, type: 'mcq', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Espero que vocês ___ uma excelente viagem ontem e que já ___ recuperado do cansaço.',
        options: ['façam / têm', 'tenham feito / tenham', 'fizessem / tivessem', 'fizeram / tenham'],
        answer: 1,
        speak: 'Espero que vocês tenham feito uma excelente viagem ontem e que já tenham recuperado do cansaço.',
        explanation: 'Deseo actual ("Espero que") sobre hechos ya concluidos → Pretérito Perfeito do Conjuntivo ("tenham feito", "tenham recuperado").'
      },
      {
        id: 'i3_02', moduleId: 3, type: 'fill', skillTag: 'fut_comp_conj', errorId: 'int_futuro_composto_conj', difficulty: 2,
        prompt: 'Completa en Futuro Composto do Conjuntivo (tu, terminar):',
        sentence: 'Assim que ___ o curso B1 Intensivo, estarás pronto para o nível B2.',
        answers: ['tiveres terminado', 'tiveres acabado'],
        hint: 'ter (Fut. Conj., tu) + particípio',
        speak: 'Assim que tiveres terminado o curso B1 Intensivo, estarás pronto para o nível B2.',
        explanation: 'Acción futura completada antes de otra futura → "tiveres terminado".'
      },
      {
        id: 'i3_03', moduleId: 3, type: 'mcq', skillTag: 'condicional_mista', errorId: 'int_mqp_conjuntivo', difficulty: 3,
        prompt: 'Condicional mista (causa passada irreal → consequência presente): "Se eu ___ medicina há dez anos, hoje ___ médica."',
        options: ['estudasse / seria', 'tivesse estudado / seria', 'tivesse estudado / teria sido', 'tenha estudado / sou'],
        answer: 1,
        speak: 'Se eu tivesse estudado medicina há dez anos, hoje seria médica.',
        explanation: 'Condición irreal en el pasado ("Se eu tivesse estudado há dez anos") + resultado actual ("hoje seria médica").'
      },
      {
        id: 'i3_04', moduleId: 3, type: 'error_hunt', skillTag: 'fut_comp_conj', errorId: 'int_futuro_composto_conj', difficulty: 2,
        prompt: 'Detecta el error verbal tras "quando":',
        segments: ['Quando nós', 'teremos analisado', 'todas as candidaturas,', 'publicaremos a lista final.'],
        errorIndex: 1,
        correction: 'tivermos analisado',
        speak: 'Quando nós tivermos analisado todas as candidaturas, publicaremos a lista final.',
        explanation: 'Tras "quando" con valor futuro nunca se usa Futuro de Indicativo (*teremos), sino Futuro do Conjuntivo ("tivermos analisado").'
      },
      {
        id: 'i3_05', moduleId: 3, type: 'mcq', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Embora a empresa ___ grandes lucros em 2024, decidiu não aumentar os salários este ano.',
        options: ['obteve', 'tenha obtido', 'obtivesse', 'obtivera'],
        answer: 1,
        speak: 'Embora a empresa tenha obtido grandes lucros em 2024, decidiu não aumentar os salários este ano.',
        explanation: 'Concesión sobre un hecho anterior terminado ("em 2024") con repercusión actual → "tenha obtido" (o en relato totalmente pasado "tivesse obtido").'
      },
      {
        id: 'i3_06', moduleId: 3, type: 'fill', skillTag: 'mqp_conj', errorId: 'int_mqp_conjuntivo', difficulty: 2,
        prompt: 'Completa la condicional irreal del pasado (ver / avisar):',
        sentence: 'Se eles ___ (ver) o aviso na entrada, ___ (evitar) a multa.',
        answers: ['tivessem visto / teriam evitado', 'tivessem visto, teriam evitado'],
        hint: 'tivessem + particípio irregular | teriam + particípio',
        speak: 'Se eles tivessem visto o aviso na entrada, teriam evitado a multa.',
        explanation: 'ver → particípio irregular "visto": "Se tivessem visto..., teriam evitado...".'
      },
      {
        id: 'i3_07', moduleId: 3, type: 'match', skillTag: 'conj_tempos', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Asocia cada oración con el tiempo compuesto del Conjuntivo que utiliza:',
        pairs: [
          ['Espero que tenhas gostado.', 'Pretérito Perfeito do Conjuntivo'],
          ['Se tivesses ligado, eu teria ido.', 'Mais-que-perfeito do Conjuntivo'],
          ['Quando tiveres lido, diz-me.', 'Futuro Composto do Conjuntivo'],
          ['Duvido que haja problemas.', 'Presente do Conjuntivo (simples)']
        ],
        explanation: 'Dominar los 3 tiempos compuestos del Conjuntivo da precisión total a tu portugués.'
      },
      {
        id: 'i3_08', moduleId: 3, type: 'mcq', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Não acredito que o João ___ o telemóvel em casa outra vez — ele nunca sai sem ele!',
        options: ['esqueceu', 'tenha esquecido', 'esquecesse', 'tiver esquecido'],
        answer: 1,
        speak: 'Não acredito que o João tenha esquecido o telemóvel em casa outra vez.',
        explanation: 'Incredulidad presente ("Não acredito que") sobre una acción pasada → Pretérito Perfeito do Conjuntivo ("tenha esquecido").'
      },
      {
        id: 'i3_09', moduleId: 3, type: 'error_hunt', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 3,
        prompt: 'Detecta la correlación temporal inadecuada:',
        segments: ['É uma pena que', 'não viesses', 'à inauguração do museu', 'na semana passada! (en PT normativo)'],
        errorIndex: 1,
        correction: 'não tenhas vindo (ou: Era uma pena que não tivesses vindo)',
        speak: 'É uma pena que não tenhas vindo à inauguração do museu na semana passada!',
        explanation: 'Con principal en presente ("É uma pena que...") sobre un hecho pasado, el portugués prefiere "tenhas vindo" (Pret. Perf. do Conj.) en lugar del calco español *"vinieras"*.'
      },
      {
        id: 'i3_10', moduleId: 3, type: 'order', skillTag: 'fut_comp_conj', errorId: 'int_futuro_composto_conj', difficulty: 2,
        prompt: 'Ordena esta oración con Futuro Composto do Conjuntivo:',
        tokens: ['Logo que', 'tiverem', 'assinado o contrato,', 'poderão', 'levantar as chaves.'],
        speak: 'Logo que tiverem assinado o contrato, poderão levantar as chaves.',
        explanation: '"Logo que" + Futuro Composto do Conjuntivo ("tiverem assinado") + futuro ("poderão").'
      },
      {
        id: 'i3_11', moduleId: 3, type: 'fill', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Completa en Pretérito Perfeito do Conjuntivo (fazer / pôr):',
        sentence: 'Duvido que ela ___ (fazer) isso por mal ou que ___ (pôr) em causa a tua palavra.',
        answers: ['tenha feito / tenha posto', 'tenha feito, tenha posto'],
        hint: 'participios irregulares: feito / posto',
        speak: 'Duvido que ela tenha feito isso por mal ou que tenha posto em causa a tua palavra.',
        explanation: 'fazer → tenha feito; pôr → tenha posto ("pôr em causa" = cuestionar/poner en duda).'
      },
      {
        id: 'i3_12', moduleId: 3, type: 'mcq', skillTag: 'mqp_conj', errorId: 'int_mqp_conjuntivo', difficulty: 3,
        prompt: 'Ele agiu como se nada ___ durante a reunião da véspera.',
        options: ['aconteceu', 'tenha acontecido', 'tivesse acontecido', 'acontecerá'],
        answer: 2,
        speak: 'Ele agiu como se nada tivesse acontecido durante a reunião da véspera.',
        explanation: '"Como se" referido a una acción anterior ya concluida exige Mais-que-perfeito do Conjuntivo ("tivesse acontecido").'
      },
      {
        id: 'i3_13', moduleId: 3, type: 'transform', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Transforma uniendo las ideas con "Embora" + Pretérito Perfeito do Conjuntivo:',
        source: 'Eles trabalharam toda a noite, mas ainda não acabaram.',
        instruction: 'Empieza por "Embora eles..."',
        answers: ['Embora eles tenham trabalhado toda a noite, ainda não acabaram.', 'Embora tenham trabalhado toda a noite, ainda não acabaram.', 'Embora eles tenham trabalhado toda a noite, ainda não acabaram'],
        hint: 'trabalharam → tenham trabalhado',
        speak: 'Embora eles tenham trabalhado toda a noite, ainda não acabaram.',
        explanation: 'Hecho pasado real en subordinada concesiva actual → "Embora tenham trabalhado".'
      },
      {
        id: 'i3_14', moduleId: 3, type: 'mcq', skillTag: 'fut_comp_conj', errorId: 'int_futuro_composto_conj', difficulty: 3,
        prompt: 'Se até ao final do mês ainda não ___ uma proposta melhor, aceitarei esta oferta.',
        options: ['receba', 'terei recebido', 'tiver recebido', 'tivesse recebido'],
        answer: 2,
        speak: 'Se até ao final do mês ainda não tiver recebido uma proposta melhor, aceitarei esta oferta.',
        explanation: 'Condición sobre algo concluido (o no concluido) antes de un límite futuro → "Se... não tiver recebido".'
      },
      {
        id: 'i3_15', moduleId: 3, type: 'fill', skillTag: 'mqp_conj', errorId: 'int_mqp_conjuntivo', difficulty: 2,
        prompt: 'Completa esta exclamación de arrepentimiento ("Quem me dera que..." + vir):',
        sentence: 'Quem me dera que tu ___ (vir) connosco aos Açores no verão passado!',
        answers: ['tivesses vindo'],
        hint: 'tu + Mais-que-perfeito do Conjuntivo (vir → vindo)',
        speak: 'Quem me dera que tu tivesses vindo connosco aos Açores no verão passado!',
        explanation: 'Deseo imposible sobre el pasado: "Quem me dera que tivesses vindo!".'
      },
      {
        id: 'i3_16', moduleId: 3, type: 'mcq', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Talvez o comboio já ___ devido ao atraso no trânsito ferroviário.',
        options: ['partiu', 'tenha partido', 'partirá', 'partisse'],
        answer: 1,
        speak: 'Talvez o comboio já tenha partido devido ao atraso no trânsito ferroviário.',
        explanation: '"Talvez" + hipótesis presente sobre un evento recién ocurrido ("já") → "tenha partido".'
      },
      {
        id: 'i3_17', moduleId: 3, type: 'error_hunt', skillTag: 'mqp_conj', errorId: 'int_mqp_conjuntivo', difficulty: 3,
        prompt: 'Detecta la discordancia temporal en esta condicional del pasado:',
        segments: ['Se tu me dizias', 'que precisavas de ajuda', 'ontem à tarde,', 'eu teria cancelado tudo.'],
        errorIndex: 0,
        correction: 'Se tu me tivesses dito',
        speak: 'Se tu me tivesses dito que precisavas de ajuda ontem à tarde, eu teria cancelado tudo.',
        explanation: 'Tras "se" en condicional irreal pasada es obligatorio el Mais-que-perfeito do Conjuntivo ("tivesses dito"), nunca Imperfeito de Indicativo (*dizias).'
      },
      {
        id: 'i3_18', moduleId: 3, type: 'mcq', skillTag: 'conj_voz_passiva', errorId: 'int_conjuntivo_composto', difficulty: 3,
        prompt: 'Passiva no Pretérito Perfeito do Conjuntivo: "Receio que os documentos ___ enviados para a morada errada."',
        options: ['foram', 'tenham sido', 'sejam sido', 'tiverem sido'],
        answer: 1,
        speak: 'Receio que os documentos tenham sido enviados para a morada errada.',
        explanation: 'Pasiva compuesta en subjuntivo: "tenham sido + particípio concordado" ("tenham sido enviados").'
      },
      {
        id: 'i3_19', moduleId: 3, type: 'fill', skillTag: 'fut_comp_conj', errorId: 'int_futuro_composto_conj', difficulty: 3,
        prompt: 'Completa en pasiva de Futuro Composto do Conjuntivo (concluir):',
        sentence: 'Quando as obras ___ (ter + ser + concluir), a praça reabrirá ao público.',
        answers: ['tiverem sido concluídas'],
        hint: 'tiverem + sido + particípio fem. pl.',
        speak: 'Quando as obras tiverem sido concluídas, a praça reabrirá ao público.',
        explanation: 'Estructura formal de muy alto nivel: "Quando as obras tiverem sido concluídas".'
      },
      {
        id: 'i3_20', moduleId: 3, type: 'mcq', skillTag: 'correlacao_passado', errorId: 'int_mqp_conjuntivo', difficulty: 2,
        prompt: 'A diretora não acreditou que a equipa ___ concluir o projeto em apenas quarenta e oito horas.',
        options: ['tenha conseguido', 'tivesse conseguido', 'conseguiu', 'conseguiria'],
        answer: 1,
        speak: 'A diretora não acreditou que a equipa tivesse conseguido concluir o projeto em apenas quarenta e oito horas.',
        explanation: 'Verbo principal en pasado ("não acreditou") + acción anterior → Mais-que-perfeito do Conjuntivo ("tivesse conseguido").'
      },
      {
        id: 'i3_21', moduleId: 3, type: 'order', skillTag: 'condicional_mista', errorId: 'int_mqp_conjuntivo', difficulty: 3,
        prompt: 'Ordena esta condicional mixta (pasado → presente):',
        tokens: ['Se', 'tivéssemos comprado', 'aquela casa em 2018,', 'hoje', 'não pagaríamos renda.'],
        speak: 'Se tivéssemos comprado aquela casa em 2018, hoje não pagaríamos renda.',
        explanation: 'Causa irreal en 2018 ("tivéssemos comprado") + consecuencia actual ("hoje não pagaríamos renda").'
      },
      {
        id: 'i3_22', moduleId: 3, type: 'mcq', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Fico muito feliz por vocês ___ conseguido a bolsa de estudos!',
        options: ['terem', 'tenham', 'tivessem', 'tiveram'],
        answer: 0,
        speak: 'Fico muito feliz por vocês terem conseguido a bolsa de estudos!',
        explanation: '¡Atento al conector! "por" (sin "que") rige INFINITIVO PESSOAL COMPOSTO ("por vocês terem conseguido"), mientras que "que" rige Conjuntivo ("que vocês tenham conseguido").'
      },
      {
        id: 'i3_23', moduleId: 3, type: 'fill', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Completa con "haver" impersonal en Pretérito Perfeito do Conjuntivo:',
        sentence: 'Estranho que não ___ (haver) qualquer comentário sobre a notícia no jornal de hoje.',
        answers: ['tenha havido'],
        hint: 'tenha + particípio de haver (siempre singular)',
        speak: 'Estranho que não tenha havido qualquer comentário sobre a notícia no jornal de hoje.',
        explanation: '"Haver" impersonal en compuesto de subjuntivo: "tenha havido" (nunca plural).'
      },
      {
        id: 'i3_24', moduleId: 3, type: 'match', skillTag: 'correlacao_tempos', errorId: 'int_mqp_conjuntivo', difficulty: 2,
        prompt: 'Relaciona cada cláusula principal con la continuación temporalmente coherente:',
        pairs: [
          ['Espero que ontem...', 'tenhas descansado bem.'],
          ['Esperava que antes da prova...', 'tivesses revisado tudo.'],
          ['Assim que amanhã...', 'tiveres revisado tudo, avisa.'],
          ['Se em 2020 tivesse poupado...', 'hoje estaria mais tranquilo.']
        ],
        explanation: 'Las 4 correlaciones de Conjuntivo Composto más evaluadas en B1+/B2.'
      },
      {
        id: 'i3_25', moduleId: 3, type: 'error_hunt', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Identifica el error con "haver" en tiempo compuesto:',
        segments: ['Embora tenham havido', 'alguns contratempos técnicos,', 'a conferência internacional', 'foi um enorme sucesso.'],
        errorIndex: 0,
        correction: 'Embora tenha havido',
        speak: 'Embora tenha havido alguns contratempos técnicos, a conferência internacional foi um enorme sucesso.',
        explanation: '"Haver" existencial transmite su singular al auxiliar "ter": "Embora tenha havido alguns contratempos" (jamás "tenham havido").'
      },
      {
        id: 'i3_26', moduleId: 3, type: 'mcq', skillTag: 'fut_comp_conj', errorId: 'int_futuro_composto_conj', difficulty: 3,
        prompt: 'Quem já ___ a taxa de inscrição antes do dia 10 receberá acesso imediato à plataforma.',
        options: ['pagou', 'tiver pago', 'tenha pagado', 'pagará'],
        answer: 1,
        speak: 'Quem já tiver pago a taxa de inscrição antes do dia 10 receberá acesso imediato à plataforma.',
        explanation: 'Condición futura eventual ya cumplida antes del día 10 → "Quem já tiver pago".'
      },
      {
        id: 'i3_27', moduleId: 3, type: 'transform', skillTag: 'mqp_conj', errorId: 'int_mqp_conjuntivo', difficulty: 3,
        prompt: 'Transforma este hecho real en una condicional irreal del pasado:',
        source: 'Não verificámos o endereço, por isso a carta voltou.',
        instruction: 'Empieza por "Se tivéssemos verificado o endereço, ..."',
        answers: ['Se tivéssemos verificado o endereço, a carta não teria voltado.', 'Se tivéssemos verificado o endereço, a carta não teria voltado'],
        hint: 'a carta não teria voltado',
        speak: 'Se tivéssemos verificado o endereço, a carta não teria voltado.',
        explanation: 'Estructura completa del Tipo 3: Se + tivéssemos verificado, não teria voltado.'
      },
      {
        id: 'i3_28', moduleId: 3, type: 'mcq', skillTag: 'perf_conj', errorId: 'int_conjuntivo_composto', difficulty: 2,
        prompt: 'Ainda que o autor ___ boas intenções, o artigo gerou mal-entendidos.',
        options: ['tinha', 'tenha tido', 'teve', 'tiver tido'],
        answer: 1,
        speak: 'Ainda que o autor tenha tido boas intenções, o artigo gerou mal-entendidos.',
        explanation: '"Ainda que" + hecho pasado real → "tenha tido" (o "tivesse tido").'
      },
      {
        id: 'i3_29', moduleId: 3, type: 'fill', skillTag: 'mqp_conj', errorId: 'int_mqp_conjuntivo', difficulty: 3,
        prompt: 'Completa con el participio irregular de "abrir" y "escrever" en Mais-que-perfeito do Conjuntivo:',
        sentence: 'Se eu ___ (abrir) o e-mail a tempo, ___ (escrever) logo a resposta.',
        answers: ['tivesse aberto / teria escrito', 'tivesse aberto, teria escrito'],
        hint: 'aberto / escrito',
        speak: 'Se eu tivesse aberto o e-mail a tempo, teria escrito logo a resposta.',
        explanation: 'abrir → aberto; escrever → escrito.'
      },
      {
        id: 'i3_30', moduleId: 3, type: 'mcq', skillTag: 'fut_comp_conj', errorId: 'int_futuro_composto_conj', difficulty: 2,
        prompt: 'Não saias da sala antes de o docente autorizar; só ___ sair quando ___ entregue a folha de respostas.',
        options: ['podes / tenhas', 'poderás / tiveres', 'poderás / terás', 'podes / tivesses'],
        answer: 1,
        speak: 'Só poderás sair quando tiveres entregue a folha de respostas.',
        explanation: 'Cuando + acción futura acabada → "quando tiveres entregue" (o "tiveres entregado").'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 4+: DERIVADOS IRREGULARES E EXPRESSÕES COM FUTURO DO CONJUNTIVO
  // =========================================================================
  {
    id: 4,
    code: 'M4+',
    title: 'Derivados Irregulares e Expressões Idiomáticas',
    subtitle: 'manter, intervir, propor, prever, requerer + "seja quem for / custe o que custar"',
    estMinutes: 55,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Los verbos derivados de irregulares son la prueba de fuego de los exámenes oficiales B1+/B2: casi todos copian exactamente a su verbo madre, salvo una gran excepción ("requerer").',
      blocks: [
        {
          heading: '1. Familias de derivados irregulares (¡aprende la raíz y los dominas todos!)',
          points: [
            'De TER (tiveram → tiver): manter (mantiver), obter (obtiver), deter (detiver), conter (contiver), reter (retiver), entreter (entretiver).',
            'De VIR (vieram → vier): intervir (intervier), convir (convier), provir (provier), advir (advier).',
            'De VER (viram → vir): prever (previr), rever (revir), antever (antevir). ¡Cuidado: "prover" es regular en pasado/fut. conj. ("proveu / prover")!',
            'De PÔR (puseram → puser): propor (propuser), dispor (dispuser), impor (impuser), compor (compuser), expor (expuser), supor (supuser).',
            'De FAZER (fizeram → fizer): satisfazer (satisfizer), desfazer (desfizer), refazer (refizer).',
            '¡EXCEPCIÓN FAMOSA!: "REQUERER" NO sigue a "querer": eu requeiro (Pres.), ele requereu (Perf.), se ele requerer (Fut. Conj.)!'
          ]
        },
        {
          heading: '2. Estructuras concesivas reduplicadas (Pres. Conj. + Fut. Conj.)',
          points: [
            'El portugués combina Presente do Conjuntivo + Futuro do Conjuntivo para expresar concesión absoluta:',
            '• "seja quem for" (sea quien sea), "seja o que for" (sea lo que sea), "seja onde for" (donde sea).',
            '• "custe o que custar" (cueste lo que cueste), "aconteça o que acontecer" (pase lo que pase), "faça o que fizer" (haga lo que haga), "venha quem vier" (venga quien venga), "digam o que disserem" (digan lo que digan).'
          ]
        },
        {
          heading: '3. Otras estructuras concesivas cultas: "por mais que / onde quer que"',
          points: [
            '"Por mais que + Conjuntivo": "Por mais que tente, não consigo dormir" / "Por muito que estudassem..."',
            '"Onde quer que / Quem quer que / O que quer que + Conjuntivo": "Onde quer que vás, leva este documento."'
          ]
        }
      ],
      pitfall: 'Nunca digas *"se eles manterem"*, *"quando ele intervir"*, *"se proporem"* ni *"aconteça o que aconteça"*. ¡Lo correcto es: "mantiverem", "intervier", "propuserem" y "aconteça o que acontecer"!'
    },
    exercises: [
      {
        id: 'i4_01', moduleId: 4, type: 'mcq', skillTag: 'derivados_ter', errorId: 'int_derivados_ter_vir', difficulty: 2,
        prompt: 'Se os negociadores ___ a serenidade e ___ o apoio do sindicato, assinam o acordo hoje.',
        options: ['manterem / obterem', 'mantiverem / obtiverem', 'mantenham / obtenham', 'mantivessem / obtivessem'],
        answer: 1,
        speak: 'Se os negociadores mantiverem a serenidade e obtiverem o apoio do sindicato, assinam o acordo hoje.',
        explanation: 'manter y obter derivan de "ter" (tiverem) → mantiverem / obtiverem.'
      },
      {
        id: 'i4_02', moduleId: 4, type: 'fill', skillTag: 'derivados_vir', errorId: 'int_derivados_ter_vir', difficulty: 3,
        prompt: 'Conjuga "intervir" y "convir" en Futuro do Conjuntivo (3.ª sing.):',
        sentence: 'Se a autoridade não ___ (intervir) a tempo, faremos apenas o que nos ___ (convir).',
        answers: ['intervier / convier', 'intervier, convier', 'intervier convier'],
        hint: 'Derivados de VIR (vier)',
        speak: 'Se a autoridade não intervier a tempo, faremos apenas o que nos convier.',
        explanation: 'inter + vir → intervier (nunca *"intervir"* en Fut. Conj.!); con + vir → convier.'
      },
      {
        id: 'i4_03', moduleId: 4, type: 'mcq', skillTag: 'expressoes_reduplicadas', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Não desistas do teu objetivo: ___, vamos apoiar-te até ao fim!',
        options: [
          'aconteça o que aconteça',
          'aconteça o que acontecer',
          'acontece o que acontecer',
          'acontecer o que aconteça'
        ],
        answer: 1,
        speak: 'Não desistas do teu objetivo: aconteça o que acontecer, vamos apoiar-te até ao fim!',
        explanation: 'Fórmula portuguesa obligatoria: Presente do Conjuntivo + Futuro do Conjuntivo → "aconteça o que acontecer"!'
      },
      {
        id: 'i4_04', moduleId: 4, type: 'error_hunt', skillTag: 'derivados_por', errorId: 'int_derivados_por_ver_fazer', difficulty: 2,
        prompt: 'Detecta la forma verbal mal conjugada en Futuro do Conjuntivo:',
        segments: ['Quando os arquitetos', 'exporem o novo projeto', 'à assembleia,', 'votaremos a aprovação.'],
        errorIndex: 1,
        correction: 'expuserem o novo projeto',
        speak: 'Quando os arquitetos expuserem o novo projeto à assembleia, votaremos a aprovação.',
        explanation: '"Expor" deriva de "pôr" (puserem) → expuserem (nunca "exporem", que es Infinitivo Pessoal).'
      },
      {
        id: 'i4_05', moduleId: 4, type: 'fill', skillTag: 'derivados_ver_fazer', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: 'Conjuga "rever" y "satisfazer" en Futuro do Conjuntivo (nós):',
        sentence: 'Assim que ___ (rever) o orçamento e ___ (satisfazer) os requisitos, enviamos a proposta.',
        answers: ['revirmos / satisfizermos', 'revirmos, satisfizermos', 'revirmos satisfizermos'],
        hint: 'ver→virmos | fazer→fizermos',
        speak: 'Assim que revirmos o orçamento e satisfizermos os requisitos, enviamos a proposta.',
        explanation: 're + ver → revirmos; satis + fazer → satisfizermos.'
      },
      {
        id: 'i4_06', moduleId: 4, type: 'mcq', skillTag: 'requerer_excecao', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: '¡Gran trampa de examen! ¿Cómo se conjuga "requerer" en Pretérito Perfeito y Futuro do Conjuntivo?',
        options: [
          'Ele requís o documento; se ele requiser...',
          'Ele requereu o documento; se ele requerer...',
          'Ele requereu o documento; se ele requiser...',
          'Ele requís o documento; se ele requerer...'
        ],
        answer: 1,
        speak: 'Ele requereu o documento; se ele requerer outro, avisamos.',
        explanation: '¡"Requerer" NO sigue a "querer" en el pasado ni en el futuro de conjuntivo! Es regular: requereu / requereram / se requerer / se requeresse.'
      },
      {
        id: 'i4_07', moduleId: 4, type: 'match', skillTag: 'expressoes_reduplicadas', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Completa cada expresión concesiva reduplicada portuguesa:',
        pairs: [
          ['Digam o que...', 'disserem'],
          ['Faças o que...', 'fizeres'],
          ['Venha quem...', 'vier'],
          ['Seja qual...', 'for']
        ],
        explanation: 'Todas siguen el patrón [Pres. Conj.] + relativo + [Fut. Conj.].'
      },
      {
        id: 'i4_08', moduleId: 4, type: 'mcq', skillTag: 'derivados_por', errorId: 'int_derivados_por_ver_fazer', difficulty: 2,
        prompt: 'Se o regulamento ___ novas restrições e se nós não ___ de recursos suficientes, teremos de adiar.',
        options: ['impor / dispormos', 'impuser / dispusermos', 'imponha / disponhamos', 'impuser / dispormos'],
        answer: 1,
        speak: 'Se o regulamento impuser novas restrições e se nós não dispusermos de recursos suficientes, teremos de adiar.',
        explanation: 'impor → impuser; dispor (nós) → dispusermos.'
      },
      {
        id: 'i4_09', moduleId: 4, type: 'error_hunt', skillTag: 'derivados_ter', errorId: 'int_derivados_ter_vir', difficulty: 2,
        prompt: 'Localiza el error en el verbo derivado de "ter":',
        segments: ['Caso a alfândega', 'deter a encomenda', 'por falta de fatura,', 'teremos de enviar o comprovativo.'],
        errorIndex: 1,
        correction: 'detenha a encomenda (ou: Se a alfândega detiver)',
        speak: 'Caso a alfândega detenha a encomenda por falta de fatura, teremos de enviar o comprovativo.',
        explanation: '¡Doble trampa! "Caso" rige Presente do Conjuntivo ("detenha"), y con "Se" sería Futuro do Conjuntivo ("detiver") — nunca el infinitivo "deter"!'
      },
      {
        id: 'i4_10', moduleId: 4, type: 'order', skillTag: 'expressoes_reduplicadas', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Ordena esta frase idiomática B1+:',
        tokens: ['Custe', 'o que custar,', 'vamos entregar', 'este relatório', 'dentro do prazo.'],
        speak: 'Custe o que custar, vamos entregar este relatório dentro do prazo.',
        explanation: '"Custe o que custar" = cueste lo que cueste (Pres. Conj. + Fut. Conj.).'
      },
      {
        id: 'i4_11', moduleId: 4, type: 'fill', skillTag: 'derivados_ver_fazer', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: 'Conjuga "prever" (eles) y "desfazer" (tu) en Futuro do Conjuntivo:',
        sentence: 'Se os meteorologistas ___ (prever) neve e se tu ___ (desfazer) a reserva, avisa-me.',
        answers: ['previrem / desfizeres', 'previrem, desfizeres', 'previrem desfizeres'],
        hint: 'ver→virem | fazer→fizeres',
        speak: 'Se os meteorologistas previrem neve e se tu desfizeres a reserva, avisa-me.',
        explanation: 'prever → previrem; desfazer → desfizeres.'
      },
      {
        id: 'i4_12', moduleId: 4, type: 'mcq', skillTag: 'por_mais_que', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Por mais que eles ___ justificar o atraso, os clientes não aceitaram a desculpa.',
        options: ['tentaram', 'tentassem', 'tentam', 'tentarem'],
        answer: 1,
        speak: 'Por mais que eles tentassem justificar o atraso, os clientes não aceitaram a desculpa.',
        explanation: '"Por mais que" / "Por muito que" rige siempre Conjuntivo; como el verbo principal está en pasado ("não aceitaram"), va en Imperfeito do Conjuntivo ("tentassem").'
      },
      {
        id: 'i4_13', moduleId: 4, type: 'mcq', skillTag: 'derivados_vir_passado', errorId: 'int_derivados_ter_vir', difficulty: 3,
        prompt: 'No debate de ontem, a moderadora ___ rapidamente quando os convidados se ___ em discussões paralelas.',
        options: ['interviu / entreteram', 'interveio / entretiveram', 'interveio / entreteram', 'interviu / entretiveram'],
        answer: 1,
        speak: 'No debate de ontem, a moderadora interveio rapidamente quando os convidados se entretiveram em discussões paralelas.',
        explanation: '¡Clásico de nivel alto! intervir (ele) → interveio (de veio; ¡NUNCA *"interviu"*!); entreter (eles) → entretiveram (de tiveram).'
      },
      {
        id: 'i4_14', moduleId: 4, type: 'error_hunt', skillTag: 'derivados_vir_passado', errorId: 'int_derivados_ter_vir', difficulty: 3,
        prompt: 'Caza el error verbal extremadamente frecuente incluso entre hablantes avanzados:',
        segments: ['O árbitro interviu', 'no lance decisivo', 'e anulou o golo', 'por fora de jogo.'],
        errorIndex: 0,
        correction: 'O árbitro interveio',
        speak: 'O árbitro interveio no lance decisivo e anulou o golo por fora de jogo.',
        explanation: '"Intervir" deriva de "vir" (veio), NO de "ver" (viu): por tanto es SIEMPRE "interveio", nunca *"interviu"*!'
      },
      {
        id: 'i4_15', moduleId: 4, type: 'fill', skillTag: 'expressoes_reduplicadas', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Completa las dos expresiones reduplicadas (ir / dar):',
        sentence: 'Vá para onde ___ (ir), leve um bom livro; dê no que ___ (dar), não desista!',
        answers: ['for / der', 'for, der', 'for der'],
        hint: 'Futuro do Conjuntivo de ir e dar',
        speak: 'Vá para onde for, leve um bom livro; dê no que der, não desista!',
        explanation: '"Vá para onde for" y "dê no que der" (= pase lo que pase / salga lo que salga).'
      },
      {
        id: 'i4_16', moduleId: 4, type: 'mcq', skillTag: 'derivados_ter', errorId: 'int_derivados_ter_vir', difficulty: 2,
        prompt: 'Enquanto o contrato ___ cláusulas ambíguas, não recomendarei a assinatura.',
        options: ['conter', 'contiver', 'contenha', 'contém'],
        answer: 1,
        speak: 'Enquanto o contrato contiver cláusulas ambíguas, não recomendarei a assinatura.',
        explanation: '"Enquanto" + valor futuro exige Futuro do Conjuntivo: conter (de ter) → contiver.'
      },
      {
        id: 'i4_17', moduleId: 4, type: 'transform', skillTag: 'derivados_por', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: 'Pasa esta condicional de hipótesis pasada ("Se propusessem...") a condición futura real ("Se..."):',
        source: 'Se eles propusessem uma parceria, aceitaríamos.',
        instruction: 'Cambia a Futuro do Conjuntivo + Futuro/Presente ("aceitamos" o "aceitaremos"):',
        answers: ['Se eles propuserem uma parceria, aceitaremos.', 'Se eles propuserem uma parceria, aceitamos.', 'Se eles propuserem uma parceria, aceitaremos', 'Se eles propuserem uma parceria, aceitamos'],
        hint: 'propusessem → propuserem',
        speak: 'Se eles propuserem uma parceria, aceitaremos.',
        explanation: 'Imperfeito do Conjuntivo ("propusessem") → Futuro do Conjuntivo ("propuserem").'
      },
      {
        id: 'i4_18', moduleId: 4, type: 'mcq', skillTag: 'onde_quer_que', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Quem quer que ___ a liderança da associação terá de enfrentar desafios financeiros.',
        options: ['assume', 'assuma', 'assumiu', 'assumirá'],
        answer: 1,
        speak: 'Quem quer que assuma a liderança da associação terá de enfrentar desafios financeiros.',
        explanation: '"Quem quer que / Onde quer que / O que quer que" rigen SIEMPRE Presente do Conjuntivo ("assuma").'
      },
      {
        id: 'i4_19', moduleId: 4, type: 'match', skillTag: 'derivados_all', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: 'Une cada verbo derivado con su forma de 3.ª singular en Futuro do Conjuntivo:',
        pairs: [
          ['compor', 'compuser'],
          ['reter', 'retiver'],
          ['provir', 'provier'],
          ['requerer', 'requerer']
        ],
        explanation: 'Recuerda: compor→compuser, reter→retiver, provir→provier, y la excepción regular requerer→requerer!'
      },
      {
        id: 'i4_20', moduleId: 4, type: 'fill', skillTag: 'derivados_ver_fazer', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: 'Contrasta Infinitivo Pessoal ("para eles...") y Futuro do Conjuntivo ("quando eles...") de "propor":',
        sentence: 'Reunimos os dados para eles ___ uma solução; quando eles a ___, votamos.',
        answers: ['proporem / propuserem', 'proporem, propuserem', 'proporem propuserem'],
        hint: 'Inf. Pessoal (regular!) vs Fut. Conj. (irregular!)',
        speak: 'Reunimos os dados para eles proporem uma solução; quando eles a propuserem, votamos.',
        explanation: '¡Contraste de oro! Infinitivo Pessoal = proporem (regular); Futuro do Conjuntivo = propuserem (irregular).'
      },
      {
        id: 'i4_21', moduleId: 4, type: 'mcq', skillTag: 'derivados_ter', errorId: 'int_derivados_ter_vir', difficulty: 3,
        prompt: 'Contraste "manter": "Antes de nós ___ a reunião, se ___ o mesmo ritmo, terminamos cedo."',
        options: ['mantivermos / mantermos', 'mantermos / mantivermos', 'mantermos / mantermos', 'mantivermos / mantivermos'],
        answer: 1,
        speak: 'Antes de nós mantermos a reunião, se mantivermos o mesmo ritmo, terminamos cedo.',
        explanation: 'Tras "Antes de" → Infinitivo Pessoal regular ("mantermos"). Tras "Se" → Futuro do Conjuntivo irregular ("mantivermos").'
      },
      {
        id: 'i4_22', moduleId: 4, type: 'error_hunt', skillTag: 'expressoes_reduplicadas', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Detecta el error en la estructura concesiva reduplicada:',
        segments: ['Precisamos de resolver', 'esta falha técnica', 'seja como seja,', 'antes da abertura ao público.'],
        errorIndex: 2,
        correction: 'seja como for,',
        speak: 'Precisamos de resolver esta falha técnica seja como for, antes da abertura ao público.',
        explanation: 'En español es "sea como sea", pero en portugués es SIEMPRE "seja como for" (Pres. Conj. + Fut. Conj.)!'
      },
      {
        id: 'i4_23', moduleId: 4, type: 'mcq', skillTag: 'derivados_dizer', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: 'Se alguma testemunha ___ o depoimento inicial, o juiz pedirá novos esclarecimentos.',
        options: ['contradizer', 'contradisser', 'contradiga', 'contradisse'],
        answer: 1,
        speak: 'Se alguma testemunha contradisser o depoimento inicial, o juiz pedirá novos esclarecimentos.',
        explanation: '"Contradizer" deriva de "dizer" (disseram) → contradisser.'
      },
      {
        id: 'i4_24', moduleId: 4, type: 'fill', skillTag: 'derivados_por', errorId: 'int_derivados_por_ver_fazer', difficulty: 2,
        prompt: 'Conjuga "supor" en Imperfeito do Conjuntivo (nós) y "refazer" en Futuro do Conjuntivo (eles):',
        sentence: 'Mesmo que nós ___ (supor) o pior, quando eles ___ (refazer) o cálculo, tudo ficará claro.',
        answers: ['supuséssemos / refizerem', 'supuséssemos, refizerem', 'supuséssemos refizerem'],
        hint: 'pôr→puséssemos | fazer→fizerem',
        speak: 'Mesmo que nós supuséssemos o pior, quando eles refizerem o cálculo, tudo ficará claro.',
        explanation: 'supor → supuséssemos (con tilde aguda por esdrújula); refazer → refizerem.'
      },
      {
        id: 'i4_25', moduleId: 4, type: 'mcq', skillTag: 'derivados_prover', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: '¡Verbo trampa! "Prover" (= abastecer/proporcionar) se conjuga regular no passado e futuro do conjuntivo:',
        options: [
          'A fundação proviu os materiais; se ela provir mais...',
          'A fundação proveu os materiais; se ela prover mais...',
          'A fundação proveio os materiais; se ela provier mais...',
          'A fundação proveu os materiais; se ela provir mais...'
        ],
        answer: 1,
        speak: 'A fundação proveu os materiais; se ela prover mais, agradecemos.',
        explanation: 'Diferencia clave: PROVIR (= proceder/originarse, de vir) → proveio / provier. PROVER (= abastecer) → proveu / prover (regular en pasado y fut. conj.)!'
      },
      {
        id: 'i4_26', moduleId: 4, type: 'order', skillTag: 'por_mais_que', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Ordena esta oración concesiva culta:',
        tokens: ['Por mais que', 'insistam,', 'não vamos', 'alterar', 'as condições acordadas.'],
        speak: 'Por mais que insistam, não vamos alterar as condições acordadas.',
        explanation: '"Por mais que + Conjuntivo" equivale a "por más que / por mucho que".'
      },
      {
        id: 'i4_27', moduleId: 4, type: 'mcq', skillTag: 'derivados_vir', errorId: 'int_derivados_ter_vir', difficulty: 2,
        prompt: 'Os problemas que ___ dessa decisão serão debatidos na próxima assembleia.',
        options: ['advirem', 'advierem', 'advenham', 'adverem'],
        answer: 1,
        speak: 'Os problemas que advierem dessa decisão serão debatidos na próxima assembleia.',
        explanation: '"Advir" (= resultar/sobrevenir, de vir) en Futuro do Conjuntivo plural → "advierem".'
      },
      {
        id: 'i4_28', moduleId: 4, type: 'fill', skillTag: 'expressoes_reduplicadas', errorId: 'int_expressoes_reduplicadas', difficulty: 2,
        prompt: 'Completa la expresión "queira ou não queira" y "faça o que ___":',
        sentence: 'Ele é muito teimoso: faça o que ___ (fazer), nunca muda de opinião.',
        answers: ['fizer'],
        hint: 'Futuro do Conjuntivo de fazer (3.ª sing.)',
        speak: 'Ele é muito teimoso: faça o que fizer, nunca muda de opinião.',
        explanation: 'faça (Pres. Conj.) + o que + fizer (Fut. Conj.).'
      },
      {
        id: 'i4_29', moduleId: 4, type: 'error_hunt', skillTag: 'derivados_ver_fazer', errorId: 'int_derivados_por_ver_fazer', difficulty: 3,
        prompt: 'Detecta la forma verbal incorrecta:',
        segments: ['Se os técnicos', 'não reverem', 'a instalação elétrica,', 'não poderemos abrir a loja.'],
        errorIndex: 1,
        correction: 'não revirem',
        speak: 'Se os técnicos não revirem a instalação elétrica, não poderemos abrir a loja.',
        explanation: '"Rever" sigue a "ver" (viram) → Futuro do Conjuntivo = "revirem" (¡"reverem" es Infinitivo Pessoal!).'
      },
      {
        id: 'i4_30', moduleId: 4, type: 'mcq', skillTag: 'derivados_ter', errorId: 'int_derivados_ter_vir', difficulty: 2,
        prompt: 'Logo que ___ a confirmação oficial do consulado, comprarei os bilhetes de avião.',
        options: ['obter', 'obtiver', 'obtenha', 'obterei'],
        answer: 1,
        speak: 'Logo que obtiver a confirmação oficial do consulado, comprarei os bilhetes de avião.',
        explanation: '"Logo que" + futuro → Futuro do Conjuntivo: obter (de ter) → obtiver.'
      }
    ]
  }
];
