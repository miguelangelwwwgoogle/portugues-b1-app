// 16 Talleres guiados de Desarrollo Escrito (Producción Escrita B1)
// + Motor de detección de Portuñol y evaluación B1 en cliente

export const WRITING_PROMPTS = [
  {
    id: 'w01',
    moduleId: 1,
    title: 'Correo informal: Un viaje inolvidable',
    register: 'Informal (tu / você)',
    genre: 'E-mail pessoal',
    minWords: 90,
    maxWords: 150,
    estMinutes: 12,
    prompt: 'Acabas de regresar de un viaje de fin de semana a una ciudad que te encantó. Escribe un correo a un amigo portugués o brasileño contándole tu experiencia.',
    checklist: [
      'Saluda y pregunta cómo está.',
      'Explica adónde fuiste, con quién y dónde te alojaste (usa contracciones: no, na, pelo, à).',
      'Describe qué te gustó más (usa "gostar de") y algún pequeño imprevisto.',
      'Recomiéndale visitar el lugar y despídete con registro informal.'
    ],
    starters: [
      'Olá, tudo bem contigo?',
      'Acabei de regressar de uma viagem a...',
      'Ficámos num hotel que fica perto do centro.',
      'Gostei muito da comida e das paisagens.',
      'Apesar do mau tempo no primeiro dia,',
      'Quando tiveres uns dias livres, tens de lá ir!',
      'Um grande abraço,'
    ],
    grammarGoal: 'Usa contracciones obligatorias (no/na/pelo/à), "gostar de" y Pretérito Perfeito Simples.',
    model: `Olá, Tiago! Tudo bem contigo?

Escrevo-te porque acabei de regressar de uma viagem maravilhosa a Coimbra com dois amigos. Ficámos numa pequena pousada no centro histórico, a apenas cinco minutos a pé da universidade.

Gostei muito da cidade: caminhámos pelas ruas antigas, visitámos a Biblioteca Joanina e, à noite, assistimos a um espetáculo de fado. O único imprevisto foi a chuva forte na tarde de sábado; contudo, aproveitámos para entrar num café acolhedor e provar os doces regionais.

Recomendo-te imenso este destino! Quando tiveres um fim de semana livre, vale mesmo a pena visitar Coimbra. Responde-me assim que puderes para me contares as tuas novidades.

Um grande abraço,
Lucas`,
    modelNotes: 'Destaca el uso natural de contracciones ("numa", "no", "pelas", "à"), regencia ("gostei muito da", "assistimos a"), conector B1 ("contudo") y Futuro do Conjuntivo ("Quando tiveres", "assim que puderes").'
  },
  {
    id: 'w02',
    moduleId: 2,
    title: 'Carta formal de reclamación por un pedido retrasado',
    register: 'Formal (V. Exa. / Senhores)',
    genre: 'Reclamação formal',
    minWords: 100,
    maxWords: 160,
    estMinutes: 15,
    prompt: 'Compraste un electrodoméstico o un libro en una tienda online hace dos semanas. Aún no ha llegado y el servicio de atención al cliente no te da solución. Escribe una reclamación formal.',
    checklist: [
      'Usa saludo y apertura formal ("Exmos. Senhores", "Venho por este meio...").',
      'Indica cuándo hiciste la compra y qué prometía la tienda (Perfeito / Imperfeito / Mais-que-perfeito).',
      'Explica los intentos previos de contacto y los perjuicios causados.',
      'Solicita una solución concreta (entrega urgente o reembolso) y despídete formalmente.'
    ],
    starters: [
      'Exmos. Senhores,',
      'Venho por este meio apresentar uma reclamação relativa à encomenda n.º...',
      'No momento da compra, foi garantido que...',
      'Contudo, já passaram duas semanas e ainda não recebi...',
      'Uma vez que necessito urgentemente do artigo,',
      'Solicito o reembolso integral do valor pago.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Combina Pretérito Perfeito Simples, Imperfeito, conectores formales (contudo, uma vez que) y cierre formal.',
    model: `Exmos. Senhores,

Venho por este meio apresentar uma reclamação formal relativamente à encomenda n.º 73910, efetuada no vosso site no dia 4 de novembro. Ao finalizar a compra, paguei pelo envio expresso porque a loja garantia a entrega em três dias úteis.

Contudo, já passaram catorze dias e o artigo ainda não chegou. Na semana passada, contactei o apoio ao cliente por telefone e informaram-me que o pedido já tinha saído do armazém; no entanto, o código de rastreamento continua sem atualização.

Uma vez que o produto se destinava a uma apresentação profissional que já decorreu, solicito o cancelamento imediato da encomenda e o reembolso integral da quantia paga. Agradeço uma resposta breve até sexta-feira.

Com os melhores cumprimentos,
Mariana Silva`,
    modelNotes: 'Excelente dominio del registro formal, tiempos del pasado ("efetuada", "garantia", "tinha saído") y cohesión ("Contudo", "no entanto", "Uma vez que").'
  },
  {
    id: 'w03',
    moduleId: 3,
    title: 'Solicitud de información sobre un curso intensivo de portugués',
    register: 'Formal',
    genre: 'Pedido de informações',
    minWords: 90,
    maxWords: 145,
    estMinutes: 12,
    prompt: 'Quieres hacer un curso intensivo de portugués B1/B2 durante un mes en Lisboa, Oporto o Río de Janeiro. Escribe un correo a la escuela pidiendo información detallada.',
    checklist: [
      'Preséntate brevemente e indica tu nivel actual y objetivo.',
      'Formula al menos 3 preguntas educadas (horarios, precio, alojamiento, certificado) usando cortesía ("Gostaria de...", "Poderia...").',
      'Pregunta por el proceso de inscripción y plazos.',
      'Agradece de antemano y usa despedida formal.'
    ],
    starters: [
      'Caro(a) Senhor(a) Diretor(a),',
      'Escrevo-lhe porque gostaria de obter mais informações sobre...',
      'Tenho nível A2/B1 de português e pretendo...',
      'Poderia informar-me sobre os horários e os preços?',
      'Além disso, gostaria de saber se a escola oferece...',
      'Agradeço desde já a sua atenção.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Emplea fórmulas de cortesía (Gostaria de, Poderia), preguntas indirectas con "se" y "além disso".',
    model: `Caros Senhores,

Escrevo-lhes porque gostaria de obter mais informações sobre o vosso curso intensivo de língua portuguesa previsto para o mês de julho. Sou estudante universitário, tenho atualmente o nível B1 e pretendo preparar-me para o exame oficial.

Em primeiro lugar, poderia indicar-me o número máximo de alunos por turma e os horários disponíveis? Além disso, gostaria de saber se o valor da matrícula inclui o material didático e o certificado final. Por fim, agradecer-lhes-ia que me informassem se a escola dispõe de apoio para encontrar alojamento numa residência ou casa de família.

Agradeço desde já a vossa disponibilidade e fico a aguardar uma resposta.

Com os melhores cumprimentos,
Daniel Costa`,
    modelNotes: 'Muestra cortesía formal natural ("gostaria de obter", "poderia indicar-me"), ordenación clara ("Em primeiro lugar", "Além disso", "Por fim") y buena colocación pronominal.'
  },
  {
    id: 'w04',
    moduleId: 4,
    title: 'Artículo de opinión: ¿Teletrabajo o trabajo presencial?',
    register: 'Neutro / Argumentativo',
    genre: 'Texto de opinião',
    minWords: 120,
    maxWords: 180,
    estMinutes: 15,
    prompt: 'Una revista digital pregunta a sus lectores qué modelo laboral prefieren: presencial, totalmente remoto o híbrido. Escribe un texto argumentando tu postura.',
    checklist: [
      'Introduce el tema en su contexto actual.',
      'Presenta al menos dos ventajas y dos inconvenientes ("Por um lado..., por outro lado...").',
      'Usa al menos 2 estructuras de Presente do Conjuntivo ("embora", "talvez", "é importante que", "não acho que").',
      'Concluye claramente con tu opinión personal.'
    ],
    starters: [
      'Nos últimos anos, o teletrabalho tornou-se...',
      'Por um lado, trabalhar a partir de casa permite...',
      'Por outro lado, embora poupe tempo nas deslocações,',
      'Além disso, é importante que as empresas...',
      'Na minha opinião, o modelo híbrido...',
      'Em conclusão, acredito que...'
    ],
    grammarGoal: 'Integra Presente do Conjuntivo ("embora seja", "é importante que") y conectores de contraste.',
    model: `Nos últimos anos, o teletrabalho mudou profundamente a forma como organizamos a nossa rotina profissional. Hoje em dia, muitas pessoas debatem se é melhor trabalhar no escritório ou a partir de casa.

Por um lado, o trabalho remoto oferece vantagens evidentes: evita horas perdidas no trânsito, reduz custos e permite gerir melhor a vida familiar. Por outro lado, embora seja mais cómodo, pode provocar isolamento e dificultar a comunicação espontânea entre colegas. Além disso, muitas vezes torna-se difícil separar o tempo de trabalho do tempo de descanso.

Na minha opinião, o modelo híbrido é a solução mais equilibrada. É importante que as empresas garantam flexibilidade, mas também que mantenham dois dias presenciais por semana para reforçar o espírito de equipa. Em suma, talvez o futuro do trabalho dependa precisamente deste equilíbrio.`,
    modelNotes: 'Estructura clásica de 3 párrafos, uso impecable de "embora seja", "É importante que... garantam/mantenham" y "talvez... dependa".'
  },
  {
    id: 'w05',
    moduleId: 5,
    title: 'Si pudieras vivir un año en un país lusófono...',
    register: 'Neutro / Reflexivo',
    genre: 'Texto reflexivo-hipotético',
    minWords: 110,
    maxWords: 170,
    estMinutes: 15,
    prompt: 'Imagina que recibes una beca que te permite vivir un año en cualquier ciudad de lengua portuguesa (Lisboa, Oporto, Río, São Paulo, Mindelo, Luanda...). Explica qué elegirías y cómo sería tu vida allí.',
    checklist: [
      'Elige una ciudad y explica por qué la escogerías.',
      'Describe tu rutina ideal y proyectos usando Imperfeito do Conjuntivo + Condicional ("Se eu pudesse..., moraria...").',
      'Menciona qué retos esperarías enfrentar y cómo los resolverías.',
      'Cierra expresando qué te gustaría aprender de esa experiencia.'
    ],
    starters: [
      'Se eu tivesse a oportunidade de viver um ano num país lusófono,',
      'Escolheria a cidade de..., uma vez que...',
      'Se morasse lá, gostaria de...',
      'Embora no início pudesse sentir saudades da família,',
      'Além disso, aproveitaria os fins de semana para...',
      'Sem dúvida, seria uma experiência transformadora.'
    ],
    grammarGoal: 'Domina el Imperfeito do Conjuntivo en -sse ("Se eu pudesse/tivesse/fosse") y Condicional (-ria).',
    model: `Se eu tivesse a oportunidade de viver durante um ano num país de língua portuguesa, escolheria sem dúvida a cidade do Porto. Sempre admirei a sua arquitetura histórica, a proximidade do mar e o ambiente acolhedor das suas ruas.

Se morasse lá, procuraria um apartamento partilhado perto do centro para praticar português todos os dias com falantes nativos. Durante a semana, frequentaria um curso avançado na universidade e participaria em atividades culturais, como clubes de leitura e concertos. Aos fins de semana, viajaria de comboio pelo norte de Portugal para conhecer melhor a gastronomia e a natureza local.

Embora nos primeiros meses talvez sentisse saudades da minha família, acredito que faria rapidamente novos amigos. Se pudesse realizar este sonho, regressaria não só com um português muito mais fluente, mas também com uma visão mais ampla do mundo.`,
    modelNotes: 'Múltiples hipótesis naturales con -sse ("tivesse", "morasse", "sentisse", "pudesse") combinadas con Condicional ("escolheria", "procuraria", "regressaria").'
  },
  {
    id: 'w06',
    moduleId: 6,
    title: 'Consejos y planes para un amigo que visita tu ciudad',
    register: 'Informal (tu o você)',
    genre: 'E-mail de planeamento',
    minWords: 100,
    maxWords: 155,
    estMinutes: 12,
    prompt: 'Un amigo lusófono va a visitar tu ciudad el próximo mes por primera vez. Escríbele organizando el plan y dándole consejos prácticos.',
    checklist: [
      'Muestra entusiasmo por su visita y mantén coherencia de tratamiento (tu O você).',
      'Usa al menos 3 verbos en Futuro do Conjuntivo ("Quando chegares", "Se quiseres", "Assim que puderes").',
      'Usa al menos 1 Infinitivo Pessoal ("para visitarmos", "antes de saíres").',
      'Recomienda ropa, transporte y un plato típico.'
    ],
    starters: [
      'Que ótima notícia saber que vens visitar-me!',
      'Quando chegares ao aeroporto, vou buscar-te.',
      'Se quiseres, no primeiro dia podemos...',
      'Antes de fazeres a mala, lembra-te de trazer...',
      'Assim que souberes o horário do voo, avisa-me!',
      'Vai ser ótimo podermos passar uns dias juntos.'
    ],
    grammarGoal: 'Demuestra dominio del Futuro do Conjuntivo (quando/se/assim que) e Infinitivo Pessoal.',
    model: `Olá, Inês! Que ótima notícia saber que finalmente vens visitar-me no próximo mês!

Assim que souberes a hora exata do teu voo, envia-me uma mensagem para eu ir buscar-te ao aeroporto. Já estive a planear algumas coisas para fazermos juntos. Quando chegares, podemos jantar num restaurante tradicional perto da minha casa para provares a gastronomia local. Se tiveres energia no sábado, gostava muito de te levar ao centro histórico e a um miradouro de onde se vê toda a cidade.

Antes de fazeres a mala, recomendo-te que tragas calçado confortável e um casaco leve, pois à noite costuma refrescar. Se houver algum museu específico que queiras conhecer, diz-me com antecedência para comprarmos os bilhetes online.

Mal posso esperar por te ver! Um beijinho,
Sara`,
    modelNotes: 'Usa con total fluidez el Futuro do Conjuntivo ("souberes", "chegares", "tiveres", "houver") y el Infinitivo Pessoal ("fazermos", "provares", "comprarmos").'
  },
  {
    id: 'w07',
    moduleId: 7,
    title: 'Carta de motivación para una oferta de empleo o prácticas',
    register: 'Formal',
    genre: 'Carta de candidatura',
    minWords: 110,
    maxWords: 170,
    estMinutes: 15,
    prompt: 'Has visto una oferta de trabajo como asistente de atención internacional en una empresa cultural en Portugal o Brasil. Redacta tu carta de motivación.',
    checklist: [
      'Indica a qué puesto te presentas y dónde viste el anuncio.',
      'Resume tu formación, experiencia y conocimiento de idiomas.',
      'Usa correctamente pronombres clíticos (envio-lhe, disponho-me, gostaria de integrá-la / não lhe faltará).',
      'Cierra solicitando una entrevista con fórmula formal.'
    ],
    starters: [
      'Exmo.(a) Senhor(a) Diretor(a) de Recursos Humanos,',
      'Venho por este meio apresentar a minha candidatura à vaga de...',
      'Envio-lhe em anexo o meu currículo atualizado.',
      'Nos últimos anos, tenho desenvolvido competências em...',
      'Acredito que o meu perfil se adequa à função porque...',
      'Fico ao dispor para uma entrevista presencial ou online.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Colocación pronominal cuidada (ênclise inicial, próclise con atractores) y tono profesional.',
    model: `Exma. Senhora Diretora de Recursos Humanos,

Venho por este meio apresentar a minha candidatura à vaga de Assistente de Comunicação Internacional, anunciada no vosso portal na passada semana. Envio-lhe em anexo o meu currículo para apreciação.

Licenciei-me em Línguas Aplicadas há três anos e, desde então, tenho trabalhado na organização de eventos e no atendimento a clientes internacionais. Além do espanhol como língua materna, falo fluentemente inglês e possuo nível B1 de português, idioma que utilizo diariamente. Considero-me uma pessoa organizada, comunicativa e habituada a trabalhar em equipa.

Acompanho o trabalho da vossa instituição há bastante tempo e motivar-me-ia muito poder contribuir para os vossos próximos projetos culturais. Agradeço-lhe desde já a atenção dispensada e fico inteiramente ao dispor para uma entrevista.

Com os melhores cumprimentos,
André Mendes`,
    modelNotes: 'Registro impecable, clíticos perfectos ("Envio-lhe", "Considero-me", "Agradeço-lhe"), "há três anos" y "tenho trabalhado".'
  },
  {
    id: 'w08',
    moduleId: 8,
    title: 'Respuesta a un anuncio de alquiler de apartamento',
    register: 'Semiformal (você)',
    genre: 'E-mail prático',
    minWords: 90,
    maxWords: 145,
    estMinutes: 12,
    prompt: 'Te mudas por seis meses por trabajo/estudios y encontraste un anuncio de un piso que te interesa. Escribe al propietario presentándote y haciendo preguntas concretas.',
    checklist: [
      'Indica qué anuncio viste y preséntate como inquilino responsable.',
      'Usa correctamente "ficar" (ubicación/estancia), "há" / "daqui a" y "haver".',
      'Pregunta por gastos incluidos, fianza, transportes cercanos y posibilidad de visita.',
      'Agradece y despídete con cortesía.'
    ],
    starters: [
      'Caro(a) Senhor(a),',
      'Vi o seu anúncio referente ao apartamento que fica na rua...',
      'Mudo-me para a cidade daqui a um mês e pretendo ficar...',
      'Gostaria de saber se há despesas incluídas na renda.',
      'O apartamento fica perto de alguma estação de metro?',
      'Seria possível agendar uma visita esta semana?',
      'Agradeço desde já a sua resposta.'
    ],
    grammarGoal: 'Usa con precisión ser/estar/ficar, "há/daqui a" y "haver" impersonal.',
    model: `Caro Senhor Martins,

Vi hoje o seu anúncio sobre o apartamento T1 que fica perto da estação de Entrecampos e fiquei muito interessado. Mudo-me para Lisboa daqui a um mês para iniciar um projeto profissional e pretendo ficar pelo menos um ano. Sou uma pessoa tranquila, não fumadora e muito cuidadosa com o espaço onde vivo.

Antes de agendar uma visita, gostaria de esclarecer algumas dúvidas: o valor mensal da renda inclui despesas como água, eletricidade e internet? Além disso, gostaria de saber se há supermercados e transportes públicos a curta distância e quais são as condições da caução.

Estarei em Lisboa na próxima quinta-feira e teria todo o gosto em visitar o apartamento, caso lhe seja conveniente.

Agradeço desde já a atenção.
Com os melhores cumprimentos,
Rafael Gomes`,
    modelNotes: 'Uso natural de "fica", "fiquei muito interessado", "daqui a um mês", "há supermercados" y vocabulario práctico de vivienda ("T1", "renda", "caução").'
  },
  {
    id: 'w09',
    moduleId: 9,
    title: 'Reseña cultural: Un libro, película o serie que recomiendas',
    register: 'Neutro / Descriptivo-Valorativo',
    genre: 'Crítica / Resenha',
    minWords: 110,
    maxWords: 165,
    estMinutes: 14,
    prompt: 'Escribe una reseña para un blog cultural recomendando un libro, película o serie que hayas visto o leído recientemente.',
    checklist: [
      'Presenta la obra (título, autor/director, género, ambientación).',
      'Resume brevemente la trama SIN desvelar el final.',
      'Valora puntos fuertes y algún aspecto mejorable usando al menos 4 conectores B1 variados.',
      'Concluye indicando a qué tipo de público se la recomiendas.'
    ],
    starters: [
      'Recentemente li o livro / vi o filme...',
      'A história passa-se em... e acompanha...',
      'O que mais me impressionou foi...',
      'Além disso, a banda sonora / a escrita...',
      'Todavia, o ritmo inicial pode parecer...',
      'Em suma, recomendo vivamente esta obra a quem...'
    ],
    grammarGoal: 'Variedad de conectores (além disso, todavia, visto que, em suma) y riqueza de adjetivos.',
    model: `Recentemente assisti ao filme brasileiro "Que Horas Ela Volta?", realizado por Anna Muylaert, e fiquei profundamente marcado pela sua sensibilidade. A história passa-se em São Paulo e acompanha Val, uma empregada doméstica dedicada que trabalha há treze anos para uma família rica. Tudo muda quando a sua filha, Jéssica, vem do Nordeste para fazer os exames de acesso à universidade e questiona as fronteiras sociais invisíveis dentro da casa.

O ponto mais forte do filme é, sem dúvida, a interpretação extraordinária de Regina Casé. Além disso, o argumento consegue tratar um tema social complexo com humor inteligente e sem exageros dramáticos. Todavia, algumas cenas podem parecer desconfortáveis para o espetador, visto que expõem preconceitos muito reais do quotidiano.

Em suma, recomendo vivamente este filme a todos os que gostam de cinema humano, reflexivo e bem construído.`,
    modelNotes: 'Riqueza léxica B1 ("realizado por", "argumento", "espetador", "quotidiano") y conectores impecables ("Além disso", "Todavia", "visto que", "Em suma").'
  },
  {
    id: 'w10',
    moduleId: 10,
    title: 'Propuesta al Ayuntamiento para mejorar tu barrio',
    register: 'Formal / Cívico',
    genre: 'Carta institucional',
    minWords: 110,
    maxWords: 170,
    estMinutes: 15,
    prompt: 'Tu Ayuntamiento (Câmara Municipal / Prefeitura) ha abierto un buzón de propuestas ciudadanas. Escribe una carta señalando dos problemas de tu barrio y proponiendo soluciones concretas.',
    checklist: [
      'Dirígete formalmente a la institución y explica que resides en el barrio.',
      'Describe dos problemas reales (iluminación, zonas verdes, ruido, transporte, reciclaje).',
      'Propón soluciones concretas usando Conjuntivo o Condicional ("Sugiro que se criem...", "Seria útil...").',
      'Revisa género de sustantivos (a árvore, a ponte, o transporte) y evita falsos amigos.'
    ],
    starters: [
      'Exmo. Senhor Presidente da Câmara Municipal,',
      'Na qualidade de morador do bairro de..., venho apresentar...',
      'Em primeiro lugar, verifica-se que há falta de...',
      'Além disso, seria muito benéfico melhorar...',
      'Por conseguinte, sugiro que a autarquia...',
      'Agradeço a atenção prestada a estas sugestões.'
    ],
    grammarGoal: 'Precisión ortográfica AO90, género correcto y sugerencias formales con Conjuntivo.',
    model: `Exmo. Senhor Presidente da Câmara Municipal,

Na qualidade de morador do bairro da Graça há mais de cinco anos, venho apresentar duas sugestões que considero importantes para melhorar a qualidade de vida da nossa comunidade.

Em primeiro lugar, a iluminação pública em várias ruas secundárias é insuficiente durante o inverno, o que gera insegurança para quem regressa a casa à noite. Sugiro que sejam instaladas lâmpadas LED mais eficientes nesses percursos. Em segundo lugar, faltam espaços verdes com sombra e bancos onde idosos e famílias possam descansar. A plantação de mais árvores na praça central e a colocação de novos contentores de reciclagem trariam benefícios imediatos.

Acredito que estas medidas simples tornariam o bairro mais sustentável e acolhedor. Agradeço desde já a atenção prestada.

Com os melhores cumprimentos,
Pedro Almeida`,
    modelNotes: 'Usa voz pasiva en subjuntivo ("sejam instaladas"), género correcto ("mais árvores"), futuro/condicional ("trariam", "tornariam") y registro cívico perfecto.'
  },
  {
    id: 'w11',
    moduleId: 11,
    title: 'Relato de una experiencia inesperada o anécdota',
    register: 'Neutro / Narrativo',
    genre: 'Narrativa pessoal',
    minWords: 110,
    maxWords: 170,
    estMinutes: 14,
    prompt: 'Cuenta una situación inesperada o divertida que te ocurrió durante un viaje, un examen o tu primer día en un trabajo nuevo.',
    checklist: [
      'Sitúa el contexto (cuándo, dónde, qué estabas haciendo — Imperfeito / perífrasis).',
      'Narra el incidente principal (Pretérito Perfeito Simples).',
      'Incluye al menos un breve ejemplo de Discurso Indireto ("Ele disse-me que...").',
      'Explica cómo se resolvió y qué aprendiste de la experiencia.'
    ],
    starters: [
      'Nunca me vou esquecer do dia em que...',
      'Enquanto eu estava a... / Enquanto esperava...',
      'De repente, reparei que tinha perdido...',
      'O funcionário disse-me que não havia problema e que...',
      'Felizmente, tudo acabou por correr bem.',
      'Desde esse dia, aprendi que...'
    ],
    grammarGoal: 'Alterna Imperfeito, Perfeito Simples, Mais-que-perfeito y Discurso Indireto.',
    model: `Nunca me vou esquecer do dia em que apanhei o comboio errado a caminho do Porto. Era uma manhã chuvosa de outubro e eu estava atrasado para uma reunião importante. Como tinha corrido até à plataforma no último minuto, entrei na primeira carruagem que vi aberta sem confirmar o painel eletrónico.

Vinte minutos depois, quando o revisor passou para verificar os bilhetes, olhou para mim com um sorriso e perguntou-me para onde eu ia. Quando lhe respondi que ia para o Porto, ele explicou-me calmamente que aquele comboio seguia em direção contrária, para o Algarve! Fiquei completamente em pânico, mas o revisor disse-me que poderia sair na estação seguinte e apanhar outro comboio dez minutos depois.

Felizmente, consegui chegar apenas meia hora atrasado e os meus colegas acharam a história hilariante. Desde esse dia, verifico sempre o destino duas vezes antes de embarcar!`,
    modelNotes: 'Excelente narrativa B1: alternancia perfecta de tiempos pasados, discurso indirecto ("perguntou-me para onde eu ia", "explicou-me que... seguia", "disse-me que poderia") y vocabulario natural ("carruagem", "revisor").'
  },
  {
    id: 'w12',
    moduleId: 12,
    title: 'Ensayo breve: Móviles y redes sociales en nuestro día a día',
    register: 'Neutro / Argumentativo',
    genre: 'Artigo de opinião B1',
    minWords: 120,
    maxWords: 180,
    estMinutes: 15,
    prompt: '¿Crees que los teléfonos móviles y las redes sociales mejoran nuestra comunicación o nos alejan de las personas que tenemos cerca? Da tu opinión argumentada.',
    checklist: [
      'Introduce el papel actual del teléfono móvil (telemóvel / celular).',
      'Expón argumentos a favor y en contra con ejemplos concretos.',
      'Integra estructuras variadas (pasiva, subjuntivo, conectores de causa y concesión).',
      'Propón hábitos saludables en la conclusión.'
    ],
    starters: [
      'É inegável que o telemóvel transformou a forma como comunicamos.',
      'Graças às redes sociais, hoje é possível...',
      'No entanto, o uso excessivo destes dispositivos...',
      'Muitas vezes vemos grupos de amigos que...',
      'Apesar de a tecnologia trazer enormes vantagens,',
      'Em conclusão, cabe a cada um de nós...'
    ],
    grammarGoal: 'Integra todas las herramientas B1: conectores, voz pasiva, subjuntivo y léxico preciso.',
    model: `É inegável que os telemóveis e as redes sociais transformaram profundamente a forma como comunicamos. Graças à internet, hoje podemos manter contacto diário com familiares que vivem longe, aceder rapidamente a informações úteis e até aprender línguas estrangeiras em qualquer lugar.

No entanto, o uso excessivo destes dispositivos também traz consequências preocupantes. Frequentemente observamos famílias ou grupos de amigos sentados à mesma mesa sem conversarem, pois cada pessoa olha apenas para o seu ecrã. Além disso, o fluxo constante de notificações prejudica a concentração e aumenta a ansiedade, sobretudo entre os jovens.

Apesar de a tecnologia oferecer enormes vantagens, ela não deve substituir o convívio presencial. A meu ver, a solução passa por criar limites conscientes, como desligar notificações desnecessárias e evitar usar o telemóvel durante as refeições. Assim, a tecnologia voltará a ser uma ferramenta ao nosso serviço, e não o contrário.`,
    modelNotes: 'Texto modelo de nivel B1 alto: "Apesar de + infinitivo" sin contracción incorrecta, "sem conversarem" (Infinitivo Pessoal), cohesión natural y postura bien fundamentada.'
  },
  {
    id: 'w13',
    moduleId: 3,
    title: 'Correo formal para reprogramar una cita o reserva',
    register: 'Formal',
    genre: 'Correspondência prática',
    minWords: 85,
    maxWords: 135,
    estMinutes: 10,
    prompt: 'Tenías una entrevista médica o una reserva de hotel el próximo martes, pero surgió un imprevisto laboral. Escribe pidiendo cambiar la fecha.',
    checklist: [
      'Indica claramente la fecha y hora originales de la cita/reserva.',
      'Explica brevemente el motivo del cambio y pide disculpas.',
      'Propón dos fechas alternativas educadamente.',
      'Pide confirmación y despídete formalmente.'
    ],
    starters: [
      'Exmos. Senhores / Cara Dra. ...,',
      'Escrevo-lhe relativamente à minha marcação para o dia...',
      'Infelizmente, surgiu um imprevisto profissional que me impede de...',
      'Peço desculpa pelo incómodo causado.',
      'Seria possível remarcar para quinta ou sexta-feira?',
      'Agradeço desde já a compreensão.'
    ],
    grammarGoal: 'Uso fluido de cortesía formal, "impedir de", y pronomes clíticos.',
    model: `Cara Dra. Helena,

Escrevo-lhe relativamente à consulta que tenho marcada para a próxima terça-feira, dia 14, às 11h00. Infelizmente, surgiu uma viagem de trabalho inesperada que me impede de comparecer nessa data.

Peço muitas desculpas pelo incómodo e pela alteração em cima da hora. Gostaria de saber se seria possível remarcar a consulta para sexta-feira, dia 17, durante a tarde, ou para qualquer horário disponível na semana seguinte.

Agradeço desde já a sua compreensão e fico a aguardar a confirmação da nova data.

Com os melhores cumprimentos,
Bruno Ferreira`,
    modelNotes: 'Conciso, claro, educado y con vocabulario auténtico ("marcação", "comparecer", "em cima da hora", "remarcar").'
  },
  {
    id: 'w14',
    moduleId: 8,
    title: 'Artículo para un blog: Hábitos para una vida más saludable',
    register: 'Neutro / Divulgativo',
    genre: 'Artigo de blog',
    minWords: 110,
    maxWords: 165,
    estMinutes: 13,
    prompt: 'Escribe un artículo breve para un blog de bienestar compartiendo consejos realistas para mejorar la alimentación, el sueño y el ejercicio en la rutina diaria.',
    checklist: [
      'Pon un título atractivo y una breve introducción.',
      'Da al menos 4 consejos prácticos (usa imperativo coherente o estructuras impersonales: "convém...", "é recomendável...").',
      'Evita el portuñol ("pequeno-almoço", "almoço", "salada", "caminhar").',
      'Anima a los lectores a comentar su experiencia al final.'
    ],
    starters: [
      'Manter uma rotina saudável não exige mudanças radicais.',
      'Em primeiro lugar, convém...',
      'Quanto à alimentação, prefira...',
      'Além disso, dormir bem é essencial para que...',
      'Se não tiver tempo para ir ao ginásio, caminhe...',
      'E você, que hábitos tem adotado ultimamente?'
    ],
    grammarGoal: 'Coherencia de tratamiento, vocabulario de salud/alimentación y conectores de secuencia.',
    model: `Pequenas mudanças para uma rotina mais saudável

Muitas pessoas acreditam que levar uma vida saudável exige sacrifícios enormes; contudo, pequenos hábitos diários fazem uma grande diferença a longo prazo.

Em primeiro lugar, cuide da sua alimentação sem obsessões: comece o dia com um pequeno-almoço equilibrado, inclua legumes e fruta fresca nas refeições e beba bastante água. Em segundo lugar, mexa o corpo todos os dias. Se não tiver tempo para ir ao ginásio, desça uma paragem antes do habitual e faça o resto do trajeto a pé.

Por fim, não subestime a importância do descanso. Evite olhar para ecrãs uma hora antes de dormir para que o cérebro consiga relaxar melhor. E você, que hábito saudável tem tentado manter ultimamente? Partilhe nos comentários!`,
    modelNotes: 'Tono divulgativo perfecto, imperativo coherente en "você" ("cuide", "comece", "mexa", "desça", "Evite", "Partilhe"), Futuro do Conjuntivo ("Se não tiver") y Perfeito Composto ("tem tentado").'
  },
  {
    id: 'w15',
    moduleId: 9,
    title: 'Carta al director de un periódico: Transporte público y medio ambiente',
    register: 'Formal / Opinión pública',
    genre: 'Carta ao diretor',
    minWords: 120,
    maxWords: 180,
    estMinutes: 15,
    prompt: 'Escribe una carta al director de un periódico expresando tu opinión sobre la importancia de invertir en transporte público para reducir la contaminación en las ciudades.',
    checklist: [
      'Usa encabezado de carta al director y referencia a la actualidad.',
      'Expón las consecuencias del exceso de coches particulares.',
      'Defiende medidas concretas (frecuencia, precios accesibles, puntualidad) usando conectores variados.',
      'Incluye al menos una oración concesiva ("embora" o "apesar de") y una condicional.'
    ],
    starters: [
      'Exmo. Senhor Diretor,',
      'Escrevo-lhe a propósito do artigo publicado recentemente sobre...',
      'Apesar das campanhas de sensibilização ambiental,',
      'Se os transportes públicos forem mais frequentes e pontuais,',
      'Portanto, é urgente que as autoridades invistam em...',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Registro periodístico-formal, conectores argumentativos, Futuro do Conjuntivo y Conjuntivo.',
    model: `Exmo. Senhor Diretor,

Escrevo-lhe a propósito da recente reportagem sobre os níveis de poluição atmosférica nas grandes cidades. Embora a preocupação ambiental seja cada vez maior, o automóvel privado continua a dominar as nossas avenidas todos os dias.

Muitos cidadãos continuam a usar o carro não por preferência, mas por necessidade, uma vez que os autocarros e comboios suburbanos sofrem atrasos frequentes e sobrelotação nas horas de ponta. Se os transportes públicos forem pontuais, confortáveis e economicamente acessíveis, cada vez mais pessoas deixarão o carro na garagem.

Portanto, é fundamental que o Estado e as autarquias reforcem o investimento na rede ferroviária e criem mais corredores dedicados aos transportes coletivos. Só assim conseguiremos cidades mais limpas, silenciosas e saudáveis para todos.

Com os melhores cumprimentos,
Inês Rodrigues`,
    modelNotes: 'Integra concesión ("Embora... seja"), causa ("uma vez que"), Futuro do Conjuntivo ("Se... forem"), consecuencia ("Portanto") y valoración ("é fundamental que... reforcem/criem").'
  },
  {
    id: 'w16',
    moduleId: 12,
    title: 'Correo de agradecimiento tras una estancia o intercambio',
    register: 'Semiformal / Cercano',
    genre: 'Carta de agradecimento',
    minWords: 100,
    maxWords: 155,
    estMinutes: 12,
    prompt: 'Pasaste dos semanas alojado en casa de una familia lusófona durante un curso de portugués. Ya de vuelta en tu país, escríbeles un correo agradeciendo su hospitalidad.',
    checklist: [
      'Avisa de que llegaste bien y agradece la acogida.',
      'Recuerda dos momentos concretos que te hicieron sentir como en casa.',
      'Cuenta cuánto mejoró tu portugués gracias a las conversaciones con ellos.',
      'Invítales a visitar tu ciudad en el futuro y despídete afectuosamente.'
    ],
    starters: [
      'Queridos Ana e Carlos,',
      'Já cheguei bem a casa e não queria deixar de vos agradecer...',
      'Desde o primeiro dia, fizeram-me sentir parte da família.',
      'Nunca me vou esquecer dos jantares e das conversas sobre...',
      'Graças à vossa paciência, o meu português melhorou muito!',
      'Quando quiserem visitar a minha cidade, a minha casa estará sempre de portas abertas.'
    ],
    grammarGoal: 'Expresión de gratitud natural, recuerdos en pasado y Futuro do Conjuntivo para invitación futura.',
    model: `Queridos Ana e Carlos,

Cheguei bem a casa ontem à noite e escrevo-vos logo hoje para vos agradecer de coração toda a hospitalidade durante estas duas semanas inesquecíveis. Desde o momento em que me foram buscar à estação, fizeram-me sentir verdadeiramente em casa.

Guardo ótimas memórias dos nossos jantares em família, das receitas portuguesas que aprendi convosco e do passeio de domingo até à costa. Além disso, graças às nossas longas conversas à mesa, perdi o medo de falar e sinto que o meu português melhorou imenso!

Já estou com muitas saudades vossas. Quando decidirem visitar a minha cidade, avisem-me com antecedência: terei todo o gosto em ser o vosso guia e retribuir um pouco do carinho que recebi.

Um grande abraço para toda a família,
Miguel`,
    modelNotes: 'Afectuoso, auténtico, excelente dominio de "vos/convosco" (PT) o "vocês", "estar com saudades" y Futuro do Conjuntivo ("Quando decidirem").'
  }
];

// Reglas automáticas de detección de Portuñol y errores B1 para el corrector interactivo de redacciones
export const PORTUNHOL_RULES = [
  { regex: /\b(em o|em a|em os|em as)\b/gi, errorId: 'err_contracao_em', msg: 'Contracción obligatoria: usa "no / na / nos / nas" en vez de "em o / em a".' },
  { regex: /\b(de o|de a|de os|de as)\b/gi, ignorePrecededBy: '\\b(?:apesar|antes|depois|facto|fato|tempo|hora)\\s+$', errorId: 'err_contracao_em', msg: 'Posible contracción faltante: "do / da / dos / das" (salvo ante sujeto de infinitivo).' },
  { regex: /\b(por o|por a|por os|por as)\b/gi, errorId: 'err_contracao_por', msg: 'Contracción obligatoria: usa "pelo / pela / pelos / pelas" en vez de "por o / por a".' },
  { regex: /\bmuy\b/gi, errorId: 'err_muito_vs_muy', msg: 'Portuñol detectado: "muy" no existe en portugués; usa siempre "muito".' },
  { regex: /\bpero\b/gi, errorId: 'err_pero_entonces_portunhol', msg: 'Portuñol detectado: "pero" → usa "mas", "porém", "contudo" o "no entanto".' },
  { regex: /\bentonces\b/gi, errorId: 'err_pero_entonces_portunhol', msg: 'Portuñol detectado: "entonces" → usa "então", "portanto" o "por isso".' },
  { regex: /\bsin embargo\b/gi, errorId: 'err_pero_entonces_portunhol', msg: 'Portuñol detectado: "sin embargo" → usa "no entanto", "contudo" o "todavia".' },
  { regex: /\badem[aá]s\b/gi, errorId: 'err_pero_entonces_portunhol', msg: 'Portuñol detectado: "además" → usa "além disso" o "além de".' },
  { regex: /\bmientras\b/gi, errorId: 'err_pero_entonces_portunhol', msg: 'Portuñol detectado: "mientras" → usa "enquanto" (o "ao passo que").' },
  { regex: /\btambi[eé]n\b/gi, errorId: 'err_ortografia_acentos_ao90', msg: 'Ortografía española: "también" → en portugués es "também".' },
  { regex: /\byo\b/gi, errorId: 'err_pero_entonces_portunhol', msg: 'Pronombre español: "yo" → en portugués es "eu".' },
  { regex: /\bme gosta\b/gi, errorId: 'err_regencia_gostar', msg: 'Calco del español: "me gosta" → usa "eu gosto de..." / "gostei de...".' },
  { regex: /\bhouveram\b/gi, errorId: 'err_haver_impessoal', msg: 'Concordancia impersonal: "haver" existencial siempre en singular → "houve".' },
  { regex: /\bfazem\s+(dois|três|quatro|cinco|seis|sete|oito|nove|dez|\d+)\s+(anos|meses|dias|semanas)\b/gi, errorId: 'err_haver_impessoal', msg: '"Fazer" de tiempo transcurrido es impersonal → "faz X anos/dias" (nunca "fazem").' },
  { regex: /\b(vou|vais|vai|vamos|vão)\s+a\s+[a-zà-ú]+(ar|er|ir|or)\b/gi, errorId: 'err_condicional_cortesia', msg: 'En portugués "ir + infinitivo" NO lleva "a": di "vou fazer / vamos viajar" (sin "a").' },
  { regex: /\bquerria\b/gi, errorId: 'err_condicional_cortesia', msg: '"Querria" no existe: usa "queria" (cortesía) o "gostaria de".' },
  { regex: /\b(vaya|vayas|vayam|sepa|sepas|sepam|haya)\b/gi, errorId: 'err_pres_conjuntivo_irreg', msg: 'Subjuntivo en español detectado: ir→vá/vão, saber→saiba/saibam, haver→haja.' },
  { regex: /\bse\s+(eu|ele|ela|nós|você)\s+[a-zà-ú]+(ara|era|ira|tivera|pudera|fora)\b/gi, errorId: 'err_imp_conjuntivo_ra', msg: '¡Atención! El Imperfeito do Conjuntivo en portugués termina en -sse (tivesse, pudesse, fosse), NO en -ra.' },
  { regex: /\bembora\s+(é|está|são|estão|tem|têm|vai|vão|pode|podem|chove|faz)\b/gi, errorId: 'err_embora_indicativo', msg: '"Embora" exige SIEMPRE Conjuntivo (embora seja, esteja, tenha, chova...), nunca Indicativo.' },
  { regex: /\btalvez\s+(eu\s+|ele\s+|ela\s+|nós\s+)?(é|está|vem|vai|tem|pode|faz|chove)\b/gi, errorId: 'err_talvez_indicativo', msg: '"Talvez" antes del verbo exige Conjuntivo (talvez seja, venha, vá, tenha, possa).' },
  { regex: /\b(o viagem|os viagens|o paisagem|o mensagem|a leite|a sal|a nariz|o árvore|o ponte)\b/gi, errorId: 'err_ortografia_genero', msg: 'Heterogenérico: recuerda que viagem/paisagem/mensagem/árvore/ponte son FEMENINOS y leite/sal/nariz son MASCULINOS.' },
  { regex: /\bembara[çc]ad[ao]\b/gi, errorId: 'err_falsos_amigos_lexico', msg: 'Falso amigo: "embaraçada" = avergonzada. Si quieres decir embarazada, usa "grávida".' },
  { regex: /\bexquisit[ao]s?\b/gi, errorId: 'err_falsos_amigos_lexico', msg: 'Falso amigo: en portugués "esquisito" = raro/extraño. Si quieres decir delicioso, usa "delicioso / ótimo / excelente".' },
  { regex: /\b(falaba|trabajaba|estaba|hablaba|caminaba|jugaba)\b/gi, errorId: 'err_imperfeito_terminacion', msg: 'Terminación española "-aba": en portugués el Imperfeito de -AR es con V (-ava: falava, trabalhava, estava).' },
  { regex: /\bç[eiéêí]/gi, errorId: 'err_ortografia_acentos_ao90', msg: 'Ortografía imposible: la cedilla "ç" NUNCA se escribe antes de E ni de I (usa "c": comece, fazer, cidade).' },
  { regex: /\b(idéia|européia|tranqüil[ao]|cinqüenta|lêem|vêem|vôo)\b/gi, errorId: 'err_ortografia_acentos_ao90', msg: 'Ortografía anterior al AO90: escribe "ideia, europeia, tranquilo, cinquenta, leem, veem, voo".' },
  { regex: /\b(muitos|muitas)\s+(bom|boa|bons|boas|bonit[ao]s|cansad[ao]s|grandes|pequen[ao]s|interessantes|fáceis|difíceis|car[ao]s|úteis)\b/gi, errorId: 'err_muito_vs_muy', msg: 'Delante de adjetivos, "muito" es INVARIABLE: "muito bonitas", "muito cansados".' },
  { regex: /\bquedar(se|me|te|nos)?\b/gi, errorId: 'err_ficar_mudanca', msg: '"Quedar" no existe en portugués: usa "ficar" ("ficar em casa", "ficar contente").' },
  { regex: /\bapesar de que\b/gi, errorId: 'err_apesar_de_vs_embora', msg: 'Evita "apesar de que": usa "apesar de + infinitivo/nome" o "embora + Conjuntivo".' },
  { regex: /\bcostum(o|a|amos|am|ava)\s+de\b/gi, errorId: 'err_perifrase_gerundio', msg: '"Costumar" no lleva preposición "de": usa "costumo ir / costumo fazer".' },
  { regex: /\b(hoje|ontem)\s+[a-zà-ú\s]{0,18}\b(tenho|tens|tem|temos|têm)\s+[a-zà-ú]+(ado|ido|feito|dito|visto|escrito|posto)\b/gi, errorId: 'err_ppc_vs_pps', msg: 'Posible falso amigo verbal: con "hoje/ontem" para un hecho puntual usa Pretérito Perfeito Simples, no "tenho + particípio".' },
  { regex: /\b(com mim|com ti|com nós|com si)\b/gi, errorId: 'err_comigo_consigo', msg: 'Usa las contracciones obligatorias: comigo, contigo, connosco/conosco, consigo.' },
  { regex: /\b(a pé)\b/gi, errorId: null, msg: null }, // valid pattern guard
  { regex: /\bà pé\b/gi, errorId: 'err_crase', msg: 'Nunca se usa crase antes de palabra masculina: escribe "a pé" (sin acento grave).' }
].filter(r => r.msg);

export const B1_CONNECTOR_LIST = [
  'além disso', 'além de', 'contudo', 'no entanto', 'todavia', 'porém', 'portanto', 'por isso',
  'consequentemente', 'embora', 'ainda que', 'mesmo que', 'apesar de', 'visto que', 'uma vez que',
  'já que', 'devido a', 'devido à', 'devido ao', 'em primeiro lugar', 'em segundo lugar', 'por fim',
  'em suma', 'em conclusão', 'por um lado', 'por outro lado', 'ou seja', 'isto é', 'nomeadamente',
  'na minha opinião', 'a meu ver', 'parece-me que', 'para que', 'a fim de', 'assim que', 'logo que',
  'enquanto', 'desde que', 'caso', 'pelo contrário', 'ao passo que'
];
