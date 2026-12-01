// Módulos 1 a 4: Teoría compilada + ~120 ejercicios variados B1

export const MODULES_1_4 = [
  // =========================================================================
  // MÓDULO 1: CONTRACCIONES, ARTÍCULOS, CRASE Y PREPOSICIONES
  // =========================================================================
  {
    id: 1,
    code: 'M1',
    title: 'Contracciones, Crase y Preposiciones',
    subtitle: 'no/na, pelo/pela, à/às, regência verbal y por vs para',
    estMinutes: 50,
    level: 'B1 Base',
    lesson: {
      summary: 'Dominar las contracciones obligatorias, la crase y la regencia verbal elimina el 30% de los errores típicos de hispanohablantes en el examen B1.',
      blocks: [
        {
          heading: '1. Contracciones obligatorias',
          points: [
            'em + o/a/os/as → no, na, nos, nas | em + este/esse/aquele → neste, nesse, naquele | em + um/uma → num, numa (muy frecuente).',
            'de + o/a/os/as → do, da, dos, das | de + ele/ela → dele, dela | de + aqui/ali → daqui, dali.',
            'por + o/a/os/as → pelo, pela, pelos, pelas ("Obrigado pela ajuda", "Caminhei pelo parque").',
            'a + o/os → ao, aos | a + a/as → à, às | a + aquele(s)/aquela(s)/aquilo → àquele(s), àquela(s), àquilo.'
          ]
        },
        {
          heading: '2. Reglas prácticas de la Crase (à / às)',
          points: [
            'Ocurre cuando se unen la preposición "a" + el artículo femenino "a/as" (o demostrativo "aquele").',
            'Truco del masculino: cambia el nombre femenino por uno masculino. "Vou à praia" → "Vou ao parque" (sí lleva "ao" → lleva crase "à").',
            'Obligatoria en horas exactas ("às 19h30", "à meia-noite") y locuciones femeninas ("à noite", "às vezes", "à direita", "à venda", "à mão").',
            'PROHIBIDA antes de: verbos ("começou a chover"), masculinos ("a pé", "a prazo"), indefinidos ("a uma amiga") y pronombres personales ("disse a ela").'
          ]
        },
        {
          heading: '3. Regencia verbal que cambia respecto al español',
          points: [
            'gostar DE ("Gosto de música" / "Gosto muito do Porto") — nunca "me gosta"!',
            'precisar DE + sustantivo ("Preciso de ajuda") | precisar (de) + infinitivo ("Preciso de descansar / Preciso descansar").',
            'pensar EM ("Penso em ti"), sonhar COM ("Sonhei contigo"), apaixonar-se POR, lembrar-se DE, esquecer-se DE.',
            'assistir A (ver una película/concierto/clase: "Assisti ao concerto"), obedecer A, responder A ("Respondi à mensagem").',
            'ir A (visita corta: "Vou ao médico") vs ir PARA (estancia larga/mudanza: "Vou viver para Coimbra").'
          ]
        }
      ],
      pitfall: 'Trampa clásica: en español decimos "gracias por" y "estoy en el centro". En portugués: "obrigado pelo apoio" (por+o) y "estou no centro" (em+o). Jamás escribas "em o", "de a" ni "por o"!'
    },
    exercises: [
      {
        id: 'm1_01', moduleId: 1, type: 'mcq', skillTag: 'contracoes', errorId: 'err_contracao_em', difficulty: 1,
        prompt: 'A minha irmã trabalha ___ hospital público ___ centro da cidade.',
        options: ['em um / em o', 'num / no', 'no / em o', 'num / ao'],
        answer: 1,
        speak: 'A minha irmã trabalha num hospital público no centro da cidade.',
        explanation: '"em + um = num" y "em + o = no". La contracción "em + o" → "no" es siempre obligatoria en portugués.'
      },
      {
        id: 'm1_02', moduleId: 1, type: 'fill', skillTag: 'contracoes', errorId: 'err_contracao_por', difficulty: 1,
        prompt: 'Completa con la contracción correcta (por + a):',
        sentence: 'Ontem passeámos ___ margem do rio Douro ao pôr do sol.',
        answers: ['pela'],
        hint: 'por + a',
        speak: 'Ontem passeámos pela margem do rio Douro ao pôr do sol.',
        explanation: '"por + a" se contrae obligatoriamente en "pela" (por la orilla del río).'
      },
      {
        id: 'm1_03', moduleId: 1, type: 'mcq', skillTag: 'crase', errorId: 'err_crase', difficulty: 1,
        prompt: 'A reunião começa ___ nove horas e termina ___ meio-dia.',
        options: ['as / ao', 'às / ao', 'às / à', 'a / no'],
        answer: 1,
        speak: 'A reunião começa às nove horas e termina ao meio-dia.',
        explanation: 'Horas exactas femeninas llevan crase ("às nove horas"); "meio-dia" es masculino ("ao meio-dia").'
      },
      {
        id: 'm1_04', moduleId: 1, type: 'mcq', skillTag: 'crase', errorId: 'err_crase', difficulty: 2,
        prompt: 'Elige la frase donde la crase (à/às) está usada CORRECTAMENTE:',
        options: [
          'Costumo ir à pé para o trabalho.',
          'Ela começou à estudar português em janeiro.',
          'Entreguei o relatório à diretora da empresa.',
          'Ofereci flores à uma colega de turma.'
        ],
        answer: 2,
        speak: 'Entreguei o relatório à diretora da empresa.',
        explanation: 'Nunca se usa crase antes de masculinos ("a pé"), verbos ("a estudar") ni artículos indefinidos ("a uma colega"). Con "diretora" (masculino: "ao diretor") sí lleva crase: "à diretora".'
      },
      {
        id: 'm1_05', moduleId: 1, type: 'fill', skillTag: 'regencia', errorId: 'err_regencia_gostar', difficulty: 1,
        prompt: 'Completa con el verbo "gostar" y la contracción adecuada:',
        sentence: 'Eu ___ muito ___ arquitetura tradicional de Lisboa.',
        answers: ['gosto / da', 'gosto, da', 'gosto da'],
        hint: 'Verbo gostar (1.ª sing.) + de + a',
        speak: 'Eu gosto muito da arquitetura tradicional de Lisboa.',
        explanation: 'En portugués: Sujeto + gostar DE. Como "arquitetura" es femenino con artículo, "de + a = da".'
      },
      {
        id: 'm1_06', moduleId: 1, type: 'error_hunt', skillTag: 'regencia', errorId: 'err_regencia_gostar', difficulty: 1,
        prompt: 'Toca el segmento que contiene un error típico de portuñol:',
        segments: ['No verão,', 'me gosta muito', 'nadar no mar', 'com os meus amigos.'],
        errorIndex: 1,
        correction: 'gosto muito de',
        speak: 'No verão, gosto muito de nadar no mar com os meus amigos.',
        explanation: '"Me gosta" es un calco del español. En portugués siempre es "Eu gosto de + infinitivo/sustantivo": "gosto muito de nadar".'
      },
      {
        id: 'm1_07', moduleId: 1, type: 'mcq', skillTag: 'por_para', errorId: 'err_para_vs_por', difficulty: 1,
        prompt: 'Muito obrigado ___ convite! Infelizmente, tenho de entregar este projeto ___ sexta-feira.',
        options: ['para o / por', 'pelo / até', 'pelo / para', 'por o / para'],
        answer: 2,
        speak: 'Muito obrigado pelo convite! Infelizmente, tenho de entregar este projeto para sexta-feira.',
        explanation: 'Agradecimiento siempre con "por" (por + o = pelo). Plazo o fecha límite/entrega con "para" (o "até").'
      },
      {
        id: 'm1_08', moduleId: 1, type: 'fill', skillTag: 'regencia', errorId: 'err_regencia_verbos', difficulty: 2,
        prompt: 'Completa con la preposición correcta (o contracción):',
        sentence: 'Ontem à noite assistimos ___ um espetáculo de fado inesquecível.',
        answers: ['a'],
        hint: 'assistir (ver/presenciar) rige...',
        speak: 'Ontem à noite assistimos a um espetáculo de fado inesquecível.',
        explanation: '"Assistir" con el sentido de ver/presenciar exige la preposición "a" ("assistir a um espetáculo", "assistir ao filme").'
      },
      {
        id: 'm1_09', moduleId: 1, type: 'mcq', skillTag: 'regencia', errorId: 'err_regencia_ir_para_a', difficulty: 2,
        prompt: 'A Sofia aceitou um emprego novo e vai viver ___ Braga no próximo mês; eu só vou ___ lá visitá-la no Natal.',
        options: ['a / para', 'em / em', 'para / a', 'no / ao'],
        answer: 2,
        speak: 'A Sofia aceitou um emprego novo e vai viver para Braga no próximo mês; eu só vou a lá visitá-la no Natal.',
        explanation: '"Ir para" expresa cambio de residencia o estancia prolongada; "ir a" expresa una visita breve o ida y vuelta.'
      },
      {
        id: 'm1_10', moduleId: 1, type: 'match', skillTag: 'regencia', errorId: 'err_regencia_verbos', difficulty: 2,
        prompt: 'Empareja cada verbo con su preposición obligatoria en portugués:',
        pairs: [
          ['precisar', 'de (mais informação)'],
          ['pensar', 'em (mudar de emprego)'],
          ['apaixonar-se', 'por (uma cidade)'],
          ['obedecer', 'a (regras de trânsito)']
        ],
        explanation: 'Regencias B1 clave: precisar DE, pensar EM, apaixonar-se POR, obedecer A.'
      },
      {
        id: 'm1_11', moduleId: 1, type: 'error_hunt', skillTag: 'contracoes', errorId: 'err_contracao_em', difficulty: 1,
        prompt: 'Detecta el error de contracción en esta frase:',
        segments: ['Os livros que comprei', 'em aquela livraria', 'são excelentes', 'para preparar o exame.'],
        errorIndex: 1,
        correction: 'naquela livraria',
        speak: 'Os livros que comprei naquela livraria são excelentes para preparar o exame.',
        explanation: '"em + aquela" se contrae obligatoriamente en "naquela". Igual: em + este = neste, em + esse = nesse.'
      },
      {
        id: 'm1_12', moduleId: 1, type: 'order', skillTag: 'crase', errorId: 'err_crase', difficulty: 2,
        prompt: 'Ordena las palabras para formar una frase correcta:',
        tokens: ['Às vezes', 'vou', 'à biblioteca', 'estudar', 'à tarde.'],
        speak: 'Às vezes vou à biblioteca estudar à tarde.',
        explanation: 'Tres locuciones/complementos con crase: "Às vezes" (a veces), "à biblioteca" (ao museu → à biblioteca) y "à tarde" (por la tarde).'
      },
      {
        id: 'm1_13', moduleId: 1, type: 'mcq', skillTag: 'por_para', errorId: 'err_para_vs_por', difficulty: 2,
        prompt: 'Troquei o meu bilhete ___ outro mais cedo ___ conseguir apanhar o último comboio.',
        options: ['para / por', 'por / para', 'pelo / por', 'por / pelo'],
        answer: 1,
        speak: 'Troquei o meu bilhete por outro mais cedo para conseguir apanhar o último comboio.',
        explanation: 'Intercambio/sustitución usa "por" (trocar X por Y); finalidad usa "para" (para conseguir).'
      },
      {
        id: 'm1_14', moduleId: 1, type: 'fill', skillTag: 'crase', errorId: 'err_crase', difficulty: 2,
        prompt: 'Escribe "a" o "à" (con o sin crase) según corresponda:',
        sentence: 'Não me referia ___ esta proposta, mas sim ___ proposta da semana passada.',
        answers: ['a / à', 'a, à', 'a à'],
        hint: 'Antes de "esta" no hay artículo; antes de "proposta da..." sí',
        speak: 'Não me referia a esta proposta, mas sim à proposta da semana passada.',
        explanation: 'No hay crase antes de demostrativos "este/esta/esse/essa" ("a esta proposta"), pero sí antes de "a proposta" ("referir-se à proposta").'
      },
      {
        id: 'm1_15', moduleId: 1, type: 'mcq', skillTag: 'contracoes', errorId: 'err_contracao_em', difficulty: 2,
        prompt: 'Os resultados ___ exames saíram ___ jornal de hoje.',
        options: ['de os / em o', 'dos / no', 'nos / do', 'aos / pelo'],
        answer: 1,
        speak: 'Os resultados dos exames saíram no jornal de hoje.',
        explanation: '"de + os = dos" y "em + o = no".'
      },
      {
        id: 'm1_16', moduleId: 1, type: 'error_hunt', skillTag: 'regencia', errorId: 'err_regencia_verbos', difficulty: 2,
        prompt: 'Encuentra el error de regencia verbal:',
        segments: ['Desculpa,', 'ainda não respondi', 'o teu e-mail', 'porque estive em viagem.'],
        errorIndex: 2,
        correction: 'ao teu e-mail',
        speak: 'Desculpa, ainda não respondi ao teu e-mail porque estive em viagem.',
        explanation: 'En portugués normativo, "responder" es transitivo indirecto: responder A alguém / responder A uma mensagem / responder AO e-mail.'
      },
      {
        id: 'm1_17', moduleId: 1, type: 'fill', skillTag: 'contracoes', errorId: 'err_contracao_por', difficulty: 2,
        prompt: 'Completa con la contracción correcta (de + ele / por + os):',
        sentence: 'O sucesso ___ deve-se ao esforço feito ___ colegas de equipa.',
        answers: ['dele / pelos', 'dele, pelos', 'dele pelos'],
        hint: 'de + ele | por + os',
        speak: 'O sucesso dele deve-se ao esforço feito pelos colegas de equipa.',
        explanation: '"de + ele = dele" (posesión inequívoca de 3.ª persona) y "por + os = pelos" (agente de la pasiva).'
      },
      {
        id: 'm1_18', moduleId: 1, type: 'mcq', skillTag: 'crase', errorId: 'err_crase', difficulty: 3,
        prompt: 'Qual das frases precisa obrigatoriamente de crase (à / àquele)?',
        options: [
          'Fomos ___ cidade do Porto no feriado.',
          'Fomos ___ Lisboa no feriado.',
          'Fomos ___ uma exposição moderna.',
          'Fomos ___ casa descansar cedo.'
        ],
        answer: 0,
        speak: 'Fomos à cidade do Porto no feriado.',
        explanation: '"Cidade" admite artículo ("a cidade" → "à cidade"). "Lisboa" no lleva artículo ("a Lisboa"), "uma" es indefinido, y "casa" sin complemento no lleva artículo ("a casa").'
      },
      {
        id: 'm1_19', moduleId: 1, type: 'transform', skillTag: 'contracoes', errorId: 'err_contracao_em', difficulty: 2,
        prompt: 'Corrige todas las contracciones faltantes en esta frase:',
        source: 'O quarto de a Ana fica em o segundo andar de aquele prédio.',
        instruction: 'Reescribe aplicando las 3 contracciones obligatorias:',
        answers: ['O quarto da Ana fica no segundo andar daquele prédio.', 'O quarto da Ana fica no segundo andar daquele prédio'],
        hint: 'de+a, em+o, de+aquele',
        speak: 'O quarto da Ana fica no segundo andar daquele prédio.',
        explanation: 'de+a = da; em+o = no; de+aquele = daquele.'
      },
      {
        id: 'm1_20', moduleId: 1, type: 'mcq', skillTag: 'regencia', errorId: 'err_regencia_verbos', difficulty: 2,
        prompt: 'Ainda te lembras ___ nome do restaurante onde jantámos?',
        options: ['o', 'no', 'do', 'ao'],
        answer: 2,
        speak: 'Ainda te lembras do nome do restaurante onde jantámos?',
        explanation: 'Cuando "lembrar-se" y "esquecer-se" son pronominales (te lembras, me esqueci), exigen SIEMPRE la preposición "de" (do nome). Sin pronombre: "lembras o nome" (sin "de").'
      },
      {
        id: 'm1_21', moduleId: 1, type: 'match', skillTag: 'crase', errorId: 'err_crase', difficulty: 2,
        prompt: 'Relaciona cada expresión fija con su forma correcta:',
        pairs: [
          ['Por la noche', 'à noite'],
          ['A pie', 'a pé'],
          ['A la derecha', 'à direita'],
          ['A partir de hoy', 'a partir de hoje']
        ],
        explanation: 'Locuciones adverbiales femeninas llevan crase (à noite, à direita); masculinas (a pé) y verbos (a partir) nunca llevan crase.'
      },
      {
        id: 'm1_22', moduleId: 1, type: 'fill', skillTag: 'por_para', errorId: 'err_para_vs_por', difficulty: 2,
        prompt: 'Completa con "por" o "para":',
        sentence: 'Não pude sair de casa ___ causa da tempestade, mas amanhã parto ___ Madrid.',
        answers: ['por / para', 'por, para', 'por para'],
        hint: 'causa vs destino',
        speak: 'Não pude sair de casa por causa da tempestade, mas amanhã parto para Madrid.',
        explanation: '"por causa de" indica causa; "partir para" indica destino.'
      },
      {
        id: 'm1_23', moduleId: 1, type: 'error_hunt', skillTag: 'crase', errorId: 'err_crase', difficulty: 3,
        prompt: 'Identifica el uso incorrecto de la crase:',
        segments: ['O museu abre', 'de terça à sábado,', 'das dez horas', 'às dezoito horas.'],
        errorIndex: 1,
        correction: 'de terça a sábado,',
        speak: 'O museu abre de terça a sábado, das dez horas às dezoito horas.',
        explanation: '"Sábado" es masculino y no lleva artículo femenino; además en "de X a Y" sin artículo inicial no se pone crase ("de terça a sábado").'
      },
      {
        id: 'm1_24', moduleId: 1, type: 'mcq', skillTag: 'regencia', errorId: 'err_regencia_verbos', difficulty: 2,
        prompt: 'Ontem sonhei ___ uma viagem maravilhosa ___ Açores.',
        options: ['em / nos', 'com / aos', 'de / pelos', 'com / em os'],
        answer: 1,
        speak: 'Ontem sonhei com uma viagem maravilhosa aos Açores.',
        explanation: '"Sonhar com" (soñar con) y "viagem aos Açores" (el archipiélago lleva artículo plural masculino: os Açores → a + os = aos).'
      },
      {
        id: 'm1_25', moduleId: 1, type: 'order', skillTag: 'regencia', errorId: 'err_regencia_gostar', difficulty: 1,
        prompt: 'Construye la frase correctamente:',
        tokens: ['Os meus pais', 'gostam', 'muito', 'de viajar', 'pelo interior.'],
        speak: 'Os meus pais gostam muito de viajar pelo interior.',
        explanation: 'Estructura clave: Sujeto + gostar + muito + de + infinitivo + pelo (por + o).'
      },
      {
        id: 'm1_26', moduleId: 1, type: 'mcq', skillTag: 'contracoes', errorId: 'err_contracao_em', difficulty: 3,
        prompt: 'Atención a la excepción: "O facto ___ o comboio estar atrasado prejudicou todos."',
        options: ['do', 'de', 'no', 'pelo'],
        answer: 1,
        speak: 'O facto de o comboio estar atrasado prejudicou todos.',
        explanation: 'En portugués normativo B1/B2, NO se contrae la preposición con el artículo cuando este acompaña al sujeto de un infinitivo: "o facto de o comboio estar..." (no "do comboio estar").'
      },
      {
        id: 'm1_27', moduleId: 1, type: 'fill', skillTag: 'regencia', errorId: 'err_regencia_verbos', difficulty: 2,
        prompt: 'Completa con la preposición correcta:',
        sentence: 'Se precisares ___ algum conselho, não hesites ___ contactar-me.',
        answers: ['de / em', 'de, em', 'de em'],
        hint: 'precisar + ? | hesitar + ?',
        speak: 'Se precisares de algum conselho, não hesites em contactar-me.',
        explanation: 'Precisar DE + sustantivo; hesitar EM + infinitivo (nunca "hesitar de").'
      },
      {
        id: 'm1_28', moduleId: 1, type: 'transform', skillTag: 'crase', errorId: 'err_crase', difficulty: 3,
        prompt: 'Reescribe cambiando "o diretor" por "a diretora" y "o cliente" por "a cliente":',
        source: 'Enviei o contrato ao diretor e telefonei ao cliente.',
        instruction: 'Aplica la crase correctamente:',
        answers: ['Enviei o contrato à diretora e telefonei à cliente.', 'Enviei o contrato à diretora e telefonei à cliente'],
        hint: 'ao → à',
        speak: 'Enviei o contrato à diretora e telefonei à cliente.',
        explanation: 'La regla de oro: allí donde en masculino hay "ao", en femenino aparece crase "à".'
      },
      {
        id: 'm1_29', moduleId: 1, type: 'mcq', skillTag: 'contracoes', errorId: 'err_contracao_por', difficulty: 2,
        prompt: 'Não conheço bem a zona, mas passei ___ praça principal ___ manhã.',
        options: ['pela / pela', 'por a / de', 'na / à', 'pela / a'],
        answer: 0,
        speak: 'Não conheço bem a zona, mas passei pela praça principal pela manhã.',
        explanation: '"Passar pela praça" (por + a) y "pela manhã" (por la mañana, también válido "de manhã").'
      },
      {
        id: 'm1_30', moduleId: 1, type: 'error_hunt', skillTag: 'por_para', errorId: 'err_para_vs_por', difficulty: 2,
        prompt: 'Localiza el error de preposición:',
        segments: ['Agradeço muito', 'para a sua atenção', 'e fico a aguardar', 'uma resposta breve.'],
        errorIndex: 1,
        correction: 'pela sua atenção (ou: a sua atenção)',
        speak: 'Agradeço muito pela sua atenção e fico a aguardar uma resposta breve.',
        explanation: 'En correos formales B1: "Agradeço a sua atenção" o "Obrigado pela sua atenção" — nunca "para a sua atenção".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 2: PRETÉRITO PERFEITO, IMPERFEITO Y MAIS-QUE-PERFEITO
  // =========================================================================
  {
    id: 2,
    code: 'M2',
    title: 'Los Tiempos del Pasado',
    subtitle: 'Perfeito Simples vs Composto, Imperfeito y Mais-que-perfeito',
    estMinutes: 55,
    level: 'B1 Base',
    lesson: {
      summary: 'Narrar experiencias pasadas con precisión es esencial en el B1. La mayor trampa para hispanohablantes es el falso amigo gramatical del Pretérito Perfeito Composto.',
      blocks: [
        {
          heading: '1. Pretérito Perfeito Simples vs Composto (¡Gran diferencia con el español!)',
          points: [
            'Perfeito Simples ("hoje comi", "esta semana fiz"): acciones puntuales y terminadas, incluso si acaban de ocurrir HOY.',
            'Perfeito Composto (ter no presente + particípio: "tenho estudado", "temos trabalhado"): acción REPETIDA o CONTINUA desde un pasado reciente hasta el presente ("últimamente vengo estudiando").',
            '❌ "Hoje tenho ido ao médico." → ✅ "Hoje fui ao médico." | ✅ "Ultimamente tenho ido muito ao médico."'
          ]
        },
        {
          heading: '2. Irregulares clave del Pretérito Perfeito Simples',
          points: [
            'ser/ir: fui, foste, foi, fomos, foram | estar: estive, esteve, estiveram | ter: tive, teve, tiveram.',
            'fazer: fiz, fez, fizeram | dizer: disse, disseram | trazer: trouxe, trouxeram | poder: pude, pôde, puderam.',
            'pôr: pus, pôs, puseram | querer: quis, quiseram | saber: soube, souberam | vir: vim, veio, viemos, vieram | ver: vi, viu, viram.'
          ]
        },
        {
          heading: '3. Pretérito Imperfeito (-ava / -ia) y Mais-que-perfeito',
          points: [
            'Imperfeito describe hábitos pasados, contexto y acciones en curso: -AR → -ava, -avas, -ava, -ávamos, -avam (¡con V, nunca -aba!); -ER/-IR → -ia.',
            '4 únicos irregulares en Imperfeito: ser (era), ter (tinha), vir (vinha), pôr (punha).',
            'Mais-que-perfeito composto (tinha/tínhamos + particípio): pasado anterior a otro pasado ("Quando cheguei, o filme já tinha começado").',
            'Participios irregulares obligatorios con ter/haver: feito, dito, escrito, visto, vindo, posto, aberto, coberto.'
          ]
        }
      ],
      pitfall: '¡Cuidado con "pôde" (pasado: él pudo) vs "pode" (presente: él puede) y con "veio" (vino) vs "viu" (vio)! Además, nunca uses "tenho + particípio" para un hecho aislado de hoy.'
    },
    exercises: [
      {
        id: 'm2_01', moduleId: 2, type: 'mcq', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 1,
        prompt: 'Hoje de manhã ___ o pequeno-almoço muito cedo porque tinha uma consulta.',
        options: ['tenho tomado', 'tomei', 'tomava', 'tinha tomado'],
        answer: 1,
        speak: 'Hoje de manhã tomei o pequeno-almoço muito cedo porque tinha uma consulta.',
        explanation: 'Acción puntual terminada hoy → Pretérito Perfeito Simples ("tomei"). "Tenho tomado" solo sirve para acciones repetidas/continuas.'
      },
      {
        id: 'm2_02', moduleId: 2, type: 'mcq', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: 'Nos últimos meses, eu ___ muito português para preparar o exame B1.',
        options: ['tenho estudado', 'estudei ontem', 'tinha estudado', 'estudaria'],
        answer: 0,
        speak: 'Nos últimos meses, eu tenho estudado muito português para preparar o exame B1.',
        explanation: '"Nos últimos meses" indica repetición/continuidad hasta el presente → Pretérito Perfeito Composto ("tenho estudado").'
      },
      {
        id: 'm2_03', moduleId: 2, type: 'fill', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 1,
        prompt: 'Conjuga "trazer" y "poder" en Pretérito Perfeito Simples:',
        sentence: 'O Pedro ___ os documentos, mas não ___ ficar para o almoço.',
        answers: ['trouxe / pôde', 'trouxe, pôde', 'trouxe pôde'],
        hint: '3.ª pers. sing. (ele)',
        speak: 'O Pedro trouxe os documentos, mas não pôde ficar para o almoço.',
        explanation: 'trazer → trouxe (no "trajo"); poder → pôde (con acento circunflejo para diferenciarlo del presente "pode").'
      },
      {
        id: 'm2_04', moduleId: 2, type: 'error_hunt', skillTag: 'imperfeito', errorId: 'err_imperfeito_terminacion', difficulty: 1,
        prompt: 'Detecta el calco del español en esta frase sobre la infancia:',
        segments: ['Quando eu vivia', 'no campo,', 'caminhaba todos os dias', 'até à escola.'],
        errorIndex: 2,
        correction: 'caminhava todos os dias',
        speak: 'Quando eu vivia no campo, caminhava todos os dias até à escola.',
        explanation: 'En portugués, la terminación del Pretérito Imperfeito de los verbos en -AR es siempre con V: caminhava, falava, trabalhava.'
      },
      {
        id: 'm2_05', moduleId: 2, type: 'mcq', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'Ontem o Miguel ___ a minha casa e nós ___ um documentário sobre Cabo Verde.',
        options: ['viu / viemos', 'veio / vimos', 'veio / viemos', 'vinha / víamos'],
        answer: 1,
        speak: 'Ontem o Miguel veio a minha casa e nós vimos um documentário sobre Cabo Verde.',
        explanation: 'vir (ele) → veio; ver (nós) → vimos. ¡No confundir "viemos" (de vir) con "vimos" (de ver/vir en pres.)!'
      },
      {
        id: 'm2_06', moduleId: 2, type: 'fill', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 2,
        prompt: 'Completa en Mais-que-perfeito composto (ter + particípio de "escrever"):',
        sentence: 'Quando o professor pediu a redação, a Joana já a ___ .',
        answers: ['tinha escrito'],
        hint: 'participio irregular de escrever',
        speak: 'Quando o professor pediu a redação, a Joana já a tinha escrito.',
        explanation: '"Escrever" solo tiene participio irregular: "escrito" (nunca "escrevido").'
      },
      {
        id: 'm2_07', moduleId: 2, type: 'mcq', skillTag: 'imperfeito_vs_perfeito', errorId: 'err_imperfeito_terminacion', difficulty: 1,
        prompt: 'Enquanto eu ___ o jantar, o telefone ___ de repente.',
        options: ['preparei / tocava', 'preparava / tocou', 'preparava / tocava', 'tenho preparado / tocou'],
        answer: 1,
        speak: 'Enquanto eu preparava o jantar, o telefone tocou de repente.',
        explanation: 'Acción en curso de fondo → Imperfeito ("preparava"); acción puntual que interrumpe → Perfeito Simples ("tocou").'
      },
      {
        id: 'm2_08', moduleId: 2, type: 'error_hunt', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: 'Encuentra el error de tiempo verbal:',
        segments: ['Esta semana', 'tenho comprado', 'um bilhete de avião', 'para ir ao Brasil no verão.'],
        errorIndex: 1,
        correction: 'comprei',
        speak: 'Esta semana comprei um bilhete de avião para ir ao Brasil no verão.',
        explanation: 'Comprar UN billete es un hecho único y acabado: debe usarse Pretérito Perfeito Simples ("comprei"), aunque "esta semana" no haya acabado.'
      },
      {
        id: 'm2_09', moduleId: 2, type: 'match', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'Une cada infinitivo con su forma de "eles" en Pretérito Perfeito Simples:',
        pairs: [
          ['pôr', 'puseram'],
          ['querer', 'quiseram'],
          ['saber', 'souberam'],
          ['dizer', 'disseram']
        ],
        explanation: 'Estas 4 formas de "eles" son además la base exacta para formar el Imperfeito y el Futuro do Conjuntivo!'
      },
      {
        id: 'm2_10', moduleId: 2, type: 'fill', skillTag: 'imperfeito', errorId: 'err_imperfeito_terminacion', difficulty: 2,
        prompt: 'Completa con los irregulares "vir" y "pôr" en Pretérito Imperfeito:',
        sentence: 'Antigamente, os meus avós ___ sempre no domingo e ___ a mesa no jardim.',
        answers: ['vinham / punham', 'vinham, punham', 'vinham punham'],
        hint: '3.ª pers. plural (eles)',
        speak: 'Antigamente, os meus avós vinham sempre no domingo e punham a mesa no jardim.',
        explanation: 'Los 4 irregulares del Imperfeito son ser (eram), ter (tinham), vir (vinham) y pôr (punham).'
      },
      {
        id: 'm2_11', moduleId: 2, type: 'mcq', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 2,
        prompt: 'Não fui ao cinema com eles porque já ___ aquele filme duas vezes.',
        options: ['tinha vendo', 'tinha visto', 'tenho visto', 'vi antes'],
        answer: 1,
        speak: 'Não fui ao cinema com eles porque já tinha visto aquele filme duas vezes.',
        explanation: 'Acción anterior a "não fui" → Mais-que-perfeito composto: "tinha visto" (participio irregular de "ver").'
      },
      {
        id: 'm2_12', moduleId: 2, type: 'error_hunt', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 2,
        prompt: 'Detecta el participio incorrecto:',
        segments: ['Quando chegámos à loja,', 'o empregado já', 'tinha abrido as portas', 'e organizado a montra.'],
        errorIndex: 2,
        correction: 'tinha aberto as portas',
        speak: 'Quando chegámos à loja, o empregado já tinha aberto as portas e organizado a montra.',
        explanation: 'El participio de "abrir" es siempre irregular: "aberto" (nunca "abrido").'
      },
      {
        id: 'm2_13', moduleId: 2, type: 'order', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: 'Ordena esta frase con Pretérito Perfeito Composto:',
        tokens: ['Ultimamente', 'temos', 'trabalhado', 'muito', 'neste projeto.'],
        speak: 'Ultimamente temos trabalhado muito neste projeto.',
        explanation: '"Ultimamente" es un marcador clásico del Pretérito Perfeito Composto (ter no presente + particípio).'
      },
      {
        id: 'm2_14', moduleId: 2, type: 'fill', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'Conjuga "pôr" y "fazer" en Pretérito Perfeito Simples (eu):',
        sentence: 'Ontem ___ o livro na estante e ___ todos os exercícios de gramática.',
        answers: ['pus / fiz', 'pus, fiz', 'pus fiz'],
        hint: '1.ª pers. sing. (eu)',
        speak: 'Ontem pus o livro na estante e fiz todos os exercícios de gramática.',
        explanation: 'pôr (eu) → pus; fazer (eu) → fiz.'
      },
      {
        id: 'm2_15', moduleId: 2, type: 'mcq', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: '¿Qué diferencia de significado existe entre "Dormi mal" y "Tenho dormido mal"?',
        options: [
          'Ninguna, son completamente intercambiables.',
          '"Dormi mal" se refiere a una noche concreta; "Tenho dormido mal" indica que ocurre repetidamente en estos últimos días.',
          '"Tenho dormido mal" es un hecho más antiguo que "Dormi mal".',
          '"Dormi mal" es solo de Brasil y "Tenho dormido mal" de Portugal.'
        ],
        answer: 1,
        explanation: 'Esta es la clave del B1: Perfeito Simples = evento concreto acabado; Perfeito Composto = repetición o duración hasta el momento actual.'
      },
      {
        id: 'm2_16', moduleId: 2, type: 'fill', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 3,
        prompt: 'Completa usando el participio irregular de "pôr" y "cobrir":',
        sentence: 'Eles tinham ___ os casacos no sofá e tinham ___ a mesa com uma toalha branca.',
        answers: ['posto / coberto', 'posto, coberto', 'posto coberto'],
        hint: 'pôr → ?, cobrir → ?',
        speak: 'Eles tinham posto os casacos no sofá e tinham coberto a mesa com uma toalha branca.',
        explanation: 'pôr → posto; cobrir → coberto. Ambos carecen de forma regular.'
      },
      {
        id: 'm2_17', moduleId: 2, type: 'mcq', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'As minhas malas eram tão grandes que quase não ___ na bagageira do carro.',
        options: ['caberam', 'couberam', 'cabiam', 'caíram'],
        answer: 1,
        speak: 'As minhas malas eram tão grandes que quase não couberam na bagageira do carro.',
        explanation: 'El verbo "caber" es irregular en Perfeito Simples: eu coube, ele coube, nós coubemos, eles couberam.'
      },
      {
        id: 'm2_18', moduleId: 2, type: 'transform', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: 'Transforma para expresar que es un hábito reciente repetido ("ultimamente..."):',
        source: 'Eu corri no parque.',
        instruction: 'Usa "Ultimamente" + Pretérito Perfeito Composto:',
        answers: ['Ultimamente tenho corrido no parque.', 'Ultimamente, tenho corrido no parque.', 'Ultimamente eu tenho corrido no parque.', 'Ultimamente tenho corrido no parque'],
        hint: 'ter (presente) + particípio',
        speak: 'Ultimamente tenho corrido no parque.',
        explanation: 'Pretérito Perfeito Composto = tenho + corrido.'
      },
      {
        id: 'm2_19', moduleId: 2, type: 'mcq', skillTag: 'imperfeito_vs_perfeito', errorId: 'err_imperfeito_terminacion', difficulty: 2,
        prompt: 'Quando ___ em Coimbra, nós ___ sempre à biblioteca aos sábados, mas naquele sábado ___ para a praia.',
        options: [
          'estudámos / íamos / fomos',
          'estudávamos / íamos / fomos',
          'estudávamos / fomos / íamos',
          'tínhamos estudado / fomos / fomos'
        ],
        answer: 1,
        speak: 'Quando estudávamos em Coimbra, nós íamos sempre à biblioteca aos sábados, mas naquele sábado fomos para a praia.',
        explanation: 'Contexto y hábito pasado ("estudávamos", "íamos sempre") contrastan con un evento puntual ("naquele sábado fomos").'
      },
      {
        id: 'm2_20', moduleId: 2, type: 'error_hunt', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'Encuentra la forma verbal incorrecta:',
        segments: ['Eu quis falar', 'com a diretora,', 'mas ela não estivo', 'no gabinete durante a manhã.'],
        errorIndex: 2,
        correction: 'mas ela não esteve',
        speak: 'Eu quis falar com a diretora, mas ela não esteve no gabinete durante a manhã.',
        explanation: '"Estar" en Perfeito Simples (3.ª sing.) es "esteve" (eu estive, tu estiveste, ele esteve, nós estivemos, eles estiveram).'
      },
      {
        id: 'm2_21', moduleId: 2, type: 'fill', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'Conjuga "saber" y "dizer" en Pretérito Perfeito Simples:',
        sentence: 'Assim que eu ___ da notícia, ___ logo à minha família.',
        answers: ['soube / disse', 'soube, disse', 'soube disse'],
        hint: '1.ª pers. sing. (eu)',
        speak: 'Assim que eu soube da notícia, disse logo à minha família.',
        explanation: 'saber → soube; dizer → disse.'
      },
      {
        id: 'm2_22', moduleId: 2, type: 'mcq', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 3,
        prompt: 'Con "ter/haver" en verbos de doble participio (aceitar, entregar, pagar), ¿qué forma prefiere la norma?',
        options: [
          'Ela já tinha aceitado / entregado o documento.',
          'Ela já tinha aceito / entregue o documento (única forma en PT-PT).',
          'Ela já tem entregue ontem o documento.',
          'Ela já havia aceitando o documento.'
        ],
        answer: 0,
        speak: 'Ela já tinha aceitado o documento.',
        explanation: 'Regla general de los participios abundantes: con "ter/haver" se usa el regular (tinha aceitado, tinha entregado, tinha pagado — aunque "pago/entregue" se oyen mucho); con "ser/estar" se usa el irregular (foi aceite/aceito, está entregue, está pago).'
      },
      {
        id: 'm2_23', moduleId: 2, type: 'match', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 2,
        prompt: 'Empareja cada verbo con su participio irregular:',
        pairs: [
          ['fazer', 'feito'],
          ['vir', 'vindo'],
          ['dizer', 'dito'],
          ['ver', 'visto']
        ],
        explanation: 'Ojo con "vindo": sirve tanto de gerundio ("estou vindo") como de participio ("ele tinha vindo")!'
      },
      {
        id: 'm2_24', moduleId: 2, type: 'fill', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: 'Completa con el tiempo adecuado (Perfeito Simples o Composto de "chover"):',
        sentence: 'Esta semana ___ todos os dias sem parar; ainda ontem ___ torrencialmente.',
        answers: ['tem chovido / choveu', 'tem chovido, choveu', 'tem chovido choveu'],
        hint: 'repetición esta semana vs hecho concreto de ayer',
        speak: 'Esta semana tem chovido todos os dias sem parar; ainda ontem choveu torrencialmente.',
        explanation: '"Todos os dias sem parar" (repetición hasta hoy) → "tem chovido". "Ontem" (pasado cerrado) → "choveu".'
      },
      {
        id: 'm2_25', moduleId: 2, type: 'order', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 2,
        prompt: 'Ordena la frase en pasado:',
        tokens: ['Quando', 'chegámos', 'à estação,', 'o comboio', 'já tinha partido.'],
        speak: 'Quando chegámos à estação, o comboio já tinha partido.',
        explanation: 'El Mais-que-perfeito ("já tinha partido") marca la acción ocurrida antes de "chegámos".'
      },
      {
        id: 'm2_26', moduleId: 2, type: 'mcq', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'Nós ___ muito cedo ao aeroporto, mas o voo ___ um atraso de duas horas.',
        options: ['chegamos / tinha tido', 'chegámos / teve', 'chegávamos / teve', 'chegámos / tinha'],
        answer: 1,
        speak: 'Nós chegámos muito cedo ao aeroporto, mas o voo teve um atraso de duas horas.',
        explanation: 'Dos hechos puntuales consecutivos → Perfeito Simples ("chegámos" en PT-PT / "chegamos" en PT-BR, y "teve").'
      },
      {
        id: 'm2_27', moduleId: 2, type: 'transform', skillTag: 'imperfeito', errorId: 'err_imperfeito_terminacion', difficulty: 2,
        prompt: 'Pasa esta frase de presente a Pretérito Imperfeito (hábito pasado):',
        source: 'Eu vou à praia e ponho protetor solar.',
        instruction: 'Empieza con "Em criança, eu..."',
        answers: ['Em criança, eu ia à praia e punha protetor solar.', 'Em criança eu ia à praia e punha protetor solar.', 'Em criança, eu ia à praia e punha protetor solar'],
        hint: 'ir → ia, pôr → punha',
        speak: 'Em criança, eu ia à praia e punha protetor solar.',
        explanation: 'ir → ia; pôr → punha (uno de los 4 irregulares del imperfeito).'
      },
      {
        id: 'm2_28', moduleId: 2, type: 'mcq', skillTag: 'mais_que_perfeito', errorId: 'err_mais_que_perfeito', difficulty: 3,
        prompt: 'En un texto literario lees: "Ela já visitara aquele museu." ¿A qué tiempo equivale "visitara"?',
        options: [
          'Pretérito Imperfeito do Conjuntivo (visitase)',
          'Pretérito Mais-que-perfeito Simples (= tinha visitado)',
          'Futuro do Presente (visitará)',
          'Condicional (visitaria)'
        ],
        answer: 1,
        explanation: '¡Falso amigo morfológico! En portugués, las formas en -ra (visitara, fizera, fora) son el Mais-que-perfeito Simples de indicativo (= tinha visitado), NO subjuntivo.'
      },
      {
        id: 'm2_29', moduleId: 2, type: 'error_hunt', skillTag: 'ppc_vs_pps', errorId: 'err_ppc_vs_pps', difficulty: 2,
        prompt: 'Localiza el error en este diálogo cotidiano:',
        segments: ['— Já viste a Inês hoje?', '— Sim, tenho falado', 'com ela às dez horas', 'à entrada do metro.'],
        errorIndex: 1,
        correction: '— Sim, falei',
        speak: 'Sim, falei com ela às dez horas à entrada do metro.',
        explanation: 'Al especificar un momento concreto ("às dez horas"), nunca se usa "tenho falado", sino Perfeito Simples ("falei").'
      },
      {
        id: 'm2_30', moduleId: 2, type: 'fill', skillTag: 'pps_irregulares', errorId: 'err_pps_irregulares', difficulty: 2,
        prompt: 'Conjuga "dar" y "ler" en Pretérito Perfeito Simples:',
        sentence: 'Eu ___ os parabéns ao Rui e ___ a carta que ele me enviou.',
        answers: ['dei / li', 'dei, li', 'dei li'],
        hint: '1.ª pers. sing. (eu)',
        speak: 'Eu dei os parabéns ao Rui e li a carta que ele me enviou.',
        explanation: 'dar (eu) → dei; ler (eu) → li (eles leram).'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 3: FUTURO, CONDICIONAL E IMPERATIVO
  // =========================================================================
  {
    id: 3,
    code: 'M3',
    title: 'Futuro, Condicional e Imperativo',
    subtitle: 'Planos futuros, cortesía formal y consejos/instrucciones',
    estMinutes: 45,
    level: 'B1 Base',
    lesson: {
      summary: 'Aprende a expresar planes con naturalidad, formular peticiones educadas en correos y diálogos B1, y dar instrucciones sin mezclar "tu" y "você".',
      blocks: [
        {
          heading: '1. Futuro: Perífrasis (ir + inf.) vs Futuro Simples',
          points: [
            'En la lengua hablada y neutra se prefiere "ir (presente) + infinitivo": "Amanhã vou viajar", "Vamos resolver isso".',
            'El Futuro Simples (-ei, -ás, -á, -emos, -ão) se usa en textos formales, prensa, promesas y suposiciones: "O projeto começará em maio", "Quem será?".',
            '¡Solo 3 verbos irregulares en Futuro y Condicional!: fazer → farei / faria; dizer → direi / diria; trazer → trarei / traria.'
          ]
        },
        {
          heading: '2. Condicional (Futuro do Pretérito) y Cortesía',
          points: [
            'Formación: infinitivo + -ia, -ias, -ia, -íamos, -iam (falaria, faria, diria, traria).',
            'En portugués, para pedir con cortesía se usa muchísimo "Gostaria de + inf." o el Imperfeito de cortesía: "Queria um café, por favor", "Podia ajudar-me?".',
            '¡Evita decir *"querria" (no existe) y evita ênclise directa tras condicional (*"poderia-me ajudar" → "poderia ajudar-me" / "poder-me-ia ajudar")!'
          ]
        },
        {
          heading: '3. Imperativo Afirmativo y Negativo (coherencia tu / você)',
          points: [
            'Imperativo Afirmativo de TU = 3.ª sing. del Presente de Indicativo: falar → fala! comer → come! abrir → abre! vir → vem! fazer → faz! dizer → diz! (ser → sê!).',
            'Imperativo Afirmativo de VOCÊ / VOCÊS / NÓS = Presente do Conjuntivo: fale! coma! venha! faça! sejam! façamos!',
            'Imperativo NEGATIVO (todas las personas) = Presente do Conjuntivo: Não fales! (tu) / Não fale! (você) / Não venham! (vocês).'
          ]
        }
      ],
      pitfall: 'En una carta informal B1, si empiezas tratando de "tu" ("Vem visitar-me!"), NO cambies a "você" ("Traga um casaco!"): mantén "Traz um casaco!" (tu) o usa todo en "você" ("Venha... Traga...").'
    },
    exercises: [
      {
        id: 'm3_01', moduleId: 3, type: 'mcq', skillTag: 'futuro_irreg', errorId: 'err_condicional_cortesia', difficulty: 1,
        prompt: 'Não te preocupes: amanhã eu ___ tudo o que puder e ___ os documentos assinados.',
        options: ['fazerei / trazerei', 'farei / trarei', 'faria / traria', 'faço / trazei'],
        answer: 1,
        speak: 'Não te preocupes: amanhã eu farei tudo o que puder e trarei os documentos assinados.',
        explanation: 'Los 3 únicos verbos irregulares del Futuro Simples y Condicional son fazer (farei), dizer (direi) y trazer (trarei).'
      },
      {
        id: 'm3_02', moduleId: 3, type: 'mcq', skillTag: 'cortesia', errorId: 'err_condicional_cortesia', difficulty: 1,
        prompt: 'Num café em Lisboa, qual é a forma mais natural e correta de pedir?',
        options: [
          'Eu querria um galão e um pastel de nata.',
          'Queria um galão e um pastel de nata, por favor.',
          'Dá-me um galão agora.',
          'Quererei um galão, se faz favor.'
        ],
        answer: 1,
        speak: 'Queria um galão e um pastel de nata, por favor.',
        explanation: 'El Imperfeito de cortesía ("Queria...", "Podia...") o "Gostaria de..." es la forma estándar y educada. "Querria" no existe.'
      },
      {
        id: 'm3_03', moduleId: 3, type: 'fill', skillTag: 'imperativo_neg', errorId: 'err_imperativo_negativo', difficulty: 1,
        prompt: 'Completa el imperativo negativo (tratamiento "tu"):',
        sentence: 'Por favor, não ___ (falar) tão alto e não ___ (esquecer) a chave!',
        answers: ['fales / esqueças', 'fales, esqueças', 'fales esqueças'],
        hint: 'Presente do Conjuntivo (tu)',
        speak: 'Por favor, não fales tão alto e não esqueças a chave!',
        explanation: 'El imperativo negativo usa siempre el Presente do Conjuntivo: falar → não fales; esquecer → não esqueças.'
      },
      {
        id: 'm3_04', moduleId: 3, type: 'error_hunt', skillTag: 'imperativo_coerencia', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Detecta la incoherencia de tratamiento (tu / você):',
        segments: ['Senta-te aqui,', 'descansa um pouco', 'e beba um copo', 'de água fresca.'],
        errorIndex: 2,
        correction: 'e bebe um copo',
        speak: 'Senta-te aqui, descansa um pouco e bebe um copo de água fresca.',
        explanation: '"Senta-te" y "descansa" están en "tu", por lo tanto el tercer verbo debe ser "bebe" (tu), no "beba" (você).'
      },
      {
        id: 'm3_05', moduleId: 3, type: 'mcq', skillTag: 'imperativo_voce', errorId: 'err_imperativo_tu_voce', difficulty: 1,
        prompt: 'Num aviso formal para clientes (você): "___ o formulário e ___ o recibo."',
        options: ['Preenche / guarda', 'Preencha / guarde', 'Preenchas / guardes', 'Preencher / guardar'],
        answer: 1,
        speak: 'Preencha o formulário e guarde o recibo.',
        explanation: 'En avisos formales (você), el imperativo coincide con la 3.ª sing. del Presente do Conjuntivo: preencha, guarde.'
      },
      {
        id: 'm3_06', moduleId: 3, type: 'fill', skillTag: 'cortesia', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Completa esta petición formal con "gostar" (condicional) y "poder" (condicional):',
        sentence: '___ de marcar uma consulta; ___ confirmar a disponibilidade?',
        answers: ['Gostaria / poderia', 'Gostaria, poderia', 'Gostaria poderia'],
        hint: '1.ª sing. y 3.ª sing. (você)',
        speak: 'Gostaria de marcar uma consulta; poderia confirmar a disponibilidade?',
        explanation: 'Fórmula estrella para correos formales B1: "Gostaria de + infinitivo" y "Poderia + infinitivo?".'
      },
      {
        id: 'm3_07', moduleId: 3, type: 'error_hunt', skillTag: 'imperativo_neg', errorId: 'err_imperativo_negativo', difficulty: 2,
        prompt: 'Identifica el error en el imperativo negativo:',
        segments: ['Meninos,', 'não correm', 'nos corredores da escola', 'porque o chão está molhado!'],
        errorIndex: 1,
        correction: 'não corram',
        speak: 'Meninos, não corram nos corredores da escola porque o chão está molhado!',
        explanation: 'El imperativo negativo de "vocês" usa el Conjuntivo: correr → não corram (no "não correm", que es indicativo).'
      },
      {
        id: 'm3_08', moduleId: 3, type: 'mcq', skillTag: 'condicional', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Ele prometeu que nos ___ a verdade assim que regressasse.',
        options: ['dizeria', 'diria', 'disse', 'direi'],
        answer: 1,
        speak: 'Ele prometeu que nos diria a verdade assim que regressasse.',
        explanation: '"Dizer" tiene raíz irregular en futuro/condicional: dir- → diria.'
      },
      {
        id: 'm3_09', moduleId: 3, type: 'match', skillTag: 'imperativo_tu', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Relaciona el imperativo afirmativo de "tu" con su equivalente formal de "você":',
        pairs: [
          ['Faz isso! (tu)', 'Faça isso! (você)'],
          ['Vem cá! (tu)', 'Venha cá! (você)'],
          ['Põe na mesa! (tu)', 'Ponha na mesa! (você)'],
          ['Vai depressa! (tu)', 'Vá depressa! (você)']
        ],
        explanation: 'En "tu" afirmativo se usa la forma de 3.ª sing. de indicativo; en "você" se usa el Presente do Conjuntivo.'
      },
      {
        id: 'm3_10', moduleId: 3, type: 'order', skillTag: 'cortesia', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Ordena esta frase de correo formal:',
        tokens: ['Gostaria', 'de obter', 'mais informações', 'sobre', 'o curso de verão.'],
        speak: 'Gostaria de obter mais informações sobre o curso de verão.',
        explanation: 'Recuerda siempre la preposición "de" después de "gostaria": gostaria DE obter.'
      },
      {
        id: 'm3_11', moduleId: 3, type: 'fill', skillTag: 'futuro_irreg', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Completa en Futuro Simples (registro periodístico):',
        sentence: 'As autoridades ___ (dizer) amanhã que medidas ___ (trazer) mais benefícios.',
        answers: ['dirão / trarão', 'dirão, trarão', 'dirão trarão'],
        hint: '3.ª pers. plural (eles/elas)',
        speak: 'As autoridades dirão amanhã que medidas trarão mais benefícios.',
        explanation: 'dizer → dirão; trazer → trarão. Nota que el futuro en 3.ª plural termina siempre en -ão (tónico).'
      },
      {
        id: 'm3_12', moduleId: 3, type: 'mcq', skillTag: 'imperativo_neg', errorId: 'err_imperativo_negativo', difficulty: 2,
        prompt: 'Conselho a um amigo (tu): "___ cedo amanhã e não ___ demasiado café!"',
        options: ['Acorde / bebas', 'Acorda / bebas', 'Acorda / bebe', 'Acordes / bebas'],
        answer: 1,
        speak: 'Acorda cedo amanhã e não bebas demasiado café!',
        explanation: 'Afirmativo (tu): acorda! Negativo (tu): não bebas! (subjuntivo).'
      },
      {
        id: 'm3_13', moduleId: 3, type: 'error_hunt', skillTag: 'cortesia', errorId: 'err_condicional_cortesia', difficulty: 3,
        prompt: 'Encuentra el error de colocación con el condicional:',
        segments: ['Desculpe incomodar,', 'poderia-me indicar', 'onde fica a estação', 'de autocarros?'],
        errorIndex: 1,
        correction: 'poderia indicar-me (ou: poder-me-ia indicar)',
        speak: 'Desculpe incomodar, poderia indicar-me onde fica a estação de autocarros?',
        explanation: 'En portugués normativo nunca se coloca un pronombre enclítico después de Futuro ni Condicional (*poderia-me). Ponlo tras el infinitivo ("poderia indicar-me") o usa mesóclise formal ("poder-me-ia indicar").'
      },
      {
        id: 'm3_14', moduleId: 3, type: 'mcq', skillTag: 'futuro_duvida', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Onde ___ o João a esta hora? Já passa das nove e ainda não chegou.',
        options: ['estava', 'estará', 'esteve', 'esteja'],
        answer: 1,
        speak: 'Onde estará o João a esta hora? Já passa das nove e ainda não chegou.',
        explanation: 'El Futuro Simples también expresa duda o probabilidad en el presente ("¿Dónde estará João ahora mismo?").'
      },
      {
        id: 'm3_15', moduleId: 3, type: 'transform', skillTag: 'imperativo_tu', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Pasa estas instrucciones de "tu" a "você" (tratamiento formal):',
        source: 'Abre a janela e fecha a porta.',
        instruction: 'Reescribe en imperativo de "você":',
        answers: ['Abra a janela e feche a porta.', 'Abra a janela e feche a porta'],
        hint: 'abrir → abra, fechar → feche',
        speak: 'Abra a janela e feche a porta.',
        explanation: 'Con "você", ambos verbos toman las formas del Presente do Conjuntivo: abra / feche.'
      },
      {
        id: 'm3_16', moduleId: 3, type: 'fill', skillTag: 'imperativo_voce', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Completa el aviso de seguridad (vocês):',
        sentence: '___ (ler) as instruções com atenção e não ___ (deixar) bagagens sem vigilância.',
        answers: ['Leiam / deixem', 'Leiam, deixem', 'Leiam deixem'],
        hint: 'Presente do Conjuntivo (vocês)',
        speak: 'Leiam as instruções com atenção e não deixem bagagens sem vigilância.',
        explanation: 'ler → leiam; deixar → não deixem.'
      },
      {
        id: 'm3_17', moduleId: 3, type: 'mcq', skillTag: 'imperativo_irreg', errorId: 'err_imperativo_tu_voce', difficulty: 3,
        prompt: 'Conselho formal (você): "___ paciente e ___ sempre a verdade aos clientes."',
        options: ['Sê / diz', 'Seja / diga', 'Esteja / diz', 'Seja / diz'],
        answer: 1,
        speak: 'Seja paciente e diga sempre a verdade aos clientes.',
        explanation: 'Imperativo de "você": ser → seja; dizer → diga.'
      },
      {
        id: 'm3_18', moduleId: 3, type: 'mcq', skillTag: 'futuro_perifrase', errorId: 'err_condicional_cortesia', difficulty: 1,
        prompt: 'No próximo fim de semana, nós ___ visitar os nossos primos ao Alentejo.',
        options: ['vamos a', 'vamos', 'iremos a', 'fomos'],
        answer: 1,
        speak: 'No próximo fim de semana, nós vamos visitar os nossos primos ao Alentejo.',
        explanation: '¡Atención hispanohablantes! En portugués la perífrasis de futuro es "ir + infinitivo" SIN preposición "a": "vamos visitar" (nunca "vamos a visitar").'
      },
      {
        id: 'm3_19', moduleId: 3, type: 'error_hunt', skillTag: 'futuro_perifrase', errorId: 'err_condicional_cortesia', difficulty: 1,
        prompt: 'Detecta el error de interferencia del español:',
        segments: ['Amanhã de manhã', 'vou a telefonar', 'para o banco', 'para resolver o problema.'],
        errorIndex: 1,
        correction: 'vou telefonar',
        speak: 'Amanhã de manhã vou telefonar para o banco para resolver o problema.',
        explanation: 'En español decimos "voy a llamar", pero en portugués "ir + infinitivo" NUNCA lleva la preposición "a": "vou telefonar", "vai chover", "vamos sair".'
      },
      {
        id: 'm3_20', moduleId: 3, type: 'fill', skillTag: 'imperativo_neg', errorId: 'err_imperativo_negativo', difficulty: 2,
        prompt: 'Completa en imperativo negativo (você):',
        sentence: 'Não ___ (ir) por essa estrada e não ___ (dar) atenção a boatos.',
        answers: ['vá / dê', 'vá, dê', 'vá dê'],
        hint: 'ir → ?, dar → ? (3.ª sing. conjuntivo)',
        speak: 'Não vá por essa estrada e não dê atenção a boatos.',
        explanation: 'ir → não vá; dar → não dê.'
      },
      {
        id: 'm3_21', moduleId: 3, type: 'mcq', skillTag: 'condicional', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'No teu lugar, eu ___ com o chefe antes de tomar uma decisão definitiva.',
        options: ['falarei', 'falaria', 'falei', 'falasse'],
        answer: 1,
        speak: 'No teu lugar, eu falaria com o chefe antes de tomar uma decisão definitiva.',
        explanation: 'Para dar consejos hipotéticos ("En tu lugar, yo...") se usa Condicional ("falaria") o Imperfeito coloquial ("falava").'
      },
      {
        id: 'm3_22', moduleId: 3, type: 'match', skillTag: 'cortesia', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Asocia cada situación con la fórmula más adecuada en portugués:',
        pairs: [
          ['Pedir un café en una cafetería', 'Queria um café, por favor.'],
          ['Pedir información en un correo', 'Gostaria de saber os horários.'],
          ['Dar un consejo a un amigo', 'No teu lugar, descansava mais.'],
          ['Hacer una suposición presente', 'Quantos anos terá ele?']
        ],
        explanation: 'Reconocer estos 4 usos de cortesía, consejo y probabilidad eleva muchísimo la naturalidad en B1.'
      },
      {
        id: 'm3_23', moduleId: 3, type: 'order', skillTag: 'imperativo_voce', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Ordena esta indicación urbana (tratamiento formal):',
        tokens: ['Siga', 'sempre', 'em frente', 'e vire', 'à esquerda.'],
        speak: 'Siga sempre em frente e vire à esquerda.',
        explanation: 'seguir → siga; virar → vire. ¡Y crase obligatoria en "à esquerda"!'
      },
      {
        id: 'm3_24', moduleId: 3, type: 'fill', skillTag: 'imperativo_tu', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Completa el consejo a un amigo (tu) con "ouvir" y "ter":',
        sentence: '___ (ouvir) o meu conselho e ___ (ter) calma durante a entrevista!',
        answers: ['Ouve / tem', 'Ouve, tem', 'Ouve tem'],
        hint: '3.ª sing. Presente de Indicativo',
        speak: 'Ouve o meu conselho e tem calma durante a entrevista!',
        explanation: 'Imperativo afirmativo de "tu": ouvir → ouve! ter → tem! (En "você" sería: ouça / tenha).'
      },
      {
        id: 'm3_25', moduleId: 3, type: 'transform', skillTag: 'imperativo_neg', errorId: 'err_imperativo_negativo', difficulty: 2,
        prompt: 'Transforma este mandato afirmativo de "tu" en negativo:',
        source: 'Diz a verdade e vem cedo!',
        instruction: 'Pasa ambos verbos a imperativo negativo (tu):',
        answers: ['Não digas a verdade e não venhas cedo!', 'Não digas a verdade e não venhas cedo'],
        hint: 'dizer → digas; vir → venhas',
        speak: 'Não digas a verdade e não venhas cedo!',
        explanation: 'En negativo, "tu" pasa obligatoriamente al Presente do Conjuntivo: não digas / não venhas.'
      },
      {
        id: 'm3_26', moduleId: 3, type: 'mcq', skillTag: 'futuro_irreg', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Segundo a meteorologia, amanhã ___ sol em todo o país e as temperaturas ___ subir.',
        options: ['fará / vão a', 'fará / vão', 'faz / irão a', 'faria / vão'],
        answer: 1,
        speak: 'Segundo a meteorologia, amanhã fará sol em todo o país e as temperaturas vão subir.',
        explanation: '"Fazer sol" en futuro → "fará sol"; perífrasis de futuro sin "a" → "vão subir".'
      },
      {
        id: 'm3_27', moduleId: 3, type: 'error_hunt', skillTag: 'imperativo_coerencia', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Encuentra la mezcla de personas en esta receta de cocina:',
        segments: ['Corte as cebolas,', 'junte o azeite,', 'mexe devagar', 'e deixe cozinhar dez minutos.'],
        errorIndex: 2,
        correction: 'mexa devagar',
        speak: 'Corte as cebolas, junte o azeite, mexa devagar e deixe cozinhar dez minutos.',
        explanation: 'Toda la receta está en "você" (corte, junte, deixe), por lo que "mexer" debe ir en "mexa" (no "mexe").'
      },
      {
        id: 'm3_28', moduleId: 3, type: 'fill', skillTag: 'condicional', errorId: 'err_condicional_cortesia', difficulty: 2,
        prompt: 'Completa con el condicional de "poder" y "importar-se":',
        sentence: '___ (importar-se) de repetir a pergunta? Não consegui ouvir bem.',
        answers: ['Importar-se-ia', 'Importava-se', 'Se importaria'],
        hint: 'Acepta condicional formal o imperfeito de cortesía',
        speak: 'Importava-se de repetir a pergunta? Não consegui ouvir bem.',
        explanation: 'En portugués europeo lo más natural y frecuente es "Importava-se de...?" (o muy formal "Importar-se-ia"); en Brasil se usa también "Você se importaria de...?".'
      },
      {
        id: 'm3_29', moduleId: 3, type: 'mcq', skillTag: 'imperativo_voce', errorId: 'err_imperativo_tu_voce', difficulty: 2,
        prompt: 'Numa placa de museu: "Não ___ fotografias com flash e ___ o silêncio."',
        options: ['tirem / mantenham', 'tiram / mantêm', 'tires / mantenham', 'tirem / mantêm'],
        answer: 0,
        speak: 'Não tirem fotografias com flash e mantenham o silêncio.',
        explanation: 'Imperativo de "vocês" (afirmativo y negativo) = Presente do Conjuntivo: tirem / mantenham.'
      },
      {
        id: 'm3_30', moduleId: 3, type: 'mcq', skillTag: 'futuro_perifrase', errorId: 'err_condicional_cortesia', difficulty: 1,
        prompt: '¿Cuál de estas frases expresa correctamente un plan futuro en portugués?',
        options: [
          'Na sexta-feira vou a jantar fora.',
          'Na sexta-feira vou jantar fora.',
          'Na sexta-feira vou jantando fora.',
          'Na sexta-feira irei a jantar fora.'
        ],
        answer: 1,
        speak: 'Na sexta-feira vou jantar fora.',
        explanation: 'Siempre "ir + infinitivo" directo, sin la preposición "a".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 4: PRESENTE DO CONJUNTIVO (SUBJUNTIVO)
  // =========================================================================
  {
    id: 4,
    code: 'M4',
    title: 'Presente do Conjuntivo',
    subtitle: 'Deseos, dudas, opinión negativa, "embora", "talvez" e irregulares',
    estMinutes: 55,
    level: 'B1 Intermedio',
    lesson: {
      summary: 'El Presente do Conjuntivo es obligatorio en el nivel B1 para expresar deseos, dudas, valoraciones y concesiones ("embora", "para que", "talvez").',
      blocks: [
        {
          heading: '1. Formación regular y cambios ortográficos',
          points: [
            'Se forma desde la 1.ª persona del Presente de Indicativo ("eu") quitando la "-o" y cambiando la vocal:',
            '-AR → -e, -es, -e, -emos, -em (falo → fale; fico → fique; começo → comece; chego → chegue).',
            '-ER / -IR → -a, -as, -a, -amos, -am (faço → faça; tenho → tenha; venho → venha; ouço → ouça; durmo → durma; peço → peça).'
          ]
        },
        {
          heading: '2. Los 7 Irregulares que DEBES dominar',
          points: [
            'ser → seja, sejas, seja, sejamos, sejam | estar → esteja, estejas, esteja, estejamos, estejam.',
            'ir → vá, vás, vá, vamos, vão (¡nunca "vaya"!) | dar → dê, dês, dê, demos, deem.',
            'saber → saiba, saibas, saiba, saibamos, saibam | querer → queira, queiras, queira, queiramos, queiram.',
            'haver → haja (impessoal) | pôr → ponha (sigue la regla desde "ponho").'
          ]
        },
        {
          heading: '3. Activadores obligatorios de Conjuntivo',
          points: [
            'Deseo / Emoción / Orden: esperar que, desejar que, querer que, pedir que, ter pena que, recear que, oxalá (que).',
            'Duda y Opinión negativa: duvidar que, não acreditar que, não achar que ("Acho que ele vem" [Ind.] vs "Não acho que ele venha" [Conj.]).',
            'Valoración impersonal: é importante que, é preciso que, é provável que, é pena que, convém que.',
            'Conjunciones y adverbios: embora / ainda que / mesmo que (¡SIEMPRE Conjuntivo!), para que, antes que, caso, sem que, talvez (antes del verbo).'
          ]
        }
      ],
      pitfall: 'Dos errores mortales en B1: usar indicativo tras "embora" (*"Embora chove" → ✅ "Embora chova") y tras "talvez" antepuesto (*"Talvez ele vem" → ✅ "Talvez ele venha"). ¡Y jamás escribas "sepa" o "vaya"!'
    },
    exercises: [
      {
        id: 'm4_01', moduleId: 4, type: 'mcq', skillTag: 'pres_conj_irreg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 1,
        prompt: 'Espero que vocês ___ bem e que ___ aproveitar a viagem ao Algarve.',
        options: ['estão / podem', 'estejam / possam', 'estejem / podem', 'sejam / possam'],
        answer: 1,
        speak: 'Espero que vocês estejam bem e que possam aproveitar a viagem ao Algarve.',
        explanation: '"Esperar que" activa Presente do Conjuntivo: estar → estejam; poder (posso) → possam.'
      },
      {
        id: 'm4_02', moduleId: 4, type: 'fill', skillTag: 'pres_conj_irreg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 1,
        prompt: 'Conjuga "ir" y "saber" en Presente do Conjuntivo:',
        sentence: 'Não acredito que ele ___ à reunião sem que nós ___ do assunto.',
        answers: ['vá / saibamos', 'vá, saibamos', 'vá saibamos'],
        hint: 'ele (ir) | nós (saber)',
        speak: 'Não acredito que ele vá à reunião sem que nós saibamos do assunto.',
        explanation: 'ir → vá (nunca "vaya"); saber → saibamos (nunca "sepamos").'
      },
      {
        id: 'm4_03', moduleId: 4, type: 'error_hunt', skillTag: 'embora', errorId: 'err_embora_indicativo', difficulty: 1,
        prompt: 'Detecta el error típico de hispanohablantes tras "embora":',
        segments: ['Embora o restaurante', 'é um pouco caro,', 'a comida tradicional', 'vale muito a pena.'],
        errorIndex: 1,
        correction: 'seja um pouco caro,',
        speak: 'Embora o restaurante seja um pouco caro, a comida tradicional vale muito a pena.',
        explanation: '"Embora" rige SIEMPRE Conjuntivo, incluso para hechos reales ("Embora seja caro...").'
      },
      {
        id: 'm4_04', moduleId: 4, type: 'mcq', skillTag: 'talvez', errorId: 'err_talvez_indicativo', difficulty: 1,
        prompt: 'Talvez nós ___ mudar de casa no final do ano.',
        options: ['decidimos', 'decidamos', 'decidiremos', 'decidíamos'],
        answer: 1,
        speak: 'Talvez nós decidamos mudar de casa no final do ano.',
        explanation: '"Talvez" antes del verbo exige Conjuntivo: decidir → decidamos.'
      },
      {
        id: 'm4_05', moduleId: 4, type: 'mcq', skillTag: 'opiniao_negativa', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Acho que esta solução ___ eficaz, mas não acho que ___ todos os problemas.',
        options: ['seja / resolve', 'é / resolva', 'seja / resolva', 'é / resolve'],
        answer: 1,
        speak: 'Acho que esta solução é eficaz, mas não acho que resolva todos os problemas.',
        explanation: 'Opinión afirmativa ("Acho que") → Indicativo ("é"). Opinión negativa ("Não acho que") → Conjuntivo ("resolva").'
      },
      {
        id: 'm4_06', moduleId: 4, type: 'fill', skillTag: 'pres_conj_reg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Completa cuidando la ortografía (chegar / começar):',
        sentence: 'É importante que todos ___ a horas para que o evento ___ pontualmente.',
        answers: ['cheguem / comece', 'cheguem, comece', 'cheguem comece'],
        hint: 'g→gu antes de e; ç→c antes de e',
        speak: 'É importante que todos cheguem a horas para que o evento comece pontualmente.',
        explanation: 'Cambios ortográficos del subjuntivo: chegar → cheguem; começar → comece (nunca "começe"!).'
      },
      {
        id: 'm4_07', moduleId: 4, type: 'mcq', skillTag: 'pres_conj_irreg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Tomara que não ___ trânsito na ponte e que ___ tempo de ver a exposição!',
        options: ['hava / dá', 'haja / dê', 'haja / dei', 'há / dê'],
        answer: 1,
        speak: 'Tomara que não haja trânsito na ponte e que dê tempo de ver a exposição!',
        explanation: '"Tomara que" (= ojalá que) exige Conjuntivo: haver → haja; dar → dê.'
      },
      {
        id: 'm4_08', moduleId: 4, type: 'error_hunt', skillTag: 'talvez', errorId: 'err_talvez_indicativo', difficulty: 2,
        prompt: 'Identifica el error de modo verbal:',
        segments: ['O céu está muito nublado;', 'talvez chove', 'antes de chegarmos', 'ao hotel.'],
        errorIndex: 1,
        correction: 'talvez chova',
        speak: 'O céu está muito nublado; talvez chova antes de chegarmos ao hotel.',
        explanation: '"Talvez" antepuesto exige Presente do Conjuntivo: chover → chova.'
      },
      {
        id: 'm4_09', moduleId: 4, type: 'match', skillTag: 'pres_conj_irreg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Une cada infinitivo con su forma de 3.ª plural (eles) en Presente do Conjuntivo:',
        pairs: [
          ['ir', 'vão'],
          ['dar', 'deem'],
          ['querer', 'queiram'],
          ['pôr', 'ponham']
        ],
        explanation: 'Nota la ortografía AO90: "deem" (sin acento circunflejo en el hiato ee).'
      },
      {
        id: 'm4_10', moduleId: 4, type: 'fill', skillTag: 'embora', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Completa con el Presente do Conjuntivo de "ter" y "querer":',
        sentence: 'Embora eles ___ pouca experiência, espero que ___ aprender connosco.',
        answers: ['tenham / queiram', 'tenham, queiram', 'tenham queiram'],
        hint: '3.ª pers. plural (eles)',
        speak: 'Embora eles tenham pouca experiência, espero que queiram aprender connosco.',
        explanation: 'ter (eu tenho) → tenham; querer → queiram.'
      },
      {
        id: 'm4_11', moduleId: 4, type: 'mcq', skillTag: 'conjuntivo_ativadores', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Leva o guarda-chuva ___ chova durante o concerto ao ar livre.',
        options: ['porque', 'caso', 'visto que', 'já que'],
        answer: 1,
        speak: 'Leva o guarda-chuva caso chova durante o concerto ao ar livre.',
        explanation: '"Caso" (= en caso de que / por si) rige siempre Conjuntivo ("caso chova"). Los demás son causales de Indicativo.'
      },
      {
        id: 'm4_12', moduleId: 4, type: 'order', skillTag: 'embora', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Ordena esta frase concesiva:',
        tokens: ['Embora', 'esteja', 'muito frio,', 'vou', 'dar um passeio.'],
        speak: 'Embora esteja muito frio, vou dar um passeio.',
        explanation: 'Estructura B1 clásica: Embora + Conjuntivo, oración principal.'
      },
      {
        id: 'm4_13', moduleId: 4, type: 'fill', skillTag: 'pres_conj_reg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Conjuga "ouvir" y "pedir" en Presente do Conjuntivo (ele/ela):',
        sentence: 'Duvido que ela ___ a música daqui ou que ___ para baixar o som.',
        answers: ['ouça / peça', 'ouça, peça', 'ouça peça'],
        hint: 'eu ouço → ?, eu peço → ?',
        speak: 'Duvido que ela ouça a música daqui ou que peça para baixar o som.',
        explanation: 'Regla de la 1.ª persona de Indicativo: ouço → ouça; peço → peça (¡también sirve para "perder": perco → perca!).'
      },
      {
        id: 'm4_14', moduleId: 4, type: 'mcq', skillTag: 'conjuntivo_relativo', errorId: 'err_pres_conjuntivo_irreg', difficulty: 3,
        prompt: 'Procuro um apartamento que ___ perto do metro e ___ boa luz natural.',
        options: ['fica / tem', 'fique / tenha', 'ficará / terá', 'ficou / teve'],
        answer: 1,
        speak: 'Procuro um apartamento que fique perto do metro e tenha boa luz natural.',
        explanation: 'Cuando el antecedente es desconocido o deseado ("un apartamento que..."), la relativa va en Conjuntivo: fique / tenha.'
      },
      {
        id: 'm4_15', moduleId: 4, type: 'error_hunt', skillTag: 'pres_conj_irreg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Detecta el calco del subjuntivo español:',
        segments: ['É fundamental que', 'todos os candidatos', 'sepam comunicar bem', 'em contexto profissional.'],
        errorIndex: 2,
        correction: 'saibam comunicar bem',
        speak: 'É fundamental que todos os candidatos saibam comunicar bem em contexto profissional.',
        explanation: 'En portugués "saber" en Presente do Conjuntivo es "saiba, saibas, saiba, saibamos, saibam" (nunca "sepa/sepam").'
      },
      {
        id: 'm4_16', moduleId: 4, type: 'transform', skillTag: 'opiniao_negativa', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Transforma esta frase a negativa (manteniendo el significado de opinión negativa):',
        source: 'Acho que o comboio chega a horas.',
        instruction: 'Empieza por "Não acho que..."',
        answers: ['Não acho que o comboio chegue a horas.', 'Não acho que o comboio chegue a horas'],
        hint: 'chegar → chegue',
        speak: 'Não acho que o comboio chegue a horas.',
        explanation: 'Al negar "achar que", el verbo subordinado pasa de Indicativo ("chega") a Conjuntivo ("chegue").'
      },
      {
        id: 'm4_17', moduleId: 4, type: 'mcq', skillTag: 'pres_conj_reg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Recomendo-te que ___ cedo e ___ pelo menos oito horas antes do exame.',
        options: ['deitas / dormes', 'te deites / durmas', 'deites-te / dormas', 'te deitas / durmas'],
        answer: 1,
        speak: 'Recomendo-te que te deites cedo e durmas pelo menos oito horas antes do exame.',
        explanation: '"Que" atrae el pronombre delante ("te deites") y dormir (eu durmo) → "durmas" (cambio vocálico o→u).'
      },
      {
        id: 'm4_18', moduleId: 4, type: 'fill', skillTag: 'pres_conj_reg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Completa con "ver" y "vir" en Presente do Conjuntivo (eles):',
        sentence: 'Quero que eles ___ (vir) à festa e ___ (ver) a nossa casa nova.',
        answers: ['venham / vejam', 'venham, vejam', 'venham vejam'],
        hint: 'eu venho → ?, eu vejo → ?',
        speak: 'Quero que eles venham à festa e vejam a nossa casa nova.',
        explanation: 'vir (venho) → venham; ver (vejo) → vejam.'
      },
      {
        id: 'm4_19', moduleId: 4, type: 'mcq', skillTag: 'embora', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Ainda que o trajeto ___ longo, prefiro viajar de comboio.',
        options: ['é', 'seja', 'será', 'era'],
        answer: 1,
        speak: 'Ainda que o trajeto seja longo, prefiro viajar de comboio.',
        explanation: '"Ainda que" equivale a "embora" y exige siempre Conjuntivo.'
      },
      {
        id: 'm4_20', moduleId: 4, type: 'error_hunt', skillTag: 'pres_conj_irreg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Localiza el error en la conjugación:',
        segments: ['Oxalá que os teus pais', 'vayam gostar muito', 'do presente', 'que comprámos.'],
        errorIndex: 1,
        correction: 'vão gostar muito',
        speak: 'Oxalá que os teus pais vão gostar muito do presente que comprámos.',
        explanation: 'El Presente do Conjuntivo de "ir" para "eles" es "vão" (igual que el Presente de Indicativo!). Nunca "vayam".'
      },
      {
        id: 'm4_21', moduleId: 4, type: 'fill', skillTag: 'pres_conj_reg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Completa con "perder" y "trazer" en Presente do Conjuntivo:',
        sentence: 'Espero que não ___ (tu, perder) o voo e que me ___ (tu, trazer) notícias.',
        answers: ['percas / tragas', 'percas, tragas', 'percas tragas'],
        hint: 'eu perco → ?, eu trago → ?',
        speak: 'Espero que não percas o voo e que me tragas notícias.',
        explanation: 'perder (perco) → percas; trazer (trago) → tragas.'
      },
      {
        id: 'm4_22', moduleId: 4, type: 'mcq', skillTag: 'conjuntivo_ativadores', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'É pena que a exposição ___ amanhã; não vou conseguir visitá-la.',
        options: ['termina', 'termine', 'terminou', 'terminará'],
        answer: 1,
        speak: 'É pena que a exposição termine amanhã; não vou conseguir visitá-la.',
        explanation: 'Las valoraciones emocionales ("É pena que...", "Lamento que...") exigen siempre Conjuntivo ("termine").'
      },
      {
        id: 'm4_23', moduleId: 4, type: 'match', skillTag: 'conjuntivo_ativadores', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Clasifica si cada expresión exige Conjuntivo o Indicativo:',
        pairs: [
          ['Embora...', 'Conjuntivo (seja, tenha)'],
          ['Acho que...', 'Indicativo (é, tem)'],
          ['Não acredito que...', 'Conjuntivo (seja, tenha)'],
          ['Porque / Visto que...', 'Indicativo (é, tem)']
        ],
        explanation: 'Distingue bien qué conectores rigen Indicativo (porque, visto que, acho que) frente a Conjuntivo (embora, caso, não acredito que).'
      },
      {
        id: 'm4_24', moduleId: 4, type: 'order', skillTag: 'talvez', errorId: 'err_talvez_indicativo', difficulty: 2,
        prompt: 'Ordena esta frase con "talvez":',
        tokens: ['Talvez', 'a Marta', 'não possa', 'vir', 'ao jantar hoje.'],
        speak: 'Talvez a Marta não possa vir ao jantar hoje.',
        explanation: '"Talvez" + sujeito + Conjuntivo ("possa").'
      },
      {
        id: 'm4_25', moduleId: 4, type: 'fill', skillTag: 'pres_conj_reg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 3,
        prompt: 'Completa con "seguir" y "sentir" en Presente do Conjuntivo:',
        sentence: 'Sugiro que você ___ (seguir) o tratamento para que se ___ (sentir) melhor.',
        answers: ['siga / sinta', 'siga, sinta', 'siga sinta'],
        hint: 'eu sigo → ?, eu sinto → ?',
        speak: 'Sugiro que você siga o tratamento para que se sinta melhor.',
        explanation: 'Verbos en -ir con alternancia e→i en 1.ª sing. mantienen la "i" en todo el Presente do Conjuntivo: siga, sinta, vista, sirva.'
      },
      {
        id: 'm4_26', moduleId: 4, type: 'mcq', skillTag: 'conjuntivo_ativadores', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Vou explicar tudo devagar para que nenhum aluno ___ dúvidas.',
        options: ['tem', 'terá', 'tenha', 'tinha'],
        answer: 2,
        speak: 'Vou explicar tudo devagar para que nenhum aluno tenha dúvidas.',
        explanation: '"Para que" (finalidad con distinto sujeto) exige siempre Conjuntivo.'
      },
      {
        id: 'm4_27', moduleId: 4, type: 'transform', skillTag: 'embora', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Une estas dos frases usando "Embora":',
        source: 'Está a chover muito, mas vamos ao concerto.',
        instruction: 'Reescribe empezando por "Embora..."',
        answers: ['Embora esteja a chover muito, vamos ao concerto.', 'Embora esteja chovendo muito, vamos ao concerto.', 'Embora esteja a chover muito, vamos ao concerto'],
        hint: 'está → esteja',
        speak: 'Embora esteja a chover muito, vamos ao concerto.',
        explanation: 'Con "Embora", el verbo pasa a Presente do Conjuntivo ("esteja") y desaparece "mas".'
      },
      {
        id: 'm4_28', moduleId: 4, type: 'mcq', skillTag: 'pres_conj_irreg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 3,
        prompt: 'Antes que os convidados ___, convém que ___ a mesa na sala.',
        options: ['chegam / pomos', 'cheguem / ponhamos', 'cheguem / poremos', 'chegam / ponhamos'],
        answer: 1,
        speak: 'Antes que os convidados cheguem, convém que ponhamos a mesa na sala.',
        explanation: '"Antes que" y "convém que" exigen Conjuntivo: chegar → cheguem; pôr → ponhamos.'
      },
      {
        id: 'm4_29', moduleId: 4, type: 'error_hunt', skillTag: 'embora', errorId: 'err_embora_indicativo', difficulty: 2,
        prompt: 'Identifica el error verbal:',
        segments: ['Mesmo que', 'o bilhete custa mais,', 'prefiro um voo direto', 'sem escalas.'],
        errorIndex: 1,
        correction: 'o bilhete custe mais,',
        speak: 'Mesmo que o bilhete custe mais, prefiro um voo direto sem escalas.',
        explanation: '"Mesmo que" (= aunque / incluso si) exige siempre Conjuntivo: custar → custe.'
      },
      {
        id: 'm4_30', moduleId: 4, type: 'fill', skillTag: 'pres_conj_reg', errorId: 'err_pres_conjuntivo_irreg', difficulty: 2,
        prompt: 'Completa con "ficar" y "almoçar" (cuidado con la ortografía):',
        sentence: 'Não quero que tu ___ (ficar) sozinho; prefiro que ___ (almoçar) connosco.',
        answers: ['fiques / almoces', 'fiques, almoces', 'fiques almoces'],
        hint: 'c→qu antes de e; ç→c antes de e',
        speak: 'Não quero que tu fiques sozinho; prefiro que almoces connosco.',
        explanation: 'ficar → fiques; almoçar → almoces (la cedilla desaparece ante "e").'
      }
    ]
  }
];
