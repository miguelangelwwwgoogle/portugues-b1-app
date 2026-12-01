// B1 Intensivo — 12 Textos de Comprensión Lectora B1+/B2 (48 preguntas de inferencia, tono, cohesión y léxico culto)

export const READINGS_INT = [
  {
    id: 'ir01',
    moduleId: 1,
    title: 'A semana laboral de quatro dias: balanço dos projetos-piloto',
    genre: 'Análise económica · PT-PT',
    estMinutes: 8,
    text: `Há cerca de dois anos, dezenas de empresas portuguesas aderiram a um projeto-piloto inédito: reduzir a semana de trabalho de cinco para quatro dias, sem qualquer corte salarial. A experiência, acompanhada por investigadores universitários, partiu de uma premissa simples — trabalhar menos horas não implica necessariamente produzir menos, desde que se eliminem reuniões redundantes e processos ineficientes.

Os resultados finais vieram ao encontro das expectativas dos defensores da medida. Quase 90% das empresas participantes mantiveram ou aumentaram a faturação, ao passo que os níveis de esgotamento profissional dos trabalhadores diminuíram drasticamente. À medida que as equipas se adaptavam ao novo ritmo, vários gestores relataram uma redução notória do absentismo e maior facilidade em reter talento qualificado.

Não obstante o entusiasmo, os economistas alertam para a impossibilidade de aplicar o modelo de forma uniforme a todos os setores. Em áreas como a saúde, a hotelaria ou o comércio presencial, diminuir a carga horária exige novas contratações, o que implica custos adicionais difíceis de suportar por microempresas. Assim, o consenso atual aponta para soluções flexíveis, ajustadas à realidade de cada ramo de atividade.`,
    questions: [
      {
        id: 'ir01_q1', skillTag: 'leitura_inferencia', errorId: 'int_encontro_a',
        prompt: 'Segundo o texto, qual foi a condição essencial para que a redução de horas não prejudicasse a produtividade?',
        options: [
          'Reduzir proporcionalmente os salários dos trabalhadores.',
          'Eliminar reuniões desnecessárias e otimizar processos internos.',
          'Proibir o teletrabalho durante os quatro dias úteis.',
          'Contratar o dobro dos funcionários logo no início.'
        ],
        answer: 1,
        explanation: 'El primer párrafo señala que la premisa era mantener la producción eliminando reuniones redundantes y procesos ineficientes.'
      },
      {
        id: 'ir01_q2', skillTag: 'leitura_vocabulario', errorId: 'int_encontro_a',
        prompt: 'A expressão "vieram ao encontro das expectativas" (2.º parágrafo) significa que os resultados:',
        options: [
          'Contrariaram totalmente o que se esperava.',
          'Confirmaram e coincidiram com o que os defensores esperavam.',
          'Foram inconclusivos e adiados.',
          'Causaram conflitos entre empresas e investigadores.'
        ],
        answer: 1,
        explanation: '"Vir ao encontro de" = coincidir/favorecer (lo opuesto a "ir de encontro a").'
      },
      {
        id: 'ir01_q3', skillTag: 'leitura_detalhe', errorId: 'int_implicar_sem_em',
        prompt: 'Porque é que os economistas consideram difícil aplicar o modelo igualmente a todos os setores?',
        options: [
          'Porque os trabalhadores da saúde preferem trabalhar cinco dias.',
          'Porque em setores presenciais contínuos (saúde, hotelaria, comércio) reduzir horários obrigaria a novas contratações dispendiosas.',
          'Porque 90% das empresas tiveram perdas de faturação.',
          'Porque a legislação proíbe semanas inferiores a 40 horas.'
        ],
        answer: 1,
        explanation: 'En sectores presenciales, reducir turnos implica contratar más personal, un coste difícil para microempresas.'
      },
      {
        id: 'ir01_q4', skillTag: 'leitura_tom', errorId: 'int_conectores_cultos_modo',
        prompt: 'Qual é o tom geral do texto?',
        options: [
          'Irónico e sarcástico contra as empresas.',
          'Equilibrado e analítico, apresentando benefícios comprovados e limitações práticas.',
          'Alarmista e totalmente contrário à medida.',
          'Puramente publicitário, ocultando quaisquer obstáculos.'
        ],
        answer: 1,
        explanation: 'El texto presenta datos positivos del piloto y luego contrasta con rigor las limitaciones sectoriales.'
      }
    ]
  },
  {
    id: 'ir02',
    moduleId: 2,
    title: 'A descoberta de uma carta inédita de Fernando Pessoa',
    genre: 'Crónica literária · MQP Simples',
    estMinutes: 7,
    text: `Quando os arquivistas da Biblioteca Nacional abriram a caixa doada por um colecionador privado no passado mês de fevereiro, não imaginavam o tesouro que ali se escondia. Entre recortes de jornais de 1928 e cadernos de contabilidade comercial, encontrava-se uma carta manuscrita que Fernando Pessoa escrevera a um editor do Porto, mas que nunca chegara a ser enviada pelo correio.

No documento, redigido com a sua caligrafia apressada característica, o poeta explicava os motivos pelos quais adiara a publicação de uma antologia de ensaios políticos. Referia ainda que já tivera oportunidade de rever quase todas as provas tipográficas, embora continuasse insatisfeito com o prefácio que redigira semanas antes.

Os especialistas salientaram que o achado não altera radicalmente o que se sabia sobre a obra pessoana; contudo, permite compreender melhor o rigor extremo com que o autor revia cada vírgula antes de dar um texto por concluído. Depois de restaurada e digitalizada, a carta ficará exposta ao público durante a primavera.`,
    questions: [
      {
        id: 'ir02_q1', skillTag: 'leitura_mqp', errorId: 'int_mqp_simples_leitura',
        prompt: 'O que indicam as formas verbais "escrevera", "chegara" e "adiara" no texto?',
        options: [
          'Hipóteses imaginárias sobre o futuro.',
          'Ações passadas anteriores ao momento da descoberta ou da própria redação (= tinha escrito, tinha chegado, tinha adiado).',
          'Ordens dadas pelo editor ao poeta.',
          'Dúvidas dos arquivistas sobre a autenticidade da carta.'
        ],
        answer: 1,
        explanation: 'Todas son formas del Pretérito Mais-que-perfeito Simples de indicativo.'
      },
      {
        id: 'ir02_q2', skillTag: 'leitura_detalhe', errorId: 'int_aspeto_vir_a',
        prompt: 'Porque é que o poeta estava insatisfeito no momento em que escreveu a carta?',
        options: [
          'Porque o editor recusara pagar os direitos de autor.',
          'Porque não estava satisfeito com o prefácio que tinha escrito semanas antes.',
          'Porque tinha perdido os cadernos de contabilidade.',
          'Porque a biblioteca não quis expor a antologia.'
        ],
        answer: 1,
        explanation: 'El segundo párrafo explica que seguía insatisfecho con el prefacio redactado semanas antes.'
      },
      {
        id: 'ir02_q3', skillTag: 'leitura_detalhe', errorId: 'int_participios_duplos',
        prompt: 'Qual é o valor principal deste achado segundo os especialistas?',
        options: [
          'Muda completamente toda a interpretação da poesia de Pessoa.',
          'Revela um novo heterónimo até então desconhecido.',
          'Ilustra o perfeccionismo minucioso do escritor ao rever os seus textos.',
          'Prova que a carta foi escrita por outra pessoa.'
        ],
        answer: 2,
        explanation: 'Destacan que no cambia radicalmente su obra, pero muestra el rigor extremo con que revisaba cada detalle.'
      },
      {
        id: 'ir02_q4', skillTag: 'leitura_vocabulario', errorId: 'int_aspeto_vir_a',
        prompt: 'A expressão "dar um texto por concluído" equivale a:',
        options: [
          'Oferecer um texto gratuitamente.',
          'Considerar um texto definitivamente terminado.',
          'Abandonar um texto a meio.',
          'Traduzir um texto para outra língua.'
        ],
        answer: 1,
        explanation: '"Dar por concluído" = dar por terminado/cerrado.'
      }
    ]
  },
  {
    id: 'ir03',
    moduleId: 3,
    title: 'Inteligência artificial na sala de aula: ameaça ou aliada?',
    genre: 'Artigo de opinião · Educação',
    estMinutes: 8,
    text: `Embora a inteligência artificial generativa tenha entrado nas universidades há relativamente pouco tempo, poucos temas geraram debates tão intensos entre docentes e estudantes. Para alguns professores, a facilidade com que qualquer aluno pode gerar um ensaio em segundos ameaça destruir o pensamento crítico e a capacidade de escrita autónoma.

Outros educadores, todavia, defendem que proibir estas ferramentas seria tão inútil como ter proibido as calculadoras nas aulas de matemática nos anos setenta. Na sua perspetiva, se o ensino se tivesse adaptado mais cedo a modelos de avaliação menos centrados na memorização mecânica, o pânico atual teria sido muito menor. Em vez de pedir resumos genéricos feitos em casa, várias faculdades passaram a privilegiar debates orais, análises críticas de fontes reais e projetos acompanhados passo a passo.

O verdadeiro desafio não consiste em impedir o uso da tecnologia, mas sim em ensinar os estudantes a questionar as respostas geradas por algoritmos, verificar dados e assumir responsabilidade intelectual. Quando os alunos tiverem compreendido que a máquina é apenas um ponto de partida — e nunca um substituto do raciocínio próprio —, a inteligência artificial deixará de ser uma ameaça para se tornar uma aliada valiosa.`,
    questions: [
      {
        id: 'ir03_q1', skillTag: 'leitura_argumentacao', errorId: 'int_mqp_conjuntivo',
        prompt: 'Que analogia histórica utilizam os defensores da integração da IA no ensino?',
        options: [
          'A invenção da imprensa no século XV.',
          'A introdução das calculadoras nas aulas de matemática na década de 1970.',
          'A substituição dos quadros de giz por computadores nos anos 2000.',
          'O surgimento das bibliotecas digitais públicas.'
        ],
        answer: 1,
        explanation: 'Comparan prohibir la IA hoy con haber prohibido las calculadoras en los años 70.'
      },
      {
        id: 'ir03_q2', skillTag: 'leitura_detalhe', errorId: 'int_conjuntivo_composto',
        prompt: 'Que mudança prática adotaram várias faculdades para lidar com a IA?',
        options: [
          'Aboliram todas as provas escritas em computador.',
          'Passaram a dar mais peso a debates orais, análise crítica de fontes e acompanhamento contínuo de projetos.',
          'Obrigaram os alunos a entregar apenas resumos genéricos em casa.',
          'Bloquearam o acesso à internet em todo o campus.'
        ],
        answer: 1,
        explanation: 'El segundo párrafo enumera: debates orales, análisis críticos de fuentes reales y proyectos guiados paso a paso.'
      },
      {
        id: 'ir03_q3', skillTag: 'leitura_tese', errorId: 'int_futuro_composto_conj',
        prompt: 'Qual é a condição apresentada no final do texto para que a IA se torne uma aliada?',
        options: [
          'Que os algoritmos deixem de cometer erros factuais.',
          'Que os alunos entendam a IA como ponto de partida e nunca como substituta do pensamento próprio.',
          'Que todos os professores sejam substituídos por tutores digitais.',
          'Que as universidades desenvolvam o seu próprio software.'
        ],
        answer: 1,
        explanation: 'El último párrafo usa Futuro Composto do Conjuntivo: "Quando os alunos tiverem compreendido que a máquina é apenas um ponto de partida..."'
      },
      {
        id: 'ir03_q4', skillTag: 'leitura_coesao', errorId: 'int_conectores_cultos_modo',
        prompt: 'Que papel desempenha o conector "todavia" no segundo parágrafo?',
        options: [
          'Indica tempo contínuo ("ainda").',
          'Introduz uma visão contrária à dos professores céticos do primeiro parágrafo.',
          'Introduz um exemplo concreto de fraude académica.',
          'Resume a conclusão do artigo.'
        ],
        answer: 1,
        explanation: '"Todavia" (= sin embargo) contrasta la postura crítica del primer párrafo con la visión adaptativa del segundo.'
      }
    ]
  },
  {
    id: 'ir04',
    moduleId: 4,
    title: 'Direitos dos passageiros em caso de cancelamento de voo',
    genre: 'Guia jurídico-prático · Consumo',
    estMinutes: 7,
    text: `Viajar de avião na União Europeia está protegido por um regulamento claro que muitos passageiros desconhecem até enfrentarem um contratempo. Se a companhia aérea cancelar um voo com menos de catorze dias de antecedência, o viajante tem direito a escolher entre o reembolso total do bilhete num prazo de sete dias ou o reencaminhamento para o destino final o mais rapidamente possível.

Além disso, caso o passageiro fique retido no aeroporto à espera de um voo alternativo, a transportadora é obrigada a prestar assistência gratuita, incluindo refeições, duas comunicações e, se for necessário pernoitar, alojamento em hotel e transporte entre o aeroporto e o hotel. Se a companhia não cumprir este dever e o cliente tiver de suportar essas despesas, deve guardar todos os recibos para exigir o reembolso posteriormente.

Quanto à compensação financeira — que varia entre 250 e 600 euros conforme a distância —, esta só não se aplica se a companhia provar que o cancelamento adveio de "circunstâncias extraordinárias", tais como tempestades severas, encerramento do espaço aéreo ou riscos de segurança imprevisíveis. Problemas técnicos rotineiros na aeronave, por sua vez, não isentam a empresa de indemnizar os lesados.`,
    questions: [
      {
        id: 'ir04_q1', skillTag: 'leitura_detalhe', errorId: 'int_derivados_ter_vir',
        prompt: 'Em caso de cancelamento com menos de 14 dias, quais são as duas opções principais do passageiro?',
        options: [
          'Aceitar um vale obrigatório ou esperar um mês.',
          'Pedir o reembolso total em sete dias ou ser reencaminhado para o destino o mais depressa possível.',
          'Comprar novo bilhete à sua custa sem direito a reclamação.',
          'Receber apenas refeições no aeroporto.'
        ],
        answer: 1,
        explanation: 'Primer párrafo: reembolso total en 7 días o transporte alternativo ("reencaminhamento") cuanto antes.'
      },
      {
        id: 'ir04_q2', skillTag: 'leitura_inferencia', errorId: 'int_participios_duplos',
        prompt: 'Se um voo for cancelado devido a uma avaria técnica rotineira no avião, a companhia aérea:',
        options: [
          'Fica dispensada de pagar compensação financeira.',
          'Continua obrigada a pagar indemnização aos passageiros afetados.',
          'Só tem de pagar o táxi até casa.',
          'Pode alegar circunstância extraordinária.'
        ],
        answer: 1,
        explanation: 'La última frase aclara que los problemas técnicos rutinarios NO eximen ("não isentam") a la aerolínea de indemnizar.'
      },
      {
        id: 'ir04_q3', skillTag: 'leitura_vocabulario', errorId: 'int_derivados_ter_vir',
        prompt: 'No terceiro parágrafo, "adveio de" (do verbo "advir") significa:',
        options: ['Impediu', 'Resultou de / originou-se em', 'Substituiu', 'Previniu'],
        answer: 1,
        explanation: '"Advir de" (derivado de vir → adveio) = proceder/resultar de.'
      },
      {
        id: 'ir04_q4', skillTag: 'leitura_detalhe', errorId: 'int_derivados_ter_vir',
        prompt: 'O que deve fazer o passageiro se a companhia não lhe fornecer hotel nem refeições numa espera noturna?',
        options: [
          'Desistir da viagem imediatamente.',
          'Pagar o necessário e conservar todas as faturas/recibos para pedir o reembolso depois.',
          'Fazer greve no balcão de embarque.',
          'Contactar outro aeroporto europeu.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: guardar todos los recibos para reclamar el reembolso de esos gastos.'
      }
    ]
  },
  {
    id: 'ir05',
    moduleId: 5,
    title: 'Bioeconomia na Amazónia: preservar a floresta gerando rendimento',
    genre: 'Reportagem ambiental · PT-BR',
    estMinutes: 8,
    text: `Durante décadas, predominou a falsa dicotomia segundo a qual o desenvolvimento económico da Amazónia exigia obrigatoriamente a derrubada da floresta para dar lugar a pastagens ou mineração. Contudo, cooperativas locais e centros de investigação brasileiros têm demonstrado exatamente o contrário: a floresta em pé vale muito mais a longo prazo do que a floresta derrubada.

O segredo reside na chamada bioeconomia, um modelo produtivo baseado no aproveitamento sustentável de frutos, óleos, sementes e princípios ativos únicos da biodiversidade amazónica — como o açaí, a castanha-do-pará, o cupuaçu e a andiroba. Ao processarem parte da matéria-prima diretamente nas comunidades ribeirinhas, em vez de venderem apenas o produto bruto a intermediários, os moradores conseguem multiplicar o seu rendimento familiar e financiar escolas e postos de saúde locais.

Apesar de os resultados serem animadores, o setor ainda enfrenta gargalos sérios, nomeadamente a falta de logística fluvial eficiente, o acesso limitado ao crédito rural e a necessidade de certificação internacional. Para que a bioeconomia ganhe escala global, será indispensável combinar conhecimento ancestral das populações indígenas com ciência moderna e políticas públicas consistentes.`,
    questions: [
      {
        id: 'ir05_q1', skillTag: 'leitura_ideia_principal', errorId: 'int_inf_pessoal_contracao_proibida',
        prompt: 'Que ideia antiga procura desmontar o texto?',
        options: [
          'A de que a Amazónia tem pouca biodiversidade.',
          'A de que desenvolver economicamente a região obriga necessariamente a destruir a floresta.',
          'A de que o açaí só cresce fora do Brasil.',
          'A de que as comunidades ribeirinhas não têm interesse na educação.'
        ],
        answer: 1,
        explanation: 'El primer párrafo cuestiona la falsa dicotomía entre desarrollo económico y conservación forestal.'
      },
      {
        id: 'ir05_q2', skillTag: 'leitura_detalhe', errorId: 'int_reduzidas_equivalencia',
        prompt: 'Como conseguem as comunidades locais aumentar significativamente os seus rendimentos?',
        options: [
          'Vendendo toda a matéria-prima sem processamento a intermediários.',
          'Processando parte dos produtos sustentáveis na própria comunidade antes da venda.',
          'Substituindo as árvores nativas por pastagens extensivas.',
          'Mudando-se para as capitais do sudeste brasileiro.'
        ],
        answer: 1,
        explanation: '"Ao processarem parte da matéria-prima diretamente nas comunidades..., conseguem multiplicar o seu rendimento."'
      },
      {
        id: 'ir05_q3', skillTag: 'leitura_vocabulario', errorId: 'int_registo_elevado_precisao',
        prompt: 'No último parágrafo, a palavra "gargalos" (muito usada em economia) refere-se a:',
        options: [
          'Garrafas de vidro usadas na exportação.',
          'Obstáculos / pontos de estrangulamento que limitam o crescimento.',
          'Rios largos adequados à navegação.',
          'Prémios atribuídos a cooperativas sustentáveis.'
        ],
        answer: 1,
        explanation: '"Gargalo" (cuello de botella) = obstáculo estructural que frena el desarrollo.'
      },
      {
        id: 'ir05_q4', skillTag: 'leitura_detalhe', errorId: 'int_inf_pessoal_contracao_proibida',
        prompt: 'Qual destes obstáculos NÃO é mencionado como problema atual do setor?',
        options: [
          'Falta de logística fluvial eficiente.',
          'Acesso limitado ao crédito rural.',
          'Necessidade de certificação internacional.',
          'Ausência de procura internacional por produtos sustentáveis.'
        ],
        answer: 3,
        explanation: 'Se mencionan logística fluvial, crédito rural y certificación; no se menciona falta de demanda.'
      }
    ]
  },
  {
    id: 'ir06',
    moduleId: 6,
    title: 'Cláusulas essenciais num contrato de arrendamento habitacional',
    genre: 'Texto jurídico cotidiano · PT-PT',
    estMinutes: 7,
    text: `Antes de assinar um contrato de arrendamento em Portugal, convém ler atentamente todas as cláusulas para evitar litígios dispendiosos no futuro. Em primeiro lugar, verifique se o contrato identifica claramente o senhorio, o inquilino, a morada exata da fração e a licença de utilização do imóvel — documento obrigatório sem o qual o contrato pode ser contestado.

Outro ponto sensível diz respeito à caução e às rendas adiantadas. Pela legislação em vigor, o senhorio pode exigir uma caução destinada a cobrir eventuais danos que ultrapassem o desgaste normal do uso diário; contudo, essa quantia deverá ser devolvida integralmente no termo do contrato caso o imóvel seja entregue nas mesmas condições em que foi recebido. Recomenda-se fotografar o estado das paredes, dos móveis e dos eletrodomésticos no dia da entrega das chaves e anexar esse registo ao contrato.

Por fim, confirme os prazos de denúncia e oposição à renovação. Em regra, o inquilino pode rescindir antecipadamente o contrato após cumprir um terço da sua duração inicial, desde que envie uma carta registada com aviso de receção respeitando a antecedência legal. Em caso de dúvida, realizar-se-á uma consulta prévia junto de uma associação de defesa do consumidor.`,
    questions: [
      {
        id: 'ir06_q1', skillTag: 'leitura_detalhe', errorId: 'int_se_valores',
        prompt: 'Para que serve legalmente a caução entregue no início do arrendamento?',
        options: [
          'Para pagar automaticamente o último mês de água e luz.',
          'Para cobrir danos no imóvel que ultrapassem o desgaste normal do uso quotidiano.',
          'Como prémio não reembolsável para a agência imobiliária.',
          'Para substituir a licença de utilização do edifício.'
        ],
        answer: 1,
        explanation: 'La fianza ("caução") cubre desperfectos superiores al desgaste normal y se devuelve íntegra si el piso se entrega en buen estado.'
      },
      {
        id: 'ir06_q2', skillTag: 'leitura_detalhe', errorId: 'int_locucao_pronomes',
        prompt: 'Que precaução prática sugere o texto no dia em que o inquilino recebe as chaves?',
        options: [
          'Pintar todas as divisões antes de entrar.',
          'Fotografar o estado do imóvel e dos equipamentos e juntar esse registo ao contrato.',
          'Pagar um ano inteiro de rendas em dinheiro.',
          'Trocar a fechadura sem avisar o proprietário.'
        ],
        answer: 1,
        explanation: 'Recomienda documentar con fotos paredes, muebles y electrodomésticos al recibir las llaves.'
      },
      {
        id: 'ir06_q3', skillTag: 'leitura_detalhe', errorId: 'int_mesoclise_formal',
        prompt: 'Em geral, quando pode o inquilino rescindir antecipadamente o contrato?',
        options: [
          'Logo na primeira semana após a assinatura.',
          'Nunca antes do final total do contrato.',
          'Depois de cumprir um terço da duração inicial, avisando por carta registada dentro do prazo legal.',
          'Apenas mediante autorização verbal por telefone.'
        ],
        answer: 2,
        explanation: 'Tercer párrafo: tras cumplir 1/3 del plazo inicial y enviando carta certificada con acuse de recibo ("aviso de receção").'
      },
      {
        id: 'ir06_q4', skillTag: 'leitura_vocabulario', errorId: 'int_paronimos_cultos',
        prompt: 'Em Portugal, a palavra "senhorio" significa:',
        options: ['O vizinho do andar de cima', 'O proprietário que arrenda o imóvel', 'O advogado do banco', 'O administrador do condomínio'],
        answer: 1,
        explanation: '"Senhorio" = casero / arrendador (en Brasil: "locador" o "proprietário").'
      }
    ]
  },
  {
    id: 'ir07',
    moduleId: 7,
    title: 'A revitalização das línguas e tradições musicais nos PALOP',
    genre: 'Crónica cultural · Lusofonia',
    estMinutes: 7,
    text: `Nos últimos dez anos, uma nova geração de músicos de Angola, Cabo Verde, Moçambique e Guiné-Bissau tem conquistado palcos internacionais sem abdicar das suas raízes locais. Artistas cujos trabalhos cruzam ritmos tradicionais — como a morna, o semba, o funaná e a marrabenta — com arranjos eletrónicos e jazz contemporâneo demonstram que tradição e inovação não são forças opostas.

Em cidades como Mindelo, Luanda e Maputo, pequenos estúdios independentes tornaram-se laboratórios criativos em que jovens produtores gravam instrumentos acústicos antigos ao lado de sintetizadores modernos. Muitos destes criadores cantam alternadamente em português e nas línguas nacionais ou crioulas das suas comunidades, reivindicando a riqueza multilingue dos seus países.

Para os etnomusicólogos que acompanham este fenómeno, o impacto vai muito além do entretenimento. Ao valorizarem géneros musicais pelos quais as gerações mais novas antes mostravam pouco interesse, estes artistas preservam memórias coletivas e reforçam pontes culturais entre África, América do Sul e Europa.`,
    questions: [
      {
        id: 'ir07_q1', skillTag: 'leitura_ideia_principal', errorId: 'int_cujo_artigo',
        prompt: 'Qual é a característica marcante da nova geração de músicos descrita no texto?',
        options: [
          'Abandonaram totalmente os ritmos locais para cantar apenas em inglês.',
          'Fundem géneros tradicionais africanos com sonoridades contemporâneas como eletrónica e jazz.',
          'Gravam exclusivamente em grandes estúdios europeus.',
          'Rejeitam o uso de línguas crioulas nas suas letras.'
        ],
        answer: 1,
        explanation: 'Combinan morna, semba, funaná y marrabenta con música electrónica y jazz moderno.'
      },
      {
        id: 'ir07_q2', skillTag: 'leitura_detalhe', errorId: 'int_relativo_preposicao',
        prompt: 'Que efeito cultural relevante destacam os etnomusicólogos no terceiro parágrafo?',
        options: [
          'Aumento do preço dos bilhetes de concerto.',
          'Despertar o interesse dos jovens por géneros tradicionais e preservar a memória coletiva.',
          'Substituição definitiva do português por outras línguas.',
          'Desaparecimento dos instrumentos acústicos antigos.'
        ],
        answer: 1,
        explanation: 'Al revitalizar géneros que antes interesaban poco a los jóvenes, preservan memorias colectivas y tejen puentes culturales.'
      },
      {
        id: 'ir07_q3', skillTag: 'leitura_gramatica_contexto', errorId: 'int_cujo_artigo',
        prompt: 'Na frase "Artistas cujos trabalhos cruzam ritmos tradicionais...", a que palavra se refere "cujos"?',
        options: [
          'Concorda com "trabalhos" e indica que os trabalhos pertencem aos "artistas".',
          'Refere-se aos palcos internacionais.',
          'Equivale a "onde".',
          'Indica uma oposição lógica.'
        ],
        answer: 0,
        explanation: '"Cujos" enlaza poseedor ("artistas") y poseído ("trabalhos", masc. pl.).'
      },
      {
        id: 'ir07_q4', skillTag: 'leitura_detalhe', errorId: 'int_onde_aonde',
        prompt: 'O que significa a sigla PALOP no título do texto?',
        options: [
          'Países Africanos de Língua Oficial Portuguesa.',
          'Programa Académico de Literatura Oral Portuguesa.',
          'Património Artístico Lusófono do Oceano Pacífico.',
          'Plataforma de Apoio às Línguas Originais do Porto.'
        ],
        answer: 0,
        explanation: 'PALOP = Países Africanos de Língua Oficial Portuguesa (Angola, Cabo Verde, Guiné-Bissau, Moçambique, São Tomé e Príncipe).'
      }
    ]
  },
  {
    id: 'ir08',
    moduleId: 8,
    title: 'Desinformação digital: porque partilhamos notícias sem verificar?',
    genre: 'Editorial · Sociedade e Mídia',
    estMinutes: 8,
    text: `Nunca a humanidade dispôs de tanto acesso livre a fontes fiáveis de conhecimento; entretanto, paradoxalmente, nunca a desinformação circulou com tamanha velocidade. Estudos de psicologia cognitiva revelam que a partilha impulsiva de notícias falsas raramente resulta apenas de falta de escolaridade: muitas vezes nasce da sobrecarga informativa e de mecanismos emocionais.

Os conteúdos falsos mais eficazes são desenhados para provocar indignação, medo ou euforia imediata. Quanto mais forte for a reação emocional despertada por um título sensacionalista, menor é a probabilidade de o leitor abrir o artigo completo ou verificar quem o publicou. Além disso, tendemos a aceitar sem questionar qualquer afirmação que confirme as nossas crenças prévias — um fenómeno conhecido como viés de confirmação.

Conquanto plataformas digitais e leis europeias tentem travar redes automatizadas de manipulação, nenhuma medida técnica bastará por si só, a menos que se invista seriamente em literacia mediática desde a escola básica. Fazer uma pausa de trinta segundos antes de reencaminhar uma mensagem alarmante e cruzar a informação em dois meios credíveis são gestos simples que funcionam como uma verdadeira vacina cívica.`,
    questions: [
      {
        id: 'ir08_q1', skillTag: 'leitura_detalhe', errorId: 'int_entretanto_falso',
        prompt: 'Segundo a psicologia cognitiva citada no texto, o que explica frequentemente a partilha impulsiva de notícias falsas?',
        options: [
          'Exclusivamente a falta de formação académica.',
          'A sobrecarga de informação e gatilhos emocionais como indignação ou medo.',
          'A lentidão das redes sociais atuais.',
          'O facto de os jornais tradicionais serem todos gratuitos.'
        ],
        answer: 1,
        explanation: 'El texto subraya que no depende solo de la escolaridad, sino de la sobrecarga informativa y reacciones emocionales intensas.'
      },
      {
        id: 'ir08_q2', skillTag: 'leitura_vocabulario', errorId: 'int_correlativos_avancados',
        prompt: 'Como define o texto o "viés de confirmação"?',
        options: [
          'A verificação obrigatória de duas fontes jornalísticas.',
          'A tendência de aceitar sem espírito crítico informações que reforçam aquilo em que já acreditamos.',
          'A censura automática de títulos sensacionalistas.',
          'O hábito de ler apenas livros impressos.'
        ],
        answer: 1,
        explanation: 'Segundo párrafo: aceptar sin cuestionar aquello que confirma nuestras creencias previas.'
      },
      {
        id: 'ir08_q3', skillTag: 'leitura_detalhe', errorId: 'int_conectores_cultos_modo',
        prompt: 'Qual é a "vacina cívica" recomendada pelo editorial?',
        options: [
          'Desinstalar permanentemente todas as redes sociais.',
          'Esperar brevemente antes de partilhar mensagens alarmantes e confirmar a notícia em duas fontes credíveis.',
          'Acreditar apenas em mensagens enviadas por familiares.',
          'Deixar toda a responsabilidade nas mãos dos algoritmos.'
        ],
        answer: 1,
        explanation: 'Última frase: pausa de 30 segundos antes de reenviar y contraste en dos medios fiables.'
      },
      {
        id: 'ir08_q4', skillTag: 'leitura_coesao', errorId: 'int_conectores_cultos_modo',
        prompt: 'No terceiro parágrafo, "Conquanto" e "a menos que" expressam, respetivamente:',
        options: [
          'Causa e consequência.',
          'Concessão (= embora) e condição negativa (= salvo se).',
          'Tempo futuro e adição.',
          'Comparação e finalidade.'
        ],
        answer: 1,
        explanation: 'Conquanto = aunque; a menos que = a no ser que.'
      }
    ]
  },
  {
    id: 'ir09',
    moduleId: 9,
    title: 'Envelhecimento demográfico e solidariedade entre gerações',
    genre: 'Reportagem social · Demografia',
    estMinutes: 7,
    text: `Portugal figura entre os países mais envelhecidos da Europa: hoje, mais de 24% da população tem 65 ou mais anos, e prevê-se que esta proporção continue a subir nas próximas décadas. Embora os debates públicos se concentrem quase sempre nos custos das pensões e da saúde, várias autarquias têm lançado iniciativas inovadoras para transformar este desafio numa oportunidade de coesão social.

Um dos exemplos mais elogiados é o programa "Aconchego", nascido no Porto e replicado noutras cidades universitárias. Trata-se de uma rede de alojamento partilhado que liga idosos que vivem sós em casas amplas a estudantes deslocados que enfrentam rendas inacessíveis. Em troca de um quarto gratuito ou de valor simbólico, os jovens comprometem-se a fazer companhia, ajudar em pequenas tarefas tecnológicas ou acompanhar compras semanais.

Os resultados têm sido surpreendentes: 85% dos participantes afirmam sentir-se menos isolados e desenvolvem laços afetivos duradouros. Como sublinhou a coordenadora do programa, não se trata apenas de resolver um problema habitacional, mas de provar que bastantes soluções sociais eficazes dependem menos de grandes orçamentos e mais de aproximar gerações que têm muito para aprender umas com as outras.`,
    questions: [
      {
        id: 'ir09_q1', skillTag: 'leitura_detalhe', errorId: 'int_concordancia_partitivo_haver',
        prompt: 'Como funciona na prática o programa "Aconchego"?',
        options: [
          'Constrói residências universitárias financiadas por bancos privados.',
          'Aproxima idosos que moram sozinhos em casas grandes de estudantes que precisam de alojamento acessível, em troca de companhia e pequeno apoio.',
          'Paga férias gratuitas a estudantes reformados.',
          'Obriga os estudantes a trabalhar como enfermeiros a tempo inteiro.'
        ],
        answer: 1,
        explanation: 'El segundo párrafo explica este intercambio solidario de alojamiento por compañía y pequeñas ayudas cotidianas.'
      },
      {
        id: 'ir09_q2', skillTag: 'leitura_inferencia', errorId: 'int_meio_bastante_menos',
        prompt: 'Que dois problemas distintos o programa consegue atenuar simultaneamente?',
        options: [
          'A falta de transportes e a poluição sonora.',
          'O isolamento dos idosos e o elevado custo do alojamento estudantil.',
          'O desemprego juvenil e a emigração rural.',
          'A falta de hospitais e o excesso de turismo.'
        ],
        answer: 1,
        explanation: 'Resuelve al mismo tiempo la soledad de mayores y el problema de alquileres inaccesibles para universitarios.'
      },
      {
        id: 'ir09_q3', skillTag: 'leitura_detalhe', errorId: 'int_concordancia_partitivo_haver',
        prompt: 'Qual é a principal mensagem da coordenadora no final do texto?',
        options: [
          'Que sem orçamentos milionários nada pode ser feito.',
          'Que muitas soluções sociais poderosas nascem de conectar gerações e não apenas de grandes verbas.',
          'Que o programa só funciona na cidade do Porto.',
          'Que o envelhecimento demográfico já parou de crescer.'
        ],
        answer: 1,
        explanation: 'Destaca que bastantes soluciones eficaces dependen menos de grandes presupuestos y más de acercar generaciones.'
      },
      {
        id: 'ir09_q4', skillTag: 'leitura_vocabulario', errorId: 'int_meio_bastante_menos',
        prompt: 'Na frase "idosos que vivem sós", porque está "sós" no plural?',
        options: [
          'Porque equivale ao adjetivo "sozinhos" e concorda com "idosos".',
          'Porque "só" leva sempre plural mesmo quando significa "apenas".',
          'Por erro tipográfico do jornal.',
          'Porque concorda com "casas amplas".'
        ],
        answer: 0,
        explanation: 'Adjetivo "só/sós" (= sozinho/sozinhos) concuerda con el sujeto; adverbio "só" (= apenas) es invariable.'
      }
    ]
  },
  {
    id: 'ir10',
    moduleId: 10,
    title: 'Transição energética: quando Portugal funcionou seis dias só a renováveis',
    genre: 'Ciência e Energia · PT-PT',
    estMinutes: 7,
    text: `No final de 2023, Portugal alcançou um marco simbólico na transição energética europeia: durante seis dias consecutivos — 149 horas seguidas —, a produção de eletricidade a partir de fontes renováveis (sobretudo eólica, hídrica e solar) superou a totalidade do consumo nacional, sem necessidade de recorrer a centrais de gás natural.

Este desempenho não surgiu por acaso. Há cerca de duas décadas, o país começou a investir de forma consistente em parques eólicos e barragens reversíveis, capazes de armazenar energia bombeando água para albufeiras elevadas nas horas de menor consumo. A fim de aproveitar também a elevada exposição solar do Alentejo e do Algarve, multiplicaram-se recentemente as comunidades de autoconsumo energético.

Os engenheiros alertam, porém, para os desafios que ainda permanecem. Uma vez que o vento e o sol são intermitentes, torna-se indispensável modernizar as redes de distribuição, expandir baterias de grande escala e reforçar as interligações elétricas com o resto da Europa, de modo que os excedentes produzidos num dia ventoso não passem despercebidos nem sejam desperdiçados.`,
    questions: [
      {
        id: 'ir10_q1', skillTag: 'leitura_detalhe', errorId: 'int_acerca_ha_cerca',
        prompt: 'O que aconteceu durante 149 horas seguidas em Portugal no final de 2023?',
        options: [
          'Houve um apagão geral em todo o país.',
          'A eletricidade gerada por fontes renováveis cobriu mais de 100% do consumo nacional.',
          'O país exportou gás natural para toda a Europa.',
          'As barragens foram todas encerradas por seca.'
        ],
        answer: 1,
        explanation: 'La producción renovable (eólica, hidráulica y solar) superó todo el consumo nacional durante 6 días consecutivos.'
      },
      {
        id: 'ir10_q2', skillTag: 'leitura_detalhe', errorId: 'int_demais_afim_tampouco',
        prompt: 'Como funcionam as "barragens reversíveis" mencionadas no texto?',
        options: [
          'Queimam gás natural apenas durante a noite.',
          'Armazenam energia bombeando água para cima nas horas de menor procura.',
          'Substituem os painéis solares no verão.',
          'Impedem a ligação elétrica com Espanha.'
        ],
        answer: 1,
        explanation: 'Bombean agua hacia embalses ("albufeiras") elevados cuando hay poca demanda para almacenarla como energía potencial.'
      },
      {
        id: 'ir10_q3', skillTag: 'leitura_detalhe', errorId: 'int_idiomatismos_lusofonos',
        prompt: 'Porque é importante reforçar as interligações elétricas europeias e o armazenamento?',
        options: [
          'Porque o sol e o vento são constantes 24 horas por dia.',
          'Para lidar com a intermitência das renováveis e evitar desperdiçar excedentes.',
          'Para voltar a construir centrais a carvão.',
          'Para aumentar o consumo doméstico de gás.'
        ],
        answer: 1,
        explanation: 'La intermitencia exige almacenamiento y conexiones europeas para aprovechar excedentes.'
      },
      {
        id: 'ir10_q4', skillTag: 'leitura_vocabulario', errorId: 'int_acerca_ha_cerca',
        prompt: 'Na frase "Há cerca de duas décadas", a expressão indica:',
        options: ['Sobre duas décadas', 'Aproximadamente há vinte anos (tempo passado)', 'Daqui a vinte anos', 'A uma distância de vinte quilómetros'],
        answer: 1,
        explanation: '"Há cerca de" = hace aproximadamente.'
      }
    ]
  },
  {
    id: 'ir11',
    moduleId: 11,
    title: 'Ata resumida de negociação entre associação de moradores e autarquia',
    genre: 'Documento institucional · Discurso Indireto',
    estMinutes: 7,
    text: `Na sessão extraordinária realizada na passada quarta-feira, representantes da Associação de Moradores do Bairro Alto reuniram-se com o vereador da Mobilidade para debater o ruído noturno e o estacionamento abusivo.

No início do encontro, a presidente da associação alegou que, embora a câmara tivesse prometido reforçar a fiscalização em junho, a situação se agravara durante o verão. Salientou ainda que muitos residentes idosos já não conseguiam descansar antes das duas da manhã e solicitou que fossem instalados sensores acústicos nas ruas mais movimentadas.

Em resposta, o vereador admitiu que a fiscalização tinha sido insuficiente devido à falta de efetivos, mas contestou que a autarquia estivesse inativa. Esclareceu que um novo regulamento de horários de esplanadas entraria em vigor no mês seguinte e comprometeu-se a apresentar, num prazo de quinze dias, um plano piloto de acessos condicionados apenas a residentes e transportes públicos. Ambas as partes acordaram voltar a reunir-se assim que tivessem avaliado os dados do primeiro trimestre.`,
    questions: [
      {
        id: 'ir11_q1', skillTag: 'leitura_detalhe', errorId: 'int_discurso_indireto_avancado',
        prompt: 'Que medida concreta propôs a presidente da associação de moradores?',
        options: [
          'Encerrar todos os restaurantes do bairro às 20h.',
          'Instalar sensores acústicos nas ruas com maior movimento.',
          'Construir um parque de estacionamento subterrâneo gratuito.',
          'Transferir os moradores idosos para outro bairro.'
        ],
        answer: 1,
        explanation: '"Solicitou que fossem instalados sensores acústicos nas ruas mais movimentadas."'
      },
      {
        id: 'ir11_q2', skillTag: 'leitura_detalhe', errorId: 'int_discurso_indireto_avancado',
        prompt: 'Qual foi a postura do vereador face às queixas da associação?',
        options: [
          'Negou totalmente qualquer falta de fiscalização.',
          'Reconheceu falhas na fiscalização por falta de pessoal, mas rejeitou a acusação de inação e anunciou medidas concretas.',
          'Recusou-se a voltar a reunir-se com os moradores.',
          'Alegou que o problema não era da competência municipal.'
        ],
        answer: 1,
        explanation: 'Admitió falta de efectivos, contestó estar inactivo, anunció nuevo reglamento de terrazas ("esplanadas") y se comprometió a un plan piloto en 15 días.'
      },
      {
        id: 'ir11_q3', skillTag: 'leitura_vocabulario', errorId: 'int_atenuacao_pragmatica',
        prompt: 'Em Portugal, a palavra "vereador" (e "autarquia") refere-se a:',
        options: [
          'Juiz do tribunal supremo.',
          'Membro executivo do governo municipal (concejal) e administração municipal (ayuntamiento).',
          'Diretor de um banco comercial.',
          'Presidente de uma associação de estudantes.'
        ],
        answer: 1,
        explanation: '"Vereador" = concejal; "autarquia" / "câmara municipal" = ayuntamiento / municipio.'
      },
      {
        id: 'ir11_q4', skillTag: 'leitura_discurso', errorId: 'int_discurso_indireto_avancado',
        prompt: 'Se a frase final fosse passada para o discurso direto dito na reunião, seria:',
        options: [
          '"Voltaremos a reunir-nos assim que tivermos avaliado os dados do primeiro trimestre."',
          '"Voltámos a reunir-nos ontem antes do trimestre."',
          '"Reunimo-nos sempre que não haja dados."',
          '"Nunca mais nos reuniremos."'
        ],
        answer: 0,
        explanation: '"tivessem avaliado" en discurso indirecto pasado proviene del Futuro Composto do Conjuntivo "tivermos avaliado".'
      }
    ]
  },
  {
    id: 'ir12',
    moduleId: 12,
    title: 'O dilema do turismo massificado nos centros históricos europeus',
    genre: 'Ensaio argumentativo · Ponte B2',
    estMinutes: 8,
    text: `O turismo desempenha um papel inegável na dinamização económica de cidades como Lisboa, Porto, Florença ou Barcelona, criando emprego e financiando a reabilitação de edifícios outrora degradados. Todavia, quando o crescimento do setor ultrapassa a capacidade de carga de um bairro histórico, os benefícios iniciais começam a gerar efeitos colaterais profundos.

À medida que dezenas de prédios residenciais são convertidos em alojamento local de curta duração, a oferta de habitação permanente diminui drasticamente e as rendas disparam. Em consequência, famílias jovens, artesãos e mercearias tradicionais veem-se forçados a abandonar o centro. Paradoxalmente, este êxodo acaba por ameaçar o próprio encanto que atraía os visitantes: um bairro sem vizinhos transforma-se rapidamente num cenário artificial, idêntico a qualquer outro destino globalizado.

Não se trata, portanto, de demonizar o viajante nem de pôr de parte uma indústria vital, mas sim de regular com inteligência. Diversas cidades têm implementado limites à concentração de alojamentos turísticos, taxas municipais revertidas para a habitação acessível e rotas culturais descentralizadas. Custe o que custar, o futuro do turismo urbano dependerá de um equilíbrio claro: uma cidade só continuará a ser desejável para quem a visita se continuar a ser habitável para quem nela vive.`,
    questions: [
      {
        id: 'ir12_q1', skillTag: 'leitura_paradoxo', errorId: 'int_integracao_sintaxe',
        prompt: 'Qual é o paradoxo central apontado pelo autor no segundo parágrafo?',
        options: [
          'Os turistas preferem dormir em bairros industriais.',
          'A expulsão dos moradores e do comércio tradicional acaba por destruir a autenticidade que originalmente atraía os turistas.',
          'A reabilitação de edifícios torna as rendas mais baratas.',
          'As famílias jovens não querem viver em centros históricos.'
        ],
        answer: 1,
        explanation: 'Un barrio histórico sin vecinos ni comercio local se vuelve un decorado artificial y pierde precisamente su atractivo.'
      },
      {
        id: 'ir12_q2', skillTag: 'leitura_tese', errorId: 'int_registo_elevado_precisao',
        prompt: 'Qual frase sintetiza melhor a tese conclusiva do ensaio?',
        options: [
          'O turismo deve ser totalmente proibido nos centros históricos.',
          'O mercado turístico deve funcionar sem qualquer regulação pública.',
          'É necessário regular o turismo para garantir que a cidade permaneça habitável para os residentes e autêntica para os visitantes.',
          'As taxas turísticas devem ser abolidas para atrair mais voos baratos.'
        ],
        answer: 2,
        explanation: 'Propone regulación inteligente (límites, tasas destinadas a vivienda, descentralización) buscando equilibrio.'
      },
      {
        id: 'ir12_q3', skillTag: 'leitura_vocabulario', errorId: 'int_registo_elevado_precisao',
        prompt: 'No primeiro parágrafo, o advérbio culto "outrora" significa:',
        options: ['No futuro próximo', 'Antigamente / noutra época', 'Em outro país', 'Ao mesmo tempo'],
        answer: 1,
        explanation: '"Outrora" = antaño / en otro tiempo (adverbio culto muy común en textos B1+/B2).'
      },
      {
        id: 'ir12_q4', skillTag: 'leitura_detalhe', errorId: 'int_integracao_sintaxe',
        prompt: 'Qual das seguintes medidas NÃO aparece referida como solução no terceiro parágrafo?',
        options: [
          'Limites à concentração de alojamento local.',
          'Taxas turísticas canalizadas para habitação acessível.',
          'Descentralização através de novas rotas culturais.',
          'Proibição de hotéis de cinco estrelas em todo o país.'
        ],
        answer: 3,
        explanation: 'El texto cita límites de concentración, tasas reinvertidas en vivienda y descentralización cultural — no prohibir hoteles de 5 estrellas.'
      }
    ]
  }
];
