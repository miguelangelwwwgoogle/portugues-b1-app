// 40 errores más comunes de hispanohablantes en Portugués B1 (DEPLE / Celpe-Bras / EOI)
// + Hojas de referencia rápida compiladas

export const COMMON_ERRORS = [
  // === 1. CONTRACCIONES, PREPOSICIONES Y CRASE ===
  {
    id: 'err_contracao_em',
    cat: 'Preposiciones y Contracciones',
    title: 'Separar "em + o/a" en vez de contraer (no/na)',
    wrong: 'Eu moro em o centro e trabalho em uma escola.',
    right: 'Eu moro no centro e trabalho numa escola.',
    why: 'En portugués la contracción de "em" + artículo definido (no, na, nos, nas) es OBLIGATORIA. Con indefinidos (num, numa) es habitual y natural.',
    tip: 'Nunca escribas "em o", "em a", "de o", "de a" salvo cuando el artículo forma parte del sujeto de un infinitivo (ex: "apesar de o comboio atrasar").',
    moduleId: 1
  },
  {
    id: 'err_contracao_por',
    cat: 'Preposiciones y Contracciones',
    title: 'Confundir "por o/a" con "pelo/pela"',
    wrong: 'Caminhámos por a praia e pagámos por o jantar.',
    right: 'Caminhámos pela praia e pagámos pelo jantar.',
    why: 'La preposición "por" se contrae obligatoriamente con o/a/os/as formando pelo, pela, pelos, pelas.',
    tip: 'Piensa en la forma antigua "per + lo" → pelo / pela.',
    moduleId: 1
  },
  {
    id: 'err_crase',
    cat: 'Preposiciones y Contracciones',
    title: 'Omitir o abusar de la crase (à / às)',
    wrong: 'Vou a escola a pé e chego as oito horas.',
    right: 'Vou à escola a pé e chego às oito horas.',
    why: 'La crase (à = a + a) aparece ante sustantivos femeninos que admiten artículo y en horas exactas (às 8h), pero NUNCA ante masculinos (a pé), verbos (a falar) ni indefinidos.',
    tip: 'Truco infalible: sustituye el sustantivo femenino por uno masculino. Si en masculino dice "ao", en femenino lleva crase "à".',
    moduleId: 1
  },
  {
    id: 'err_regencia_gostar',
    cat: 'Preposiciones y Contracciones',
    title: 'Usar "gostar" como el "gustar" español',
    wrong: 'Me gosta muito a comida portuguesa.',
    right: 'Eu gosto muito da comida portuguesa.',
    why: 'En portugués quien siente el gusto es el SUJETO ("Eu gosto") y el objeto lleva siempre la preposición "de" (do, da, de + infinitivo).',
    tip: 'Sujeto + gostar DE + objeto. Nunca "me gosta"!',
    moduleId: 1
  },
  {
    id: 'err_regencia_ir_para_a',
    cat: 'Preposiciones y Contracciones',
    title: 'Usar "ir em" o confundir "ir a" con "ir para"',
    wrong: 'Amanhã vou em Lisboa de férias.',
    right: 'Amanhã vou a Lisboa de férias. / Vou viver para Lisboa.',
    why: 'En portugués estándar se usa "ir a" (estancia breve o ida y vuelta) o "ir para" (estancia larga o definitiva), no "ir em" (coloquial brasileño no aceptado en escritura formal B1).',
    tip: 'Voy y vuelvo pronto → ir A. Me mudo o voy por mucho tiempo → ir PARA.',
    moduleId: 1
  },
  {
    id: 'err_para_vs_por',
    cat: 'Preposiciones y Contracciones',
    title: 'Confundir "por" y "para" en destinatario, plazo y causa',
    wrong: 'Estudo por passar no exame. Obrigado para a ajuda.',
    right: 'Estudo para passar no exame. Obrigado pela ajuda.',
    why: '"Para" expresa finalidad, destino y plazo límite; "por" expresa causa, motivo, agradecimiento, intercambio y trayecto.',
    tip: 'Agradecimiento siempre con POR: obrigado por / pelo / pela.',
    moduleId: 1
  },
  {
    id: 'err_regencia_verbos',
    cat: 'Preposiciones y Contracciones',
    title: 'Preposición incorrecta en verbos clave (sonhar, precisar, pensar, assistir)',
    wrong: 'Preciso um dicionário e assisti o filme ontem.',
    right: 'Preciso de um dicionário e assisti ao filme ontem.',
    why: 'Verbos con regencia distinta al español: precisar DE, gostar DE, lembrar-se DE, pensar EM, assistir A (ver un espectáculo), obedecer A, apaixonar-se POR.',
    tip: 'Memoriza el bloque: precisar DE + sustantivo; precisar + infinitivo (sin "de" opcional, pero con sustantivo "de" es obligatorio).',
    moduleId: 1
  },

  // === 2. TIEMPOS DEL PASADO ===
  {
    id: 'err_ppc_vs_pps',
    cat: 'Tiempos Verbales',
    title: 'Traducir el pretérito perfecto español ("he hecho") por "tenho feito"',
    wrong: 'Hoje de manhã tenho tomado café com a Ana.',
    right: 'Hoje de manhã tomei café com a Ana.',
    why: 'En portugués, acciones terminadas hoy/esta semana usan Pretérito Perfeito SIMPLES (tomei). "Tenho tomado" indica repetición o hábito continuado hasta ahora ("últimamente vengo tomando").',
    tip: 'Si ocurrió una vez (aunque sea hace 5 minutos) → Pretérito Perfeito Simples.',
    moduleId: 2
  },
  {
    id: 'err_pps_irregulares',
    cat: 'Tiempos Verbales',
    title: 'Conjugar mal irregulares del Pretérito Perfeito (trouxe, pôde, quis, veio)',
    wrong: 'Ele trajo os livros e não podo vir ontem.',
    right: 'Ele trouxe os livros e não pôde vir ontem.',
    why: 'Raíces irregulares de alta frecuencia: trazer→trouxe, poder→pôde, pôr→pôs, querer→quis, vir→veio, fazer→fez, dizer→disse, saber→soube, caber→coube.',
    tip: 'Atento al acento circunflejo en "pôde" (pasado) frente a "pode" (presente).',
    moduleId: 2
  },
  {
    id: 'err_imperfeito_terminacion',
    cat: 'Tiempos Verbales',
    title: 'Usar "-aba" español en vez de "-ava" en el Imperfeito',
    wrong: 'Quando era criança, falaba muito e jugaba na rua.',
    right: 'Quando era criança, falava muito e brincava na rua.',
    why: 'En portugués la 1.ª conjugación en Imperfeito lleva V (-ava, -avas, -ávamos, -avam). Además, "jugar" de niños es "brincar" (jogar es para deportes/juegos con reglas).',
    tip: 'En portugués, el imperfecto de -AR siempre se escribe con V: falava, morava, estudávamos.',
    moduleId: 2
  },
  {
    id: 'err_mais_que_perfeito',
    cat: 'Tiempos Verbales',
    title: 'Usar "havia" sin concordancia o confundir participios regulares/irregulares',
    wrong: 'Quando cheguei, eles já tinham escrevido e abrido a porta.',
    right: 'Quando cheguei, eles já tinham escrito e aberto a porta.',
    why: 'El Mais-que-perfeito composto se forma con "tinha/tínhamos + particípio". Algunos verbos solo tienen participio irregular: escrito, aberto, coberto, dito, feito, posto, visto, vindo.',
    tip: 'Con "ter/haver" usa el participio regular en verbos abundantes (tinha aceitado/entregado), pero los 8 irregulares únicos nunca cambian (tinha feito, escrito, aberto...).',
    moduleId: 2
  },

  // === 3. FUTURO, CONDICIONAL E IMPERATIVO ===
  {
    id: 'err_condicional_cortesia',
    cat: 'Tiempos Verbales',
    title: 'Usar "queria / gostaria" mal o escribir "querria"',
    wrong: 'Eu querria um café e poderia-me dizer as horas?',
    right: 'Eu queria um café / Gostaria de um café. Poderia dizer-me as horas?',
    why: 'El futuro do pretérito de "querer" es "quereria" (raro); en portugués natural se usa el imperfecto de cortesía "queria" o "gostaria de". Además, no se hace ênclise directa tras futuro/condicional (*poderia-me → poderia dizer-me / dar-me-ia).',
    tip: 'Para pedir con educación: "Queria...", "Gostaria de...", "Podia / Poderia...".',
    moduleId: 3
  },
  {
    id: 'err_imperativo_tu_voce',
    cat: 'Tiempos Verbales',
    title: 'Mezclar tratamiento "tu" y "você" en el Imperativo',
    wrong: 'Vem cá e fale baixo, por favor!',
    right: 'Vem cá e fala baixo! (tu) / Venha cá e fale baixo! (você)',
    why: 'En B1 se penaliza mezclar formas de "tu" (fala, vem, faz) con formas de "você" (fale, venha, faça) en la misma frase o carta.',
    tip: 'Decide el registro antes de empezar: "tu" (2.ª sing.) o "você" (3.ª sing.) y mantenlo coherente en verbos y posesivos (teu vs seu).',
    moduleId: 3
  },
  {
    id: 'err_imperativo_negativo',
    cat: 'Tiempos Verbales',
    title: 'Formar el imperativo negativo con el indicativo',
    wrong: 'Não fala assim! Não come tão depressa!',
    right: 'Não fales assim! (tu) / Não fale assim! (você) — Não comas / Não coma!',
    why: 'El imperativo negativo usa SIEMPRE el Presente do Conjuntivo (vocal cambiada: -ar→-e, -er/-ir→-a).',
    tip: 'Afirmativo "tu": fala! Negativo "tu": não fales! (igual que el subjuntivo).',
    moduleId: 3
  },

  // === 4. CONJUNTIVO (PRESENTE, IMPERFEITO, FUTURO) E INFINITIVO PESSOAL ===
  {
    id: 'err_pres_conjuntivo_irreg',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Calcar subjuntivos del español (haya, sepa, vaya, ponga, dé)',
    wrong: 'Espero que ele vaya, sepa a verdade e haja tempo.',
    right: 'Espero que ele vá, saiba a verdade e haja tempo.',
    why: 'Irregulares esenciales del Presente do Conjuntivo: ir→vá/vão, saber→saiba, querer→queira, ser→seja, estar→esteja, dar→dê/deem, pôr→ponha, haver→haja.',
    tip: 'Ojo con "ir" (vá, vás, vá, vamos, vão) y "saber" (saiba, saibas, saiba, saibamos, saibam).',
    moduleId: 4
  },
  {
    id: 'err_embora_indicativo',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Usar Indicativo después de "embora / ainda que / caso / para que"',
    wrong: 'Embora está a chover, vamos sair.',
    right: 'Embora esteja a chover (ou esteja chovendo), vamos sair.',
    why: 'A diferencia del "aunque" español (que admite indicativo), en portugués "embora" y "ainda que" exigen SIEMPRE Conjuntivo.',
    tip: '"Embora" + Conjuntivo SIEMPRE. Si quieres usar infinitivo, usa "apesar de" (apesar de chover).',
    moduleId: 4
  },
  {
    id: 'err_talvez_indicativo',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Olvidar el Conjuntivo cuando "talvez" va antes del verbo',
    wrong: 'Talvez ele vem à festa amanhã.',
    right: 'Talvez ele venha à festa amanhã. (ou: Ele vem talvez amanhã.)',
    why: 'Cuando "talvez" precede al verbo, exige Conjuntivo (venha, seja, possa). Si se pospone, puede ir en indicativo.',
    tip: 'Talvez + Conjuntivo es una regla de oro en los exámenes DEPLE y Celpe-Bras.',
    moduleId: 4
  },
  {
    id: 'err_imp_conjuntivo_ra',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Usar la forma española "-ra" en el Imperfeito do Conjuntivo',
    wrong: 'Se eu tivera dinheiro, compraria uma casa.',
    right: 'Se eu tivesse dinheiro, compraria uma casa.',
    why: 'En portugués el Imperfeito do Conjuntivo SOLO termina en -sse (-asse, -esse, -isse). La forma en -ra (tivera, falara) es el Mais-que-perfeito simples de indicativo (literario)!',
    tip: 'En portugués, "falara" = había hablado; "falasse" = hablara/hablase. Usa SIEMPRE -sse en condicionales!',
    moduleId: 5
  },
  {
    id: 'err_condicional_se_futuro',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Usar Presente de Indicativo tras "se" o Presente de Subjuntivo tras "quando" con valor futuro',
    wrong: 'Quando eu chegue a casa, ligo-te. Se tu vens amanhã, jantamos.',
    right: 'Quando eu chegar a casa, ligo-te. Se tu vieres amanhã, jantamos.',
    why: 'El portugués usa FUTURO DO CONJUNTIVO para acciones futuras tras quando, se, assim que, logo que, enquanto, sempre que.',
    tip: 'Español: "Cuando venga / Si vienes" → Portugués: "Quando vier / Se vieres".',
    moduleId: 6
  },
  {
    id: 'err_vir_vs_ver_fut_conj',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Confundir "vir" (ver) con "vier" (venir) en Futuro do Conjuntivo',
    wrong: 'Quando eu vier o João na rua, vou cumprimentá-lo.',
    right: 'Quando eu vir o João na rua, vou cumprimentá-lo. (ver→vir; vir→vier)',
    why: 'El Futuro do Conjuntivo sale del Pretérito Perfeito (eles): ver→viram→VIR; vir→vieram→VIER.',
    tip: 'VER (eles viram) → se eu VIR. VIR/venir (eles vieram) → se eu VIER.',
    moduleId: 6
  },
  {
    id: 'err_fut_conj_irregulares',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Usar el infinitivo en vez de la raíz irregular del Futuro do Conjuntivo',
    wrong: 'Se eu poder e se tu fazeres o trabalho, quando eles ir...',
    right: 'Se eu puder e se tu fizeres o trabalho, quando eles forem...',
    why: 'En los irregulares, el Futuro do Conjuntivo cambia de raíz (sale de 3.ª pl. perfeito): poder→puder, fazer→fizer, ir/ser→for, ter→tiver, estar→estiver, pôr→puser, querer→quiser, dizer→disser, trazer→trouxer, saber→souber.',
    tip: 'Piensa en "eles + perfeito" y quita "-am": eles puderam → puder!',
    moduleId: 6
  },
  {
    id: 'err_infinitivo_pessoal',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'No flexionar el Infinitivo Pessoal cuando hay sujeto plural o distinto',
    wrong: 'É importante nós estudar antes de eles chegar.',
    right: 'É importante nós estudarmos antes de eles chegarem.',
    why: 'El portugués flexiona el infinitivo (-es, -mos, -em) para marcar el sujeto: estudar, estudares, estudar, estudarmos, estudarem.',
    tip: 'Con "para", "antes de", "depois de", "sem", "apesar de" + sujeto explícito (nós/vocês/eles), flexiona el infinitivo!',
    moduleId: 6
  },

  // === 5. PRONOMBRES CLÍTICOS Y COLOCACIÓN ===
  {
    id: 'err_proclise_negacao',
    cat: 'Pronombres y Colocación',
    title: 'Poner el pronombre detrás del verbo habiendo palabra atractora (não, já, que, também)',
    wrong: 'Eu não disse-lhe nada porque já enviei-o ontem.',
    right: 'Eu não lhe disse nada porque já o enviei ontem.',
    why: 'Palabras negativas (não, nunca, ninguém), adverbios (já, ainda, também, sempre, só), relativos (que, onde) y conjunciones subordinantes atraen SIEMPRE el pronombre antes del verbo (próclise).',
    tip: 'En cuanto veas "não, nunca, já, ainda, que, porque, se, quando", el pronombre salta DELANTE del verbo.',
    moduleId: 7
  },
  {
    id: 'err_enclise_inicio',
    cat: 'Pronombres y Colocación',
    title: 'Empezar una frase formal con pronombre átono (Me chamo / Te envio)',
    wrong: 'Me parece uma ótima ideia. Lhe envio o relatório em anexo.',
    right: 'Parece-me uma ótima ideia. Envio-lhe o relatório em anexo.',
    why: 'En portugués escrito normativo (especialmente DEPLE y redacciones formales), no se comienza una oración con pronombre clítico (me, te, se, o, a, lhe).',
    tip: 'O pones sujeto delante ("Eu envio-lhe") o usas ênclise ("Envio-lhe").',
    moduleId: 7
  },
  {
    id: 'err_clitico_lo_no',
    cat: 'Pronombres y Colocación',
    title: 'Olvidar las formas "-lo/-la" y "-no/-na" del pronombre objeto directo',
    wrong: 'Vou comprar-o amanhã. Eles viram-a no café.',
    right: 'Vou comprá-lo amanhã. Eles viram-na no café.',
    why: 'Tras -r, -s, -z: desaparece la consonante y o/a → lo/la (comprá-lo, fazê-lo, pô-lo). Tras sonido nasal (-m, -ão, -õe): o/a → no/na (viram-na, põe-no).',
    tip: 'R/S/Z → LO/LA (y acento en á/ê/ô). Nasal → NO/NA.',
    moduleId: 7
  },
  {
    id: 'err_lhe_vs_o',
    cat: 'Pronombres y Colocación',
    title: 'Confundir "lhe" (OI) con "o/a" (OD) — leísmo español',
    wrong: 'Vi a Maria ontem e convidei-lhe para jantar.',
    right: 'Vi a Maria ontem e convidei-a para jantar.',
    why: '"Convidar, ver, conhecer, ajudar, amar, visitar" son transitivos directos → exigen "o/a/os/as". "Lhe/lhes" es solo complemento indirecto (a ele/ela: dizer-lhe, dar-lhe, telefonar-lhe).',
    tip: 'Si en español podrías decir "la invité" → en portugués es "convidei-a", nunca "lhe".',
    moduleId: 7
  },
  {
    id: 'err_comigo_consigo',
    cat: 'Pronombres y Colocación',
    title: 'Decir "com mim / com ti" en vez de "comigo / contigo"',
    wrong: 'Queres vir com mim ou vais com nós?',
    right: 'Queres vir comigo ou vais connosco (PT) / conosco (BR)?',
    why: 'Las formas contraídas con "com" son obligatorias: comigo, contigo, consigo, connosco/conosco.',
    tip: 'Si añades "todos/próprios/mesmos", sí se separa: "com nós todos".',
    moduleId: 7
  },

  // === 6. SER, ESTAR, FICAR, HAVER Y TER ===
  {
    id: 'err_ficar_localizacao',
    cat: 'Ser, Estar, Ficar, Haver e Ter',
    title: 'Usar "estar" para ubicaciones fijas en vez de "ser" o "ficar"',
    wrong: 'O Museu do Azulejo está em Lisboa e a farmácia está na esquina.',
    right: 'O Museu do Azulejo fica (ou é) em Lisboa e a farmácia fica na esquina.',
    why: 'Para edificios, ciudades, calles y lugares permanentes, el portugués usa "ficar" o "ser" — no "estar" (que se reserva a cosas móviles o temporales: "o livro está na mesa").',
    tip: '¿No se puede mover de sitio? → FICA / É. ¿Se puede mover? → ESTÁ.',
    moduleId: 8
  },
  {
    id: 'err_ficar_mudanca',
    cat: 'Ser, Estar, Ficar, Haver e Ter',
    title: 'No usar "ficar" para cambios de estado o "quedarse"',
    wrong: 'Quando soube a notícia, se pôs muito contente e se quedou em casa.',
    right: 'Quando soube a notícia, ficou muito contente e ficou em casa.',
    why: '"Ficar" equivale a ponerse/volverse (ficar feliz, ficar doente, ficar cansado) y a quedarse (ficar em casa, ficar num hotel). ¡"Quedar" no existe en portugués!',
    tip: 'Siempre que en español digas "quedarse" o "ponerse + adjetivo", piensa en FICAR.',
    moduleId: 8
  },
  {
    id: 'err_haver_impessoal',
    cat: 'Ser, Estar, Ficar, Haver e Ter',
    title: 'Pluralizar "haver" existencial o de tiempo transcurrido',
    wrong: 'Houveram muitos problemas e hão três anos que vivo aqui.',
    right: 'Houve muitos problemas e há três anos que vivo aqui.',
    why: '"Haver" con sentido de existir o de tiempo pasado ("hace X años") es IMPERSONAL: siempre en 3.ª persona del singular (há, havia, houve, haverá, haja).',
    tip: '"Haver" = existir/tiempo → SIEMPRE singular: há, houve, havia, deve haver.',
    moduleId: 8
  },
  {
    id: 'err_ha_vs_a_tempo',
    cat: 'Ser, Estar, Ficar, Haver e Ter',
    title: 'Confundir "há" (pasado) con "a / daqui a" (futuro/distancia)',
    wrong: 'Cheguei a dois dias e vou viajar há duas semanas.',
    right: 'Cheguei há dois dias e vou viajar daqui a duas semanas.',
    why: '"Há" (del verbo haver) indica tiempo transcurrido (hace dos días). "Daqui a" o "a" indica tiempo futuro o distancia espacial.',
    tip: 'Pasado = HÁ (con H y tilde). Futuro/distancia = DAQUI A / A.',
    moduleId: 8
  },

  // === 7. CONECTORES Y COHESIÓN ===
  {
    id: 'err_todavia_falso_conector',
    cat: 'Conectores y Cohesión',
    title: 'Usar "todavia" pensando que significa "todavía" (aún)',
    wrong: 'Ele todavia não chegou ao escritório.',
    right: 'Ele ainda não chegou ao escritório. ("Todavia" = sin embargo!)',
    why: '¡Falso amigo crítico! En portugués "todavia" significa "sin embargo / no obstante" (adversativo). "Todavía / aún" es SIEMPRE "ainda".',
    tip: 'Todavía (tiempo) = AINDA. Sin embargo = TODAVIA / CONTUDO / NO ENTANTO.',
    moduleId: 9
  },
  {
    id: 'err_pero_entonces_portunhol',
    cat: 'Conectores y Cohesión',
    title: 'Introducir conectores españoles (pero, entonces, sin embargo, mientras)',
    wrong: 'Queria ir, pero estava cansado, entonces fiquei em casa.',
    right: 'Queria ir, mas estava cansado; portanto / por isso fiquei em casa.',
    why: 'Calcos clásicos del español en redacciones B1: pero→mas, entonces→então/portanto, sin embargo→no entanto/contudo, mientras→enquanto, además→além disso, incluso→até/inclusive.',
    tip: 'Aprende 6 conectores B1 infalibles: contudo, portanto, além disso, visto que, embora, apesar de.',
    moduleId: 9
  },
  {
    id: 'err_apesar_de_vs_embora',
    cat: 'Conectores y Cohesión',
    title: 'Confundir la estructura de "apesar de" (+ sust./inf.) y "embora" (+ conjuntivo)',
    wrong: 'Apesar de chove muito, saí. Embora a chuva, fui caminhar.',
    right: 'Apesar de chover muito (ou: Apesar da chuva), saí. Embora chovesse, fui caminhar.',
    why: '"Apesar de" va seguido de sustantivo o infinitivo (personal o impersonal). "Embora" exige una oración con verbo en Conjuntivo.',
    tip: 'Apesar de + Nome/Infinitivo | Embora + Conjuntivo.',
    moduleId: 9
  },

  // === 8. FALSOS AMIGOS, ORTOGRAFÍA Y LÉXICO ===
  {
    id: 'err_falsos_amigos_lexico',
    cat: 'Falsos Amigos y Léxico',
    title: 'Caer en falsos amigos clásicos (exquisito, escritório, oficina, acordar, pegar)',
    wrong: 'O jantar estava exquisito! Amanhã vou à oficina trabalhar no meu computador.',
    right: 'O jantar estava delicioso/ótimo! Amanhã vou ao escritório trabalhar no meu computador.',
    why: '"Esquisito" = raro/extraño; "oficina" = taller mecánico; "escritório" = oficina/despacho; "acordar" = despertarse; "apelido" = apellido (PT) / apodo (BR); "embaraçada" = avergonzada (embarazada = grávida).',
    tip: 'Desconfía de las palabras demasiado parecidas al español: revísalas en el glosario de falsos amigos.',
    moduleId: 10
  },
  {
    id: 'err_muito_vs_muy',
    cat: 'Falsos Amigos y Léxico',
    title: 'Escribir "muy" o concordar "muito" cuando funciona como adverbio',
    wrong: 'Ela é muy simpática e eles estão muitos cansados.',
    right: 'Ela é muito simpática e eles estão muito cansados.',
    why: 'En portugués NO existe "muy": siempre es "muito". Además, delante de adjetivos o adverbios "muito" es INVARIABLE (muito cansados, muito boas). Solo varía delante de sustantivos (muitos amigos, muitas casas).',
    tip: 'Muito + adjetivo = INVARIABLE. Muitos/as + sustantivo = VARIABLE.',
    moduleId: 10
  },
  {
    id: 'err_ortografia_genero',
    cat: 'Falsos Amigos y Léxico',
    title: 'Heterogenéricos: palabras que cambian de género entre español y portugués',
    wrong: 'A viagem foi longa, mas a leite, a sal e a nariz estavam estranhos. O árvore é alto.',
    right: 'A viagem foi longa, mas o leite, o sal e o nariz estavam estranhos. A árvore é alta.',
    why: 'Femeninos en PT (masculinos en ES): a viagem, a paisagem, a mensagem, a árvore, a ponte, a dor, a cor, a origem. Masculinos en PT (femeninos en ES): o leite, o sal, o mel, o nariz, o sangue, o costume, o sorriso, o alarme.',
    tip: 'Casi todas las palabras en -AGEM son FEMENINAS en portugués (a viagem, a garagem, a mensagem)!',
    moduleId: 10
  },
  {
    id: 'err_ortografia_acentos_ao90',
    cat: 'Falsos Amigos y Léxico',
    title: 'Errores de ortografía y acentuación (também/tão, ç, -ção, AO90)',
    wrong: 'A informacão é uma idéia muito tranqüila, mas eles lêem pouco.',
    right: 'A informação é uma ideia muito tranquila, mas eles leem pouco.',
    why: 'Según el Acordo Ortográfico vigente: ditongos abertos paroxítonos (ideia, europeia, apoio) y hiatos ee/oo (leem, veem, voo) no llevan tilde; no existe diéresis (tranquila, cinquenta). La cedilla "ç" nunca va antes de e/i.',
    tip: 'Regla fácil: -ción (ES) → -ção (PT); -ciones → -ções; nunca "çe/çi".',
    moduleId: 10
  },

  // === 9. VOZ PASSIVA, DISCURSO INDIRETO E PERÍFRASES ===
  {
    id: 'err_perifrase_gerundio',
    cat: 'Estructuras Avanzadas B1',
    title: 'Formar mal el progresivo o confundir "acabar de / voltar a / deixar de"',
    wrong: 'Estou a estudando muito e voltei de fazer o curso.',
    right: 'Estou a estudar (PT) / Estou estudando (BR) muito e voltei a fazer o curso.',
    why: 'No mezcles ambas estructuras ("estar a + infinitivo" en PT-PT o "estar + gerúndio" en PT-BR, nunca "a + gerúndio"). Además: voltar A + inf., começar A + inf., deixar DE + inf., acabar DE + inf.',
    tip: 'Elige una forma y mantenla: "estou a ler" (PT) o "estou lendo" (BR).',
    moduleId: 11
  },
  {
    id: 'err_discurso_indireto',
    cat: 'Estructuras Avanzadas B1',
    title: 'No adaptar tiempos verbales ni deícticos en el Discurso Indireto',
    wrong: 'Ele disse ontem: "Amanhã vou aqui" → Ele disse que amanhã vai aqui.',
    right: 'Ele disse que no dia seguinte iria ali / lá.',
    why: 'Al pasar a discurso indirecto en pasado: presente→imperfeito, perfeito→mais-que-perfeito, futuro→condicional (ou ia + inf.), hoje→nesse dia, amanhã→no dia seguinte, ontem→no dia anterior, aqui→ali/lá.',
    tip: 'Presente→Imperfeito | Perfeito→Tinha+part. | Futuro→-ria | Amanhã→No dia seguinte.',
    moduleId: 11
  }
];

