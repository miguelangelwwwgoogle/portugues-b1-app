// B1 Extensión (Portugués Europeo — PT-PT / DEPLE)
// 40 Errores más comunes en Portugués Europeo B1 + 4 Chuletas PT-PT

export const COMMON_ERRORS_EXT = [
  // === 1. ARTIGOS, CONTRAÇÕES E CRASE EM PORTUGAL ===
  {
    id: 'ext_artigo_possessivo',
    cat: 'Artigos, Contrações e Crase (PT-PT)',
    title: 'Omitir el artículo definido antes de posesivos y nombres propios en PT-PT',
    wrong: 'Meu carro avariou e Maria disse que minha irmã já chegou.',
    right: 'O meu carro avariou e a Maria disse que a minha irmã já chegou.',
    why: 'En Portugués Europeo es natural y habitual poner artículo definido ante posesivos ("o meu telemóvel", "a tua casa", "os nossos amigos") y ante nombres de pila cercanos ("o João", "a Ana").',
    tip: 'En PT-PT: "o meu / a minha / o teu / a tua" — y al contraer con preposición: "no meu carro", "da minha mãe", "à tua casa"!',
    moduleId: 1
  },
  {
    id: 'ext_contracao_obrigatoria',
    cat: 'Artigos, Contrações e Crase (PT-PT)',
    title: 'Dejar sin contraer "em/de/por/a" con artículos y demostrativos',
    wrong: 'Vou comprar fruta em a mercearia de este bairro e passar por o jardim.',
    right: 'Vou comprar fruta na mercearia deste bairro e passar pelo jardim.',
    why: 'Las contracciones no/na, do/da, pelo/pela, neste/nesta, deste/desta, naquele/naquela son obligatorias en Portugués Europeo.',
    tip: 'em+a=na | de+este=deste | por+o=pelo | em+um=num.',
    moduleId: 1
  },
  {
    id: 'ext_crase_quotidiano',
    cat: 'Artigos, Contrações e Crase (PT-PT)',
    title: 'Errores de crase en expresiones diarias de Portugal (às compras, à espera, às 9h)',
    wrong: 'Fui as compras a pé, fiquei a espera do elétrico e voltei as cinco.',
    right: 'Fui às compras a pé, fiquei à espera do elétrico e voltei às cinco.',
    why: 'En PT-PT se usan a diario locuciones con crase obligatoria: "ir às compras", "estar à espera de", "estar à vontade", "à noite", "às vezes", "às cinco horas". Nunca ante masculino ("a pé") ni verbo.',
    tip: 'Locución femenina o hora exacta → crase (à/às). Masculino (a pé, a cavalo) → sin crase.',
    moduleId: 1
  },
  {
    id: 'ext_regencia_pt',
    cat: 'Artigos, Contrações e Crase (PT-PT)',
    title: 'Preposiciones que cambian en PT-PT (gostar de, precisar de, ir a vs ir para)',
    wrong: 'Me gosta muito de pastel de nata; amanhã vou no médico.',
    right: 'Gosto muito de pastel de nata; amanhã vou ao médico.',
    why: 'En Portugal jamás se dice *"me gosta"* ni *"vou no médico"*: siempre "Gosto de..." y "Vou ao médico / à farmácia / ao Porto" (estancia corta) o "Vou para Lisboa" (estancia larga).',
    tip: 'Ir A (visita/gestión) | Ir PARA (mudanza/estancia larga) | Gostar DE.',
    moduleId: 1
  },

  // === 2. PASSADO EM PORTUGUÊS EUROPEU ===
  {
    id: 'ext_acento_amos',
    cat: 'Passado no Português Europeu',
    title: 'Olvidar el acento agudo PT-PT en "-ámos" (Pretérito Perfeito vs Presente)',
    wrong: 'Ontem nós falamos com o senhorio e jantamos na Baixa.',
    right: 'Ontem nós falámos com o senhorio e jantámos na Baixa.',
    why: 'En Portugués Europeo (AO90), el acento agudo en la 1.ª plural de los verbos -AR distingue el Pretérito Perfeito ("falámos", "comprámos") del Presente ("falamos", "compramos").',
    tip: 'En PT-PT (DEPLE): Presente = falamos / compramos; Pasado = falámos / comprámos!',
    moduleId: 2
  },
  {
    id: 'ext_ppc_europeu',
    cat: 'Passado no Português Europeu',
    title: 'Usar "tenho + particípio" para acciones puntuales de hoy',
    wrong: 'Hoje de manhã tenho apanhado o metro para ir à faculdade.',
    right: 'Hoje de manhã apanhei o metro para ir à faculdade. (Mas: "Esta semana tenho apanhado o metro todos os dias.")',
    why: 'En Portugal, una acción acabada hoy usa Pretérito Perfeito Simples ("apanhei"). El Pretérito Perfeito Composto ("tenho apanhado", "temos ido") expresa repetición o continuidad reciente hasta hoy.',
    tip: 'Una vez hoy → Perfeito Simples. Repetido últimamente → Perfeito Composto.',
    moduleId: 2
  },
  {
    id: 'ext_irregulares_passado',
    cat: 'Passado no Português Europeu',
    title: 'Errores en irregulares del Pretérito Perfeito y participios (pôde, trouxe, veio, escrito)',
    wrong: 'O meu amigo trajo o bolo mas não podo vir mais cedo; ele já tinha escrevido a carta.',
    right: 'O meu amigo trouxe o bolo mas não pôde vir mais cedo; ele já tinha escrito a carta.',
    why: 'Irregulares clave del Perfeito: trazer→trouxe, poder→pôde, pôr→pôs, vir→veio, ver→viu, caber→coube. Participios únicos: escrito, aberto, coberto, dito, feito, posto, visto, vindo.',
    tip: 'pôde (pasado, con ^) vs pode (presente); veio (vino) vs viu (vio).',
    moduleId: 2
  },
  {
    id: 'ext_imperfeito_v',
    cat: 'Passado no Português Europeu',
    title: 'Calcar "-aba" español o confundir Imperfeito con Perfeito al narrar',
    wrong: 'Quando moraba em Aveiro, ia ao mercado e comprei peixe fresco todos os sábados.',
    right: 'Quando morava em Aveiro, ia ao mercado e comprava peixe fresco todos os sábados.',
    why: 'En portugués el imperfecto de -AR lleva siempre V (-ava, -ávamos, -avam) y sirve para hábitos repetidos en el pasado ("comprava todos os sábados").',
    tip: 'Hábito repetido en pasado ("todos os sábados", "antigamente") → Imperfeito (-ava / -ia).',
    moduleId: 2
  },

  // === 3. PERÍFRASES PT-PT, FUTURO E CORTESIA ===
  {
    id: 'ext_estar_a_inf',
    cat: 'Perífrases PT-PT e Cortesia',
    title: 'Usar gerundio mezclado con "a" (*"estou a fazendo") o no dominar "estar a + inf."',
    wrong: 'Agora estou a preparando o almoço enquanto está a chovendo lá fora.',
    right: 'Agora estou a preparar o almoço enquanto está a chover lá fora.',
    why: 'La forma estándar del Portugués Europeo es SIEMPRE "estar a + infinitivo" (estou a ler, estava a dormir, ando a estudar, continuo a aprender). Jamás mezcles "a" + gerundio.',
    tip: 'Fórmula de oro PT-PT: estar / andar / ficar / continuar + A + INFINITIVO.',
    moduleId: 3
  },
  {
    id: 'ext_ir_futuro_sem_a',
    cat: 'Perífrases PT-PT e Cortesia',
    title: 'Intercalar "a" en el futuro perifrástico (*"vou a fazer")',
    wrong: 'No sábado vamos a visitar Sintra e vou a comprar queijadas.',
    right: 'No sábado vamos visitar Sintra e vou comprar queijadas.',
    why: 'Para expresar futuro, "ir + infinitivo" NUNCA lleva "a" ("vamos visitar", "vou comprar"). ¡Cuidado: en PT-PT "vou a + inf." solo se usa rara vez para acción en curso o desplazamiento físico, nunca como futuro simple!',
    tip: 'Futuro próximo en portugués: vou / vais / vai / vamos / vão + INFINITIVO directo.',
    moduleId: 3
  },
  {
    id: 'ext_cortesia_portugal',
    cat: 'Perífrases PT-PT e Cortesia',
    title: 'Pedir de forma brusca o escribir *"querria" en cafés y servicios de Portugal',
    wrong: 'Eu querria uma bica e traz-me a conta agora.',
    right: 'Queria uma bica, se faz favor. Podia trazer-me a conta?',
    why: 'En Portugal, el Imperfeito de cortesía ("Queria...", "Podia...", "Importava-se de...") y "se faz favor" son el sello de buena educación diaria.',
    tip: 'En cualquier café o tienda en Portugal: "Bom dia! Queria..., se faz favor."',
    moduleId: 3
  },

  // === 4. TRATAMENTO EM PORTUGAL E IMPERATIVO ===
  {
    id: 'ext_voce_em_portugal',
    cat: 'Tratamento em Portugal e Imperativo',
    title: 'Usar "você" directo con desconocidos o mayores en Portugal',
    wrong: 'Desculpe, você sabe onde fica a estação do Rossio? (a um desconhecido em Lisboa)',
    right: 'Desculpe, sabe onde fica a estação do Rossio? / O senhor sabe onde fica a estação?',
    why: 'En Portugal, decir "você" explícitamente a desconocidos, clientes o mayores puede sonar brusco o distante. Se omite el sujeto usando el verbo en 3.ª persona ("Sabe...?", "Pode ajudar-me?") o se dice "o senhor / a senhora / o Dr. / o nome próprio".',
    tip: 'En Portugal: usa "tu" con amigos/compañeros y 3.ª persona SIN decir "você" (o "o senhor / a senhora") con desconocidos.',
    moduleId: 4
  },
  {
    id: 'ext_imperativo_tu_pt',
    cat: 'Tratamento em Portugal e Imperativo',
    title: 'Confundir el imperativo de "tu" afirmativo vs negativo o mezclarlo con 3.ª persona',
    wrong: 'Vem cá, senta-te e não fala alto! / Faça o favor e traz o livro.',
    right: 'Vem cá, senta-te e não fales alto! (tu) / Faça o favor e traga o livro. (3.ª pers.)',
    why: 'Afirmativo de "tu" = 3.ª sing. de indicativo (fala, come, abre, vem, faz, traz, diz). Negativo de "tu" = Presente do Conjuntivo (não fales, não comas, não venhas, não digas). Y nunca mezcles "tu" y 3.ª persona!',
    tip: 'Afirmativo tu: fala / faz / vem. Negativo tu: não fales / não faças / não venhas.',
    moduleId: 4
  },
  {
    id: 'ext_vos_reconhecimento',
    cat: 'Tratamento em Portugal e Imperativo',
    title: 'Confundir el uso de "vocês" con el pronombre "vos / vosso" en Portugal',
    wrong: 'Meninos, já enviei o e-mail para vocês e espero que tenham recebido seu ficheiro (mistura BR/PT).',
    right: 'Meninos, já vos enviei o e-mail e espero que tenham recebido o vosso ficheiro.',
    why: 'En Portugués Europeo, cuando hablamos a un grupo de amigos/familia ("vocês"), el verbo va en 3.ª plural ("vocês têm", "venham"), pero los pronombres y posesivos estándar son "vos / convosco / o vosso / a vossa"!',
    tip: 'En PT-PT para "vosotros": verbo de vocês ("vocês sabem") + pronome/possessivo "vos / vosso" ("envio-vos o vosso bilhete").',
    moduleId: 4
  },

  // === 5. PRESENTE DO CONJUNTIVO EM PORTUGAL ===
  {
    id: 'ext_pres_conj_irregulares',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Calcar subjuntivos españoles (vaya, sepa, haya, ponga) en vez de las formas PT',
    wrong: 'Espero que o comboio não vaya atrasado e que todos sepam a plataforma.',
    right: 'Espero que o comboio não vá atrasado e que todos saibam a plataforma.',
    why: 'Irregulares esenciales: ir→vá/vão, saber→saiba/saibam, querer→queira, ser→seja, estar→esteja, dar→dê/deem, haver→haja, pôr→ponha.',
    tip: 'ir → vá (¡nunca vaya!); saber → saiba (¡nunca sepa!).',
    moduleId: 5
  },
  {
    id: 'ext_embora_talvez_pt',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Usar indicativo tras "embora", "ainda que", "caso" o "talvez" antepuesto',
    wrong: 'Embora está vento na costa, talvez vamos à praia da Nazaré.',
    right: 'Embora esteja vento na costa, talvez vamos / iremos → Embora esteja vento, talvez vamos (Conj. de ir = vamos!) / talvez passemos pela Nazaré.',
    why: '"Embora", "ainda que", "mesmo que", "caso" y "talvez" (antes del verbo) exigen SIEMPRE Conjuntivo ("esteja", "seja", "possa", "chova").',
    tip: 'Embora + Conjuntivo | Talvez (antes del verbo) + Conjuntivo.',
    moduleId: 5
  },
  {
    id: 'ext_opiniao_negativa_pt',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Olvidar el Conjuntivo en opiniones negativas y valoraciones ("não acho que", "é pena que")',
    wrong: 'Não acho que esta renda é justa e é pena que não há mais comboios.',
    right: 'Não acho que esta renda seja justa e é pena que não haja mais comboios.',
    why: 'Opinión afirmativa ("Acho que é") lleva Indicativo; opinión negativa ("Não acho que seja") y emoción ("É pena que haja") llevan Conjuntivo.',
    tip: 'Acho que + Indicativo ↔ Não acho que + Conjuntivo.',
    moduleId: 5
  },

  // === 6. IMPERFEITO DO CONJUNTIVO E HIPÓTESES ===
  {
    id: 'ext_imp_conj_sse',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Usar "-ra" español en condicionales irreales en vez de "-sse"',
    wrong: 'Se eu pudera viver no Algarve, comprara uma casa perto do mar.',
    right: 'Se eu pudesse viver no Algarve, compraria (ou comprava) uma casa perto do mar.',
    why: 'En portugués el Imperfeito do Conjuntivo SIEMPRE termina en -sse (-asse, -esse, -isse). En el habla de Portugal es muy natural combinar "Se eu tivesse..., comprava..." (Imperfeito) o "compraria" (Condicional).',
    tip: 'Condicional hipotética PT-PT: Se + -SSE + Condicional (o Imperfeito).',
    moduleId: 6
  },
  {
    id: 'ext_como_se_quem_me_dera',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'No usar Imperfeito do Conjuntivo tras "como se", "quem me dera" y verbos en pasado',
    wrong: 'O médico pediu que eu tomo o antibiótico e falou como se é muito simples.',
    right: 'O médico pediu que eu tomasse o antibiótico e falou como se fosse muito simples.',
    why: 'Tras verbo principal en pasado ("pediu que", "queria que") y tras "como se" / "quem me dera que", el portugués exige Imperfeito do Conjuntivo.',
    tip: 'Verbo principal en pasado + que → Imp. Conj. (-sse).',
    moduleId: 6
  },

  // === 7. FUTURO DO CONJUNTIVO E INFINITIVO PESSOAL ===
  {
    id: 'ext_fut_conj_quando_se',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Traducir "cuando llegues / si puedes" con Presente en vez de Futuro do Conjuntivo',
    wrong: 'Quando chegues ao Porto, liga-me; se podes, almoçamos na Ribeira.',
    right: 'Quando chegares ao Porto, liga-me; se puderes, almoçamos na Ribeira.',
    why: 'Tras quando, se, assim que, logo que, enquanto y sempre que con sentido futuro, el portugués usa SIEMPRE Futuro do Conjuntivo (chegares, puderes, fizeres, tiveres, vieres, fores).',
    tip: 'Español "cuando + pres. subj." / "si + pres. ind." → PT Futuro do Conjuntivo.',
    moduleId: 7
  },
  {
    id: 'ext_vir_ver_fut_conj_pt',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'Confundir "vir" (de ver) con "vier" (de vir/venir) y derivados en Futuro do Conjuntivo',
    wrong: 'Se vieres o Rui no café, diz-lhe que quando eu vir a Braga passo lá.',
    right: 'Se vires o Rui no café, diz-lhe que quando eu vier a Braga passo lá.',
    why: 'VER (eles viram) → vir, vires, vir, virmos, virem. VIR (eles vieram) → vier, vieres, vier, viermos, vierem.',
    tip: 'VER = vires (sin E). VIR/venir = vieres (con E).',
    moduleId: 7
  },
  {
    id: 'ext_inf_pessoal_pt',
    cat: 'Conjuntivo e Infinitivo Pessoal',
    title: 'No flexionar el Infinitivo Pessoal en frases cotidianas ("antes de sairmos", "para eles saberem")',
    wrong: 'Antes de nós sair de casa, é melhor vocês fechar as persianas.',
    right: 'Antes de nós sairmos de casa, é melhor vocês fecharem as persianas.',
    why: 'En Portugal el Infinitivo Pessoal se usa constantemente incluso en el habla diaria: "antes de irmos", "depois de chegares", "para eles verem", "sem pagarmos".',
    tip: 'No tiene verbos irregulares: infinitivo + -es (tu), -mos (nós), -em (vocês/eles).',
    moduleId: 7
  },

  // === 8. COLOCAÇÃO PRONOMINAL NO PORTUGUÊS EUROPEU ===
  {
    id: 'ext_enclise_pt_padrao',
    cat: 'Pronomes Clíticos (PT-PT)',
    title: 'Poner próclise al inicio de oración o en frases afirmativas neutras en PT-PT',
    wrong: 'Me chamo Carlos, te envio os documentos e lhe agradeço a ajuda.',
    right: 'Chamo-me Carlos, envio-te os documentos e agradeço-lhe a ajuda.',
    why: 'En Portugués Europeo, la ÊNCLISE (pronombre después del verbo con guion) es la norma tanto al hablar como al escribir cuando no hay palabra atractora delante.',
    tip: 'Sin atractor delante → ÊNCLISE siempre en PT-PT ("Chamo-me", "Dá-me", "Vi-o").',
    moduleId: 8
  },
  {
    id: 'ext_proclise_atratores_pt',
    cat: 'Pronomes Clíticos (PT-PT)',
    title: 'Olvidar la próclise cuando hay atractor (não, já, ainda, também, que, onde, quando)',
    wrong: 'Ainda não vi-o hoje porque também esqueci-me do telemóvel.',
    right: 'Ainda não o vi hoje porque também me esqueci do telemóvel.',
    why: 'Negativas (não, nunca, ninguém), adverbios (já, ainda, também, sempre, só), relativos (que, onde) y subordinativas (porque, quando, se, embora) atraen SIEMPRE el pronombre delante del verbo en PT-PT.',
    tip: 'Si ves "não, já, ainda, também, que, porque, quando" → el pronombre salta DELANTE.',
    moduleId: 8
  },
  {
    id: 'ext_clitico_lo_no_pt',
    cat: 'Pronomes Clíticos (PT-PT)',
    title: 'No aplicar "-lo/-la" tras -r/-s/-z ni "-no/-na" tras nasal',
    wrong: 'Vou comprar-o na livraria; os meus pais viram-a ontem.',
    right: 'Vou comprá-lo na livraria; os meus pais viram-na ontem.',
    why: 'Tras -r, -s, -z: desaparece la consonante y o/a→lo/la (comprá-lo, fazê-la, pô-los, fizemo-lo). Tras nasal (-m, -ão, -õe): o/a→no/na (viram-na, põem-no).',
    tip: 'R/S/Z → LO/LA. Nasal → NO/NA.',
    moduleId: 8
  },
  {
    id: 'ext_lhe_vs_o_pt',
    cat: 'Pronomes Clíticos (PT-PT)',
    title: 'Cometer leísmo español (*"convidei-lhe" en vez de "convidei-o")',
    wrong: 'Encontrei a Rita no Chiado e convidei-lhe para um café.',
    right: 'Encontrei a Rita no Chiado e convidei-a para um café.',
    why: '"Convidar, ver, ajudar, conhecer, chamar, visitar, encontrar" son transitivos directos → o/a/os/as. "Lhe" solo es complemento indirecto (a ele/ela: dizer-lhe, dar-lhe, telefonar-lhe, perguntar-lhe).',
    tip: 'OD (ver, convidar, ajudar) = o/a. OI (dizer, dar, ligar) = lhe.',
    moduleId: 8
  },
  {
    id: 'ext_connosco_consigo',
    cat: 'Pronomes Clíticos (PT-PT)',
    title: 'Escribir "conosco" (BR) o "com nós" en vez de "connosco" y "consigo" en PT-PT',
    wrong: 'Vem com mim jantar com nós! Posso falar com o senhor (com si)?',
    right: 'Vem comigo jantar connosco! Posso falar consigo um minuto?',
    why: 'En Portugués Europeo "connosco" lleva DOBLE N (y "convosco" para vosotros). Además, "consigo" se usa muchísimo para "con usted" ("Posso falar consigo?").',
    tip: 'PT-PT: comigo, contigo, consigo (con usted!), connosco (2 N), convosco.',
    moduleId: 8
  },

  // === 9. LÉXICO PORTUGUÊS EUROPEU E FALSOS AMIGOS ===
  {
    id: 'ext_lexico_transportes_tech',
    cat: 'Léxico PT-PT e Falsos Amigos',
    title: 'Desconocer el vocabulario diario de transporte y tecnología en Portugal',
    wrong: 'Apanhei o ônibus e o trem com o meu celular, mas a tela do meu notebook partiu-se.',
    right: 'Apanhei o autocarro e o comboio com o meu telemóvel, mas o ecrã do meu portátil partiu-se.',
    why: 'En Portugal y en el examen DEPLE el vocabulario estándar es: autocarro (bus), comboio (tren), elétrico (tranvía), passadeira (paso de cebra), passeio (acera), telemóvel (móvil), ecrã (pantalla), portátil (portátil), rato (ratón), ficheiro (archivo).',
    tip: 'Aprende el bloque diario PT-PT: autocarro, comboio, telemóvel, ecrã, portátil, ficheiro, casa de banho.',
    moduleId: 9
  },
  {
    id: 'ext_lexico_compras_comida',
    cat: 'Léxico PT-PT e Falsos Amigos',
    title: 'Confundir tiendas y comidas típicas de Portugal (talho, pequeno-almoço, bica, fiambre)',
    wrong: 'Tomei o desayuno com jamón cocido e depois fui à carnicería e ao banheiro.',
    right: 'Tomei o pequeno-almoço com fiambre e depois fui ao talho e à casa de banho.',
    why: 'Vocabulario cotidiano en Portugal: pequeno-almoço (desayuno), almoço (comida), lanche (merienda), jantar (cena), fiambre (jamón york), presunto (jamón curado), talho (carnicería), peixaria (pescadería), mercearia (tienda de ultramarinos), frigorífico (nevera), casa de banho (baño).',
    tip: 'En Portugal: pequeno-almoço, talho, fiambre, frigorífico, casa de banho, fatura com contribuinte (NIF).',
    moduleId: 9
  },
  {
    id: 'ext_falsos_amigos_pt',
    cat: 'Léxico PT-PT e Falsos Amigos',
    title: 'Caer en falsos amigos en Portugal (propinas, reforma, apelido, esquisito, escritório, bocado)',
    wrong: 'O meu avô está reformado (cree que renovado), paguei a propina ao empregado e o bolo estava exquisito.',
    right: 'O meu avô é reformado (jubilado), deixei gorjeta ao empregado (propinas = tasas universitarias) e o bolo estava delicioso (esquisito = raro).',
    why: 'En Portugal: reformado = jubilado; propinas = matrícula universitaria (gorjeta = propina); apelido = apellido; escritório = oficina; oficina = taller mecánico; um bocado = un rato/un poco; puxar = tirar.',
    tip: 'En Portugal "um bocado" es un rato/poco ("espera um bocado"), y "propinas" son tasas de la universidad.',
    moduleId: 9
  },
  {
    id: 'ext_heterogenericos_muito',
    cat: 'Léxico PT-PT e Falsos Amigos',
    title: 'Cambiar el género de heterogenéricos o escribir *"muy" / *"muitos cansados"',
    wrong: 'O viagem de comboio foi muy longo; a leite estava fria e ficámos muitos cansados.',
    right: 'A viagem de comboio foi muito longa; o leite estava frio e ficámos muito cansados.',
    why: 'Femeninos en PT: a viagem, a paisagem, a mensagem, a ponte, a árvore, a dor, a cor, a garagem. Masculinos en PT: o leite, o sal, o mel, o nariz, o sangue, o sorriso. "Muito" ante adjetivo es invariable.',
    tip: '-AGEM = femenino; "muito" + adjetivo = invariable (nunca "muy"!).',
    moduleId: 9
  },

  // === 10. VERBOS-CHAVE EM PORTUGAL ===
  {
    id: 'ext_ter_de_pt',
    cat: 'Verbos-Chave em Portugal',
    title: 'Usar "ter que" o "tener que" en vez del preferido "ter de" en PT-PT',
    wrong: 'Amanhã tenho que ir às Finanças e temos que renovar o passe.',
    right: 'Amanhã tenho de ir às Finanças e temos de renovar o passe.',
    why: 'En Portugués Europeo estándar (y especialmente en DEPLE), la obligación se expresa preferentemente con "ter de + infinitivo" ("tenho de trabalhar", "tivemos de sair").',
    tip: 'Obligación natural en PT-PT: TER DE + infinitivo.',
    moduleId: 10
  },
  {
    id: 'ext_ficar_haver_pt',
    cat: 'Verbos-Chave em Portugal',
    title: 'Usar "estar" para lugares fijos, *"quedar" o pluralizar "haver"',
    wrong: 'O Mosteiro dos Jerónimos está em Belém; ontem houveram muitos turistas e quedámo-nos no hotel.',
    right: 'O Mosteiro dos Jerónimos fica em Belém; ontem houve muitos turistas e ficámos no hotel.',
    why: 'Lugares permanentes → "fica" (o "é"). Quedarse / ponerse → "ficar". "Haver" existencial/tiempo → SIEMPRE 3.ª singular ("há", "houve", "havia").',
    tip: 'Fijo = FICA. Quedarse = FICAR. Existir = HÁ/HOUVE (siempre singular).',
    moduleId: 10
  },
  {
    id: 'ext_expressoes_dar_andar',
    cat: 'Verbos-Chave em Portugal',
    title: 'Traducir literalmente giros cotidianos portugueses con "dar" y "andar"',
    wrong: 'Não me vem bem hoje; vou dar um passeio a pé e ultimamente caminho cansado.',
    right: 'Não me dá jeito hoje; vou dar uma volta a pé e ultimamente ando cansado.',
    why: 'En Portugal se usan a diario: "dar jeito" (venir bien), "dar uma volta" (dar un paseo), "dar-se bem/mal com" (llevarse bien/mal), "dar os parabéns" (felicitar), "andar + adjetivo / a + inf." (llevar una temporada así: "ando cansado", "ando a estudar").',
    tip: 'Aprende el trío diario de Portugal: dar jeito, dar uma volta, andar a + inf.',
    moduleId: 10
  },

  // === 11. CONECTORES, PASSIVA E DISCURSO INDIRETO (DEPLE) ===
  {
    id: 'ext_conectores_pt',
    cat: 'Conectores, Passiva e Relato',
    title: 'Confundir "todavia" (= sin embargo) con "ainda", o usar "pero / entonces / además"',
    wrong: 'O comboio todavia não chegou, pero vamos esperar; ademais está sol.',
    right: 'O comboio ainda não chegou, mas vamos esperar; além disso, está sol.',
    why: '"Todavia" = sin embargo/contudo; "ainda" = todavía/aún; "mas" = pero; "além disso" = además; "portanto" = por lo tanto; "visto que" = puesto que.',
    tip: 'Todavía = AINDA. Sin embargo = TODAVIA / CONTUDO / NO ENTANTO.',
    moduleId: 11
  },
  {
    id: 'ext_passiva_aceite_pt',
    cat: 'Conectores, Passiva e Relato',
    title: 'Usar participios incorrectos en pasiva PT-PT ("foi aceite", "está entregue", "está pago")',
    wrong: 'A minha candidatura foi aceitada e a encomenda já foi entregada.',
    right: 'A minha candidatura foi aceite e a encomenda já foi entregue.',
    why: 'En Portugués Europeo, el participio pasivo de "aceitar" es "aceite" (invariable: "foi aceite", "foram aceites"), el de "entregar" es "entregue" y el de "pagar" es "pago/paga".',
    tip: 'Con SER/ESTAR en PT-PT: aceite, entregue, pago, aceso, eleito, impresso.',
    moduleId: 11
  },
  {
    id: 'ext_discurso_indireto_pt',
    cat: 'Conectores, Passiva e Relato',
    title: 'No adaptar tiempos ni deícticos en el Discurso Indireto',
    wrong: 'O senhorio disse ontem: "Amanhã venho aqui" → Ele disse que amanhã vem aqui.',
    right: 'Ele disse que no dia seguinte vinha / viria ali (ou lá).',
    why: 'En estilo indirecto en pasado: presente→imperfeito, perfeito→mais-que-perfeito, futuro→condicional/imperfeito, hoje→nesse dia, amanhã→no dia seguinte, ontem→no dia anterior, aqui→ali/lá.',
    tip: 'Presente→Imperfeito | Perfeito→Tinha+part. | Amanhã→No dia seguinte.',
    moduleId: 11
  },

  // === 12. CULTURA, REGISTO E EXAME DEPLE B1 ===
  {
    id: 'ext_registo_deple_formal',
    cat: 'Cultura e Exame DEPLE B1',
    title: 'Usar fórmulas inadecuadas en cartas formales o informales del examen DEPLE',
    wrong: 'Exmo. Senhor, olá tudo bem? Quero reclamar do serviço. Beijinhos!',
    right: 'Exmo. Senhor Diretor, venho por este meio apresentar uma reclamação... Com os melhores cumprimentos,',
    why: 'El DEPLE evalúa con rigor la adecuación del registro: formal ("Exmo. Senhor / Caro Senhor", "Venho por este meio", "Gostaria de solicitar", "Com os melhores cumprimentos") vs informal ("Olá, Ana!", "Tudo bem contigo?", "Um grande abraço / Beijinhos").',
    tip: 'Nunca mezcles saludos/despedidas formales con informales ni "tu" con "o senhor".',
    moduleId: 12
  },
  {
    id: 'ext_ortografia_pt_ao90',
    cat: 'Cultura e Exame DEPLE B1',
    title: 'Errores de ortografía PT-PT según el AO90 (consoantes mudas, tildes e -ção)',
    wrong: 'A actividade óptima de informacão tem uma idéia muito tranqüila.',
    right: 'A atividade ótima de informação tem uma ideia muito tranquila. (Mas: "facto" e "contacto" mantêm o "c" em PT-PT!)',
    why: 'En Portugal tras el AO90 desaparecieron las consonantes que NO se pronuncian (ótimo, ação, atividade, direção, diretor), pero se MANTIENEN las que sí se pronuncian en PT-PT (facto, contacto, aspeto/aspecto, receção sin p).',
    tip: 'En PT-PT AO90: ótimo, diretor, atividade, receção (sin c/p mudo); facto y contacto conservan la "c".',
    moduleId: 12
  },
  {
    id: 'ext_integracao_deple',
    cat: 'Cultura e Exame DEPLE B1',
    title: 'Acumular pequeños fallos de portuñol en la redacción o prueba integrada DEPLE',
    wrong: 'Quando chegue a Lisboa, vou a ficar em um hotel que está no Chiado e me gosta muito.',
    right: 'Quando chegar a Lisboa, vou ficar num hotel que fica no Chiado e de que gosto muito.',
    why: 'Combinar las 4 reglas troncales de PT-PT (Futuro do Conjuntivo, "ir + inf." sin "a", contracción "num", ubicación "fica" y "gostar de") garantiza el apto en el DEPLE B1.',
    tip: 'Antes de entregar tu redacción DEPLE, revisa: 1) -ámos, 2) contracciones, 3) próclise/ênclise, 4) conjuntivos.',
    moduleId: 12
  }
];

