// B1 Extensión (Portugués Europeo — PT-PT / DEPLE)
// 12 Textos de Comprensión Lectora auténticos de Portugal (48 preguntas)

export const READINGS_EXT = [
  {
    id: 'er01',
    moduleId: 1,
    title: 'O regresso aos mercados municipais em Portugal',
    genre: 'Crónica urbana · PT-PT',
    estMinutes: 7,
    text: `Durante vários anos, os supermercados modernos pareciam destinados a substituir definitivamente os antigos mercados municipais portugueses. Contudo, de norte a sul do país — do renovado Mercado do Bolhão, no Porto, ao Mercado do Livramento, em Setúbal —, assiste-se hoje a um regresso entusiástico dos clientes às bancas tradicionais.

Ao sábado de manhã, famílias jovens, reformados e chefes de cozinha misturam-se pelos corredores em busca de peixe fresco da costa, legumes da época e pão cozido em forno de lenha. "Aqui sabemos exatamente de onde vêm os produtos e ainda trocamos receitas com quem nos atende", conta Helena, moradora em Setúbal que vai às compras ao mercado todas as semanas há mais de quinze anos.

Para atrair também quem trabalha durante a semana, várias câmaras municipais alargaram os horários de abertura, criaram zonas de restauração onde se podem provar petiscos regionais e passaram a aceitar pagamentos por multibanco e MB Way em quase todas as bancas.`,
    questions: [
      {
        id: 'er01_q1', skillTag: 'leitura_ideia_principal', errorId: 'ext_crase_quotidiano',
        prompt: 'Qual é a tendência atual descrita no texto?',
        options: [
          'O encerramento dos mercados tradicionais devido aos supermercados.',
          'A revitalização dos mercados municipais em Portugal e o regresso de vários públicos.',
          'A proibição de pagar com cartão nas bancas de peixe.',
          'O aumento do preço do pão cozido em forno de lenha.'
        ],
        answer: 1,
        explanation: 'El texto describe cómo los mercados municipales han recuperado clientes gracias a productos frescos, trato cercano y modernización.'
      },
      {
        id: 'er01_q2', skillTag: 'leitura_detalhe', errorId: 'ext_falsos_amigos_pt',
        prompt: 'O que valoriza Helena ao fazer compras no mercado tradicional?',
        options: [
          'Os descontos automáticos das grandes cadeias.',
          'Conhecer a origem dos alimentos e conversar com os vendedores sobre receitas.',
          'Poder fazer as compras durante a madrugada.',
          'Comprar apenas comida pré-cozinhada.'
        ],
        answer: 1,
        explanation: 'Helena destaca saber de dónde proceden los productos e intercambiar recetas con los comerciantes.'
      },
      {
        id: 'er01_q3', skillTag: 'leitura_detalhe', errorId: 'ext_expressoes_dar_andar',
        prompt: 'Que medidas ajudaram a atrair clientes que trabalham durante a semana?',
        options: [
          'Fechar os mercados aos sábados.',
          'Alargar horários, abrir zonas de petiscos e aceitar multibanco e MB Way.',
          'Vender apenas pela internet.',
          'Transferir os mercados para fora das cidades.'
        ],
        answer: 1,
        explanation: 'Tercer párrafo: ampliación de horarios, zonas de tapas ("petiscos") y pagos electrónicos (Multibanco y MB Way).'
      },
      {
        id: 'er01_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_falsos_amigos_pt',
        prompt: 'No texto, a palavra "bancas" refere-se a:',
        options: ['Bancos financeiros', 'Os postos / mesas de venda dentro do mercado', 'Cadeiras de jardim', 'Caixas multibanco'],
        answer: 1,
        explanation: '"Banca" en un mercado = puesto de venta.'
      }
    ]
  },
  {
    id: 'er02',
    moduleId: 2,
    title: 'Um fim de semana inesquecível nas Aldeias do Xisto',
    genre: 'Relato de viagem · PT-PT',
    estMinutes: 6,
    text: `No último feriado de outono, eu e três amigos decidimos fugir do ritmo acelerado de Lisboa e fomos passar três dias às Aldeias do Xisto, na Serra da Lousã. Apanhámos o comboio até Coimbra na sexta-feira à tarde e, depois, alugámos um carro para subir pelas estradas sinuosas cobertas de castanheiros dourados.

Ficámos alojados numa casa de pedra recuperada na aldeia de Talasnal. Quando chegámos, já estava a escurecer e a lareira tinha sido acesa pela proprietária, que nos trouxe queijo da serra, broa de milho e mel local para o lanche. No sábado, acordámos cedo e caminhámos doze quilómetros por trilhos de montanha até à aldeia vizinha, onde almoçámos chanfana — um prato tradicional delicioso.

Apesar de termos apanhado alguma chuva no domingo de manhã, voltámos a Lisboa completamente renovados. Ultimamente temos andado todos muito cansados do trabalho e aquela pausa no silêncio da serra soube-nos mesmo bem!`,
    questions: [
      {
        id: 'er02_q1', skillTag: 'leitura_detalhe', errorId: 'ext_acento_amos',
        prompt: 'Como chegaram os amigos às Aldeias do Xisto a partir de Lisboa?',
        options: [
          'Foram diretamente de avião até à Serra da Lousã.',
          'Apanharam o comboio até Coimbra e depois alugaram um carro.',
          'Foram a pé desde Lisboa.',
          'Viajaram de barco pelo rio Mondego.'
        ],
        answer: 1,
        explanation: 'Primer párrafo: tren hasta Coimbra y coche alquilado para subir a la sierra.'
      },
      {
        id: 'er02_q2', skillTag: 'leitura_detalhe', errorId: 'ext_irregulares_passado',
        prompt: 'O que tinha preparado a proprietária da casa antes de os amigos chegarem?',
        options: [
          'Tinha organizado um concerto de fado.',
          'Tinha acendido a lareira e ofereceu-lhes produtos regionais para o lanche.',
          'Tinha reservado bilhetes de museu.',
          'Tinha deixado apenas a chave na caixa do correio.'
        ],
        answer: 1,
        explanation: 'La chimenea ("lareira") ya estaba encendida y les llevó queso, pan de maíz ("broa") y miel.'
      },
      {
        id: 'er02_q3', skillTag: 'leitura_vocabulario', errorId: 'ext_falsos_amigos_pt',
        prompt: 'No final do texto, a expressão tipicamente portuguesa "soube-nos mesmo bem" significa:',
        options: [
          'Tivemos de estudar muito.',
          'Fez-nos muito bem / foi extremamente agradável.',
          'Custou-nos muito dinheiro.',
          'Deixou-nos cansados.'
        ],
        answer: 1,
        explanation: '"Saber bem" (de sabor/sensación) = sentar de maravilla / resultar muy agradable.'
      },
      {
        id: 'er02_q4', skillTag: 'leitura_detalhe', errorId: 'ext_ppc_europeu',
        prompt: 'Porque precisavam tanto daquela pausa na montanha?',
        options: [
          'Porque estavam a mudar de casa.',
          'Porque ultimamente tinham andado todos muito cansados do trabalho.',
          'Porque o comboio de Lisboa estava em greve.',
          'Porque queriam comprar uma casa de pedra.'
        ],
        answer: 1,
        explanation: 'Última frase: últimamente andaban todos muy cansados del trabajo.'
      }
    ]
  },
  {
    id: 'er03',
    moduleId: 3,
    title: 'Como funciona o passe Navegante na Área Metropolitana de Lisboa',
    genre: 'Guia prático · Transportes PT-PT',
    estMinutes: 6,
    text: `Quem vive ou estuda na Área Metropolitana de Lisboa dispõe de um sistema integrado de transportes públicos muito prático: o cartão Navegante. Com um único passe mensal de 40 euros — ou 30 euros se circular apenas dentro de um município —, o passageiro pode utilizar ilimitadamente o metro, os autocarros da Carris, os elétricos, os comboios suburbanos da CP e os barcos que atravessam o rio Tejo.

Para pedir o cartão personalizado, o interessado tem de dirigir-se a um posto de atendimento ou fazer o pedido online, apresentando o documento de identificação e uma fotografia tipo passe. O cartão fica pronto em poucos dias úteis e pode ser carregado todos os meses em qualquer caixa Multibanco, nas bilheteiras do metro ou através de uma aplicação no telemóvel.

Além disso, existe o passe Navegante Família, que permite que todos os membros do mesmo agregado familiar paguem, no máximo, o equivalente a dois passes mensais, independentemente do número de filhos. Para estudantes até aos 23 anos, o passe passou recentemente a ser gratuito, incentivando o uso de transportes sustentáveis desde cedo.`,
    questions: [
      {
        id: 'er03_q1', skillTag: 'leitura_detalhe', errorId: 'ext_lexico_transportes_tech',
        prompt: 'Qual é a diferença entre o passe de 30 euros e o de 40 euros?',
        options: [
          'O de 30 euros só serve para o metro e não para autocarros.',
          'O de 30 euros é válido num único município; o de 40 euros cobre toda a Área Metropolitana.',
          'O de 40 euros inclui voos domésticos em Portugal.',
          'O de 30 euros só pode ser usado aos fins de semana.'
        ],
        answer: 1,
        explanation: '30 € = un municipio (Navegante Municipal); 40 € = toda el Área Metropolitana de Lisboa.'
      },
      {
        id: 'er03_q2', skillTag: 'leitura_detalhe', errorId: 'ext_ter_de_pt',
        prompt: 'Onde pode o utilizador carregar mensalmente o cartão Navegante?',
        options: [
          'Apenas na Câmara Municipal.',
          'Em caixas Multibanco, nas bilheteiras do metro ou numa aplicação de telemóvel.',
          'Exclusivamente nos correios (CTT).',
          'Só através de transferência bancária internacional.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: Multibanco, taquillas del metro o aplicación móvil.'
      },
      {
        id: 'er03_q3', skillTag: 'leitura_detalhe', errorId: 'ext_estar_a_inf',
        prompt: 'Que benefício especial existe para estudantes até aos 23 anos?',
        options: [
          'Têm 10% de desconto no verão.',
          'O passe mensal passou a ser gratuito.',
          'Podem viajar apenas nos barcos do Tejo.',
          'Só pagam metade nos feriados.'
        ],
        answer: 1,
        explanation: 'Última frase: gratuito para estudiantes hasta los 23 años.'
      },
      {
        id: 'er03_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_lexico_compras_comida',
        prompt: 'A expressão "agregado familiar" significa:',
        options: [
          'Um grupo de amigos da mesma turma.',
          'O conjunto de pessoas da mesma família que vivem na mesma casa.',
          'A associação de moradores do bairro.',
          'Os motoristas da empresa de transportes.'
        ],
        answer: 1,
        explanation: '"Agregado familiar" = unidad familiar / hogar (término administrativo muy común en Portugal).'
      }
    ]
  },
  {
    id: 'er04',
    moduleId: 4,
    title: 'Os cafés históricos: de Lisboa a Coimbra e ao Porto',
    genre: 'Cultura portuguesa · PT-PT',
    estMinutes: 6,
    text: `Em Portugal, ir ao café é muito mais do que beber uma bebida quente: é um ritual diário de convívio, leitura e conversa. De manhã cedo, ao balcão, ouve-se uma verdadeira melodia de pedidos específicos: "Queria uma bica cheia, se faz favor", em Lisboa; "Um cimbalino curto", no Porto; "Um galão escuro" ou "Uma meia de leite e uma torrada".

Alguns cafés históricos preservam há mais de um século a memória intelectual das cidades. A Brasileira do Chiado, onde Fernando Pessoa costumava sentar-se, o Café Majestic, na Rua de Santa Catarina no Porto, ou o Café Santa Cruz, instalado numa antiga igreja em Coimbra, continuam a receber tanto habitantes locais como viajantes curiosos.

Embora hoje muitas pessoas entrem num café para trabalhar no portátil com wi-fi gratuito, os empregados mais experientes lembram com carinho os tempos em que ninguém olhava para um ecrã e os clientes debatiam política, futebol e literatura durante horas a fio, apenas com uma chávena de café à frente.`,
    questions: [
      {
        id: 'er04_q1', skillTag: 'leitura_detalhe', errorId: 'ext_cortesia_portugal',
        prompt: 'Como se chama frequentemente o café expresso no Porto e em Lisboa, respetivamente?',
        options: [
          'Bica no Porto e galão em Lisboa.',
          'Cimbalino no Porto e bica em Lisboa.',
          'Meia de leite no Porto e torrada em Lisboa.',
          'Chávena no Porto e cafetaria em Lisboa.'
        ],
        answer: 1,
        explanation: 'Primer párrafo: "bica" en Lisboa y "cimbalino" en Oporto.'
      },
      {
        id: 'er04_q2', skillTag: 'leitura_detalhe', errorId: 'ext_voce_em_portugal',
        prompt: 'Que característica singular tem o Café Santa Cruz em Coimbra?',
        options: [
          'Fica no topo de uma torre medieval.',
          'Funciona dentro de uma antiga igreja.',
          'É proibido levar livros para lá.',
          'Foi inaugurado apenas no ano passado.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: instalado en una antigua iglesia en Coimbra.'
      },
      {
        id: 'er04_q3', skillTag: 'leitura_inferencia', errorId: 'ext_lexico_transportes_tech',
        prompt: 'Que contraste apontam os empregados mais antigos no último parágrafo?',
        options: [
          'Antes o café era mais caro do que hoje.',
          'Antigamente os clientes conversavam horas em grupo sem ecrãs; hoje muitos trabalham individualmente no portátil.',
          'Hoje já ninguém bebe café em Portugal.',
          'Antes não existiam cafés no Porto.'
        ],
        answer: 1,
        explanation: 'Contrastan las tertulias de antaño sin pantallas con el uso actual de portátiles y wifi.'
      },
      {
        id: 'er04_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_lexico_compras_comida',
        prompt: 'Em Portugal, "uma chávena" é:',
        options: ['Um copo alto de vidro', 'Uma xícara (taza) de café ou chá', 'Um prato fundo', 'Uma garrafa de água'],
        answer: 1,
        explanation: '"Chávena" (PT-PT) = taza (en Brasil: "xícara").'
      }
    ]
  },
  {
    id: 'er05',
    moduleId: 5,
    title: 'Guia de boas-vindas para estudantes Erasmus em Coimbra',
    genre: 'Texto informativo · Universidade PT-PT',
    estMinutes: 7,
    text: `Bem-vindo à cidade dos estudantes! Antes de começares as aulas na Universidade de Coimbra — uma das mais antigas da Europa, fundada em 1290 —, convém que trates de alguns passos essenciais logo na primeira semana para que a tua estadia corra sem sobressaltos.

Em primeiro lugar, marca atendimento na Loja do Cidadão ou nas Finanças caso precises de obter o Número de Identificação Fiscal (NIF), indispensável para abrir conta bancária, assinar contrato de arrendamento ou pedir fatura de telemóvel. Em segundo lugar, inscreve-te no centro de saúde da tua área de residência com o Cartão Europeu de Seguro de Doença, para que possas ser atendido rapidamente se ficares doente.

Quanto à vida académica, não te surpreendas se vires estudantes vestidos com trajes negros tradicionais — a famosa capa e batina — ou se ouvires grupos de fado de Coimbra nas escadarias históricas à noite. Embora o ritmo das aulas seja exigente, aproveita também as associações culturais, as cantinas universitárias económicas e as caminhadas junto ao rio Mondego.`,
    questions: [
      {
        id: 'er05_q1', skillTag: 'leitura_detalhe', errorId: 'ext_pres_conj_irregulares',
        prompt: 'Para que serve o NIF (Número de Identificação Fiscal) mencionado no guia?',
        options: [
          'Apenas para entrar gratuitamente na Biblioteca Joanina.',
          'Para abrir conta bancária, arrendar casa ou contratar serviços como telemóvel.',
          'Para substituir o passaporte nas viagens aéreas.',
          'Para obter o traje académico tradicional.'
        ],
        answer: 1,
        explanation: 'El NIF es indispensable en Portugal para banco, alquiler y servicios.'
      },
      {
        id: 'er05_q2', skillTag: 'leitura_detalhe', errorId: 'ext_embora_talvez_pt',
        prompt: 'O que deve apresentar um estudante europeu para se inscrever no centro de saúde?',
        options: [
          'Apenas o bilhete de comboio.',
          'O Cartão Europeu de Seguro de Doença.',
          'Uma carta do reitor da universidade.',
          'Um contrato de trabalho a tempo inteiro.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: inscribirse con la Tarjeta Sanitaria Europea ("Cartão Europeu de Seguro de Doença").'
      },
      {
        id: 'er05_q3', skillTag: 'leitura_detalhe', errorId: 'ext_opiniao_negativa_pt',
        prompt: 'Que tradição académica típica de Coimbra é descrita no terceiro parágrafo?',
        options: [
          'Os elétricos amarelos do centro.',
          'O traje académico negro (capa e batina) e o fado de Coimbra cantado à noite.',
          'As corridas de barcos no mar.',
          'As festas de São João em janeiro.'
        ],
        answer: 1,
        explanation: 'Menciona la capa e batina y los grupos de fado de Coimbra.'
      },
      {
        id: 'er05_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_falsos_amigos_pt',
        prompt: 'A expressão "corra sem sobressaltos" significa:',
        options: [
          'Que aconteça muito depressa.',
          'Que decorra tranquilamente, sem imprevistos desagradáveis.',
          'Que tenha muitas corridas desportivas.',
          'Que termine antes do previsto.'
        ],
        answer: 1,
        explanation: '"Sem sobressaltos" = sin sobresaltos / sin contratiempos.'
      }
    ]
  },
  {
    id: 'er06',
    moduleId: 6,
    title: 'Carta de uma leitora sobre as praias fluviais do interior',
    genre: 'Carta ao jornal · PT-PT',
    estMinutes: 6,
    text: `Exmo. Senhor Diretor,

Li com grande interesse a reportagem publicada no domingo passado sobre a sobrelotação das praias do litoral durante o mês de agosto. Escrevo-lhe para partilhar uma alternativa que, infelizmente, ainda passa despercebida a muitos portugueses e turistas: as nossas magníficas praias fluviais do interior.

Se as pessoas conhecessem melhor regiões como o Médio Tejo, a Beira Interior ou o Alentejo interior, descobririam águas cristalinas, sombras naturais, vigilância com Bandeira Azul e restaurantes familiares onde se come maravilhosamente por metade do preço da costa. No verão passado, a minha família trocou o Algarve por uma semana junto à albufeira do Azibo, em Trás-os-Montes, e foi das melhores férias que já tivemos!

Quem me dera que as campanhas de turismo promovessem mais estes destinos durante todo o ano. Além de aliviarem a pressão ambiental nas zonas costeiras, ajudariam a dinamizar pequenas vilas do interior que tanto precisam de visitantes.

Com os melhores cumprimentos,
Teresa Magalhães`,
    questions: [
      {
        id: 'er06_q1', skillTag: 'leitura_objetivo', errorId: 'ext_imp_conj_sse',
        prompt: 'Com que objetivo escreveu Teresa esta carta ao diretor do jornal?',
        options: [
          'Para criticar os restaurantes do Algarve.',
          'Para divulgar as praias fluviais do interior como alternativa tranquila e sustentável ao litoral sobrelotado.',
          'Para pedir o encerramento das praias da costa em agosto.',
          'Para reclamar de um hotel onde ficou alojada.'
        ],
        answer: 1,
        explanation: 'Propone las playas fluviales del interior como alternativa de calidad frente a la masificación costera.'
      },
      {
        id: 'er06_q2', skillTag: 'leitura_detalhe', errorId: 'ext_como_se_quem_me_dera',
        prompt: 'Que vantagens das praias fluviais destaca a leitora?',
        options: [
          'Ondas gigantes para surfe profissional.',
          'Águas limpas, sombras naturais, Bandeira Azul e restauração familiar mais acessível.',
          'Grandes parques aquáticos temáticos.',
          'Proximidade imediata do aeroporto de Lisboa.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: aguas cristalinas, sombra natural, Bandera Azul y restaurantes a mitad de precio.'
      },
      {
        id: 'er06_q3', skillTag: 'leitura_detalhe', errorId: 'ext_conectores_pt',
        prompt: 'Que duplo benefício traria uma maior promoção turística do interior?',
        options: [
          'Reduzir a pressão ambiental na costa e dinamizar economicamente as pequenas vilas do interior.',
          'Baixar o preço dos bilhetes de avião e construir autoestradas.',
          'Aumentar o turismo apenas no mês de agosto.',
          'Fechar as praias da costa aos estrangeiros.'
        ],
        answer: 0,
        explanation: 'Tercer párrafo: aliviar la presión ambiental costera y dinamizar los pueblos del interior.'
      },
      {
        id: 'er06_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_lexico_compras_comida',
        prompt: 'No texto, "praias fluviais" são praias situadas:',
        options: ['No oceano Atlântico', 'Em rios ou albufeiras (rios e lagos do interior)', 'Apenas nas ilhas dos Açores', 'Em piscinas fechadas'],
        answer: 1,
        explanation: '"Praia fluvial" = playa de río o embalse ("albufeira").'
      }
    ]
  },
  {
    id: 'er07',
    moduleId: 7,
    title: 'Aviso de campanha de recolha do Banco Alimentar',
    genre: 'Folheto informativo · Voluntariado PT-PT',
    estMinutes: 6,
    text: `Nos dias 29 e 30 de novembro realiza-se mais uma campanha nacional de recolha de alimentos do Banco Alimentar Contra a Fome em mais de 2.000 supermercados de todo o país.

Como participar como voluntário: Se tiveres mais de 16 anos e puderes dedicar apenas três horas do teu fim de semana, inscreve-te no nosso portal até quinta-feira. Assim que escolheres a loja e o turno que te der mais jeito, receberás um e-mail com todas as indicações. No dia da campanha, basta apresentares-te ao responsável da equipa para receberes o colete identificativo e os sacos da campanha.

Como contribuir com alimentos: Ao fazeres as tuas compras, podes colocar no carrinho produtos não perecíveis — sobretudo leite, azeite, arroz, massa, leguminosas em conserva e papas infantis — e entregá-los aos voluntários à saída. Caso não possas deslocar-te a um supermercado, poderás igualmente doar vales online até ao dia 7 de dezembro. Cada pequeno gesto faz uma diferença real!`,
    questions: [
      {
        id: 'er07_q1', skillTag: 'leitura_detalhe', errorId: 'ext_fut_conj_quando_se',
        prompt: 'Qual é o tempo mínimo de dedicação pedido aos voluntários durante o fim de semana?',
        options: ['Todo o fim de semana.', 'Apenas três horas.', 'Uma semana inteira.', 'Doze horas seguidas.'],
        answer: 1,
        explanation: 'Segundo párrafo: "puderes dedicar apenas três horas do teu fim de semana".'
      },
      {
        id: 'er07_q2', skillTag: 'leitura_detalhe', errorId: 'ext_inf_pessoal_pt',
        prompt: 'Que tipo de alimentos pede sobretudo a campanha?',
        options: [
          'Peixe fresco e gelados.',
          'Produtos não perecíveis como leite, azeite, arroz, massa e conservas.',
          'Apenas fruta fresca da época.',
          'Refeições quentes já cozinhadas.'
        ],
        answer: 1,
        explanation: 'Tercer párrafo: productos no perecederos (leche, aceite, arroz, pasta, legumbres en conserva, papillas).'
      },
      {
        id: 'er07_q3', skillTag: 'leitura_detalhe', errorId: 'ext_pres_conj_irregulares',
        prompt: 'Como pode colaborar quem não conseguir ir fisicamente a um supermercado?',
        options: [
          'Não pode colaborar nesta edição.',
          'Pode doar vales através da internet até 7 de dezembro.',
          'Tem de enviar uma carta pelos CTT.',
          'Pode entregar alimentos apenas em janeiro.'
        ],
        answer: 1,
        explanation: '"Caso não possas deslocar-te..., poderás igualmente doar vales online até ao dia 7 de dezembro."'
      },
      {
        id: 'er07_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_falsos_amigos_pt',
        prompt: 'Na lista de compras do texto, "massa" (em português) significa:',
        options: ['Carne picada', 'Massa alimentícia (esparguete, macarrão, etc.)', 'Manteiga', 'Azeite'],
        answer: 1,
        explanation: '"Massa" = pasta alimenticia (recuerda que "pasta" en PT es carpeta/maletín o pasta de dientes!).'
      }
    ]
  },
  {
    id: 'er08',
    moduleId: 8,
    title: 'E-mail de confirmação de entrevista de emprego no Porto',
    genre: 'Correspondência profissional · PT-PT',
    estMinutes: 6,
    text: `Caro Miguel Santos,

Agradecemos a sua candidatura à vaga de Técnico de Apoio ao Cliente Bilíngue (Português/Espanhol) na nossa sede no Porto. Temos o prazer de o informar de que o seu currículo foi selecionado para a fase de entrevista.

Gostaríamos de o convidar para uma entrevista presencial na próxima quinta-feira, dia 19, às 10h30, no nosso escritório na Avenida da Boavista, n.º 1420, 4.º andar (a cinco minutos a pé da estação de metro Casa da Música). A entrevista terá a duração aproximada de quarenta minutos e nela participarão a coordenadora da equipa e um representante dos Recursos Humanos.

Pedimos-lhe que nos confirme a sua disponibilidade até amanhã às 17h00, respondendo a este e-mail. Caso este horário não lhe dê jeito, indique-nos por favor duas alternativas na sexta-feira para podermos reagendar. Traga consigo o seu documento de identificação e, se possível, cópia do certificado de língua portuguesa.

Com os melhores cumprimentos,
Rita Vasconcelos — Recursos Humanos`,
    questions: [
      {
        id: 'er08_q1', skillTag: 'leitura_detalhe', errorId: 'ext_enclise_pt_padrao',
        prompt: 'Onde e quando está marcada a entrevista do Miguel?',
        options: [
          'Online, na sexta-feira às 17h00.',
          'Presencialmente no Porto (Av. da Boavista), na quinta-feira dia 19 às 10h30.',
          'Em Lisboa, na estação do Oriente.',
          'Na quinta-feira à tarde, com duração de duas horas.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: presencial en la Av. da Boavista (Oporto), jueves 19 a las 10h30 (~40 min).'
      },
      {
        id: 'er08_q2', skillTag: 'leitura_detalhe', errorId: 'ext_expressoes_dar_andar',
        prompt: 'O que deve fazer o Miguel se não puder comparecer na quinta-feira?',
        options: [
          'Desistir automaticamente da vaga.',
          'Aparecer sem aviso noutro dia.',
          'Propor duas alternativas de horário na sexta-feira por e-mail.',
          'Telefonar para a estação Casa da Música.'
        ],
        answer: 2,
        explanation: 'Tercer párrafo: indicar dos alternativas el viernes para reprogramar ("reagendar").'
      },
      {
        id: 'er08_q3', skillTag: 'leitura_detalhe', errorId: 'ext_connosco_consigo',
        prompt: 'Que documentos lhe pedem para levar consigo à entrevista?',
        options: [
          'Apenas o cartão Navegante.',
          'Documento de identificação e, se possível, cópia do certificado de português.',
          'Três cartas de recomendação autenticadas.',
          'O contrato de arrendamento da casa.'
        ],
        answer: 1,
        explanation: '"Traga consigo o seu documento de identificação e, se possível, cópia do certificado de língua portuguesa."'
      },
      {
        id: 'er08_q4', skillTag: 'leitura_gramatica', errorId: 'ext_connosco_consigo',
        prompt: 'Na frase "Traga consigo o seu documento", a palavra "consigo" significa:',
        options: ['Comigo', 'Com o senhor / com você (consigo mesmo)', 'Connosco', 'Com os entrevistadores'],
        answer: 1,
        explanation: 'En PT-PT, "consigo" se usa tanto con valor reflexivo ("lleve consigo") como formal ("falar consigo").'
      }
    ]
  },
  {
    id: 'er09',
    moduleId: 9,
    title: 'Açores: o arquipélago verde no meio do Atlântico',
    genre: 'Guia de viagem · PT-PT',
    estMinutes: 6,
    text: `Situados a cerca de duas horas e meia de voo de Lisboa, os Açores são compostos por nove ilhas vulcânicas que encantam quem procura natureza em estado puro. Embora São Miguel seja a maior e mais visitada — célebre pelas lagoas das Sete Cidades e pelas termas quentes das Furnas —, cada ilha tem uma identidade própria: o Pico alberga a montanha mais alta de Portugal (2.351 metros) e vinhas classificadas pela UNESCO, enquanto a Terceira se distingue pelo centro histórico colorido de Angra do Heroísmo.

Uma dica fundamental para quem visita o arquipélago diz respeito à meteorologia: nos Açores é comum viver "as quatro estações num só dia". Por isso, mesmo em pleno julho, convém levar sempre na mochila um impermeável leve, calçado confortável para trilhos e fato de banho para aproveitar as piscinas naturais de lava ou as águas termais.

Na gastronomia local destacam-se o cozido das Furnas — cozinhado lentamente debaixo da terra graças ao calor vulcânico —, o ananás cultivado em estufas de vidro, o chá da única plantação europeia e o excelente queijo da ilha de São Jorge.`,
    questions: [
      {
        id: 'er09_q1', skillTag: 'leitura_detalhe', errorId: 'ext_artigo_possessivo',
        prompt: 'Onde fica o ponto mais alto de Portugal segundo o texto?',
        options: ['Na Serra da Estrela.', 'Na ilha do Pico, nos Açores (2.351 metros).', 'Na ilha de São Miguel.', 'Na ilha da Madeira.'],
        answer: 1,
        explanation: 'El volcán de la isla de Pico (2.351 m) es la montaña más alta de Portugal (la Serra da Estrela es la más alta del continente).'
      },
      {
        id: 'er09_q2', skillTag: 'leitura_detalhe', errorId: 'ext_lexico_compras_comida',
        prompt: 'Porque aconselha o guia levar impermeável mesmo no mês de julho?',
        options: [
          'Porque neva todos os dias no verão.',
          'Porque o tempo muda muito depressa ("quatro estações num só dia").',
          'Porque é obrigatório para entrar nos museus.',
          'Porque não existem lojas nas ilhas.'
        ],
        answer: 1,
        explanation: 'El clima atlántico insular es muy cambiante incluso en verano.'
      },
      {
        id: 'er09_q3', skillTag: 'leitura_detalhe', errorId: 'ext_lexico_compras_comida',
        prompt: 'Como é preparado o famoso "cozido das Furnas"?',
        options: [
          'Assado num forno elétrico moderno.',
          'Cozinhado lentamente debaixo da terra usando o calor vulcânico.',
          'Servido sempre frio em saladas.',
          'Preparado apenas com peixe cru.'
        ],
        answer: 1,
        explanation: 'Se introduce en ollas bajo tierra aprovechando el calor geotérmico de las fumarolas de Furnas.'
      },
      {
        id: 'er09_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_lexico_compras_comida',
        prompt: 'Em Portugal, "fato de banho" significa:',
        options: ['Toalha de mesa', 'Bañador / traje de baño', 'Roupão de inverno', 'Fato de casamento'],
        answer: 1,
        explanation: '"Fato de banho" = bañador en PT-PT (en Brasil: "maiô / sunga").'
      }
    ]
  },
  {
    id: 'er10',
    moduleId: 10,
    title: 'Como funciona a linha SNS 24 em Portugal',
    genre: 'Serviço público · Saúde PT-PT',
    estMinutes: 6,
    text: `Quando surge um problema de saúde não urgente em Portugal — como febre persistente, uma gripe forte ou dúvidas sobre medicação —, o primeiro passo recomendado não é correr imediatamente para as urgências de um hospital, mas sim ligar para a linha gratuita SNS 24 (808 24 24 24).

O serviço funciona 24 horas por dia, todos os dias do ano, e é atendido por enfermeiros qualificados. Após fazerem várias perguntas sobre os sintomas e o historial clínico do utente, os profissionais avaliam a gravidade da situação e indicam o encaminhamento mais adequado: cuidados em casa, marcação prioritária no centro de saúde ou ida às urgências hospitalares.

Quem segue o encaminhamento da linha SNS 24 beneficia de atendimento mais organizado e evita longas horas de espera desnecessárias nas urgências. Além do apoio telefónico, o portal e a aplicação SNS 24 permitem consultar receitas eletrónicas, boletim de vacinas e marcar consultas diretamente no telemóvel.`,
    questions: [
      {
        id: 'er10_q1', skillTag: 'leitura_detalhe', errorId: 'ext_ter_de_pt',
        prompt: 'Quem atende as chamadas telefónicas na linha SNS 24?',
        options: [
          'Operadores automáticos sem formação médica.',
          'Enfermeiros qualificados disponíveis 24 horas por dia.',
          'Apenas farmacêuticos no horário laboral.',
          'Voluntários de associações de bairro.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: atendido por enfermeros cualificados las 24 horas del día.'
      },
      {
        id: 'er10_q2', skillTag: 'leitura_detalhe', errorId: 'ext_ficar_haver_pt',
        prompt: 'Qual é uma vantagem prática de ligar primeiro para o SNS 24 em casos não urgentes?',
        options: [
          'Receber medicamentos gratuitos ao domicílio em dez minutos.',
          'Obter triagem adequada e evitar horas de espera desnecessárias nas urgências hospitalares.',
          'Não precisar nunca mais de ir ao centro de saúde.',
          'Escolher um hospital privado sem custos.'
        ],
        answer: 1,
        explanation: 'Permite evaluación inicial, derivación prioritaria al centro de salud y evita colas innecesarias en urgencias.'
      },
      {
        id: 'er10_q3', skillTag: 'leitura_detalhe', errorId: 'ext_lexico_transportes_tech',
        prompt: 'Que funcionalidades oferece a aplicação móvel SNS 24?',
        options: [
          'Comprar bilhetes de transportes públicos.',
          'Consultar receitas eletrónicas, vacinas e marcar consultas.',
          'Pagar impostos nas Finanças.',
          'Reservar quartos de hotel.'
        ],
        answer: 1,
        explanation: 'Última frase: recetas electrónicas, cartilla de vacunas y citas médicas.'
      },
      {
        id: 'er10_q4', skillTag: 'leitura_vocabulario', errorId: 'ext_falsos_amigos_pt',
        prompt: 'Em Portugal, a palavra "utente" (no contexto de saúde ou serviços públicos) significa:',
        options: ['Médico especialista', 'Utilizador / paciente do serviço público', 'Enfermeiro de urgência', 'Diretor do hospital'],
        answer: 1,
        explanation: '"Utente" (y "número de utente") es el término oficial en Portugal para usuario/paciente de la sanidad pública.'
      }
    ]
  },
  {
    id: 'er11',
    moduleId: 11,
    title: 'O sucesso das livrarias-alfarrabistas e das feiras do livro',
    genre: 'Cultura · PT-PT',
    estMinutes: 6,
    text: `Todos os anos, entre finais de maio e meados de junho, o Parque Eduardo VII transforma-se no maior ponto de encontro literário de Lisboa com a Feira do Livro. Ao longo de centenas de pavilhões de madeira, editoras grandes e pequenas apresentam novidades, organizam sessões de autógrafos e oferecem a famosa "Hora H", durante a qual dezenas de títulos selecionados são vendidos com grandes descontos ao final da tarde.

Paralelamente, quem passeia pela Baixa ou pelo Chiado descobre também um património discreto e fascinante: os alfarrabistas — livrarias especializadas em livros antigos, edições esgotadas e obras em segunda mão. Muitos leitores jovens voltaram a frequentar estes espaços não só pelos preços mais acessíveis, mas também pelo prazer de encontrar edições históricas com dedicatórias manuscritas de outras décadas.

Embora o comércio eletrónico tenha crescido significativamente, tanto a Feira do Livro como os alfarrabistas provam que ler em Portugal continua a ser um ato social, feito de passeios ao ar livre, conversas com autores e descobertas inesperadas.`,
    questions: [
      {
        id: 'er11_q1', skillTag: 'leitura_detalhe', errorId: 'ext_conectores_pt',
        prompt: 'O que é a "Hora H" na Feira do Livro de Lisboa?',
        options: [
          'A cerimónia oficial de encerramento da feira.',
          'Um período ao final da tarde com grandes descontos em livros selecionados.',
          'Uma sessão exclusiva para escritores estrangeiros.',
          'A hora em que o parque fecha por causa do calor.'
        ],
        answer: 1,
        explanation: 'Primer párrafo: última hora de la tarde en la que decenas de libros tienen grandes descuentos.'
      },
      {
        id: 'er11_q2', skillTag: 'leitura_vocabulario', errorId: 'ext_falsos_amigos_pt',
        prompt: 'Segundo o texto, o que são "alfarrabistas"?',
        options: [
          'Bibliotecas digitais universitárias.',
          'Livrarias especializadas em livros antigos, raros e em segunda mão.',
          'Editores de revistas científicas.',
          'Cafés literários no parque.'
        ],
        answer: 1,
        explanation: 'En Portugal "alfarrabista" es librero/librería de viejo o libros antiguos.'
      },
      {
        id: 'er11_q3', skillTag: 'leitura_detalhe', errorId: 'ext_conectores_pt',
        prompt: 'Além dos preços mais acessíveis, o que atrai leitores jovens aos alfarrabistas?',
        options: [
          'A venda de computadores portáteis usados.',
          'O encanto de descobrir edições antigas com dedicatórias manuscritas de outras épocas.',
          'A oferta gratuita de café expresso.',
          'A facilidade de entrega em casa em duas horas.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: encontrar ediciones históricas con dedicatorias manuscritas.'
      },
      {
        id: 'er11_q4', skillTag: 'leitura_ideia_principal', errorId: 'ext_conectores_pt',
        prompt: 'Qual é a conclusão do autor no último parágrafo?',
        options: [
          'O comércio eletrónico eliminou as livrarias físicas.',
          'A leitura em Portugal mantém uma forte dimensão social e presencial apesar das compras online.',
          'Só os reformados visitam a Feira do Livro.',
          'A Feira do Livro vai mudar-se para o inverno.'
        ],
        answer: 1,
        explanation: 'Concluye que leer sigue siendo un acto social y presencial muy vivo.'
      }
    ]
  },
  {
    id: 'er12',
    moduleId: 12,
    title: 'O que esperar no dia do exame oficial DEPLE (B1) do CAPLE',
    genre: 'Guia de exame · DEPLE B1',
    estMinutes: 7,
    text: `O DEPLE (Diploma Elementar de Português Língua Estrangeira), certificado pela Universidade de Lisboa através do CAPLE, atesta que o candidato alcançou o nível B1 do Quadro Europeu Comum de Referência. A prova avalia quatro competências essenciais: Compreensão da Leitura, Produção e Interação Escritas, Compreensão do Oral e Produção e Interação Orais.

Na parte escrita, o candidato realiza geralmente duas tarefas de géneros distintos: por exemplo, um e-mail ou carta informal a um amigo e um texto mais estruturado — como uma carta formal de reclamação, um pedido de informações ou um breve texto de opinião. Os examinadores valorizam especialmente a adequação ao destinatário (não misturar "tu" com formas formais), a organização em parágrafos, o uso correto de conectores e o domínio dos tempos verbais, incluindo o conjuntivo.

Para chegar ao dia do exame com confiança, recomenda-se ler notícias portuguesas diariamente, ouvir programas de rádio como a Antena 1 ou a TSF e reservar sempre os últimos cinco minutos de cada texto escrito para rever contrações, acentos (como "-ámos" no passado) e eventuais interferências da língua materna.`,
    questions: [
      {
        id: 'er12_q1', skillTag: 'leitura_detalhe', errorId: 'ext_registo_deple_formal',
        prompt: 'Que entidade certifica oficialmente o exame DEPLE?',
        options: [
          'O Ministério dos Transportes.',
          'A Universidade de Lisboa através do CAPLE.',
          'A Câmara Municipal do Porto.',
          'A Rádio Antena 1.'
        ],
        answer: 1,
        explanation: 'CAPLE (Centro de Avaliação de Português Língua Estrangeira) de la Universidade de Lisboa.'
      },
      {
        id: 'er12_q2', skillTag: 'leitura_detalhe', errorId: 'ext_registo_deple_formal',
        prompt: 'Que erro de registo destacam os examinadores que deve ser evitado na prova escrita?',
        options: [
          'Escrever o texto dividido em três parágrafos.',
          'Misturar tratamento informal ("tu") com fórmulas de tratamento formal no mesmo texto.',
          'Utilizar conectores como "contudo" e "além disso".',
          'Usar o conjuntivo em frases com "embora".'
        ],
        answer: 1,
        explanation: 'La coherencia del registro ("tu" vs formal) es uno de los criterios principales del DEPLE.'
      },
      {
        id: 'er12_q3', skillTag: 'leitura_detalhe', errorId: 'ext_acento_amos',
        prompt: 'O que recomenda o guia fazer nos últimos cinco minutos da prova escrita?',
        options: [
          'Apagar todo o texto e começar de novo.',
          'Rever contrações, acentos (incluindo "-ámos") e possíveis interferências da língua materna.',
          'Escrever mais dois parágrafos à pressa.',
          'Entregar a folha sem reler.'
        ],
        answer: 1,
        explanation: 'Una revisión final de 5 minutos permite eliminar la mayoría de despistes de portuñol y acentuación.'
      },
      {
        id: 'er12_q4', skillTag: 'leitura_detalhe', errorId: 'ext_integracao_deple',
        prompt: 'Quantas competências linguísticas avalia o exame DEPLE no total?',
        options: ['Duas', 'Três', 'Quatro (Leitura, Escrita, Oralidade recetiva e Oralidade produtiva)', 'Seis'],
        answer: 2,
        explanation: 'Evalúa las 4 destrezas oficiales del MCER.'
      }
    ]
  }
];
