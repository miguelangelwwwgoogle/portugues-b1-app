// B1 Extensión (Portugués Europeo — PT-PT / DEPLE)
// 16 Talleres de Desarrollo Escrito PT-PT estilo DEPLE B1 + Corrector automático PT-PT

export const WRITING_PROMPTS_EXT = [
  {
    id: 'ew01',
    moduleId: 1,
    title: 'E-mail a un amigo: Tu primer mes viviendo en Lisboa u Oporto',
    register: 'Informal (tu)',
    genre: 'E-mail pessoal DEPLE',
    minWords: 90,
    maxWords: 150,
    estMinutes: 12,
    prompt: 'Te has mudado hace un mes a Lisboa o al Porto por estudios o trabajo. Escribe a un amigo contándole cómo es tu barrio, tu rutina y qué es lo que más te ha sorprendido.',
    checklist: [
      'Saluda en "tu" y mantén el mismo tratamiento en todo el mensaje.',
      'Usa artículos antes de posesivos y contracciones PT-PT ("o meu bairro", "num T1", "pelo centro", "à noite").',
      'Menciona dos cosas que te encantan ("gosto muito de...") y un pequeño reto de adaptación.',
      'Invítale a visitarte y despídete con cercanía.'
    ],
    starters: [
      'Olá, Vasco! Tudo bem contigo?',
      'Já estou a morar no Porto há um mês e adorei a mudança!',
      'Vivo num pequeno T1 que fica perto do metro e da mercearia.',
      'De manhã vou a pé para o trabalho e tomo sempre o pequeno-almoço na pastelaria.',
      'Gosto imenso do ambiente das ruas; contudo, ainda me estou a habituar...',
      'Quando tiveres uns dias livres, vem visitar-me!',
      'Um grande abraço,'
    ],
    grammarGoal: 'Artículos con posesivos, contracciones PT-PT, "estar a + inf." y coherencia en "tu".',
    model: `Olá, Vasco! Tudo bem contigo?

Já estou a morar no Porto há quase um mês e não podia estar mais contente com a mudança! Arrendei um pequeno T1 muito luminoso perto da Casa da Música, a cinco minutos a pé da estação de metro e de uma padaria maravilhosa onde tomo o pequeno-almoço todas as manhãs.

Gosto imenso do ambiente tranquilo do meu bairro e de passear pela Ribeira ao fim de semana. O único desafio tem sido habituar-me às subidas íngremes e à chuva inesperada; contudo, já comprei um bom impermeável e sinto-me cada vez mais em casa.

Quando tiveres uns dias de férias, tens de vir visitar-me! Tenho um sofá-cama ótimo para ti e prometo levar-te a provar os melhores petiscos da cidade.

Um grande abraço,
Lucas`,
    modelNotes: 'Auténtico PT-PT: "estou a morar", "há quase um mês", "arrendei um T1", "pequeno-almoço", "do meu bairro", "pela Ribeira", "tens de vir" y coherencia total en "tu".'
  },
  {
    id: 'ew02',
    moduleId: 2,
    title: 'Relato de una escapada de fin de semana por Portugal',
    register: 'Informal / Narrativo',
    genre: 'Relato pessoal',
    minWords: 95,
    maxWords: 155,
    estMinutes: 13,
    prompt: 'Cuenta en tu blog o en un correo a un amigo una escapada reciente que hiciste con amigos o familia a una región de Portugal (Sintra, Évora, Aveiro, Algarve, Douro...).',
    checklist: [
      'Usa correctamente el acento PT-PT en 1.ª persona plural del pasado ("visitámos", "almoçámos", "gostámos").',
      'Combina Pretérito Perfeito Simples, Imperfeito (contexto) y al menos un Mais-que-perfeito ("já tínhamos reservado").',
      'Describe una comida típica y una pequeña anécdota del viaje.',
      'Recomienda el destino con entusiasmo.'
    ],
    starters: [
      'No último fim de semana prolongado, eu e dois amigos fomos a...',
      'Apanhámos o comboio cedo porque já tínhamos comprado os bilhetes online.',
      'Enquanto passeávamos pelo centro histórico, começou a chover,',
      'Almoçámos numa tasca tradicional onde provámos...',
      'Embora o tempo estivesse fresco, aproveitámos cada momento!',
      'Sem dúvida, voltaremos lá no próximo verão.'
    ],
    grammarGoal: 'Acento PT-PT en "-ámos", contraste Perfeito/Imperfeito y Mais-que-perfeito.',
    model: `No último fim de semana prolongado, eu e dois amigos decidimos fugir da rotina e fomos passar dois dias a Aveiro. Apanhámos o comboio em Santa Apolónia logo de manhã, pois já tínhamos reservado os bilhetes com antecedência no site da CP.

Assim que chegámos, deixámos as mochilas na pousada e passeámos a pé junto aos canais enquanto o sol brilhava. Almoçámos numa tasca pequena perto do mercado do peixe e provámos os famosos ovos moles na pastelaria mais antiga da cidade. À tarde, alugámos bicicletas gratuitas da câmara e pedalámos até às casas coloridas da Costa Nova.

Embora no domingo de manhã estivesse um bocado de nevoeiro, gostámos imenso da viagem e regressámos a Lisboa com as energias renovadas. Recomendo vivamente esta escapadinha a quem quiser conhecer o centro de Portugal!`,
    modelNotes: 'Destaca la coherencia de "-ámos" ("Apanhámos", "chegámos", "deixámos", "passeámos", "Almoçámos", "provámos", "alugámos", "gostámos", "regressámos") y el léxico 100% portugués.'
  },
  {
    id: 'ew03',
    moduleId: 3,
    title: 'Pedido formal de información a una pousada o hotel rural en Portugal',
    register: 'Formal',
    genre: 'E-mail de consulta DEPLE',
    minWords: 90,
    maxWords: 145,
    estMinutes: 12,
    prompt: 'Quieres reservar cuatro noches en un hotel rural en el Alentejo o en el Douro. Escribe un correo formal preguntando disponibilidad, tarifas, si aceptan mascotas y cómo llegar en transporte público.',
    checklist: [
      'Abre con saludo formal ("Exmos. Senhores," / "Caros Senhores,").',
      'Usa fórmulas de cortesía PT-PT ("Gostaria de saber...", "Poderia informar-me...").',
      'Formula al menos 3 preguntas claras (disponibilidad, pequeño-almoço, acceso en comboio/autocarro).',
      'Cierra con "Com os melhores cumprimentos,".'
    ],
    starters: [
      'Exmos. Senhores,',
      'Gostaria de saber se têm disponibilidade para um quarto duplo entre os dias...',
      'Poderia informar-me sobre o valor por noite e se o pequeno-almoço está incluído?',
      'Além disso, gostaria de confirmar se aceitam animais de estimação.',
      'Uma vez que vamos viajar de comboio, qual é a forma mais prática de chegar desde a estação?',
      'Agradeço desde já a vossa atenção.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Cortesía formal PT-PT ("Gostaria de", "Poderia"), preguntas indirectas con "se" y vocabulario turístico.',
    model: `Exmos. Senhores,

Escrevo-lhes porque gostaria de saber se dispõem de um quarto duplo disponível entre os dias 10 e 14 de maio. O vosso turismo rural foi-me recomendado por amigos e chamou-me muito a atenção pela tranquilidade da região.

Poderia, por favor, indicar-me o preço total da estadia e confirmar se o pequeno-almoço tradicional está incluído na tarifa? Além disso, gostaria de saber se é possível jantar na quinta durante a semana e se aceitam um cão pequeno e habituado a viajar.

Por fim, uma vez que não levamos carro e vamos viajar de comboio até Évora, agradecer-lhes-ia que me informassem sobre a existência de autocarros ou serviço de transporte desde a estação.

Agradeço desde já a disponibilidade e fico a aguardar uma resposta breve.

Com os melhores cumprimentos,
Carla Mendes`,
    modelNotes: 'Registro formal PT-PT impecable ("Escrevo-lhes", "dispõem de", "pequeno-almoço", "quinta", "comboio", "autocarros", "Com os melhores cumprimentos").'
  },
  {
    id: 'ew04',
    moduleId: 4,
    title: 'Invitación a un grupo de amigos (uso de "vocês" + "vos / vosso")',
    register: 'Informal plural (vocês/vos)',
    genre: 'Convite por e-mail',
    minWords: 90,
    maxWords: 145,
    estMinutes: 12,
    prompt: 'Vas a celebrar tu cumpleaños o la inauguración de tu casa nueva en Portugal el próximo sábado. Escribe un correo a un grupo de amigos invitándolos y dándoles indicaciones para llegar.',
    checklist: [
      'Dirígete al grupo manteniendo coherencia PT-PT: verbos en "vocês" + pronombres/posesivos "vos / convosco / vosso".',
      'Indica día, hora, dirección y cómo llegar en metro o autocarro.',
      'Da instrucciones claras usando el imperativo plural ("tragam", "toquem", "não se atrasem").',
      'Pide confirmación antes del jueves.'
    ],
    starters: [
      'Olá a todos! Espero que estejam ótimos!',
      'Escrevo-vos para vos convidar para o meu jantar de aniversário no próximo sábado.',
      'A festa começa às 20h00 na minha casa nova, perto da estação de...',
      'Para chegarem facilmente, apanhem o metro até... e sigam a pé pela...',
      'Não precisam de trazer nada especial — tragam apenas boa disposição!',
      'Digam-me até quinta-feira se podem vir para eu organizar as compras.',
      'Um abraço grande para todos!'
    ],
    grammarGoal: 'Coherencia PT-PT en plural cercano ("vocês" + "vos / o vosso") e imperativo plural.',
    model: `Olá a todos! Espero que estejam ótimos!

Escrevo-vos porque no próximo sábado faço anos e gostava imenso de celebrar convosco na minha casa nova, em Campo de Ourique. O jantar começa às 20h00 e vou preparar bacalhau com natas, salada fresca e algumas opções vegetarianas.

Para chegarem facilmente de transportes públicos, apanhem o metro até ao Rato e depois sigam dez minutos a pé pela Rua Ferreira Borges. Quando chegarem ao número 48, toquem no 3.º esquerdo. Não precisam de trazer comida nem bebidas; tragam apenas boa disposição e a vossa música preferida!

Confirmem-me até quinta-feira à noite se conseguem vir, para eu saber exatamente quantas pessoas somos. Mal posso esperar por vos ver a todos!

Beijinhos e um grande abraço,
Inês`,
    modelNotes: 'Dominio 100% europeo del plural ("Escrevo-vos", "convosco", "Para chegarem", "apanhem", "sigam", "toquem", "tragam", "a vossa música", "Confirmem-me", "vos ver").'
  },
  {
    id: 'ew05',
    moduleId: 5,
    title: 'Consejos a un compañero que empieza a estudiar en Portugal',
    register: 'Informal (tu)',
    genre: 'Carta de aconselhamento',
    minWords: 100,
    maxWords: 155,
    estMinutes: 13,
    prompt: 'Un compañero español viene de intercambio el próximo semestre a una universidad portuguesa y está nervioso por los trámites y el idioma. Escríbele tranquilizándolo y dándole consejos prácticos.',
    checklist: [
      'Anímalo usando Presente do Conjuntivo ("Espero que gostes", "É normal que te sintas...", "Não acho que seja difícil").',
      'Explícale 2 trámites útiles en Portugal (NIF, passe de transportes, centro de saúde).',
      'Dale 2 consejos para mejorar su portugués europeo en el día a día.',
      'Ofrécele tu ayuda cuando llegue.'
    ],
    starters: [
      'Olá, Pedro! Que ótima notícia saber que vens estudar para Portugal!',
      'É completamente normal que estejas um bocado nervoso no início,',
      'Embora nas primeiras semanas o sotaque pareça rápido,',
      'Recomendo-te que trates logo do NIF e do passe dos transportes.',
      'Além disso, convém que ouças rádio portuguesa e fales sem medo de errar.',
      'Caso precises de ajuda quando chegares, conta comigo!'
    ],
    grammarGoal: 'Presente do Conjuntivo tras "embora", "recomendo que", "convém que", "caso" y léxico universitario PT-PT.',
    model: `Olá, Pedro! Que fixe saber que vens fazer Erasmus em Coimbra no próximo semestre!

É perfeitamente normal que estejas um bocado nervoso antes da partida, mas não acho que tenhas grandes dificuldades de adaptação. Embora nas primeiras semanas o ritmo do português europeu pareça rápido, vais ver que em pouco tempo começas a perceber tudo sem esforço.

Recomendo-te que, logo nos primeiros dias, marques atendimento nas Finanças para obteres o NIF e compres o passe mensal dos autocarros. Além disso, convém que procures um quarto partilhado com estudantes portugueses para que pratiques a língua todos os dias fora das aulas. Também é ótimo ouvires a Antena 1 enquanto cozinhas ou caminhas pela cidade.

Caso tenhas alguma dúvida sobre a faculdade ou o alojamento, escreve-me! Espero que corra tudo às mil maravilhas!

Um abraço,
Daniel`,
    modelNotes: 'Auténtico tono europeo ("Que fixe", "um bocado", "Finanças", "NIF", "autocarros", "Antena 1") con excelente uso de Conjuntivo ("estejas", "tenhas", "pareça", "marques", "procures", "pratiques", "ouças", "corra").'
  },
  {
    id: 'ew06',
    moduleId: 6,
    title: 'Si ganaras un año sabático en Portugal...',
    register: 'Neutro / Reflexivo',
    genre: 'Redação hipotética DEPLE',
    minWords: 100,
    maxWords: 160,
    estMinutes: 14,
    prompt: 'Imagina que dispones de un año sabático con todos los gastos cubiertos para recorrer Portugal y dedicar tiempo a un proyecto personal. Explica qué harías y qué lugares elegirías.',
    checklist: [
      'Explica qué proyecto personal elegirías (escribir, fotografía, gastronomía, surf, voluntariado...).',
      'Usa al menos 3 formas de Imperfeito do Conjuntivo en -sse ("Se eu tivesse...", "Se pudesse...", "Embora fosse...").',
      'Menciona al menos dos regiones concretas de Portugal (Minho, Douro, Alentejo, Açores, Madeira...).',
      'Concluye valorando qué te aportaría esa experiencia.'
    ],
    starters: [
      'Se eu tivesse a sorte de tirar um ano sabático em Portugal,',
      'Se pudesse organizar o meu tempo livremente, dividiria o ano em duas fases.',
      'Nos meses de primavera, gostaria de ficar no Alentejo ou nos Açores para...',
      'Aproveitaria também para fazer um curso de fotografia / culinária portuguesa.',
      'Embora às vezes sentisse saudades da minha rotina habitual,',
      'Quem me dera que esta hipótese se tornasse realidade um dia!'
    ],
    grammarGoal: 'Imperfeito do Conjuntivo (-sse) combinado con Condicional / Imperfeito y riqueza descriptiva.',
    model: `Se eu tivesse a oportunidade de fazer um ano sabático em Portugal, aproveitaria para unir duas das minhas maiores paixões: a fotografia e a cultura tradicional.

Se pudesse planear o percurso sem pressas, passaria o outono e o inverno no norte do país, entre o Porto e o vale do Douro. Alugaria uma pequena casa numa aldeia tranquila para fotografar as vindimas, conversar com artesãos locais e melhorar ainda mais o meu português. Na primavera, mudaria de cenário e viajaria para os Açores durante três meses para caminhar pelos trilhos vulcânicos e participar num projeto de voluntariado ambiental.

Embora por vezes sentisse saudades dos meus amigos e da minha família, acredito que este ano fora da rotina me daria uma perspetiva totalmente nova sobre a vida. Quem me dera que um dia este sonho pudesse tornar-se realidade!`,
    modelNotes: 'Usa con naturalidad -sse ("tivesse", "pudesse", "sentisse", "pudesse") + Condicional ("aproveitaria", "passaria", "alugaria", "viajaria") y vocabulario portugués genuíno ("vindimas", "trilhos").'
  },
  {
    id: 'ew07',
    moduleId: 7,
    title: 'Carta de reclamación por una factura incorrecta de telecomunicaciones',
    register: 'Formal',
    genre: 'Reclamação formal DEPLE',
    minWords: 100,
    maxWords: 160,
    estMinutes: 14,
    prompt: 'Tu compañía de internet y telemóvel en Portugal te ha cobrado 35 euros de más en la factura de este mes por un servicio que nunca contrataste. Redacta una reclamación formal.',
    checklist: [
      'Indica tu número de cliente y el importe cobrado por error.',
      'Explica cuándo detectaste el fallo y que ya contactaste por teléfono sin éxito.',
      'Usa al menos una estructura de Futuro do Conjuntivo o Infinitivo Pessoal ("Caso não resolvam...", "Se não receber resposta...", "antes de recorrer ao Livro de Reclamações").',
      'Pide la devolución del importe y la corrección de la factura.'
    ],
    starters: [
      'Exmos. Senhores,',
      'Na qualidade de cliente n.º..., venho apresentar uma reclamação relativa à fatura deste mês.',
      'Ao consultar o extrato bancário, reparei que foi cobrado um valor adicional de 35 euros...',
      'Nunca subscrevi esse pacote extra; contudo, quando liguei para a linha de apoio...',
      'Solicito a anulação imediata dessa cobrança e o reembolso da diferença.',
      'Se não obtiver uma solução num prazo de dez dias úteis, terei de registar queixa no Livro de Reclamações eletrónico.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Registro formal PT-PT, Infinitivo Pessoal ("Ao consultar"), Futuro do Conjuntivo ("Se não obtiver") y "ter de".',
    model: `Exmos. Senhores,

Na qualidade de cliente com o contrato n.º 584920, venho por este meio apresentar uma reclamação relativa à fatura emitida no passado dia 5 de outubro. Ao verificar o detalhe mensal, reparei que me foram cobrados 35 euros adicionais referentes a um pacote de canais desportivos que nunca subscrevi.

Na segunda-feira passada, telefonei para o vosso serviço de apoio ao cliente para esclarecer o erro e o operador garantiu-me que o problema seria resolvido em quarenta e oito horas. Contudo, já passou uma semana e o montante continua por devolver na minha conta bancária.

Por conseguinte, solicito a correção imediata da fatura, o cancelamento de qualquer serviço não autorizado e o reembolso integral dos 35 euros cobrados indevidamente. Se não receber uma resposta satisfatória até ao final da próxima semana, verei-me obrigado a apresentar queixa no Livro de Reclamações eletrónico.

Com os melhores cumprimentos,
João Oliveira`,
    modelNotes: 'Modelo DEPLE impecable: "Ao verificar", "reparei que", "serviço de apoio ao cliente", "continua por devolver", "Se não receber", "Livro de Reclamações eletrónico".'
  },
  {
    id: 'ew08',
    moduleId: 8,
    title: 'Respuesta a un anuncio de intercambio lingüístico (PT ↔ ES) en Lisboa',
    register: 'Semiformal / Cercano',
    genre: 'Resposta a anúncio',
    minWords: 90,
    maxWords: 145,
    estMinutes: 12,
    prompt: 'Viste un anuncio en una biblioteca de Lisboa de una chica portuguesa llamada Sofia que busca alguien para practicar español a cambio de portugués europeo. Escríbele presentándote.',
    checklist: [
      'Di dónde viste el anuncio y preséntate (edad, ocupación, intereses, nivel de portugués).',
      'Usa correctamente la colocación pronominal PT-PT ("Chamo-me...", "Interesso-me por...", "Não me importo de...", "Já te/lhe...").',
      'Propón un horario, un lugar de encuentro (café/biblioteca) y cómo organizar las sesiones (30 min PT / 30 min ES).',
      'Despídete dejando tu contacto.'
    ],
    starters: [
      'Olá, Sofia!',
      'Vi o teu anúncio no quadro da biblioteca municipal e fiquei logo interessado!',
      'Chamo-me..., sou espanhol e vivo em Lisboa há...',
      'Estou a preparar o exame DEPLE (B1) e gostava muito de praticar a oralidade.',
      'Por minha parte, terei todo o gosto em ajudar-te a melhorar o teu espanhol.',
      'Dá-te jeito encontrarmo-nos uma vez por semana num café perto do metro?',
      'Aguardo a tua resposta! Um abraço,'
    ],
    grammarGoal: 'Colocación pronominal PT-PT natural ("Chamo-me", "ajudar-te", "encontrarmo-nos", "Dá-te jeito") y coherencia de tratamiento.',
    model: `Olá, Sofia! Tudo bem?

Vi hoje o teu anúncio na biblioteca de Alcântara sobre o intercâmbio de português e espanhol e fiquei logo muito interessado! Chamo-me Marcos, tenho 29 anos, sou de Valência e mudei-me para Lisboa há quatro meses por motivos profissionais.

Atualmente ando a preparar o exame B1 de português europeu (DEPLE) e, embora já leia bastante bem, sinto que preciso de praticar muito mais a conversação espontânea. Em troca, terei todo o gosto em ajudar-te com o teu espanhol — podemos falar sobre cultura, viagens, cinema ou temas profissionais, conforme preferires.

Costumo ficar livre às terças e quintas-feiras depois das 18h30. Dá-te jeito encontrarmo-nos uma hora por semana numa cafetaria calma, dividindo metade do tempo em cada língua? Deixo-te aqui o meu número de telemóvel para combinarmos.

Um abraço,
Marcos`,
    modelNotes: 'Fluye como un nativo joven en Lisboa: "Chamo-me", "ando a preparar", "preciso de praticar", "ajudar-te", "conforme preferires", "Dá-te jeito encontrarmo-nos", "telemóvel".'
  },
  {
    id: 'ew09',
    moduleId: 9,
    title: 'Artículo de opinión: Vivir en una gran ciudad o en una vila do interior',
    register: 'Neutro / Argumentativo',
    genre: 'Texto de opinião DEPLE',
    minWords: 115,
    maxWords: 175,
    estMinutes: 15,
    prompt: 'Cada vez más personas en Portugal debaten si compensa vivir en grandes ciudades como Lisboa y Oporto o mudarse a pequeñas villas del interior. Escribe un texto dando tu opinión.',
    checklist: [
      'Introduce el contraste actual (precios de las "rendas" vs oportunidades laborales).',
      'Expón ventajas de la gran ciudad (transportes, oferta cultural, empleo) y del interior (calidad de vida, naturaleza, vivienda asequible).',
      'Usa correctamente el léxico PT-PT ("rendas", "autocarros", "paisagem", "trânsito") y evita falsos amigos.',
      'Concluye expresando claramente tu preferencia personal.'
    ],
    starters: [
      'Nos últimos anos, o aumento das rendas em Lisboa e no Porto levou muitas pessoas a...',
      'Por um lado, as grandes cidades oferecem mais oportunidades profissionais e uma oferta cultural...',
      'Por outro lado, viver numa vila do interior proporciona mais silêncio, ar puro e...',
      'Além disso, com a expansão do teletrabalho, tornou-se mais fácil...',
      'Na minha opinião, a escolha ideal depende da fase da vida, mas...',
      'Em conclusão, acredito que investir em melhores comboios para o interior...'
    ],
    grammarGoal: 'Léxico PT-PT preciso, heterogenéricos correctos ("a paisagem", "a viagem") y conectores B1.',
    model: `Nos últimos anos, o forte aumento das rendas em Lisboa e no Porto levou muitas famílias e jovens profissionais a ponderar mudar-se para pequenas vilas do interior de Portugal.

Por um lado, viver numa grande cidade continua a oferecer vantagens difíceis de igualar: há mais ofertas de emprego qualificado, universidades, hospitais especializados e uma agenda cultural constante com teatros, exposições e concertos. Além disso, a rede de metro e autocarros dispensa muitas vezes o uso do automóvel.

Por outro lado, o custo de vida elevado, o ruído e o trânsito diário desgastam a saúde mental. Numa vila do interior, as casas são mais amplas e acessíveis, a paisagem convida ao descanso e existe um forte sentido de comunidade entre vizinhos.

Na minha opinião, graças ao teletrabalho híbrido, uma cidade média bem ligada por comboio — como Coimbra, Aveiro ou Évora — representa hoje o equilíbrio perfeito entre qualidade de vida e oportunidades.`,
    modelNotes: 'Excelente texto argumentativo DEPLE: estructura en 4 párrafos claros, vocabulario 100% PT-PT ("rendas", "autocarros", "comboio", "a paisagem") y conectores variados.'
  },
  {
    id: 'ew10',
    moduleId: 10,
    title: 'Correo a tu casero (senhorio) comunicando una avería en el piso',
    register: 'Semiformal (3.ª sing. / O Senhor)',
    genre: 'E-mail prático PT-PT',
    minWords: 90,
    maxWords: 145,
    estMinutes: 12,
    prompt: 'Vives de alquiler en un apartamento en Portugal y se ha estropeado el calentador de agua (esquentador) y hay una fuga en el baño. Escribe a tu casero explicando el problema y proponiendo horarios para el técnico.',
    checklist: [
      'Trata al propietario de forma educada en 3.ª persona PT-PT ("Caro Senhor António,", SIN decir "você" directo).',
      'Describe claramente las dos averías usando vocabulario de casa PT-PT ("casa de banho", "esquentador", "torneira").',
      'Explica cuándo puedes recibir al técnico ("tenho de trabalhar...", "dá-me jeito...").',
      'Agradece la rapidez y despídete con cortesía.'
    ],
    starters: [
      'Caro Senhor António, espero que se encontre bem.',
      'Escrevo-lhe para lhe comunicar um pequeno problema que surgiu hoje na casa de banho.',
      'Desde ontem à noite o esquentador deixou de aquecer a água e há uma fuga...',
      'Uma vez que tenho de sair de manhã para trabalhar, dá-me mais jeito receber o técnico...',
      'Poderia confirmar-me quando seria possível enviar um canalizador?',
      'Agradeço-lhe desde já a rápida atenção.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Tratamiento cortés PT-PT (sin "você"), "ter de", "dar jeito" y vocabulario doméstico portugués.',
    model: `Caro Senhor António, espero que se encontre bem.

Escrevo-lhe para lhe comunicar duas pequenas avarias que surgiram hoje de manhã no apartamento. Em primeiro lugar, o esquentador da cozinha deixou de acender, pelo que estamos sem água quente desde ontem à noite. Em segundo lugar, reparei numa pequena fuga de água debaixo do lavatório da casa de banho.

Fechei a torneira de segurança para evitar qualquer estrago no chão. Poderia, por favor, contactar um técnico para verificar ambos os problemas assim que possível? Durante a semana tenho de trabalhar fora de manhã, mas dá-me imenso jeito receber o canalizador a partir das 16h30, ou a qualquer hora na sexta-feira.

Agradeço-lhe desde já a atenção e fico a aguardar a sua confirmação.

Com os melhores cumprimentos,
Marta Ribeiro`,
    modelNotes: 'Muy práctico y natural en Portugal: evita "você", usa "esquentador", "casa de banho", "canalizador" (fontanero), "tenho de" y "dá-me imenso jeito".'
  },
  {
    id: 'ew11',
    moduleId: 11,
    title: 'Reseña de una película, libro o concierto portugués',
    register: 'Neutro / Cultural',
    genre: 'Resenha cultural',
    minWords: 105,
    maxWords: 165,
    estMinutes: 14,
    prompt: 'Asististe recientemente a un concierto (de fado o música portuguesa) o viste una película / leíste un libro de un autor portugués. Escribe una reseña para una revista de estudiantes de portugués.',
    checklist: [
      'Presenta el evento o la obra (título, lugar, autor/artista).',
      'Describe qué te impresionó más y menciona algún aspecto mejorable con conectores ("contudo", "além disso", "todavia").',
      'Incluye al menos una estructura pasiva o discurso indirecto ("foi realizado por...", "o artista disse que...").',
      'Recomiéndalo indicando a quién le gustará.'
    ],
    starters: [
      'No passado sábado assisti a um concerto inesquecível em...',
      'O espetáculo foi organizado no âmbito do festival...',
      'O que mais me marcou foi a autenticidade da voz e...',
      'Além disso, entre as canções, a cantora explicou que...',
      'Contudo, o único aspeto menos positivo foi...',
      'Em suma, recomendo vivamente este espetáculo a quem gosta de...'
    ],
    grammarGoal: 'Conectores B1, voz pasiva y relato breve en estilo indirecto.',
    model: `No passado sábado assisti a um concerto memorável de fado contemporâneo no Teatro Tivoli, em Lisboa. O espetáculo, que reuniu guitarra portuguesa, viola e contrabaixo, foi apresentado com casa completamente cheia e um público muito diverso, entre lisboetas e visitantes estrangeiros.

O que mais me impressionou foi a forma como a fadista conseguiu equilibrar clássicos de Amália Rodrigues com poemas de autores contemporâneos. Além disso, entre as canções, ela explicou ao público que o fado não fala apenas de tristeza, mas também de humor, ironia e da vida quotidiana nos bairros da cidade.

Todavia, o único senão da noite foi o atraso de vinte minutos no início do concerto devido às filas à entrada do teatro. Ainda assim, a qualidade musical compensou largamente a espera. Em suma, recomendo vivamente este espetáculo a todos os que desejam descobrir a música portuguesa atual.`,
    modelNotes: 'Riqueza cultural y gramatical B1: "assisti a", "foi apresentado", "Além disso", discurso indirecto ("explicou... que não fala apenas..."), "Todavia", "Em suma".'
  },
  {
    id: 'ew12',
    moduleId: 12,
    title: 'Carta de candidatura a un trabajo o beca en Portugal',
    register: 'Formal DEPLE',
    genre: 'Carta de motivação',
    minWords: 110,
    maxWords: 170,
    estMinutes: 15,
    prompt: 'Una empresa turística o cultural en Lisboa u Oporto busca a una persona hispanohablante con nivel B1 de portugués para atención al público y redes sociales. Redacta tu carta de candidatura.',
    checklist: [
      'Indica a qué puesto te presentas y cómo supiste de la oferta.',
      'Destaca tu formación, experiencia previa y tu dominio de idiomas (español + portugués B1).',
      'Cuida la ortografía PT-PT (AO90: "contacto", "ótimo", "atividade") y pronombres clíticos ("Envio-lhe", "Considero-me").',
      'Solicita una entrevista con despedida formal portuguesa.'
    ],
    starters: [
      'Exma. Senhora Diretora de Recursos Humanos,',
      'Venho por este meio apresentar a minha candidatura à vaga de...',
      'Envio-lhe em anexo o meu currículo atualizado.',
      'Nos últimos dois anos, tenho trabalhado em contacto direto com o público...',
      'Além do espanhol como língua materna, possuo nível B1 de português europeu.',
      'Fico inteiramente ao dispor para uma entrevista presencial ou por videochamada.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Registro formal DEPLE, ortografía PT-PT AO90 y clíticos normativos.',
    model: `Exma. Senhora Diretora de Recursos Humanos,

Venho por este meio apresentar a minha candidatura à vaga de Assistente de Comunicação e Acolhimento ao Público no Museu Marítimo, anunciada no vosso portal na passada semana. Envio-lhe em anexo o meu currículo atualizado para apreciação.

Licenciei-me em Turismo Cultural há dois anos e, desde então, tenho trabalhado no atendimento a visitantes internacionais e na gestão de redes sociais de uma associação cultural. Além do espanhol como língua materna e de um domínio fluente de inglês, possuo certificação DEPLE (B1) de português europeu, língua que utilizo diariamente no meu contacto com colegas e clientes.

Considero-me uma pessoa dinâmica, organizada e apaixonada pelo património lusófono. Acredito que o meu perfil pode contribuir positivamente para a vossa equipa. Agradeço-lhe desde já a atenção dispensada e fico ao dispor para uma entrevista.

Com os melhores cumprimentos,
Sofia Navarro`,
    modelNotes: 'Ortografía PT-PT impecable ("contacto", "Envio-lhe", "Considero-me", "Agradeço-lhe", "fico ao dispor", "Com os melhores cumprimentos").'
  },
  {
    id: 'ew13',
    moduleId: 3,
    title: 'Mensaje para cancelar un plan con un amigo y proponer otra fecha',
    register: 'Informal (tu)',
    genre: 'Mensagem / E-mail informal',
    minWords: 85,
    maxWords: 135,
    estMinutes: 10,
    prompt: 'Habías quedado mañana con un amigo portugués para cenar, pero te ha surgido un imprevisto (un resfriado o trabajo urgente). Escríbele disculpándote y proponiendo dos alternativas.',
    checklist: [
      'Pide disculpas de forma natural en "tu".',
      'Explica el motivo usando vocabulario PT-PT ("constipado", "estou a trabalhar até tarde", "tenho de").',
      'Propón dos fechas nuevas preguntando si le viene bien ("dá-te jeito...?").',
      'Despídete cariñosamente.'
    ],
    starters: [
      'Olá, Diogo! Peço-te imensa desculpa por te avisar tão em cima da hora,',
      'Infelizmente acordei hoje muito constipado e com um bocado de febre...',
      'Como não quero contagiar-te, acho que é melhor adiarmos o nosso jantar.',
      'Dá-te jeito combinarmos para a próxima quarta-feira ou para sábado ao almoço?',
      'Assim que me sentir melhor, digo-te alguma coisa!',
      'Mais uma vez desculpa! Um abraço,'
    ],
    grammarGoal: 'Idiomatismos PT-PT ("constipado", "um bocado", "dá-te jeito", "adiarmos") y coherencia en "tu".',
    model: `Olá, Diogo! Tudo bem?

Peço-te imensa desculpa por te avisar tão em cima da hora, mas infelizmente não vou conseguir ir ao nosso jantar amanhã à noite. Acordei hoje muito constipado, com dores de garganta e um bocado de febre, e o médico recomendou-me que ficasse em casa a descansar durante dois dias.

Estava mesmo entusiasmado por pôr a conversa em dia contigo; por isso, gostava muito de remarcar assim que recuperar. Dá-te jeito encontrarmo-nos na próxima quarta-feira à noite ou no domingo ao almoço, junto ao rio? Escolhe o dia que preferires e desta vez pago eu o café!

Mais uma vez, desculpa pelo contratempo. Um grande abraço,
Tomás`,
    modelNotes: 'Muy natural y auténtico: "em cima da hora", "constipado", "um bocado", "pôr a conversa em dia", "Dá-te jeito encontrarmo-nos", "o dia que preferires".'
  },
  {
    id: 'ew14',
    moduleId: 10,
    title: 'Artículo para un blog: Cómo aprovechar el transporte público en Portugal',
    register: 'Neutro / Divulgativo',
    genre: 'Artigo prático de blog',
    minWords: 105,
    maxWords: 165,
    estMinutes: 13,
    prompt: 'Escribe un artículo breve para viajeros hispanohablantes explicando consejos prácticos para moverse en metro, autocarro, elétrico y comboio por Portugal sin gastar de más.',
    checklist: [
      'Pon un título claro y una introducción útil.',
      'Usa vocabulario PT-PT de transportes ("comboio", "autocarro", "elétrico", "bilheteira", "passe", "paragem").',
      'Incluye al menos 3 consejos concretos (comprar con antelación en CP, tarjetas recargables Navegante/Andante, validar el billete).',
      'Usa conectores de ordenación ("Em primeiro lugar", "Além disso", "Por fim").'
    ],
    starters: [
      'Viajar por Portugal de transportes públicos é cómodo, económico e sustentável.',
      'Em primeiro lugar, se planeia viajar de comboio entre Lisboa e o Porto,',
      'Além disso, dentro das cidades vale a pena comprar um cartão recarregável...',
      'Lembre-se sempre de validar o título de transporte ao entrar no autocarro ou no metro.',
      'Por fim, embora o famoso elétrico 28 seja muito pitoresco, convém apanhá-lo cedo.',
      'Com estas dicas simples, vai poupar tempo e dinheiro!'
    ],
    grammarGoal: 'Vocabulario de transportes PT-PT, ordenadores del discurso y coherencia de tratamiento.',
    model: `Dicas práticas para viajar de transportes públicos em Portugal

Explorar Portugal sem carro é mais fácil e económico do que muitos viajantes imaginam, desde que conheça alguns truques locais antes de embarcar.

Em primeiro lugar, se vai viajar entre grandes cidades como Lisboa, Coimbra, Porto ou Faro, compre os bilhetes de comboio no site da CP com pelo menos cinco dias de antecedência: os descontos no Alfa Pendular e no Intercidades podem chegar a 40%. Em segundo lugar, ao chegar a Lisboa ou ao Porto, adquira logo um cartão recarregável (Navegante ou Andante) na bilheteira ou numa máquina automática, pois sai muito mais barato do que pagar viagens avulsas ao motorista do autocarro.

Por fim, nunca se esqueça de validar o cartão antes de entrar no metro ou ao subir para o elétrico. E se quiser experimentar o famoso elétrico 28 em Lisboa sem filas intermináveis, acorde cedo e apanhe-o antes das nove da manhã!`,
    modelNotes: 'Vocabulario 100% real de Portugal ("CP", "Alfa Pendular", "Intercidades", "Navegante", "Andante", "bilheteira", "autocarro", "elétrico") y consejos sumamente prácticos.'
  },
  {
    id: 'ew15',
    moduleId: 11,
    title: 'Carta formal a una biblioteca o ayuntamiento proponiendo actividades culturales',
    register: 'Formal DEPLE',
    genre: 'Carta de proposta',
    minWords: 110,
    maxWords: 170,
    estMinutes: 14,
    prompt: 'Eres socio de una biblioteca municipal en Portugal y quieres proponer dos nuevas actividades gratuitas (ej. un club de conversación para extranjeros y sesiones de cine portugués con subtítulos). Redacta la carta.',
    checklist: [
      'Dirígete formalmente a la dirección de la biblioteca.',
      'Presenta las dos propuestas explicando por qué beneficiarían a la comunidad.',
      'Usa Conjuntivo y conectores B1 ("Sugiro que se organizem...", "visto que", "além disso", "para que... possam").',
      'Ofrécete como voluntario y despídete formalmente.'
    ],
    starters: [
      'Exma. Senhora Diretora da Biblioteca Municipal,',
      'Enquanto leitor habitual desta biblioteca, venho apresentar duas sugestões culturais.',
      'Em primeiro lugar, sugiro que seja criado um clube semanal de conversação em português...',
      'Além disso, seria muito enriquecedor organizar sessões mensais de cinema português com legendas.',
      'Visto que o bairro acolhe cada vez mais moradores estrangeiros,',
      'Coloco-me inteiramente ao dispor para colaborar como voluntário nesta iniciativa.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Voz pasiva con Conjuntivo ("seja criado"), conectores causales/aditivos y registro formal portugués.',
    model: `Exma. Senhora Diretora da Biblioteca Municipal,

Enquanto utilizador frequente desta biblioteca há mais de um ano, venho por este meio felicitar a equipa pelo excelente trabalho desenvolvido e apresentar duas sugestões de atividades culturais gratuitas para o próximo semestre.

Em primeiro lugar, visto que o nosso bairro acolhe um número crescente de novos residentes estrangeiros, sugiro que seja criado um clube semanal de conversação em português europeu. Este encontro informal permitiria praticar a língua e reforçar os laços entre vizinhos de diferentes origens. Em segundo lugar, além do clube de leitura já existente, seria muito enriquecedor promover ciclos mensais de cinema português com legendas, para que tanto jovens como aprendentes do idioma possam descobrir realizadores nacionais.

Caso considerem estas ideias úteis, coloco-me desde já ao dispor para colaborar como voluntário na sua dinamização. Agradeço a atenção dispensada.

Com os melhores cumprimentos,
Gabriel Castro`,
    modelNotes: 'Texto modelo DEPLE de sobresaliente: "utilizador frequente", "visto que", "seja criado", "legendas" (subtítulos), "realizadores" (directores de cine), "Caso considerem", "coloco-me ao dispor".'
  },
  {
    id: 'ew16',
    moduleId: 12,
    title: 'Ensayo DEPLE B1: ¿Debería haber más zonas peatonales en los centros históricos?',
    register: 'Neutro / Argumentativo DEPLE',
    genre: 'Texto de opinião B1',
    minWords: 115,
    maxWords: 175,
    estMinutes: 15,
    prompt: 'Muchos municipios portugueses están cerrando calles históricas al tráfico privado para convertirlas en zonas peatonales. Expresa tu opinión analizando ventajas, inconvenientes y condiciones para que funcione.',
    checklist: [
      'Introduce el tema en el contexto de las ciudades portuguesas.',
      'Expón argumentos a favor (menos poluição, segurança, passeios agradáveis) y preocupaciones (acceso de residentes, entregas comerciales).',
      'Integra estructuras B1 PT-PT ("embora", "apesar de", "se houver", "é fundamental que", "no entanto").',
      'Concluye con una postura clara y equilibrada.'
    ],
    starters: [
      'Nos últimos anos, várias cidades portuguesas têm apostado na criação de zonas pedonais...',
      'Por um lado, reduzir a circulação de carros no centro histórico traz benefícios evidentes:',
      'No entanto, alguns moradores e comerciantes receiam que...',
      'Embora essas preocupações mereçam atenção,',
      'Se houver transportes públicos frequentes e horários específicos para cargas e descargas,',
      'Em conclusão, acredito que cidades feitas para as pessoas são mais saudáveis e atrativas.'
    ],
    grammarGoal: 'Integración completa DEPLE B1: conectores, conjuntivo, futuro do conjuntivo, léxico urbano PT-PT.',
    model: `Nos últimos anos, diversas cidades portuguesas — como Lisboa, Porto, Braga e Coimbra — têm transformado ruas históricas em zonas pedonais, limitando a entrada de automóveis privados. Esta medida gera debates intensos, mas traz mudanças muito positivas para a qualidade de vida urbana.

Por um lado, a redução do trânsito diminui drasticamente a poluição atmosférica e o ruído, devolvendo as praças e os passeios às famílias, às crianças e aos idosos. Além disso, vários estudos demonstram que o comércio local acaba por ganhar clientes, uma vez que quem caminha tranquilamente entra nas lojas com muito mais facilidade.

No entanto, alguns residentes e comerciantes receiam dificuldades de acesso e estacionamento. Embora estas preocupações sejam legítimas, podem ser resolvidas com planeamento inteligente: se houver transportes públicos pontuais, acessos reservados a moradores e horários organizados para cargas e descargas, os benefícios superam largamente os inconvenientes.

Em suma, é fundamental que continuemos a construir centros históricos pensados para as pessoas, e não para os carros.`,
    modelNotes: 'Cierra el curso con nivel DEPLE B1 alto: "têm transformado", "zonas pedonais", "passeios", "acaba por ganhar", "uma vez que", "No entanto", "Embora... sejam", "se houver", "é fundamental que continuemos".'
  }
];

// Reglas automáticas de detección de Portuñol + interferencias no PT-PT
export const PORTUNHOL_RULES_EXT = [
  { regex: /\b(em o|em a|em os|em as)\b/gi, errorId: 'ext_contracao_obrigatoria', msg: 'Contracción obligatoria: usa "no / na / nos / nas" en vez de "em o / em a".' },
  { regex: /\b(de o|de a|de os|de as)\b/gi, ignorePrecededBy: '\\b(?:apesar|antes|depois|facto|fato|tempo|hora)\\s+$', errorId: 'ext_contracao_obrigatoria', msg: 'Posible contracción faltante: "do / da / dos / das".' },
  { regex: /\b(por o|por a|por os|por as)\b/gi, errorId: 'ext_contracao_obrigatoria', msg: 'Contracción obligatoria: usa "pelo / pela / pelos / pelas".' },
  { regex: /\bmuy\b/gi, errorId: 'ext_heterogenericos_muito', msg: 'Portuñol detectado: "muy" no existe en portugués; usa siempre "muito".' },
  { regex: /\bpero\b/gi, errorId: 'ext_conectores_pt', msg: 'Portuñol detectado: "pero" → usa "mas", "contudo" o "no entanto".' },
  { regex: /\bentonces\b/gi, errorId: 'ext_conectores_pt', msg: 'Portuñol detectado: "entonces" → usa "então", "portanto" o "por isso".' },
  { regex: /\bsin embargo\b/gi, errorId: 'ext_conectores_pt', msg: 'Portuñol detectado: "sin embargo" → usa "no entanto", "contudo" o "todavia".' },
  { regex: /\badem[aá]s\b/gi, errorId: 'ext_conectores_pt', msg: 'Portuñol detectado: "además" → usa "além disso" o "além de".' },
  { regex: /\bmientras\b/gi, errorId: 'ext_conectores_pt', msg: 'Portuñol detectado: "mientras" → usa "enquanto".' },
  { regex: /\btambi[eé]n\b/gi, errorId: 'ext_ortografia_pt_ao90', msg: 'Ortografía española: "también" → en portugués es "também".' },
  { regex: /\byo\b/gi, errorId: 'ext_conectores_pt', msg: 'Pronombre español: "yo" → en portugués es "eu".' },
  { regex: /\bme gosta\b/gi, errorId: 'ext_regencia_pt', msg: 'Calco del español: usa "eu gosto de..." / "gostei de...".' },
  { regex: /\best(ou|ás|á|amos|ão|ava|ávamos|avam)\s+a\s+[a-zà-ú]+(ando|endo|indo)\b/gi, errorId: 'ext_estar_a_inf', msg: '¡No mezcles "a" con gerundio! En PT-PT es "estar a + infinitivo" ("estou a fazer", "estava a chover").' },
  { regex: /\b(vou|vais|vai|vamos|vão)\s+a\s+[a-zà-ú]+(ar|er|ir|or)\b/gi, errorId: 'ext_ir_futuro_sem_a', msg: 'En el futuro perifrástico no va "a": di "vou fazer / vamos viajar" (sin "a").' },
  { regex: /\bquerria\b/gi, errorId: 'ext_cortesia_portugal', msg: '"Querria" no existe: en Portugal usa "queria" (cortesía) o "gostaria de".' },
  { regex: /\bhouveram\b/gi, errorId: 'ext_ficar_haver_pt', msg: '"Haver" existencial siempre en singular: "houve".' },
  { regex: /\bfazem\s+(dois|três|quatro|cinco|seis|sete|oito|nove|dez|\d+)\s+(anos|meses|dias|semanas)\b/gi, errorId: 'ext_ficar_haver_pt', msg: '"Fazer" de tiempo transcurrido es impersonal: "faz X anos/dias" (o "há X anos").' },
  { regex: /\b(vaya|vayas|vayam|sepa|sepas|sepam|haya)\b/gi, errorId: 'ext_pres_conj_irregulares', msg: 'Subjuntivo en español detectado: ir→vá/vão, saber→saiba/saibam, haver→haja.' },
  { regex: /\bembora\s+(é|está|são|estão|tem|têm|vai|vão|pode|podem|chove|faz)\b/gi, errorId: 'ext_embora_talvez_pt', msg: '"Embora" exige SIEMPRE Conjuntivo ("embora seja, esteja, tenha, chova...").' },
  { regex: /\btalvez\s+(eu\s+|ele\s+|ela\s+|nós\s+)?(é|está|vem|vai|tem|pode|faz|chove)\b/gi, errorId: 'ext_embora_talvez_pt', msg: '"Talvez" antepuesto exige Conjuntivo ("talvez seja, venha, vá, tenha, possa").' },
  { regex: /\bse\s+(eu|ele|ela|nós|você)\s+[a-zà-ú]+(ara|era|ira|tivera|pudera|fora)\b/gi, errorId: 'ext_imp_conj_sse', msg: 'El Imperfeito do Conjuntivo en portugués termina en -sse (tivesse, pudesse, fosse), NO en -ra.' },
  { regex: /\b(o viagem|o paisagem|o mensagem|a leite|a sal|a nariz|o árvore|o ponte)\b/gi, errorId: 'ext_heterogenericos_muito', msg: 'Heterogenérico: viagem/paisagem/mensagem/árvore/ponte son FEMENINOS; leite/sal/nariz son MASCULINOS.' },
  { regex: /\b(muitos|muitas)\s+(bom|boa|bons|boas|bonit[ao]s|gir[ao]s|cansad[ao]s|grandes|fáceis|difíceis|car[ao]s)\b/gi, errorId: 'ext_heterogenericos_muito', msg: 'Delante de adjetivos, "muito" es INVARIABLE ("muito giras", "muito cansados").' },
  { regex: /\bquedar(se|me|te|nos)?\b/gi, errorId: 'ext_ficar_haver_pt', msg: '"Quedar" no existe en portugués: usa "ficar".' },
  { regex: /\b(com mim|com ti|com nós|com si)\b/gi, errorId: 'ext_connosco_consigo', msg: 'Usa las formas obligatorias PT-PT: comigo, contigo, connosco (2 N), consigo.' },
  { regex: /\bconosco\b/gi, errorId: 'ext_connosco_consigo', msg: 'Nota PT-PT: en Portugués Europeo se escribe con doble N → "connosco".' },
  { regex: /\b(ônibus|trem|celular|banheiro|geladeira|xícara|cardápio)\b/gi, errorId: 'ext_lexico_transportes_tech', msg: 'Léxico PT-PT recomendado para DEPLE: autocarro, comboio, telemóvel, casa de banho, frigorífico, chávena, ementa.' },
  { regex: /\b(óptim[ao]s?|director(a|es)?|acç(ão|ões)|actividades?|idéia|tranqüil[ao]|lêem|vêem|vôo)\b/gi, errorId: 'ext_ortografia_pt_ao90', msg: 'Ortografía PT-PT AO90: escribe "ótimo, diretor, ação, atividade, ideia, tranquilo, leem, veem, voo".' },
  { regex: /\b(exquisit[ao]s?|embara[çc]ad[ao])\b/gi, errorId: 'ext_falsos_amigos_pt', msg: 'Falso amigo: "esquisito" = raro (usa delicioso/ótimo); "embaraçada" = avergonzada (usa grávida).' },
  { regex: /\b(falaba|trabajaba|estaba|hablaba|caminaba|jugaba)\b/gi, errorId: 'ext_imperfeito_v', msg: 'El Imperfeito de -AR en portugués siempre lleva V (-ava: falava, trabalhava, estava).' },
  { regex: /\bapesar de que\b/gi, errorId: 'ext_conectores_pt', msg: 'Evita "apesar de que": usa "apesar de + infinitivo/nome" o "embora + Conjuntivo".' },
  { regex: /\bç[eiéêí]/gi, errorId: 'ext_ortografia_pt_ao90', msg: 'Ortografía imposible: "ç" nunca va antes de E ni de I.' },
  { regex: /\bà pé\b/gi, errorId: 'ext_crase_quotidiano', msg: 'Nunca lleva crase antes de masculino: escribe "a pé".' }
];

export const B1_CONNECTOR_LIST_EXT = [
  'além disso', 'além de', 'contudo', 'no entanto', 'todavia', 'porém', 'portanto', 'por isso',
  'por conseguinte', 'consequentemente', 'embora', 'ainda que', 'mesmo que', 'apesar de', 'visto que',
  'uma vez que', 'já que', 'devido a', 'devido à', 'devido ao', 'em primeiro lugar', 'em segundo lugar',
  'por fim', 'em suma', 'em conclusão', 'por um lado', 'por outro lado', 'ou seja', 'isto é',
  'nomeadamente', 'na minha opinião', 'a meu ver', 'parece-me que', 'para que', 'a fim de',
  'assim que', 'logo que', 'enquanto', 'desde que', 'caso', 'pelo contrário', 'de modo que'
];
