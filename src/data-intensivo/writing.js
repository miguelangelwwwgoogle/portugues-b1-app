// B1 Intensivo — 16 Talleres de Desarrollo Escrito B1+/B2 (130–200 palabras)
// + Corrector automático ampliado (Portuñol + Errores Avanzados B1+)

export const WRITING_PROMPTS_INT = [
  {
    id: 'iw01',
    moduleId: 1,
    title: 'Reclamación formal fundamentada por cancelación de vuelo',
    register: 'Formal / Jurídico-Consumo',
    genre: 'Carta de reclamação B1+',
    minWords: 130,
    maxWords: 200,
    estMinutes: 18,
    prompt: 'Tu vuelo fue cancelado con solo 48 horas de antelación por un problema técnico. Tuviste que pagar una noche de hotel y perdiste una reunión profesional. Redacta una reclamación formal exigiendo reembolso y compensación.',
    checklist: [
      'Usa encabezado formal, referencia de reserva y fecha del vuelo.',
      'Expón los hechos y los gastos asumidos empleando regencia culta ("implicar custos", "ao encontro de", crase en "à qual / àquele").',
      'Cita tus derechos de pasajero (reembolso + compensación) sin tono agresivo, usando atenuación firme ("pelo que solicito...").',
      'Adjunta justificantes ("Seguem em anexo / Seguem anexos os recibos") y establece un plazo razonable.'
    ],
    starters: [
      'Exmos. Senhores,',
      'Venho por este meio apresentar uma reclamação formal relativamente ao cancelamento do voo...',
      'Esta alteração de última hora implicou custos adicionais que não estavam previstos,',
      'Segundo o regulamento europeu a que me refiro,',
      'Seguem em anexo as faturas relativas ao alojamento e às refeições.',
      'Pelo exposto, solicito a retificação da situação e o reembolso integral no prazo de quinze dias úteis.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Regencia avanzada (implicar sin "em", crase), "em anexo / anexos" y atenuación firme.',
    model: `Exmos. Senhores,

Venho por este meio apresentar uma reclamação formal relativamente ao cancelamento do voo TP1042, previsto para o passado dia 12 de outubro, comunicado com apenas quarenta e oito horas de antecedência. Segundo a informação prestada no aeroporto, o cancelamento resultou de uma avaria técnica rotineira na aeronave.

Esta situação inesperada implicou custos significativos, uma vez que fui obrigado a pernoitar num hotel próximo do aeroporto e a adquirir refeições sem qualquer assistência da companhia. Além disso, o atraso impediu-me de comparecer à reunião profissional para a qual me deslocava.

Na medida em que a legislação europeia em vigor prevê assistência gratuita e compensação financeira nestes casos, solicito o reembolso integral das despesas comprovadas, bem como a indemnização legal correspondente. Seguem em anexo o cartão de embarque e os respetivos recibos.

Agradeço desde já uma resposta no prazo máximo de quinze dias úteis.

Com os melhores cumprimentos,
Henrique Bastos`,
    modelNotes: 'Dominio sobresaliente de regencia ("implicou custos", "comparecer à reunião", "para a qual"), conector culto ("Na medida em que"), "Seguem em anexo" y tono formal impecable.'
  },
  {
    id: 'iw02',
    moduleId: 2,
    title: 'Crónica biográfica: Una figura cultural lusófona que admiras',
    register: 'Neutro / Periodístico-Cultural',
    genre: 'Crónica biográfica',
    minWords: 130,
    maxWords: 200,
    estMinutes: 16,
    prompt: 'Escribe una breve crónica para una revista cultural sobre un escritor, músico, arquitecto o deportista del mundo lusófono (ej. José Saramago, Amália Rodrigues, Clarice Lispector, Álvaro Siza, Cesária Évora...), destacando su trayectoria y legado.',
    checklist: [
      'Presenta la figura y explica por qué su obra sigue vigente hoy.',
      'Narra etapas clave de su vida combinando Perfeito, Imperfeito y al menos un Mais-que-perfeito (composto o simples en -ra).',
      'Usa al menos una perífrasis aspetual ("chegou a...", "acabou por...", "tem vindo a...").',
      'Cierra valorando su impacto cultural actual.'
    ],
    starters: [
      'Poucas figuras da cultura lusófona deixaram uma marca tão profunda como...',
      'Antes de alcançar reconhecimento internacional, já tinha publicado / já vivera...',
      'Ao longo de décadas, chegou a transformar...',
      'Embora inicialmente tenha enfrentado críticas,',
      'Hoje em dia, a sua obra tem vindo a conquistar novas gerações.',
      'Em síntese, o seu legado permanece absolutamente atual.'
    ],
    grammarGoal: 'Combina tempos del pasado (incluyendo MQP), perífrasis aspetuales y léxico cultural preciso.',
    model: `Poucas vozes da lusofonia conseguiram emocionar audiências tão diversas em todo o mundo como Cesária Évora, conhecida internacionalmente como a "Diva dos Pés Descalços". Nascida em Mindelo, na ilha de São Vicente, em Cabo Verde, começou a cantar muito jovem em pequenos cafés e bares locais, onde interpretava mornas e coladeiras cheias de saudade.

Antes de alcançar fama global aos quarenta e sete anos, a cantora já tinha atravessado longos períodos de dificuldades financeiras e chegara mesmo a interromper a carreira durante quase uma década. Contudo, o encontro com um produtor francês em finais dos anos oitenta acabou por abrir-lhe as portas de palcos lendários, como o Olympia de Paris, levando a música cabo-verdiana aos cinco continentes.

Mesmo depois do seu desaparecimento, o seu legado tem vindo a inspirar uma nova geração de músicos africanos e europeus. Ao cantar em crioulo sem abdicar da simplicidade que sempre a caracterizou, Cesária Évora provou que a autenticidade local possui um alcance verdadeiramente universal.`,
    modelNotes: 'Integra MQP Composto y Simples ("tinha atravessado", "chegara mesmo a"), "acabou por abrir-lhe", "tem vindo a inspirar" y vocabulario cultural rico.'
  },
  {
    id: 'iw03',
    moduleId: 3,
    title: 'Ensayo argumentativo: Inteligencia artificial en la educación superior',
    register: 'Formal / Académico-Argumentativo',
    genre: 'Ensaio argumentativo B1+',
    minWords: 140,
    maxWords: 210,
    estMinutes: 18,
    prompt: '¿Deben las universidades restringir el uso de la inteligencia artificial o integrarla en la evaluación? Redacta un ensayo argumentativo equilibrado defendiendo una propuesta concreta.',
    checklist: [
      'Introduce el debate actual con objetividad.',
      'Expón argumentos a favor y en contra con conectores variados.',
      'Incluye al menos 2 formas de Conjuntivo Composto ("Embora tenha trazido...", "Se tivessem adaptado...", "Quando tiverem aprendido...").',
      'Propón una medida concreta en la conclusión.'
    ],
    starters: [
      'Embora a inteligência artificial tenha transformado rapidamente o ambiente académico,',
      'Por um lado, receia-se que a dependência excessiva destas ferramentas...',
      'Por outro lado, proibi-las totalmente não parece viável, na medida em que...',
      'Se as instituições tivessem modernizado mais cedo os métodos de avaliação,',
      'Quando os estudantes tiverem desenvolvido espírito crítico para verificar fontes,',
      'Em suma, impõe-se uma integração regulada e transparente.'
    ],
    grammarGoal: 'Usa Conjuntivo Composto (tenha + part., tivesse + part., tiver + part.) y estructura argumentativa sólida.',
    model: `Embora a inteligência artificial generativa tenha entrado nas universidades há apenas alguns anos, provocou já uma transformação profunda na forma como estudamos e investigamos. Perante a facilidade com que estes sistemas produzem textos coerentes, muitos docentes temem que os alunos percam a autonomia intelectual e a capacidade de redação própria.

Por um lado, essa preocupação é legítima: se o estudante delegar todo o processo de pesquisa e escrita numa máquina, dificilmente desenvolverá pensamento crítico. Por outro lado, tentar proibir radicalmente a tecnologia seria ineficaz, na medida em que estas ferramentas já fazem parte do mercado de trabalho contemporâneo. Se o ensino superior tivesse valorizado mais cedo avaliações orais, projetos práticos e análise crítica em sala de aula, o impacto do plágio automatizado teria sido consideravelmente menor.

Em conclusão, a solução mais sensata passa por integrar a inteligência artificial com regras éticas claras. Quando os estudantes tiverem aprendido a usá-la como apoio à revisão e nunca como substituta do raciocínio humano, a universidade sairá fortalecida.`,
    modelNotes: 'Usa los 3 tiempos compuestos del Conjuntivo ("tenha entrado", "tivesse valorizado", "tiverem aprendido"), "na medida em que" y léxico académico preciso.'
  },
  {
    id: 'iw04',
    moduleId: 4,
    title: 'Carta diplomática de negociación de condiciones laborales o proyecto',
    register: 'Formal / Profesional',
    genre: 'E-mail de negociação',
    minWords: 130,
    maxWords: 195,
    estMinutes: 16,
    prompt: 'Una empresa te ha ofrecido colaborar en un proyecto internacional, pero el plazo es demasiado corto y el presupuesto está por debajo de tus tarifas. Escribe una contrapropuesta diplomática sin cerrar la puerta.',
    checklist: [
      'Agradece la confianza y muestra interés genuino en el proyecto.',
      'Explica con tacto por qué el plazo y el presupuesto actuales no son viables.',
      'Formula una contrapropuesta concreta usando derivados en Futuro do Conjuntivo ("Se mantivermos...", "Caso disponham...", "Logo que obtivermos...").',
      'Cierra abriendo la puerta a una breve reunión para llegar a un acuerdo.'
    ],
    starters: [
      'Caro(a) Senhor(a) Diretor(a),',
      'Agradeço desde já a confiança demonstrada ao convidar-me para este projeto.',
      'Contudo, após analisar atentamente o caderno de encargos, receio que...',
      'Se mantivermos o âmbito atual das entregas, seria necessário alargar o prazo...',
      'Em contrapartida, caso prefiram manter o orçamento inicial, poderemos ajustar...',
      'Caso lhes convenha, proponho uma breve videochamada esta semana para alinharmos os detalhes.'
    ],
    grammarGoal: 'Derivados en Fut. Conj. (mantivermos, dispuserem, convier), atenuación diplomática y conectores cultos.',
    model: `Caro Dr. Duarte,

Agradeço desde já o convite e a confiança demonstrada ao considerar a minha colaboração para o projeto de expansão ibérica. A iniciativa desperta-me grande interesse e acredito que o meu perfil poderá acrescentar valor significativo à equipa.

Contudo, após analisar atentamente o caderno de encargos, receio que não seja viável assegurar o nível de rigor exigido dentro do prazo inicialmente proposto de duas semanas. Além disso, o orçamento apresentado fica ligeiramente abaixo dos meus honorários habituais para um volume de trabalho desta dimensão.

Gostaria, portanto, de apresentar duas alternativas: se mantivermos todas as entregas previstas, seria necessário alargar o calendário para quatro semanas e ajustar o valor em 15%; em contrapartida, caso disponham de um orçamento fixo, poderemos priorizar numa primeira fase apenas os documentos essenciais.

Se esta abordagem lhe convier, fico inteiramente ao dispor para uma breve reunião na quinta-feira a fim de chegarmos a um consenso.

Com os melhores cumprimentos,
Inês Carvalho`,
    modelNotes: 'Negociación de nivel profesional impecable: "receio que não seja viável", "se mantivermos", "em contrapartida", "caso disponham", "se... lhe convier", "a fim de".'
  },
  {
    id: 'iw05',
    moduleId: 5,
    title: 'Informe breve sobre problemas de movilidad en tu ciudad',
    register: 'Formal / Técnico-Cívico',
    genre: 'Relatório breve',
    minWords: 135,
    maxWords: 200,
    estMinutes: 16,
    prompt: 'Formas parte de una asociación vecinal y debes redactar un breve informe dirigido al Ayuntamiento analizando dos problemas de movilidad y proponiendo mejoras viables.',
    checklist: [
      'Usa estructura de informe (Contexto / Diagnóstico / Propuestas).',
      'Incluye al menos 2 oraciones reducidas con Infinitivo Pessoal ("Ao circularem...", "Apesar de os autocarros...", "Antes de se avançar...").',
      'Cuida la NO contracción normativa ante sujeto de infinitivo ("o facto de os moradores enfrentarem...").',
      'Propón soluciones realistas y medibles.'
    ],
    starters: [
      'O presente relatório tem como objetivo analisar os principais obstáculos à mobilidade...',
      'Em primeiro lugar, o facto de os transportes públicos circularem com pouca frequência...',
      'Apesar de a autarquia ter criado novas ciclovias no centro,',
      'Ao atravessarem os cruzamentos principais nas horas de ponta,',
      'Por conseguinte, recomenda-se a implementação de duas medidas prioritárias:',
      'Em síntese, estas intervenções contribuirão para uma cidade mais segura e sustentável.'
    ],
    grammarGoal: 'Infinitivo Pessoal avanzado, no contracción ante sujeto de infinitivo y voz pasiva formal.',
    model: `Relatório de Diagnóstico: Mobilidade no Bairro das Flores

O presente relatório visa sintetizar as principais dificuldades de mobilidade detetadas pelos moradores nos últimos seis meses e apresentar recomendações práticas à autarquia.

Em primeiro lugar, o facto de os autocarros circularem com intervalos superiores a vinte e cinco minutos nas horas de ponta leva muitos residentes a recorrer diariamente ao automóvel privado. Em segundo lugar, apesar de a câmara ter instalado uma ciclovia na avenida principal, esta termina abruptamente antes da estação ferroviária, criando situações de risco para os ciclistas ao entrarem na rotunda sem sinalização adequada.

Por conseguinte, a associação sugere duas intervenções prioritárias: reforçar a frequência da linha 42 entre as 7h30 e as 9h30 e prolongar a ciclovia em trezentos metros até ao parque de bicicletas da estação. Antes de se avançar com a obra, propomos ainda uma breve consulta pública para os comerciantes poderem dar o seu contributo.`,
    modelNotes: 'Modelo excelente de Infinitivo Pessoal ("o facto de os autocarros circularem", "apesar de a câmara ter instalado", "ao entrarem", "para os comerciantes poderem") sin una sola contracción indebida.'
  },
  {
    id: 'iw06',
    moduleId: 6,
    title: 'Comunicado oficial de cambio de normativa en una escuela o empresa',
    register: 'Formal / Institucional',
    genre: 'Comunicado oficial',
    minWords: 125,
    maxWords: 190,
    estMinutes: 15,
    prompt: 'Como coordinador de un centro cultural o empresa, redacta un comunicado oficial informando a usuarios/trabajadores sobre nuevos horarios, reserva online obligatoria y normas de uso.',
    checklist: [
      'Usa tono claro, estructurado y objetivo.',
      'Emplea correctamente pronombres clíticos en locuciones, pasiva con "se" y al menos una mesóclise o futuro formal ("Realizar-se-á...", "Agradecem-se...", "Não se aceitarão...").',
      'Distingue "se" pasivo plural ("Exigem-se...", "Disponibilizam-se...") de "se" indeterminado singular ("Trata-se de...").',
      'Indica fecha de entrada en vigor y canal para dudas.'
    ],
    starters: [
      'Comunica-se a todos os utilizadores que, a partir do dia...',
      'Trata-se de uma atualização destinada a melhorar a qualidade do serviço.',
      'A partir dessa data, disponibilizam-se reservas exclusivamente online.',
      'Não se aceitarão inscrições fora do prazo estipulado.',
      'Realizar-se-á uma sessão informativa na próxima terça-feira.',
      'Para qualquer esclarecimento adicional, queiram contactar a secretaria.'
    ],
    grammarGoal: 'Colocación pronominal impecable (mesóclise, próclise en negativas, "se" pasivo vs indeterminado).',
    model: `Comunicado Oficial — Atualização do Regulamento de Utilização

Comunica-se a todos os sócios que, a partir do próximo dia 1 de novembro, entrarão em vigor novas normas de acesso às salas de estudo e ao auditório do Centro Cultural Atlântico. Trata-se de uma atualização necessária para responder ao aumento expressivo de utilizadores registado este ano.

Em primeiro lugar, disponibilizam-se a partir de amanhã reservas digitais através do portal oficial, sendo que não se aceitarão marcações presenciais de última hora. Em segundo lugar, exigem-se pontualidade e silêncio rigoroso: caso um utilizador não compareça nos quinze minutos seguintes à hora reservada, a sua vaga será libertada automaticamente para outro sócio.

Realizar-se-á ainda uma breve sessão de esclarecimento na quinta-feira, às 18h00, para apresentar a nova plataforma. Agradece-se desde já a compreensão e colaboração de todos.

A Direção`,
    modelNotes: 'Domina todos los valores del "se" ("Comunica-se", "Trata-se de", "disponibilizam-se reservas", "não se aceitarão marcações", "exigem-se pontualidade e silêncio", "Realizar-se-á").'
  },
  {
    id: 'iw07',
    moduleId: 7,
    title: 'Crítica cultural comparada: Dos libros, películas o ciudades',
    register: 'Neutro / Culto-Ensayístico',
    genre: 'Crítica comparada',
    minWords: 135,
    maxWords: 205,
    estMinutes: 16,
    prompt: 'Compara dos ciudades que hayas visitado (o dos obras culturales — libros, películas o series), explicando qué distingue a cada una y a qué tipo de público recomendarías cada opción.',
    checklist: [
      'Presenta ambos objetos de comparación en el primer párrafo.',
      'Usa al menos 3 pronombres relativos avanzados: "cujo/cuja" (sin artículo), "em que / no qual" y un relativo con preposición regida ("a que", "de que", "pelos quais").',
      'Evita usar "onde" para conceptos no espaciales.',
      'Concluye con una valoración matizada.'
    ],
    starters: [
      'Embora ambas as cidades partilhem uma rica herança histórica,',
      'Lisboa, cuja luz atlântica fascina qualquer visitante, destaca-se por...',
      'Em contrapartida, o Porto oferece uma atmosfera mais intimista, na qual...',
      'O aspeto de que mais gostei na segunda opção foi...',
      'São dois destinos pelos quais vale a pena reservar tempo sem pressas.',
      'Em suma, quem prefere X escolherá..., ao passo que quem procura Y...'
    ],
    grammarGoal: 'Relativos avanzados (cujo/cuja, em que/no qual, preposición + que) y contraste fluido.',
    model: `Embora Lisboa e o Porto partilhem uma herança histórica e gastronómica notável, oferecem experiências urbanas profundamente distintas a quem visita Portugal pela primeira vez.

Lisboa, cuja luminosidade atlântica e amplitude arquitetónica impressionam logo à chegada, apresenta uma escala mais cosmopolita. Os seus bairros antigos convivem com museus contemporâneos e grandes avenidas nas quais se sente o ritmo vibrante de uma capital europeia. O aspeto de que mais gostei em Lisboa foi a diversidade cultural constante, desde o fado tradicional até às exposições internacionais.

Em contrapartida, o Porto revela uma atmosfera mais compacta e acolhedora, em que quase todos os pontos históricos podem ser percorridos a pé. As margens do Douro, cujas pontes metálicas definem a silhueta da cidade, criam uma paisagem única que dificilmente deixa alguém indiferente.

Em suma, trata-se de dois destinos pelos quais vale a pena viajar sem pressas: quem procura dinamismo cosmopolita sentirá maior afinidade com Lisboa, ao passo que quem valoriza autenticidade de escala humana se apaixonará pelo Porto.`,
    modelNotes: 'Uso magistral de relativos avanzados ("cuja luminosidade", "nas quais", "de que mais gostei", "em que", "cujas pontes", "pelos quais") sin un solo error de "onde" ni "queísmo".'
  },
  {
    id: 'iw08',
    moduleId: 8,
    title: 'Editorial de opinión: Cómo combatir la desinformación en redes sociales',
    register: 'Formal / Periodístico-Opinión',
    genre: 'Editorial B1+',
    minWords: 140,
    maxWords: 210,
    estMinutes: 18,
    prompt: 'Escribe un editorial para un periódico digital analizando por qué las noticias falsas se propagan tan rápido y quién debe asumir responsabilidad (plataformas, Estados o ciudadanos).',
    checklist: [
      'Plantea el problema con un título periodístico contundente.',
      'Usa al menos 4 conectores cultos variados ("conquanto", "não obstante", "quanto mais... mais", "a menos que", "em contrapartida", "senão").',
      'Distingue claramente responsabilidades técnicas, legales y educativas.',
      'Cierra con una llamada a la acción cívica.'
    ],
    starters: [
      'A velocidade com que a desinformação circula hoje ameaça a qualidade do debate público.',
      'Quanto mais emocional for um título sensacionalista, mais rapidamente...',
      'Conquanto as plataformas digitais tenham criado sistemas de verificação,',
      'Não obstante a importância de leis claras contra campanhas manipuladas,',
      'Nenhuma medida será suficiente, a menos que os cidadãos...',
      'Urge, portanto, promover a literacia mediática desde cedo.'
    ],
    grammarGoal: 'Conectores cultos con modo verbal correcto (conquanto + Conj., a menos que + Conj., quanto mais... mais).',
    model: `A urgência da literacia mediática na era digital

Nunca foi tão fácil aceder a fontes credíveis de informação; não obstante, nunca as notícias falsas se espalharam com tanta rapidez. Nas redes sociais, os algoritmos premiam a reação imediata: quanto mais indignação ou medo provoca um conteúdo enganoso, mais partilhas gera em poucos segundos.

Conquanto diversas plataformas tecnológicas tenham introduzido selos de verificação e os governos europeus estejam a aprovar regulamentos mais exigentes, a resposta técnica e jurídica revela-se insuficiente por si só. A menos que cada cidadão desenvolva hábitos críticos de leitura, os boatos continuarão a encontrar terreno fértil, sobretudo em momentos de crise ou períodos eleitorais.

Em contrapartida, pequenas práticas individuais têm um impacto coletivo notável. Verificar o autor de uma publicação, desconfiar de títulos excessivamente alarmistas e confirmar os factos em dois meios independentes antes de reencaminhar uma mensagem são gestos simples que protegem a democracia. Se não investirmos seriamente em educação mediática nas escolas, arriscamo-nos a confundir ruído com conhecimento.`,
    modelNotes: 'Integra conectores de nivel B2 ("não obstante", "quanto mais..., mais", "Conquanto... tenham", "A menos que... desenvolva", "Em contrapartida", "Se não") con total naturalidad.'
  },
  {
    id: 'iw09',
    moduleId: 9,
    title: 'Respuesta profesional a una reseña negativa de un cliente',
    register: 'Formal / Atención al Cliente',
    genre: 'Resposta institucional',
    minWords: 125,
    maxWords: 185,
    estMinutes: 14,
    prompt: 'Diriges un pequeño hotel o restaurante y un cliente ha publicado una crítica pública quejándose del ruido y del tiempo de espera en recepción. Redacta una respuesta pública cortés, empática y profesional.',
    checklist: [
      'Agradece el comentario y pide disculpas sinceras sin poner excusas defensivas.',
      'Explica qué medidas concretas se han tomado para evitar que vuelva a suceder.',
      'Cuida la concordancia especial ("obrigado/a", "bastantes melhorias", "menos tempo", "é necessária a colaboração", "não pode haver falhas").',
      'Invita al cliente a contactar en privado para compensarle en una próxima visita.'
    ],
    starters: [
      'Caro(a) hóspede, agradecemos sinceramente o tempo que dedicou a partilhar a sua avaliação.',
      'Lamentamos profundamente que a sua estadia não tenha correspondido às expectativas.',
      'Reconhecemos que houve um atraso inaceitável na receção e que não pode haver falhas deste tipo.',
      'Desde já informamos que implementámos bastantes melhorias no atendimento e no isolamento acústico.',
      'Gostaríamos muito de ter a oportunidade de lhe proporcionar uma experiência totalmente diferente.',
      'Ficamos inteiramente à sua disposição através do nosso e-mail direto.'
    ],
    grammarGoal: 'Concordancia exigente (bastantes, menos, pode haver), Conjuntivo Composto y cortesía profesional.',
    model: `Caro Senhor Almeida,

Agradecemos sinceramente o tempo que dedicou a partilhar a sua avaliação, pois os comentários dos nossos hóspedes são essenciais para melhorarmos continuamente o serviço. Lamentamos profundamente que a sua estadia não tenha correspondido ao padrão de qualidade que defendemos.

Reconhecemos que, na noite da sua chegada, houve uma sobrecarga excecional na receção que gerou um tempo de espera superior ao aceitável. Embora tenha sido uma situação pontual, compreendemos perfeitamente o seu desconforto e assumimos total responsabilidade, pois não pode haver falhas desta natureza no acolhimento.

Informamos que já implementámos bastantes melhorias operacionais, incluindo o reforço da equipa no turno da noite e a revisão do isolamento acústico no terceiro andar. Gostaríamos muito de reconquistar a sua confiança numa futura visita; se nos contactar por e-mail privado, teremos todo o gosto em oferecer-lhe condições especiais.

Com os melhores cumprimentos,
A Direção do Hotel Miramar`,
    modelNotes: 'Tono empático y maduro, concordancia impecable ("houve uma sobrecarga", "não pode haver falhas", "bastantes melhorias") y Conjuntivo Composto ("não tenha correspondido", "Embora tenha sido").'
  },
  {
    id: 'iw10',
    moduleId: 10,
    title: 'Correo formal de rectificación de datos y disculpa profesional',
    register: 'Formal',
    genre: 'E-mail de retificação',
    minWords: 120,
    maxWords: 180,
    estMinutes: 14,
    prompt: 'Enviaste ayer un presupuesto o calendario a un socio comercial con dos errores importantes (una fecha incorrecta y un importe equivocado). Escribe hoy rectificando los datos con claridad y rigor.',
    checklist: [
      'Reconoce el error de forma clara y directa usando el parónimo correcto ("retificar", nunca "ratificar").',
      'Detalla ambos cambios con precisión para evitar cualquier malentendido.',
      'Incluye al menos 2 expresiones/parónimos del módulo ("acerca de", "a fim de", "dar-se conta", "cumprimentos", "em anexo").',
      'Pide confirmación de lectura del documento corregido.'
    ],
    starters: [
      'Cara Dra. Sofia,',
      'Escrevo-lhe a fim de retificar duas informações constantes no orçamento enviado ontem.',
      'Ao revermos o documento esta manhã, demo-nos conta de uma imprecisão acerca de...',
      'Deste modo, o valor correto passa a ser... e a data de entrega fica fixada para...',
      'Segue em anexo a versão devidamente corrigida e atualizada.',
      'Peço desculpa pelo incómodo causado e agradeço a sua discrição e compreensão.',
      'Com os melhores cumprimentos,'
    ],
    grammarGoal: 'Parónimos exactos (retificar, cumprimentos, discrição, acerca de, a fim de) y "dar-se conta de".',
    model: `Cara Dra. Sofia,

Escrevo-lhe a fim de retificar duas informações incluídas na proposta comercial que lhe enviei ontem à tarde. Ao revermos o ficheiro esta manhã com a equipa financeira, demo-nos conta de dois lapsos que poderiam gerar equívocos acerca das condições do acordo.

Em primeiro lugar, o prazo de implementação correta da plataforma é de seis semanas úteis, e não quatro, como figurava por engano na página dois. Em segundo lugar, o montante total já inclui o imposto aplicável, pelo que não haverá encargos adicionais no momento da faturação.

Segue em anexo a versão atualizada e devidamente corrigida, que substitui o documento anterior para todos os efeitos. Peço sinceras desculpas pelo transtorno causado e agradeceria que confirmasse a receção desta nova versão assim que lhe der jeito.

Com os melhores cumprimentos,
Tiago Nogueira`,
    modelNotes: 'Precisión absoluta con parónimos y giros del módulo ("a fim de", "retificar", "demo-nos conta", "acerca das", "em anexo", "assim que lhe der jeito", "cumprimentos").'
  },
  {
    id: 'iw11',
    moduleId: 11,
    title: 'Resumen periodístico de una entrevista o mesa redonda (Discurso Indireto)',
    register: 'Formal / Periodístico',
    genre: 'Síntese jornalística',
    minWords: 135,
    maxWords: 200,
    estMinutes: 16,
    prompt: 'Imagina que asististe a un debate entre un empresario y una representante sindical sobre la semana laboral de 4 días. Redacta una crónica resumiendo las posturas de ambos en Discurso Indireto.',
    checklist: [
      'Sitúa el debate (tema, participantes, contexto).',
      'Utiliza al menos 4 verbos declarativos variados (salientou, alegou, contestou, sugeriu, comprometeu-se a, advertiu).',
      'Aplica correctamente el retroceso verbal en Discurso Indireto (incluyendo al menos un Imperfeito do Conjuntivo derivado de presente/futuro de conjuntivo).',
      'Resume las conclusiones o acuerdos alcanzados.'
    ],
    starters: [
      'Realizou-se ontem um debate público sobre a viabilidade da semana laboral de quatro dias.',
      'Na sua intervenção inicial, a representante sindical salientou que...',
      'Acrescentou ainda que, caso o modelo fosse adotado,',
      'Por seu lado, o empresário contestou que a medida pudesse aplicar-se a todos os setores,',
      'Alegou que, sem apoios fiscais, muitas pequenas empresas enfrentariam dificuldades.',
      'No encerramento, ambos admitiram que seria útil lançar um projeto-piloto avaliado por especialistas.'
    ],
    grammarGoal: 'Variedad de verbos declarativos y adaptación impecable de tiempos (incluidos conjuntivos) en Discurso Indireto.',
    model: `Realizou-se ontem, no auditório da Faculdade de Economia, um debate público sobre a implementação da semana laboral de quatro dias em Portugal. O encontro reuniu representantes do setor empresarial e dirigentes sindicais perante uma sala cheia.

Na sua intervenção inicial, a representante sindical salientou que os projetos-piloto europeus tinham demonstrado ganhos claros na saúde mental e na produtividade das equipas. Acrescentou ainda que, caso o modelo fosse adotado de forma gradual e sem redução salarial, o absentismo diminuiria significativamente.

Por seu lado, o representante das pequenas empresas contestou que a medida pudesse ser aplicada de modo uniforme em todos os ramos. Alegou que, na restauração e no comércio tradicional, reduzir horários implicaria contratar pessoal adicional sem margem financeira imediata. Contudo, admitiu que o teletrabalho híbrido e horários flexíveis traziam resultados positivos.

No final da sessão, ambos os participantes comprometeram-se a colaborar num estudo setorial conjunto e acordaram voltar a debater o tema assim que dispusessem de dados nacionais mais abrangentes.`,
    modelNotes: 'Crónica de altísimo nivel: usa 5 verbos declarativos variados ("salientou", "acrescentou", "contestou", "alegou", "admitiu", "comprometeram-se a") y transforma perfectamente todos los tiempos y conjuntivos ("tinham demonstrado", "caso... fosse", "pudesse", "dispusessem").'
  },
  {
    id: 'iw12',
    moduleId: 12,
    title: 'Carta de renuncia profesional agradecida y elegante',
    register: 'Formal / Profesional',
    genre: 'Carta de demissão profissional',
    minWords: 125,
    maxWords: 185,
    estMinutes: 14,
    prompt: 'Has aceptado una nueva oportunidad profesional y debes comunicar oficialmente tu salida de tu empresa actual, manteniendo una excelente relación y ofreciendo apoyo en la transición.',
    checklist: [
      'Comunica la decisión de forma clara e indica tu último día de trabajo (preaviso).',
      'Agradece sinceramente el aprendizaje, la confianza y el apoyo del equipo.',
      'Ofrécete a formar a tu sustituto y documentar tareas pendientes durante el periodo de transición.',
      'Despídete con elegancia manteniendo el contacto profesional.'
    ],
    starters: [
      'Exmo. Senhor Diretor,',
      'Venho por este meio comunicar formalmente a minha decisão de cessar funções na empresa,',
      'Nos termos do meu contrato de trabalho, cumprirei o período de aviso prévio até ao dia...',
      'Gostaria de expressar o meu profundo agradecimento pela confiança depositada em mim ao longo destes anos.',
      'Durante as próximas semanas, faço questão de assegurar uma transição organizada e tranquila.',
      'Desejo à empresa e a toda a equipa os maiores sucessos futuros.'
    ],
    grammarGoal: 'Registro ejecutivo cálido pero formal, precisión léxica y conectores naturales.',
    model: `Exmo. Senhor Diretor,

Venho por este meio comunicar formalmente a minha decisão de cessar funções como Gestor de Projetos na empresa, com efeitos a partir do próximo dia 30 de novembro, cumprindo integralmente o período de aviso prévio previsto no contrato.

Esta decisão resulta exclusivamente de um novo desafio profissional que decidi abraçar. Gostaria de expressar o meu sincero agradecimento por toda a confiança, apoio e oportunidades de crescimento que me foram proporcionadas ao longo dos últimos quatro anos. Trabalhar com uma equipa tão dedicada foi uma experiência enriquecedora que guardarei sempre com grande estima.

Durante as próximas quatro semanas, faço questão de assegurar uma transição organizada: prepararei um guia detalhado dos projetos em curso e fico inteiramente disponível para formar quem venha a assumir a função.

Desejo à empresa e a todos os colegas os maiores sucessos no futuro e espero que mantenhamos contacto.

Com os melhores cumprimentos,
André Ferreira`,
    modelNotes: 'Vocabulario laboral auténtico ("cessar funções", "aviso prévio", "faço questão de", "quem venha a assumir") y tono diplomático perfecto.'
  },
  {
    id: 'iw13',
    moduleId: 12,
    title: 'Ensayo: Turismo masivo y derecho a la vivienda en centros históricos',
    register: 'Formal / Argumentativo B2',
    genre: 'Ensaio crítico',
    minWords: 145,
    maxWords: 215,
    estMinutes: 18,
    prompt: 'El auge del turismo ha revitalizado muchas ciudades, pero también ha encarecido la vivienda y transformado barrios históricos. Analiza ambas caras del fenómeno y propón medidas equilibradas.',
    checklist: [
      'Reconoce los beneficios económicos y patrimoniales del turismo.',
      'Explica los efectos negativos sobre los alquileres y el comercio local.',
      'Emplea vocabulario preciso (evita "fazer/coisa") y al menos 3 estructuras avanzadas (cujo/em que, conjuntivo compuesto, pasiva o infinitivo personal).',
      'Propón 2 soluciones concretas en la conclusión.'
    ],
    starters: [
      'É inegável que o turismo desempenha um papel vital na economia urbana.',
      'Todavia, à medida que o alojamento turístico cresce sem controlo,',
      'O facto de os residentes tradicionais abandonarem o centro histórico...',
      'Não se trata de rejeitar os visitantes, mas sim de regular...',
      'Se as autarquias implementarem limites equilibrados e reinvestirem as taxas turísticas,',
      'Em última análise, uma cidade só permanece autêntica quando continua habitável.'
    ],
    grammarGoal: 'Síntesis completa de B1 Intensivo: regencia, conectores, infinitivo personal, concordancia y léxico culto.',
    model: `É inegável que o turismo desempenha um papel decisivo na revitalização económica de numerosas cidades europeias, criando emprego e financiando a recuperação de edifícios históricos que outrora se encontravam devolutos. Todavia, quando o crescimento do setor ocorre sem planeamento, os seus efeitos colaterais tornam-se rapidamente visíveis.

À medida que um número crescente de habitações permanentes é convertido em alojamento de curta duração, as rendas sobem para valores incompatíveis com os salários locais. O facto de as famílias jovens e as pequenas mercearias abandonarem o centro gera um paradoxo preocupante: o bairro perde a vida comunitária autêntica que originalmente atraía os próprios viajantes.

Não se trata, porém, de pôr de parte uma atividade económica essencial, mas de garantir o seu equilíbrio sustentável. Caso as autarquias estabeleçam quotas claras por bairro, reforcem a habitação pública acessível e promovam circuitos culturais fora das zonas saturadas, será possível conciliar hospitalidade com qualidade de vida. Em síntese, uma cidade só continuará a encantar quem a visita enquanto permanecer verdadeiramente habitável para quem nela reside.`,
    modelNotes: 'Nivel B2 sólido: "outrora", "devolutos", "À medida que", "O facto de as famílias... abandonarem", "pôr de parte", "Caso... estabeleçam/reforcem/promovam".'
  },
  {
    id: 'iw14',
    moduleId: 10,
    title: 'Carta de recomendación académica o profesional',
    register: 'Formal / Institucional',
    genre: 'Carta de recomendação',
    minWords: 125,
    maxWords: 185,
    estMinutes: 15,
    prompt: 'Un antiguo compañero o alumno tuyo solicita una beca de máster en Brasil o Portugal y te pide una carta de recomendación. Destaca sus competencias técnicas, su ética de trabajo y un logro concreto.',
    checklist: [
      'Indica desde cuándo y en qué contexto conoces al candidato ("Há cerca de três anos...").',
      'Destaca competencias específicas con colocaciones cultas (evita adjetivos vacíos).',
      'Menciona un ejemplo concreto en el que demostró iniciativa o liderazgo.',
      'Cierra recomendándolo con firmeza y ofreciendo tus datos para referencias.'
    ],
    starters: [
      'A quem possa interessar,',
      'É com grande satisfação que recomendo a candidatura de... ao programa de mestrado.',
      'Conheço o seu trabalho há cerca de três anos, período durante o qual...',
      'Para além do seu sólido domínio técnico, distingue-se pela capacidade de...',
      'Um exemplo claro da sua iniciativa ocorreu quando coordenou...',
      'Estou convicto de que estará inteiramente à altura das exigências do curso.'
    ],
    grammarGoal: 'Léxico de valoración profesional, "há cerca de", "estar à altura de" y estilo formal convincente.',
    model: `A quem possa interessar,

É com enorme satisfação que recomendo a candidatura da Dra. Beatriz Monteiro ao Programa de Mestrado em Sustentabilidade Urbana. Acompanhei de perto o seu percurso profissional há cerca de três anos, período durante o qual integrou a equipa de projetos que coordeno em Lisboa.

Para além de possuir uma sólida preparação técnica e rigor analítico, a Beatriz distingue-se pela sua capacidade de trabalhar em ambientes multiculturais e de comunicar ideias complexas com clareza. Um exemplo marcante da sua iniciativa ocorreu no ano passado, quando liderou a reorganização da nossa base de dados ambiental, reduzindo em trinta por cento o tempo de resposta aos municípios parceiros.

Estou plenamente convicto de que a Beatriz não só estará à altura das exigências académicas deste mestrado, como também enriquecerá os debates com a sua visão prática e colaborativa. Fico inteiramente ao dispor para prestar quaisquer informações adicionais.

Com os melhores cumprimentos,
Dr. Vasco Pereira`,
    modelNotes: 'Carta de recomendación modélica: específica, convincente y rica en estructuras B1+/B2 ("há cerca de", "Para além de", "estar à altura de", "não só..., como também").'
  },
  {
    id: 'iw15',
    moduleId: 9,
    title: 'Propuesta de proyecto cultural o voluntariado a una fundación',
    register: 'Formal / Persuasivo',
    genre: 'Proposta de projeto',
    minWords: 135,
    maxWords: 200,
    estMinutes: 16,
    prompt: 'Presentas a una fundación lusófona una idea de proyecto comunitario (ej. talleres de alfabetización digital para mayores, huerto urbano o club de lectura intercultural). Explica objetivos, público y recursos.',
    checklist: [
      'Presenta el título del proyecto y la necesidad social que atiende.',
      'Detalla objetivos concretos, duración y destinatarios.',
      'Usa estructuras de finalidad ("visa a...", "a fim de...", "para que... possam...") y concordancia rigurosa.',
      'Explica cómo se evaluará el impacto del proyecto.'
    ],
    starters: [
      'Submetemos à apreciação da Fundação a proposta do projeto...',
      'Esta iniciativa visa responder à necessidade crescente de...',
      'O programa destina-se a cerca de cinquenta participantes e decorrerá...',
      'A fim de garantir a sustentabilidade da ação, contamos com...',
      'Prevê-se que, ao concluírem as sessões, os beneficiários sejam capazes de...',
      'Agradecemos desde já a atenção dispensada e ficamos ao dispor para apresentar o orçamento detalhado.'
    ],
    grammarGoal: 'Finalidad formal (visa a, a fim de, para que), pasiva sintética ("Prevê-se que...") y concordancia.',
    model: `Proposta de Projeto: "Pontes Digitais entre Gerações"

Submetemos à apreciação da Fundação o projeto "Pontes Digitais entre Gerações", uma iniciativa comunitária que visa combater a infoexclusão entre cidadãos com mais de sessenta e cinco anos e promover o convívio intergeracional.

Atualmente, bastantes serviços essenciais — desde marcações médicas até operações bancárias — funcionam predominantemente online, o que deixa muitos idosos numa situação de vulnerabilidade. O nosso programa prevê oficinas semanais gratuitas durante seis meses, orientadas por estudantes universitários voluntários, a fim de ensinar os participantes a utilizar o telemóvel com autonomia e segurança, prevenindo fraudes digitais.

Para que a iniciativa atinja resultados duradouros, cada voluntário acompanhará um pequeno grupo de três seniores, respeitando o ritmo individual de aprendizagem. No final do semestre, realizar-se-á uma avaliação de impacto através de questionários práticos. Agradecemos desde já a vossa atenção e enviamos em anexo o orçamento discriminado.

Com os melhores cumprimentos,
Associação Bairro Vivo`,
    modelNotes: 'Combina "visa combater", "bastantes serviços", "a fim de", "Para que... atinja", "realizar-se-á", "em anexo" y "orçamento discriminado".'
  },
  {
    id: 'iw16',
    moduleId: 12,
    title: 'Reflexión personal B1+: Cómo el idioma cambia nuestra forma de ver el mundo',
    register: 'Neutro / Reflexivo-Culto',
    genre: 'Crónica reflexiva',
    minWords: 140,
    maxWords: 205,
    estMinutes: 16,
    prompt: 'Al completar tu preparación intensiva de portugués, redacta una reflexión personal sobre qué ha significado para ti aprender este idioma, qué dificultades superaste y qué puertas te abre ahora.',
    checklist: [
      'Compara tus ideas iniciales sobre el portugués con lo que descubriste realmente.',
      'Menciona al menos dos retos lingüísticos reales (ej. falsos amigos, conjuntivo, variantes PT/BR) y cómo los venciste.',
      'Emplea una condicional hipotética ("Se não tivesse começado...") y una expresión idiomática portuguesa.',
      'Cierra proyectando tus planes futuros con el idioma.'
    ],
    starters: [
      'Quando comecei a estudar português, julgava ingenuamente que...',
      'Contudo, rapidamente me dei conta de que a proximidade com o espanhol...',
      'Por mais que no início os falsos amigos e o futuro do conjuntivo parecessem...',
      'Se não tivesse persistido na prática diária, hoje não seria capaz de...',
      'Aprender uma língua não consiste apenas em memorizar regras, mas em...',
      'Daqui em diante, faço questão de continuar a explorar a literatura e a música lusófonas.'
    ],
    grammarGoal: 'Reflexión madura integrando condicional mixta, "dar-se conta", "por mais que" y "fazer questão de".',
    model: `Quando comecei a estudar português, julgava ingenuamente que a proximidade com o espanhol tornaria todo o percurso quase automático. Contudo, rapidamente me dei conta de que essa semelhança enganadora escondia armadilhas subtis: os falsos amigos, a colocação dos pronomes, o infinitivo pessoal e o temido futuro do conjuntivo obrigaram-me a olhar para a língua com humildade e rigor.

Por mais que no início cometesse erros de portuñol quase sem notar, a prática constante permitiu-me transformar as dúvidas em curiosidade. Aprendi que dominar um idioma não significa apenas memorizar quadros verbais, mas descobrir novas formas de sentir e nomear a realidade — desde a riqueza intraduzível da "saudade" até à diversidade vibrante de sotaques que unem Portugal, Brasil e os países africanos lusófonos.

Se não tivesse persistido nos momentos mais exigentes, hoje não seria capaz de ler crónicas, debater ideias complexas ou escrever com confiança. Daqui em diante, faço questão de manter o português vivo no meu dia a dia, pois cada língua conquistada abre, verdadeiramente, uma nova janela para o mundo.`,
    modelNotes: 'Cierre inspirador de nivel puente B2: integra "dei-me conta", "Por mais que... cometesse", condicional mixta ("Se não tivesse persistido..., hoje não seria"), "faço questão de" y "dia a dia" (AO90).'
  }
];

// Reglas ampliadas de detección automática (Portuñol + Trampas Avanzadas B1+)
export const PORTUNHOL_RULES_INT = [
  // Errores avanzados B1+
  { regex: /\bprefer(o|e|imos|em|ia|iam|i|iu)\s+(muito\s+)?mais\b/gi, errorId: 'int_preferir_a', msg: 'Regencia culta: "preferir" no admite "mais / muito mais" (usa "prefiro X a Y").' },
  { regex: /\bprefer(o|e|imos|em|ia|iam|i|iu)\b[^.!?\n]{1,45}\bdo que\b/gi, errorId: 'int_preferir_a', msg: 'Regencia culta: "preferir" rige "a", nunca "do que" ("prefiro X a Y").' },
  { regex: /\bimplic(a|am|ou|ava|ará|aria|ar)\s+em\b/gi, errorId: 'int_implicar_sem_em', msg: 'Regencia culta: "implicar" (= acarrear) NO lleva preposición "em" ("implica custos").' },
  { regex: /\bà medida em que\b/gi, errorId: 'int_a_medida_que', msg: 'Locución híbrida incorrecta: usa "à medida que" (proporción) o "na medida em que" (causa).' },
  { regex: /\ba medida que\b/gi, errorId: 'int_a_medida_que', msg: 'Falta crase obligatoria: escribe "à medida que".' },
  { regex: /\b(cujo o|cuja a|cujos os|cujas as)\b/gi, errorId: 'int_cujo_artigo', msg: 'Regla absoluta: jamás pongas artículo después de "cujo/cuja/cujos/cujas".' },
  { regex: /\bantes de que\b/gi, errorId: 'int_reduzidas_equivalencia', msg: 'Evita "antes de que": usa "antes que + Conjuntivo" o "antes de + Infinitivo".' },
  { regex: /\bapesar de que\b/gi, errorId: 'int_reduzidas_equivalencia', msg: 'Evita "apesar de que": usa "apesar de + Infinitivo/Nome" o "embora + Conjuntivo".' },
  { regex: /\b(podem|devem|vão)\s+haver\b/gi, errorId: 'int_concordancia_partitivo_haver', msg: 'Impersonalidad de "haver": el auxiliar queda en singular ("pode haver", "deve haver", "vai haver").' },
  { regex: /\b(vão|devem|podem)\s+fazer\s+(\d+|dois|três|quatro|cinco|seis|sete|oito|nove|dez)\s+(anos|meses|dias)\b/gi, errorId: 'int_concordancia_partitivo_haver', msg: '"Fazer" temporal es impersonal: "vai fazer / deve fazer X anos" (siempre singular).' },
  { regex: /\btratam-se de\b/gi, errorId: 'int_se_valores', msg: '"Tratar-se de" es siempre 3.ª singular ("trata-se de assuntos...").' },
  { regex: /\bprecisam-se de\b/gi, errorId: 'int_se_valores', msg: '"Precisar de" con "se" es siempre 3.ª singular ("precisa-se de técnicos").' },
  { regex: /\bmenas\b/gi, errorId: 'int_meio_bastante_menos', msg: '"Menos" es SIEMPRE invariable — nunca escribas "menas".' },
  { regex: /\bmeia\s+(cansada|nervosa|aborrecida|triste|preocupada|aberta|fechada|confusa|cética)\b/gi, errorId: 'int_meio_bastante_menos', msg: '"Meio" con valor de "un poco" es adverbio invariable ("meio cansada", "meio aberta").' },
  { regex: /\bsegue\s+anexo\s+(a|as)\b/gi, errorId: 'int_concordancia_anexo_obrigado', msg: '"Anexo" concuerda con el sustantivo ("segue anexa a fatura") o usa la locución invariable "em anexo".' },
  { regex: /\bem anexos\b/gi, errorId: 'int_concordancia_anexo_obrigado', msg: 'La locución "em anexo" es siempre invariable (nunca "em anexos").' },
  { regex: /\bafim de\b/gi, errorId: 'int_demais_afim_tampouco', msg: 'Finalidad va separada: "a fim de" ("afim" junto significa afín/semejante).' },
  { regex: /\bmelhores comprimentos\b/gi, errorId: 'int_paronimos_cultos', msg: 'Parónimo crítico: "comprimento" = longitud. Para saludar escribe "melhores cumprimentos"!' },
  { regex: /\binterviu\b/gi, errorId: 'int_derivados_ter_vir', msg: '"Intervir" deriva de "vir" (veio), no de "ver": escribe "interveio".' },
  { regex: /\b(manterem|obterem|proporem|disporem|exporem)\b/gi, errorId: 'int_derivados_ter_vir', msg: 'Verifica si es Futuro do Conjuntivo (mantiverem/obtiverem/propuserem) o Infinitivo Pessoal tras preposición.' },
  { regex: /\b(auto-estrada|infra-estrutura|anti-social|auto-retrato|microondas|dia-a-dia|fim-de-semana)\b/gi, errorId: 'int_hifen_ao90_avancado', msg: 'Ortografía AO90: escribe "autoestrada, infraestrutura, antissocial, autorretrato, micro-ondas, dia a dia, fim de semana".' },
  { regex: /\b(tinha|tinham|havia|haviam)\s+[a-zà-ú]+(ado|ido|feito|dito|visto|escrito|posto)-(me|te|lhe|o|a|nos|os|as)\b/gi, errorId: 'int_locucao_pronomes', msg: 'Nunca coloques clítico enclítico detrás de un participio ("tinha-me dito", nunca "tinha dito-me").' },
  { regex: /\bentre mais\b/gi, errorId: 'int_correlativos_avancados', msg: 'Calco del español: usa "quanto mais..." en vez de "entre mais".' },
  { regex: /\b(seja como seja|aconteça o que aconteça|custe o que custe)\b/gi, errorId: 'int_expressoes_reduplicadas', msg: 'En portugués el segundo verbo va en Futuro do Conjuntivo: "seja como for", "aconteça o que acontecer", "custe o que custar".' },
  // Portuñol base que también conviene vigilar siempre
  { regex: /\b(em o|em a|em os|em as|por o|por a|por os|por as)\b/gi, errorId: 'int_integracao_sintaxe', msg: 'Contracción obligatoria: usa "no/na/nos/nas" y "pelo/pela/pelos/pelas".' },
  { regex: /\b(muy|pero|entonces|sin embargo|adem[aá]s|mientras|tambi[eé]n|yo)\b/gi, errorId: 'int_integracao_sintaxe', msg: 'Palabra en español detectada: revisa el equivalente portugués (muito, mas, então/portanto, contudo, além disso, enquanto, também, eu).' },
  { regex: /\bhouveram\b/gi, errorId: 'int_concordancia_partitivo_haver', msg: '"Haver" existencial siempre en singular: "houve".' },
  { regex: /\b(vaya|vayam|sepa|sepam|haya|quedar(se)?|querria)\b/gi, errorId: 'int_integracao_sintaxe', msg: 'Interferencia española detectada: revisa la forma portuguesa (vá/vão, saiba/saibam, haja, ficar, queria/gostaria).' },
  { regex: /\bç[eiéêí]/gi, errorId: 'int_hifen_ao90_avancado', msg: 'Ortografía imposible: la cedilla "ç" nunca va antes de E ni de I.' }
];

export const B1_CONNECTOR_LIST_INT = [
  'além disso', 'além de', 'para além de', 'contudo', 'no entanto', 'todavia', 'porém', 'entretanto',
  'não obstante', 'conquanto', 'posto que', 'porquanto', 'em contrapartida', 'pelo contrário', 'ao invés de',
  'portanto', 'por conseguinte', 'pelo que', 'daí que', 'consequentemente', 'haja vista', 'na medida em que',
  'à medida que', 'visto que', 'uma vez que', 'já que', 'embora', 'ainda que', 'mesmo que', 'apesar de',
  'por mais que', 'a menos que', 'salvo se', 'caso contrário', 'desde que', 'a fim de', 'para que',
  'em primeiro lugar', 'em segundo lugar', 'por um lado', 'por outro lado', 'em suma', 'em síntese',
  'em conclusão', 'em última análise', 'ou seja', 'nomeadamente', 'quanto mais', 'quer', 'nem sequer'
];