export const REFERENCE_SHEETS = {
  contractions: [
    { prep: 'em', o: 'no', a: 'na', os: 'nos', as: 'nas', um: 'num', uma: 'numa', este: 'neste', esse: 'nesse', aquele: 'naquele' },
    { prep: 'de', o: 'do', a: 'da', os: 'dos', as: 'das', um: 'dum', uma: 'duma', este: 'deste', esse: 'desse', aquele: 'daquele' },
    { prep: 'a', o: 'ao', a: 'à', os: 'aos', as: 'às', um: 'a um', uma: 'a uma', este: 'a este', esse: 'a esse', aquele: 'àquele' },
    { prep: 'por', o: 'pelo', a: 'pela', os: 'pelos', as: 'pelas', um: 'por um', uma: 'por uma', este: 'por este', esse: 'por esse', aquele: 'por aquele' }
  ],
  irregularsB1: [
    { verb: 'ser', pres: 'sou / é / somos / são', pps: 'fui / foi / fomos / foram', pconj: 'seja / sejamos / sejam', fconj: 'for / fores / formos / forem' },
    { verb: 'estar', pres: 'estou / está / estamos / estão', pps: 'estive / esteve / estiveram', pconj: 'esteja / estejamos / estejam', fconj: 'estiver / estiveres / estiverem' },
    { verb: 'ter', pres: 'tenho / tem / temos / têm', pps: 'tive / teve / tiveram', pconj: 'tenha / tenhamos / tenham', fconj: 'tiver / tiveres / tiverem' },
    { verb: 'ir', pres: 'vou / vai / vamos / vão', pps: 'fui / foi / fomos / foram', pconj: 'vá / vamos / vão', fconj: 'for / fores / formos / forem' },
    { verb: 'vir', pres: 'venho / vem / vimos / vêm', pps: 'vim / veio / viemos / vieram', pconj: 'venha / venhamos / venham', fconj: 'vier / vieres / vierem' },
    { verb: 'ver', pres: 'vejo / vê / vemos / veem', pps: 'vi / viu / vimos / viram', pconj: 'veja / vejamos / vejam', fconj: 'vir / vires / virmos / virem' },
    { verb: 'fazer', pres: 'faço / faz / fazemos / fazem', pps: 'fiz / fez / fizemos / fizeram', pconj: 'faça / façamos / façam', fconj: 'fizer / fizeres / fizerem' },
    { verb: 'dizer', pres: 'digo / diz / dizemos / dizem', pps: 'disse / dissemos / disseram', pconj: 'diga / digamos / digam', fconj: 'disser / disseres / disserem' },
    { verb: 'poder', pres: 'posso / pode / podemos / podem', pps: 'pude / pôde / puderam', pconj: 'possa / possamos / possam', fconj: 'puder / puderes / puderem' },
    { verb: 'pôr', pres: 'ponho / põe / pomos / põem', pps: 'pus / pôs / pusemos / puseram', pconj: 'ponha / ponhamos / ponham', fconj: 'puser / puseres / puserem' },
    { verb: 'querer', pres: 'quero / quer / queremos / querem', pps: 'quis / quisemos / quiseram', pconj: 'queira / queiramos / queiram', fconj: 'quiser / quiseres / quiserem' },
    { verb: 'saber', pres: 'sei / sabe / sabemos / sabem', pps: 'soube / soubemos / souberam', pconj: 'saiba / saibamos / saibam', fconj: 'souber / souberes / souberem' },
    { verb: 'trazer', pres: 'trago / traz / trazemos / trazem', pps: 'trouxe / trouxemos / trouxeram', pconj: 'traga / tragamos / tragam', fconj: 'trouxer / trouxeres / trouxerem' },
    { verb: 'dar', pres: 'dou / dá / damos / dão', pps: 'dei / deu / demos / deram', pconj: 'dê / demos / deem', fconj: 'der / deres / dermos / derem' },
    { verb: 'haver', pres: 'há (impessoal)', pps: 'houve (impessoal)', pconj: 'haja', fconj: 'houver' }
  ],
  connectorsB1: [
    { group: 'Adición', items: ['além disso', 'também', 'não só... mas também', 'por outro lado', 'igualmente', 'ainda por cima'] },
    { group: 'Oposición / Contraste', items: ['mas', 'porém', 'contudo', 'todavia', 'no entanto', 'pelo contrário', 'ao passo que'] },
    { group: 'Concesión', items: ['embora (+ conj.)', 'ainda que (+ conj.)', 'mesmo que (+ conj.)', 'apesar de (+ inf./nome)', 'não obstante'] },
    { group: 'Causa', items: ['porque', 'visto que', 'já que', 'uma vez que', 'como (início)', 'devido a (+ nome)', 'por causa de'] },
    { group: 'Consecuencia', items: ['portanto', 'por isso', 'assim', 'logo', 'consequentemente', 'de modo que', 'daí que (+ conj.)'] },
    { group: 'Finalidad', items: ['para (+ inf.)', 'para que (+ conj.)', 'a fim de (+ inf.)', 'com o objetivo de'] },
    { group: 'Tiempo y Secuencia', items: ['em primeiro lugar', 'em seguida', 'enquanto', 'assim que (+ fut. conj.)', 'logo que', 'por fim', 'em conclusão'] },
    { group: 'Opinión y Ejemplificación', items: ['na minha opinião', 'a meu ver', 'parece-me que', 'por exemplo', 'isto é', 'ou seja', 'nomeadamente'] }
  ],
  falseFriends: [
    ['esquisito', 'raro, extraño', 'delicioso, requintado'],
    ['escritório', 'oficina, despacho', 'secretária (mesa)'],
    ['oficina', 'taller mecánico/artesanal', 'escritório'],
    ['todavia', 'sin embargo, no obstante', 'ainda'],
    ['acordar', 'despertarse', 'lembrar-se / combinar'],
    ['apelido', 'apellido (PT) / apodo (BR)', 'alcunha (PT) / sobrenome (BR)'],
    ['embaraçada', 'avergonzada / enredada', 'grávida'],
    ['borracha', 'goma de borrar / caucho', 'bêbeda / bêbada'],
    ['propina', 'matrícula universitaria (PT) / soborno (BR)', 'gorjeta'],
    ['presunto', 'jamón curado (serrano)', 'suposto / presumível'],
    ['fiambre', 'jamón cocido (PT)', 'presunto (BR)'],
    ['puxar', 'tirar / halar (¡NO empujar!)', 'empurrar'],
    ['almoço', 'comida del mediodía', 'pequeno-almoço (PT) / café da manhã (BR)'],
    ['lanche', 'merienda / tentempié', 'lancha (barco)'],
    ['copo', 'vaso', 'floco (de neve)'],
    ['taça', 'copa / trofeo / bol', 'chávena (PT) / xícara (BR)'],
    ['polvo', 'pulpo', 'pó (polvo de suciedad)'],
    ['salada', 'ensalada', 'salgada (salada de sal)'],
    ['rato', 'ratón', 'bocado / momento'],
    ['sobremesa', 'postre', 'conversa depois do jantar'],
    ['exito / êxito', 'éxito (igual), ¡cuidado con "sucesso"!', 'saída (exit)'],
    ['pasta', 'carpeta / maletín / pasta dental', 'massa (comida)'],
    ['sítio', 'lugar (PT) / finca rural (BR)', 'lugar / local'],
    ['largo', 'ancho / plaza pequeña', 'comprido (largo de longitud)']
  ]
};
