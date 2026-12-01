// 12 Textos de Comprensión Lectora B1 (48 preguntas de comprensión, inferencia y vocabulario)

export const READINGS = [
  {
    id: 'r01',
    moduleId: 1,
    title: 'O regresso das livrarias de bairro em Lisboa',
    genre: 'Crónica cultural · PT-PT',
    estMinutes: 7,
    text: `Nos últimos cinco anos, vários bairros de Lisboa assistiram a um fenómeno inesperado: a abertura de pequenas livrarias independentes. Apesar da concorrência das grandes plataformas digitais, muitos leitores voltaram a procurar o contacto humano e o aconselhamento personalizado de um livreiro.

Em Campo de Ourique, a livraria "Papel e Mar" abriu em 2022 e, desde então, tornou-se um ponto de encontro comunitário. Além de vender romances e ensaios de autores lusófonos, o espaço organiza clubes de leitura às quintas-feiras à noite e oficinas de escrita para jovens aos sábados de manhã. "As pessoas não vêm cá apenas comprar um livro; vêm conversar, descobrir autores novos e fazer uma pausa no ritmo acelerado da cidade", explica Inês Carvalho, fundadora do projeto.

Todavia, manter um negócio independente continua a exigir esforço. O aumento das rendas no centro histórico obrigou vários espaços a mudar-se para zonas menos turísticas ou a combinar a venda de livros com uma pequena cafetaria. Mesmo assim, os dados da associação de livreiros mostram que as vendas presenciais cresceram 14% no último ano, provando que o papel ainda está longe de desaparecer.`,
    questions: [
      {
        id: 'r01_q1', skillTag: 'leitura_ideia_principal', errorId: 'err_todavia_falso_conector',
        prompt: 'Qual é o tema central do texto?',
        options: [
          'O encerramento definitivo das livrarias físicas devido à internet.',
          'O renascimento das livrarias independentes de bairro e os seus desafios atuais.',
          'A história das bibliotecas públicas em Portugal no século XX.',
          'A queda das vendas de livros em papel entre os jovens.'
        ],
        answer: 1,
        explanation: 'El texto describe cómo las librerías independientes han resurgido como espacios comunitarios, aunque enfrentan el reto del precio de los alquileres.'
      },
      {
        id: 'r01_q2', skillTag: 'leitura_detalhe', errorId: 'err_regencia_verbos',
        prompt: 'Segundo Inês Carvalho, o que distingue a livraria "Papel e Mar" das compras online?',
        options: [
          'Os preços muito mais baixos do que na internet.',
          'O facto de estar aberta 24 horas por dia.',
          'O contacto pessoal, as conversas e as atividades culturais como clubes de leitura.',
          'A venda exclusiva de livros escolares e técnicos.'
        ],
        answer: 2,
        explanation: 'Inês destaca que los lectores no solo compran libros, sino que buscan conversar, recibir consejo personalizado y participar en clubes de lectura y talleres.'
      },
      {
        id: 'r01_q3', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'No terceiro parágrafo, a palavra "rendas" significa:',
        options: [
          'Tecidos artesanais decorativos.',
          'Alugueres (preço pago pelo espaço comercial).',
          'Impostos sobre livros estrangeiros.',
          'Descontos feitos aos clientes habituais.'
        ],
        answer: 1,
        explanation: 'En Portugal, "renda" (de casa/loja) significa alquiler mensual (en Brasil se usa "aluguel").'
      },
      {
        id: 'r01_q4', skillTag: 'leitura_inferencia', errorId: 'err_todavia_falso_conector',
        prompt: 'Que estratégia adotaram algumas livrarias para enfrentar o custo do espaço?',
        options: [
          'Passaram a vender exclusivamente em plataformas digitais.',
          'Aumentaram o preço dos livros em 14%.',
          'Deslocaram-se para bairros menos turísticos ou integraram uma cafetaria.',
          'Reduziram o horário de abertura apenas para os sábados.'
        ],
        answer: 2,
        explanation: 'El tercer párrafo indica que algunas se mudaron a zonas menos turísticas o combinaron librería con cafetería.'
      }
    ]
  },
  {
    id: 'r02',
    moduleId: 2,
    title: 'Carta de reclamação: Atraso na entrega de encomenda',
    genre: 'Correspondência formal · PT-PT/BR',
    estMinutes: 6,
    text: `Exmos. Senhores,

Venho por este meio apresentar uma reclamação formal relativamente à encomenda n.º 48291, efetuada na vossa loja online no dia 3 de outubro. No momento da compra, foi garantido que a entrega ocorreria num prazo máximo de cinco dias úteis, motivo pelo qual paguei uma taxa adicional de envio expresso.

Contudo, já passaram quase duas semanas e ainda não recebi o produto. Na passada terça-feira, contactei o vosso apoio ao cliente por telefone e a operadora garantiu-me que a transportadora passaria na minha morada no dia seguinte. Fiquei em casa toda a tarde à espera, mas ninguém apareceu nem recebi qualquer notificação por mensagem ou correio eletrónico.

Uma vez que o artigo se destinava a um aniversário que já passou, solicito o cancelamento imediato da encomenda e o reembolso integral do valor pago, incluindo os portes de envio. Caso não obtenha uma resposta até ao final desta semana, verei-me obrigado a apresentar queixa no Livro de Reclamações eletrónico.

Agradeço desde já a vossa atenção.
Com os melhores cumprimentos,
Henrique Matos`,
    questions: [
      {
        id: 'r02_q1', skillTag: 'leitura_detalhe', errorId: 'err_ppc_vs_pps',
        prompt: 'Porque é que Henrique pagou uma taxa extra ao fazer a compra?',
        options: [
          'Para receber um embrulho especial de aniversário.',
          'Para garantir que a encomenda chegaria no máximo em cinco dias úteis.',
          'Para poder devolver o produto gratuitamente.',
          'Porque a morada ficava fora do país.'
        ],
        answer: 1,
        explanation: 'Pagó una tasa adicional de envío exprés porque le garantizaron la entrega en un máximo de 5 días laborables.'
      },
      {
        id: 'r02_q2', skillTag: 'leitura_detalhe', errorId: 'err_discurso_indireto',
        prompt: 'O que aconteceu depois de Henrique telefonar ao apoio ao cliente?',
        options: [
          'A transportadora entregou o produto no dia seguinte de manhã.',
          'Ele não pôde estar em casa na tarde combinada.',
          'Ele esperou toda a tarde, mas a transportadora não apareceu nem enviou aviso.',
          'A empresa devolveu imediatamente o valor dos portes.'
        ],
        answer: 2,
        explanation: 'Henrique se quedó toda la tarde en casa esperando, pero nadie apareció ni recibió notificación.'
      },
      {
        id: 'r02_q3', skillTag: 'leitura_objetivo', errorId: 'err_condicional_cortesia',
        prompt: 'O que pretende Henrique neste momento?',
        options: [
          'Uma nova data de entrega urgente.',
          'Um vale de desconto para uma compra futura.',
          'Cancelar a encomenda e recuperar todo o dinheiro pago, incluindo o envio.',
          'Trocar o produto por outro modelo mais recente.'
        ],
        answer: 2,
        explanation: 'Como el cumpleaños ya pasó, pide la cancelación inmediata y el reembolso íntegro, incluidos los gastos de envío ("portes").'
      },
      {
        id: 'r02_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'Na carta, o termo "portes de envio" refere-se a:',
        options: [
          'Os custos de transporte/envio da encomenda.',
          'As dimensões máximas da caixa.',
          'Os documentos alfandegários.',
          'As portas do armazém da transportadora.'
        ],
        answer: 0,
        explanation: '"Portes de envio" = gastos de envío (en Brasil suele decirse "frete").'
      }
    ]
  },
  {
    id: 'r03',
    moduleId: 3,
    title: 'Teletrabalho e qualidade de vida: um equilíbrio possível?',
    genre: 'Artigo de opinião · PT-BR/PT-PT',
    estMinutes: 7,
    text: `Há alguns anos, trabalhar a partir de casa parecia um privilégio reservado a poucos setores tecnológicos. Hoje, o modelo híbrido — que combina dias no escritório com dias em casa — tornou-se uma realidade para milhões de profissionais em Portugal e no Brasil.

Os defensores do teletrabalho destacam vantagens evidentes: menos horas perdidas no trânsito, maior autonomia na gestão do tempo e facilidade em conciliar a vida profissional com a família. Além disso, diversas empresas verificaram que a produtividade não diminuiu; pelo contrário, em muitos casos aumentou.

No entanto, nem tudo são benefícios. Vários psicólogos alertam para a dificuldade em "desligar" do trabalho quando o computador fica na sala de estar. Sem o contacto presencial diário, alguns trabalhadores sentem isolamento e os funcionários mais jovens queixam-se de aprender menos com os colegas experientes.

Na minha perspetiva, a solução mais sensata não está nos extremos. Se as empresas definirem regras claras sobre horários de desconexão e reservarem dois dias por semana para trabalho presencial em equipa, conseguiremos aproveitar o melhor de ambos os mundos.`,
    questions: [
      {
        id: 'r03_q1', skillTag: 'leitura_opiniao', errorId: 'err_pero_entonces_portunhol',
        prompt: 'Qual é a posição final do autor sobre o teletrabalho?',
        options: [
          'Defende o regresso total ao escritório cinco dias por semana.',
          'Acredita que o trabalho 100% remoto é sempre a melhor opção.',
          'Apoia um modelo híbrido equilibrado com limites claros de horário.',
          'Considera que o teletrabalho reduz sempre a produtividade.'
        ],
        answer: 2,
        explanation: 'El autor rechaza los extremos y propone un modelo híbrido con dos días presenciales y reglas claras de desconexión.'
      },
      {
        id: 'r03_q2', skillTag: 'leitura_detalhe', errorId: 'err_falsos_amigos_lexico',
        prompt: 'Segundo o texto, qual é um problema específico sentido pelos trabalhadores mais jovens no regime remoto?',
        options: [
          'Gastar demasiado dinheiro em transportes públicos.',
          'Ter menos oportunidades de aprender diretamente com colegas mais experientes.',
          'Não ter acesso à internet rápida em casa.',
          'Trabalhar menos horas do que o exigido por lei.'
        ],
        answer: 1,
        explanation: 'En el tercer párrafo se menciona que los jóvenes se quejan de aprender menos sin el contacto diario con colegas experimentados.'
      },
      {
        id: 'r03_q3', skillTag: 'leitura_coesao', errorId: 'err_pero_entonces_portunhol',
        prompt: 'Que relação estabelece a expressão "No entanto" no início do terceiro parágrafo?',
        options: [
          'Consequência lógica do parágrafo anterior.',
          'Oposição/contraste entre as vantagens e as desvantagens do teletrabalho.',
          'Exemplificação das vantagens económicas.',
          'Conclusão definitiva do texto.'
        ],
        answer: 1,
        explanation: '"No entanto" (= sin embargo) introduce la contraparte negativa tras exponer las ventajas.'
      },
      {
        id: 'r03_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'Neste contexto, o verbo "desligar" significa:',
        options: [
          'Terminar uma chamada telefónica.',
          'Desconectar-se mentalmente das tarefas profissionais após o horário laboral.',
          'Despedir-se da empresa.',
          'Perder a ligação à rede elétrica.'
        ],
        answer: 1,
        explanation: '"Desligar do trabalho" significa desconectar mentalmente fuera del horario laboral.'
      }
    ]
  },
  {
    id: 'r04',
    moduleId: 4,
    title: 'Voluntariado ambiental nas ilhas de Cabo Verde',
    genre: 'Reportagem · Lusofonia',
    estMinutes: 7,
    text: `Todos os verões, dezenas de voluntários de vários países viajam até à ilha da Boa Vista, em Cabo Verde, com uma missão especial: proteger as tartarugas marinhas da espécie Caretta caretta. Entre junho e outubro, milhares de fêmeas regressam às praias onde nasceram para pôr os seus ovos na areia.

O trabalho dos voluntários começa geralmente depois do pôr do sol. Em pequenos grupos guiados por biólogos locais, eles percorrem quilómetros de praia em silêncio e sem usar lanternas de luz branca, para que os animais não se assustem nem mudem de rumo. Quando encontram um ninho em zonas de risco — perto da maré alta ou de áreas iluminadas —, os especialistas recolhem cuidadosamente os ovos e transferem-nos para um viveiro protegido.

Embora as noites sejam longas e exigentes, os participantes afirmam que a experiência transforma a forma como olham para a natureza. "Quando vês dezenas de pequenas tartarugas correr em direção ao oceano pela primeira vez, esqueces todo o cansaço", conta Beatriz, estudante universitária que participou no programa no ano passado.`,
    questions: [
      {
        id: 'r04_q1', skillTag: 'leitura_detalhe', errorId: 'err_embora_indicativo',
        prompt: 'Porque é que os voluntários não usam lanternas de luz branca durante as rondas noturnas?',
        options: [
          'Para poupar bateria durante toda a noite.',
          'Para não assustar nem desorientar as tartarugas.',
          'Porque as praias já têm iluminação pública suficiente.',
          'Para evitar atrair turistas à zona.'
        ],
        answer: 1,
        explanation: 'El texto explica: "para que os animais não se assustem nem mudem de rumo".'
      },
      {
        id: 'r04_q2', skillTag: 'leitura_detalhe', errorId: 'err_fut_conj_irregulares',
        prompt: 'Quando é que os biólogos transferem os ovos para um viveiro protegido?',
        options: [
          'Sempre que encontram qualquer ninho na ilha.',
          'Apenas durante o inverno.',
          'Quando o ninho fica em locais perigosos, como perto da maré alta ou de luzes artificiais.',
          'Depois de as tartarugas já terem nascido.'
        ],
        answer: 2,
        explanation: 'Solo se trasladan los nidos situados en zonas de riesgo (marea alta o áreas iluminadas).'
      },
      {
        id: 'r04_q3', skillTag: 'leitura_inferencia', errorId: 'err_embora_indicativo',
        prompt: 'O que se pode concluir sobre a experiência dos voluntários?',
        options: [
          'É fisicamente cansativa, mas emocionalmente muito gratificante.',
          'É uma atividade de lazer sem qualquer esforço físico.',
          'Só aceita biólogos profissionais com doutoramento.',
          'Decorre exclusivamente durante as horas de calor.'
        ],
        answer: 0,
        explanation: 'El tercer párrafo contrasta "Embora as noites sejam longas e exigentes" con la emoción que hace olvidar todo el cansancio.'
      },
      {
        id: 'r04_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'Na expressão "mudem de rumo", "rumo" significa:',
        options: ['Velocidade', 'Direção / caminho', 'Alimentação', 'Temperatura'],
        answer: 1,
        explanation: '"Mudar de rumo" = cambiar de rumbo / dirección.'
      }
    ]
  },
  {
    id: 'r05',
    moduleId: 5,
    title: 'A cidade de 15 minutos e a mobilidade sustentável',
    genre: 'Artigo informativo · Urbanismo',
    estMinutes: 7,
    text: `Imagine que pudesse chegar à escola, ao centro de saúde, a um supermercado e a um jardim público em menos de quinze minutos, a pé ou de bicicleta. É exatamente essa a proposta da "cidade de 15 minutos", um conceito urbanístico que tem inspirado reformas em cidades como o Porto, Curitiba e Braga.

Durante décadas, muitas áreas urbanas cresceram separando os bairros residenciais das zonas de trabalho e comércio. Como consequência, milhões de cidadãos passaram a depender diariamente do automóvel privado, gerando congestionamentos, ruído e poluição atmosférica. Se as cidades tivessem investido mais cedo em serviços descentralizados e transportes públicos frequentes, grande parte desses deslocamentos longos teria sido evitada.

Hoje, várias câmaras municipais estão a alargar passeios, criar ciclovias ligadas às estações de metro e recuperar praças antes ocupadas por estacionamento. Os críticos receiam que a redução de carros prejudique o comércio tradicional; todavia, estudos recentes em ruas pedonais mostram que os comerciantes registaram um aumento de clientes, pois quem caminha entra nas lojas com mais facilidade do que quem passa de carro.`,
    questions: [
      {
        id: 'r05_q1', skillTag: 'leitura_ideia_principal', errorId: 'err_imp_conjuntivo_ra',
        prompt: 'Qual é o princípio fundamental da "cidade de 15 minutos"?',
        options: [
          'Garantir que todos os carros circulem mais depressa no centro.',
          'Aproximar os serviços essenciais dos moradores para que possam aceder-lhes a pé ou de bicicleta em pouco tempo.',
          'Construir grandes centros comerciais nos arredores das cidades.',
          'Proibir totalmente o uso de transportes públicos.'
        ],
        answer: 1,
        explanation: 'El objetivo es que escuela, salud, comercio y ocio estén a menos de 15 minutos a pie o en bicicleta.'
      },
      {
        id: 'r05_q2', skillTag: 'leitura_detalhe', errorId: 'err_todavia_falso_conector',
        prompt: 'Como responde o texto ao receio de que ruas sem carros prejudiquem o comércio local?',
        options: [
          'Confirma que as vendas diminuíram drasticamente.',
          'Propõe fechar as lojas tradicionais durante a semana.',
          'Apresenta estudos que indicam um aumento de clientes, já que os peões entram mais facilmente nas lojas.',
          'Afirma que o comércio deve mudar-se para a periferia.'
        ],
        answer: 2,
        explanation: 'Los estudios citados muestran que la peatonalización aumentó los clientes porque los peatones entran con más facilidad en las tiendas.'
      },
      {
        id: 'r05_q3', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'No texto, a expressão "alargar passeios" (PT-PT) significa:',
        options: [
          'Fazer caminhadas mais longas no campo.',
          'Tornar as calçadas (aceras) mais largas para os peões.',
          'Aumentar o número de parques de estacionamento.',
          'Prolongar o horário do metro.'
        ],
        answer: 1,
        explanation: '¡Doble falso amigo importante! "Alargar" = ensanchar; "passeio" (PT-PT) = acera (en Brasil: "calçada").'
      },
      {
        id: 'r05_q4', skillTag: 'leitura_causa', errorId: 'err_pero_entonces_portunhol',
        prompt: 'Segundo o segundo parágrafo, o que causou a forte dependência do automóvel privado?',
        options: [
          'A construção excessiva de ciclovias.',
          'A separação geográfica entre zonas residenciais e áreas de trabalho e comércio.',
          'A falta de interesse dos cidadãos pelos jardins públicos.',
          'O preço elevado das bicicletas elétricas.'
        ],
        answer: 1,
        explanation: 'Separar los barrios residenciales de las zonas laborales y comerciales obligó a realizar largos desplazamientos diarios en coche.'
      }
    ]
  },
  {
    id: 'r06',
    moduleId: 6,
    title: 'Regulamento de Bolsas de Intercâmbio Lusófono',
    genre: 'Texto institucional · Regras e Condições',
    estMinutes: 6,
    text: `O Programa Pontes Lusófonas atribui anualmente 40 bolsas semestrais para estudantes universitários realizarem um intercâmbio em instituições de ensino superior de países de língua portuguesa.

1. Requisitos de candidatura: Podem candidatar-se estudantes que tenham concluído pelo menos dois semestres do seu curso e que apresentem um certificado de língua portuguesa de nível B1 ou superior. Caso o candidato ainda não possua o certificado no momento da inscrição, poderá realizar uma prova de nível gratuita organizada pela fundação.

2. Obrigações dos bolseiros: Assim que chegarem à universidade de acolhimento, os estudantes deverão confirmar a matrícula num prazo de dez dias úteis. Para continuarem a receber a bolsa mensal, é obrigatório frequentarem pelo menos 80% das aulas e entregarem um relatório intermédio no final do terceiro mês.

3. Cancelamento: Se o bolseiro desistir do programa sem justificação médica ou familiar grave antes de completar metade do semestre, terá de devolver metade do apoio financeiro recebido. Para mais informações, consulte o portal até 30 de abril.`,
    questions: [
      {
        id: 'r06_q1', skillTag: 'leitura_detalhe', errorId: 'err_fut_conj_irregulares',
        prompt: 'O que pode fazer um estudante que ainda não tem certificado B1 quando se inscreve?',
        options: [
          'Fica automaticamente excluído da candidatura.',
          'Tem de pagar uma taxa extra de inscrição.',
          'Pode fazer uma prova de nível gratuita da própria fundação.',
          'Pode enviar o certificado apenas no final do intercâmbio.'
        ],
        answer: 2,
        explanation: 'El punto 1 indica explícitamente que la fundación ofrece una prueba de nivel gratuita.'
      },
      {
        id: 'r06_q2', skillTag: 'leitura_detalhe', errorId: 'err_infinitivo_pessoal',
        prompt: 'Qual é o prazo para confirmar a matrícula após chegar à universidade de destino?',
        options: ['Cinco dias úteis.', 'Dez dias úteis.', 'Três meses.', 'Até 30 de abril.'],
        answer: 1,
        explanation: 'Punto 2: "Assim que chegarem à universidade de acolhimento, deverão confirmar a matrícula num prazo de dez dias úteis."'
      },
      {
        id: 'r06_q3', skillTag: 'leitura_condicao', errorId: 'err_condicional_se_futuro',
        prompt: 'Em que situação o estudante terá de devolver parte do dinheiro da bolsa?',
        options: [
          'Se tirar uma nota inferior a 80% num exame.',
          'Se desistir sem motivo médico ou familiar grave antes de completar metade do semestre.',
          'Se entregar o relatório intermédio com um dia de atraso.',
          'Se decidir prolongar a estadia por mais um semestre.'
        ],
        answer: 1,
        explanation: 'Punto 3 especifica que solo si desiste sin justificación grave antes de cumplir la mitad del semestre deberá devolver la mitad del apoyo.'
      },
      {
        id: 'r06_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'A palavra "bolseiros" significa:',
        options: ['Vendedores de malas', 'Estudantes beneficiários de uma bolsa de estudos', 'Professores orientadores', 'Funcionários do banco'],
        answer: 1,
        explanation: '"Bolsa de estudos" = beca; "bolseiro" (PT) / "bolsista" (BR) = becario.'
      }
    ]
  },
  {
    id: 'r07',
    moduleId: 7,
    title: 'Carta de uma amiga a contar a mudança para o Porto',
    genre: 'Correspondência informal · PT-PT',
    estMinutes: 6,
    text: `Olá, Sofia!

Que saudades tuas! Peço desculpa por só te responder agora, mas estas últimas semanas têm sido uma loucura com a mudança para o Porto. Finalmente já desempacotei quase todas as caixas e sinto que o apartamento começa a parecer uma casa a sério.

O bairro onde estou a morar chama-se Cedofeita e adorei-o desde o primeiro dia. Fica a dez minutos a pé do centro, tem cafés acolhedores em cada esquina e uma mercearia biológica mesmo em frente ao prédio. O único senão é que a rua é bastante inclinada — nos primeiros dias chegava lá acima sem fôlego, mas já me estou a habituar!

Quanto ao novo emprego, a equipa recebeu-me de braços abertos. Ainda estou a adaptar-me aos projetos, mas sinto que vou aprender imenso aqui. E tu, como vão as aulas de português? Quando tiveres uns dias livres, vem visitar-me! Tenho um quarto de hóspedes pronto para ti e prometo levar-te a provar a melhor francesinha da cidade.

Um beijinho grande,
Catarina`,
    questions: [
      {
        id: 'r07_q1', skillTag: 'leitura_detalhe', errorId: 'err_proclise_negacao',
        prompt: 'Porque é que a Catarina demorou a responder à Sofia?',
        options: [
          'Porque esteve doente durante várias semanas.',
          'Porque esteve muito ocupada com a mudança de casa para o Porto.',
          'Porque perdeu o telemóvel na viagem.',
          'Porque não tinha internet no novo emprego.'
        ],
        answer: 1,
        explanation: 'Catarina se disculpa diciendo que las últimas semanas han sido una locura por la mudanza a Oporto.'
      },
      {
        id: 'r07_q2', skillTag: 'leitura_detalhe', errorId: 'err_ficar_localizacao',
        prompt: 'Qual é o único aspeto negativo que a Catarina menciona sobre o bairro de Cedofeita?',
        options: [
          'Fica muito longe do centro da cidade.',
          'Não tem lojas nem cafés por perto.',
          'A rua tem uma inclinação acentuada (subida difícil).',
          'Os vizinhos fazem demasiado barulho à noite.'
        ],
        answer: 2,
        explanation: '"O único senão é que a rua é bastante inclinada — chegava lá acima sem fôlego."'
      },
      {
        id: 'r07_q3', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'A expressão "recebeu-me de braços abertos" significa que a equipa:',
        options: [
          'Lhe deu muito trabalho logo no primeiro dia.',
          'A acolheu com muita simpatia e entusiasmo.',
          'Lhe pediu ajuda para carregar as caixas.',
          'Se despediu dela rapidamente.'
        ],
        answer: 1,
        explanation: '"Receber de braços abertos" = acoger con gran calidez y hospitalidad.'
      },
      {
        id: 'r07_q4', skillTag: 'leitura_detalhe', errorId: 'err_fut_conj_irregulares',
        prompt: 'O que oferece a Catarina à Sofia no último parágrafo?',
        options: [
          'Um emprego na mesma empresa no Porto.',
          'Alojamento no quarto de hóspedes e um passeio gastronómico.',
          'Pagar-lhe o bilhete de comboio.',
          'Aulas particulares de língua portuguesa.'
        ],
        answer: 1,
        explanation: 'Le invita a quedarse en su habitación de invitados y llevarla a probar la francesinha (plato típico de Oporto).'
      }
    ]
  },
  {
    id: 'r08',
    moduleId: 8,
    title: 'O sucesso do turismo rural no Alentejo',
    genre: 'Notícia económica · PT-PT',
    estMinutes: 6,
    text: `O Alentejo, tradicionalmente conhecido pelas suas planícies douradas e pelo ritmo tranquilo, registou nos últimos três anos um crescimento recorde no turismo rural. Cada vez mais viajantes — tanto portugueses como estrangeiros — trocam as praias sobrelotadas por antigas quintas recuperadas, onde o silêncio e o contacto com a natureza são os maiores luxos.

Há dez anos, muitas destas propriedades estavam abandonadas devido ao êxodo rural. Hoje, jovens empreendedores transformaram-nas em pequenos hotéis sustentáveis, alimentados por energia solar e com hortas biológicas próprias. "Os hóspedes já não querem apenas um lugar para dormir; querem participar na apanha da azeitona, provar vinhos locais e observar o céu estrelado sem poluição luminosa", explica João Nogueira, proprietário de um monte perto de Monsaraz.

Apesar do dinamismo positivo, as associações locais alertam para a importância de preservar a autenticidade da região e gerir com cuidado os recursos hídricos, uma vez que o Alentejo enfrenta verões cada vez mais secos.`,
    questions: [
      {
        id: 'r08_q1', skillTag: 'leitura_ideia_principal', errorId: 'err_ha_vs_a_tempo',
        prompt: 'Que mudança recente ocorreu no turismo do Alentejo?',
        options: [
          'Os turistas passaram a preferir grandes resorts na costa.',
          'Houve um grande aumento na procura de turismo rural em quintas sustentáveis recuperadas.',
          'As quintas agrícolas foram fechadas ao público.',
          'O turismo diminuiu por causa das planícies.'
        ],
        answer: 1,
        explanation: 'El texto destaca el crecimiento récord del turismo rural en fincas ("quintas/montes") rehabilitadas de forma sostenible.'
      },
      {
        id: 'r08_q2', skillTag: 'leitura_detalhe', errorId: 'err_haver_impessoal',
        prompt: 'O que procuram atualmente os visitantes nestas quintas?',
        options: [
          'Centros comerciais e vida noturna agitada.',
          'Apenas um quarto barato para passar a noite.',
          'Experiências autênticas como apanha da azeitona, enoturismo e observação de estrelas.',
          'Competições desportivas internacionais.'
        ],
        answer: 2,
        explanation: 'João Nogueira señala actividades de inmersión local: cosecha de aceitunas, vinos locales y cielo estrellado.'
      },
      {
        id: 'r08_q3', skillTag: 'leitura_detalhe', errorId: 'err_apesar_de_vs_embora',
        prompt: 'Qual é a preocupação mencionada pelas associações locais no final do texto?',
        options: [
          'A falta de turistas estrangeiros no verão.',
          'Manter a autenticidade local e gerir bem a água face aos verões secos.',
          'O excesso de chuva durante o inverno.',
          'A falta de energia solar na região.'
        ],
        answer: 1,
        explanation: 'Advierten sobre preservar la autenticidad y gestionar los recursos hídricos por la sequía estival.'
      },
      {
        id: 'r08_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'No texto, a palavra "sobrelotadas" significa:',
        options: ['Vazias', 'Demasiado cheias de gente', 'Poluídas', 'Distantes'],
        answer: 1,
        explanation: '"Sobrelotado" = masificado / lleno por encima de su capacidad.'
      }
    ]
  },
  {
    id: 'r09',
    moduleId: 9,
    title: 'Aprender uma língua em adulto: mitos e verdades',
    genre: 'Artigo de divulgação · Educação',
    estMinutes: 7,
    text: `Durante muito tempo acreditou-se que só as crianças conseguiam aprender um idioma estrangeiro com sucesso. Contudo, investigações recentes na área da neurociência demonstram que os adultos possuem vantagens importantes que raramente são mencionadas.

Em primeiro lugar, um adulto já domina a estrutura da sua língua materna e dispõe de estratégias de estudo conscientes. Por isso, consegue compreender regras gramaticais complexas muito mais rapidamente do que uma criança. Além disso, quem aprende um idioma por escolha própria — seja por motivos profissionais, culturais ou afetivos — tende a manter uma motivação mais focada.

Todavia, existe um obstáculo frequente nos aprendentes adultos: o medo de errar. Enquanto as crianças experimentam sons e palavras sem vergonha, muitos adultos ficam bloqueados à espera de construir a frase perfeita. Os professores recomendam mudar de atitude: cometer erros não é sinal de fracasso, mas sim parte inevitável do processo de aprendizagem. Praticar quinze minutos todos os dias produz resultados muito melhores do que estudar cinco horas apenas uma vez por semana.`,
    questions: [
      {
        id: 'r09_q1', skillTag: 'leitura_detalhe', errorId: 'err_todavia_falso_conector',
        prompt: 'Qual é uma das vantagens dos adultos ao aprender uma língua, segundo o texto?',
        options: [
          'Têm mais tempo livre do que as crianças.',
          'Compreendem mais depressa estruturas gramaticais graças ao conhecimento prévio e estratégias de estudo.',
          'Nunca sentem vergonha de falar em público.',
          'Aprendem perfeitamente sem precisar de prática diária.'
        ],
        answer: 1,
        explanation: 'El segundo párrafo destaca el dominio de la lengua materna, estrategias conscientes de estudio y motivación focalizada.'
      },
      {
        id: 'r09_q2', skillTag: 'leitura_detalhe', errorId: 'err_pero_entonces_portunhol',
        prompt: 'Que barreira psicológica costuma dificultar a aprendizagem nos adultos?',
        options: [
          'A falta de interesse pela cultura estrangeira.',
          'A incapacidade biológica de memorizar vocabulário novo.',
          'O receio de cometer erros ao falar ou escrever.',
          'A ausência de manuais adequados.'
        ],
        answer: 2,
        explanation: '"Existe um obstáculo frequente nos aprendentes adultos: o medo de errar."'
      },
      {
        id: 'r09_q3', skillTag: 'leitura_detalhe', errorId: 'err_pero_entonces_portunhol',
        prompt: 'Que hábito de estudo recomendam os professores no final do artigo?',
        options: [
          'Fazer sessões intensivas de cinco horas uma vez por semana.',
          'Decorar o dicionário antes de começar a falar.',
          'Estudar de forma curta e constante todos os dias (por exemplo, 15 minutos).',
          'Evitar falar até atingir o nível C1.'
        ],
        answer: 2,
        explanation: 'La práctica breve y diaria supera con creces a las maratones aisladas una vez por semana.'
      },
      {
        id: 'r09_q4', skillTag: 'leitura_coesao', errorId: 'err_pero_entonces_portunhol',
        prompt: 'A expressão "Por isso" no segundo parágrafo introduz:',
        options: ['Uma oposição', 'Uma consequência', 'Uma concessão', 'Uma dúvida'],
        answer: 1,
        explanation: '"Por isso" (= por eso / por lo tanto) introduce la consecuencia de tener estrategias de estudio conscientes.'
      }
    ]
  },
  {
    id: 'r10',
    moduleId: 10,
    title: 'O Museu da Língua Portuguesa em São Paulo',
    genre: 'Guia cultural · PT-BR',
    estMinutes: 6,
    text: `Localizado na histórica Estação da Luz, no coração de São Paulo, o Museu da Língua Portuguesa é um dos espaços culturais mais originais da América Latina. Diferentemente dos museus tradicionais, o seu acervo não é composto principalmente por objetos antigos, mas sim por um património vivo e imaterial: as palavras, os sotaques e as histórias dos mais de 260 milhões de falantes de português no mundo.

Nas suas salas interativas, os visitantes podem ouvir poemas declamados por diferentes vozes de Angola, Brasil, Moçambique e Portugal, explorar a origem indígena, africana e europeia do vocabulário brasileiro e descobrir como o idioma muda constantemente nas ruas e na internet.

Em 2015, o edifício sofreu um grave incêndio que destruiu grande parte das instalações. Felizmente, graças a uma reconstrução cuidadosa que preservou a arquitetura centenária da estação e atualizou toda a tecnologia expositiva, o museu reabriu em 2021 ainda mais acessível e moderno, recebendo novamente milhares de escolas e turistas todos os meses.`,
    questions: [
      {
        id: 'r10_q1', skillTag: 'leitura_detalhe', errorId: 'err_falsos_amigos_lexico',
        prompt: 'O que torna o acervo deste museu diferente do de um museu tradicional?',
        options: [
          'Fica dentro de um aeroporto internacional.',
          'É centrado num património imaterial e interativo: a própria língua portuguesa.',
          'Só apresenta obras de pintura do século XIX.',
          'É reservado exclusivamente a investigadores universitários.'
        ],
        answer: 1,
        explanation: 'Su colección ("acervo") se basa en un patrimonio vivo e inmaterial: palabras, acentos e historias de la lusofonía.'
      },
      {
        id: 'r10_q2', skillTag: 'leitura_detalhe', errorId: 'err_ortografia_genero',
        prompt: 'Que influências históricas no vocabulário brasileiro podem ser exploradas nas exposições?',
        options: [
          'Apenas a origem latina e grega.',
          'As raízes indígenas, africanas e europeias.',
          'Exclusivamente neologismos da internet.',
          'Apenas expressões da região sul do Brasil.'
        ],
        answer: 1,
        explanation: 'El segundo párrafo menciona explícitamente el origen indígena, africano y europeo del vocabulario.'
      },
      {
        id: 'r10_q3', skillTag: 'leitura_detalhe', errorId: 'err_pps_irregulares',
        prompt: 'O que aconteceu ao museu entre 2015 e 2021?',
        options: [
          'Mudou-se definitivamente para o Rio de Janeiro.',
          'Foi fechado por falta de visitantes.',
          'Sofreu um incêndio grave em 2015 e reabriu reconstruído e modernizado em 2021.',
          'Transformou-se apenas num museu ferroviário.'
        ],
        answer: 2,
        explanation: 'Tras el incendio de 2015, fue cuidadosamente reconstruido y reabierto en 2021.'
      },
      {
        id: 'r10_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'No texto, a palavra "sotaques" refere-se a:',
        options: ['Dicionários antigos', 'Acentos / modos regionais de pronunciar a língua', 'Livros de poesia', 'Instrumentos musicais'],
        answer: 1,
        explanation: '"Sotaque" = acento al hablar (pronunciación regional o extranjera). ¡El acento gráfico es "acento"!'
      }
    ]
  },
  {
    id: 'r11',
    moduleId: 11,
    title: 'Iniciativa de reparação comunitária combate o desperdício',
    genre: 'Notícia · Sustentabilidade',
    estMinutes: 6,
    text: `Todos os primeiros sábados do mês, o centro cívico de Aveiro transforma-se numa grande oficina aberta ao público. Trata-se do "Café Reparar", um projeto comunitário criado há dois anos por voluntários reformados e estudantes de engenharia com um objetivo simples: dar uma segunda vida a eletrodomésticos, bicicletas e roupas que, de outra forma, acabariam no lixo.

O funcionamento é gratuito e colaborativo. Em vez de simplesmente deixar o aparelho avariado e ir embora, o cidadão senta-se ao lado do voluntário para perceber qual é o defeito e aprender como resolvê-lo. Segundo os organizadores, cerca de 70% dos objetos trazidos — sobretudo torradeiras, aspiradores e candeeiros — são reparados em menos de quarenta minutos.

"Muitas vezes o problema é apenas um cabo solto ou uma peça barata que deixou de funcionar", explicou Manuel Ferreira, um dos fundadores, numa entrevista recente. Ele acrescentou que o projeto não só reduz o lixo eletrónico, mas também combate a solidão, criando laços entre gerações diferentes do mesmo bairro.`,
    questions: [
      {
        id: 'r11_q1', skillTag: 'leitura_detalhe', errorId: 'err_falsos_amigos_lexico',
        prompt: 'Qual é a regra principal de participação no "Café Reparar"?',
        options: [
          'Pagar uma pequena taxa por cada aparelho entregue.',
          'Deixar o aparelho na sexta-feira e recolhê-lo na semana seguinte.',
          'Acompanhar o voluntário durante o conserto para aprender como reparar o objeto.',
          'Trazer apenas computadores e telemóveis novos.'
        ],
        answer: 2,
        explanation: 'El proyecto es gratuito y colaborativo: el ciudadano se sienta junto al voluntario para aprender a reparar el objeto.'
      },
      {
        id: 'r11_q2', skillTag: 'leitura_detalhe', errorId: 'err_perifrase_gerundio',
        prompt: 'Que percentagem aproximada dos objetos levados consegue ser consertada?',
        options: ['Cerca de 20%', 'Cerca de 40%', 'Cerca de 70%', '100% dos objetos'],
        answer: 2,
        explanation: '"Cerca de 70% dos objetos trazidos são reparados em menos de quarenta minutos."'
      },
      {
        id: 'r11_q3', skillTag: 'leitura_detalhe', errorId: 'err_discurso_indireto',
        prompt: 'Além do benefício ambiental, que outro impacto social destaca Manuel Ferreira?',
        options: [
          'Cria empregos pagos na câmara municipal.',
          'Aproxima diferentes gerações do bairro e ajuda a combater a solidão.',
          'Substitui as lojas de eletrodomésticos da cidade.',
          'Ensina línguas estrangeiras aos reformados.'
        ],
        answer: 1,
        explanation: 'Destaca que combate la soledad y crea lazos entre jubilados ("reformados") y jóvenes del barrio.'
      },
      {
        id: 'r11_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'Na notícia, "voluntários reformados" (PT-PT) significa:',
        options: [
          'Voluntários que mudaram de profissão.',
          'Voluntários aposentados (jubilados).',
          'Voluntários com formação académica recente.',
          'Voluntários que reformam móveis.'
        ],
        answer: 1,
        explanation: 'En Portugal "reformado" = jubilado (en Brasil: "aposentado"). ¡Falso amigo útil para el B1!'
      }
    ]
  },
  {
    id: 'r12',
    moduleId: 12,
    title: 'Anúncio de emprego e resposta de candidatura',
    genre: 'Texto profissional · Exame B1',
    estMinutes: 7,
    text: `ANÚNCIO — A Editora Atlântico procura Assistente de Comunicação Cultural (tempo inteiro, regime híbrido em Lisboa). Funções: gestão de redes sociais, apoio na organização de lançamentos de livros, contacto com imprensa e tradução de pequenas notas informativas entre português e espanhol. Requisitos: formação em Comunicação, Línguas ou áreas afins; domínio de português (mínimo B1/B2) e espanhol; boa capacidade de redação e organização. Valoriza-se experiência prévia em eventos culturais. Enviar currículo e breve carta de motivação até 15 de maio.

EXTRATO DE CANDIDATURA — "Exma. Senhora Diretora de Recursos Humanos, escrevo-lhe para apresentar a minha candidatura à vaga de Assistente de Comunicação Cultural. Licenciei-me em Jornalismo em 2023 e, nos últimos dois anos, tenho colaborado na organização de feiras do livro e na gestão das redes sociais de uma associação cultural em Madrid. Falo espanhol como língua materna e possuo certificação B1 de português, idioma que pratico diariamente. Gostaria muito de integrar a equipa da Editora Atlântico e fico ao dispor para uma entrevista."`,
    questions: [
      {
        id: 'r12_q1', skillTag: 'leitura_detalhe', errorId: 'err_regencia_verbos',
        prompt: 'Qual das seguintes tarefas NÃO faz parte das funções descritas no anúncio?',
        options: [
          'Gerir as redes sociais da editora.',
          'Apoiar o lançamento de livros.',
          'Traduzir pequenas notas entre português e espanhol.',
          'Fazer a contabilidade fiscal e o pagamento de salários.'
        ],
        answer: 3,
        explanation: 'La contabilidad fiscal no aparece en el anuncio; las funciones son redes sociales, eventos, prensa y traducciones breves.'
      },
      {
        id: 'r12_q2', skillTag: 'leitura_inferencia', errorId: 'err_ppc_vs_pps',
        prompt: 'Porque é que o perfil do candidato se adequa especialmente ao que a editora "valoriza"?',
        options: [
          'Porque já viveu toda a vida em Lisboa.',
          'Porque tem experiência prévia na organização de feiras do livro e eventos culturais.',
          'Porque trabalha apenas em regime presencial.',
          'Porque já publicou cinco romances na editora.'
        ],
        answer: 1,
        explanation: 'El anuncio dice "Valoriza-se experiência prévia em eventos culturais", y el candidato colaboró en ferias del libro y una asociación cultural.'
      },
      {
        id: 'r12_q3', skillTag: 'leitura_detalhe', errorId: 'err_condicional_cortesia',
        prompt: 'Qual é o modelo de trabalho oferecido pela Editora Atlântico?',
        options: [
          'Part-time totalmente presencial.',
          'Tempo inteiro em regime híbrido em Lisboa.',
          'Estágio não remunerado de verão.',
          'Trabalho totalmente remoto fora da Europa.'
        ],
        answer: 1,
        explanation: '"Tempo inteiro, regime híbrido em Lisboa."'
      },
      {
        id: 'r12_q4', skillTag: 'leitura_vocabulario', errorId: 'err_falsos_amigos_lexico',
        prompt: 'Na expressão "áreas afins", a palavra "afins" significa:',
        options: ['Opostas', 'Relacionadas / semelhantes', 'Finais', 'Obrigatórias'],
        answer: 1,
        explanation: '"Áreas afins" = áreas afines / relacionadas (muy común en ofertas de empleo en portugués).'
      }
    ]
  }
];