export const REFERENCE_SHEETS_EXT = {
  customTables: [
    {
      title: '1. Vocabulario de Supervivencia en Portugal (PT-PT ↔ ES)',
      headers: ['En Portugal (PT-PT)', 'En Español', 'Ejemplo útil en Portugal'],
      rows: [
        ['pequeno-almoço / almoço / lanche', 'desayuno / comida / merienda', 'Tomei o pequeno-almoço na pastelaria.'],
        ['autocarro / comboio / elétrico', 'autobús / tren / tranvía', 'Apanhei o comboio em Santa Apolónia.'],
        ['telemóvel / portátil / ecrã / rato', 'móvil / portátil / pantalla / ratón', 'O ecrã do meu telemóvel bloqueou.'],
        ['casa de banho / frigorífico / talho', 'baño / nevera / carnicería', 'Fui ao talho e à mercearia do bairro.'],
        ['passadeira / passeio / rotunda', 'paso de cebra / acera / rotonda', 'Atravessa sempre na passadeira.'],
        ['renda / senhorio / caução / T1', 'alquiler / casero / fianza / piso 1 hab.', 'Paguei a renda ao senhorio.'],
        ['propinas / gorjeta / contribuinte (NIF)', 'tasas univ. / propina / NIF fiscal', 'Quer fatura com número de contribuinte?'],
        ['fiambre / presunto / bica / cimbalino', 'jamón york / serrano / café solo (Lx/Porto)', 'Queria uma bica e uma torrada, se faz favor.'],
        ['reformado / bocado / fixe / giro', 'jubilado / rato-poco / genial / bonito', 'Espera só um bocado! Esse casaco é giro.']
      ]
    },
    {
      title: '2. Conjugación y Rasgos Clave del Portugués Europeo (PT-PT)',
      headers: ['Rasgo PT-PT', 'Forma correcta', 'Nota práctica para hispanohablantes'],
      rows: [
        ['Progresivo estándar', 'estou a trabalhar / estava a ler', 'Siempre "estar A + infinitivo" (no mezclar con gerundio)'],
        ['Acento 1.ª pl. pasado (-AR)', 'ontem falámos / hoje falamos', 'Con tilde aguda en pasado; sin tilde en presente'],
        ['Obligación preferida', 'tenho de ir / tivemos de sair', 'Se prefiere "ter DE" frente a "ter que"'],
        ['Participio pasivo PT-PT', 'foi aceite / está entregue / está pago', '"Aceite" es invariable en género (pl. "aceites")'],
        ['Pronombres con "com"', 'comigo, contigo, consigo, connosco', '"Connosco" con 2 N; "consigo" = con usted'],
        ['Grupo informal ("vosotros")', 'vocês vêm + vos / o vosso', 'Verbo de 3.ª pl. + pronome "vos" y posesivo "vosso"'],
        ['AO90 en Portugal', 'ótimo, diretor, ação / facto, contacto', 'Cae la c/p muda; se mantiene la "c" si se pronuncia']
      ]
    },
    {
      title: '3. Tratamiento Social y Fórmulas Oficiales para el DEPLE B1',
      headers: ['Situación', 'Tratamiento recomendado en Portugal', 'Fórmulas clave'],
      rows: [
        ['Amigos / compañeros / jóvenes', 'tu (2.ª sing.)', 'Olá! Tudo bem contigo? Responde-me quando puderes! Um abraço!'],
        ['Desconocidos / tiendas / calle', '3.ª sing. SIN decir "você" (u "o senhor/a senhora")', 'Bom dia! Desculpe, podia dizer-me...? Queria um café, se faz favor.'],
        ['Correo formal / empresa / universidad', 'Exmo.(a) Senhor(a) / Caro(a) Dr.(a)', 'Venho por este meio solicitar... Agradeço-lhe desde já. Com os melhores cumprimentos,'],
        ['Reclamación oficial', 'Exmos. Senhores,', 'Venho apresentar uma reclamação relativa a... Solicito o reembolso integral.'],
        ['Grupo de amigos', 'vocês + vos / vosso', 'Olá a todos! Escrevo-vos para vos convidar... Espero ver-vos em breve!']
      ]
    },
    {
      title: '4. Expresiones Cotidianas Auténticas de Portugal',
      groups: [
        { group: 'Cortesía y cafés', items: ['se faz favor', 'com licença', 'de nada / ora essa', 'está à vontade', 'queria uma bica / um galão', 'traz-me a conta, se faz favor'] },
        { group: 'Con el verbo DAR', items: ['dar jeito (venir bien)', 'dar uma volta (pasear)', 'dar os parabéns', 'dar-se bem com', 'dar conta de'] },
        { group: 'Valoración coloquial PT', items: ['que fixe! (¡qué guay!)', 'muito giro (muy bonito)', 'um bocado (un poco/rato)', 'sem dúvida', 'vale mesmo a pena'] },
        { group: 'Conectores DEPLE B1', items: ['além disso', 'contudo', 'todavia', 'no entanto', 'portanto', 'visto que', 'uma vez que', 'embora (+ conj.)', 'apesar de (+ inf.)'] }
      ]
    }
  ]
};
