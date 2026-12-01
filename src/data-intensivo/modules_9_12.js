// B1 Intensivo — Módulos 9 a 12: Teoría avanzada + 120 ejercicios exigentes B1+

export const MODULES_INT_9_12 = [
  // =========================================================================
  // MÓDULO 9+: CONCORDÂNCIA VERBAL E NOMINAL EXIGENTE
  // =========================================================================
  {
    id: 9,
    code: 'M9+',
    title: 'Concordância Verbal e Nominal Exigente',
    subtitle: 'anexo vs em anexo, meio vs meia, bastante, é proibido, haver/fazer com auxiliar',
    estMinutes: 55,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Dominar los casos especiales de concordancia nominal y verbal elimina los errores más sutiles de las redacciones formales e informes de nivel B1+/B2.',
      blocks: [
        {
          heading: '1. Palabras trampa de Concordancia Nominal',
          points: [
            'ANEXO / INCLUSO / OBRIGADO / PRÓPRIO / QUITE concuerdan SIEMPRE: "Segue anexa a fatura", "Seguem inclusos os recibos", "Muito obrigada" (mujer), "Eles próprios vieram", "Estamos quites".',
            '¡PERO "EM ANEXO" es INVARIABLE!: "Seguem em anexo as faturas."',
            'MEIO (adverbio = un poco) es INVARIABLE: "Ela está meio cansada", "A porta ficou meio aberta". Solo varía como fracción: "Meia garrafa", "Meio-dia e meia (hora)".',
            'BASTANTE varía ante sustantivo (= muitos: "Havia bastantes pessoas") y es invariable ante adjetivo/verbo ("Elas são bastante simpáticas").',
            'MENOS y ALERTA son SIEMPRE invariables (¡NUNCA *"menas"*! "Há menos pessoas"; "Os técnicos estão alerta").'
          ]
        },
        {
          heading: '2. "É proibido / É necessário / É bom" (con o sin artículo)',
          points: [
            'SIN determinante (sentido genérico) → masculino invariable: "É proibido entrada", "É necessário paciência", "Fruta é bom para a saúde".',
            'CON determinante ("a", "esta", "muita") → concuerda en género y número: "É proibida a entrada", "É necessária a sua assinatura", "A fruta fresca é boa".'
          ]
        },
        {
          heading: '3. Concordancia Verbal con auxiliares, partitivos y porcentajes',
          points: [
            'Auxiliares + HAVER (existir) / FAZER (tiempo): heredan la impersonalidad → SIEMPRE 3.ª singular ("Deve haver soluções", "Pode fazer três anos", "Vai haver debates"). ¡Con "existir/ocorrer" SÍ concuerdan: "Devem existir soluções"!',
            'Expresiones partitivas ("a maioria dos alunos", "grande parte das empresas"): admiten singular (núcleo "maioria") o plural (especificador "alunos"), pero si precede al sujeto o se busca rigor, concuerda con el sentido elegido sin mezclar.',
            'Porcentajes: el verbo concuerda con el sustantivo especificador o con el número ("1% da população apoia", "70% dos entrevistados concordam", "1,5% votou").'
          ]
        }
      ],
      pitfall: 'Tres errores clásicos en correos y redacciones B1+: *"Segue anexo a declaração"* (debe ser "anexa" o "em anexo"), *"Ela ficou meia preocupada"* (debe ser "meio preocupada") y *"Podem haver erros"* (debe ser "Pode haver erros").'
    },
    exercises: [
      {
        id: 'i9_01', moduleId: 9, type: 'mcq', skillTag: 'anexo_concordancia', errorId: 'int_concordancia_anexo_obrigado', difficulty: 2,
        prompt: 'Num e-mail profissional, qual frase está 100% correta segundo a norma culta?',
        options: [
          'Segue anexo a fatura e os comprovativos.',
          'Seguem anexas as faturas e segue em anexo o contrato.',
          'Seguem em anexos os documentos pedidos.',
          'Vai incluso a declaração de rendimentos.'
        ],
        answer: 1,
        speak: 'Seguem anexas as faturas e segue em anexo o contrato.',
        explanation: '"Anexo" concuerda ("Seguem anexas as faturas"), mientras que la locución "em anexo" es invariable ("segue em anexo o contrato").'
      },
      {
        id: 'i9_02', moduleId: 9, type: 'mcq', skillTag: 'meio_bastante', errorId: 'int_meio_bastante_menos', difficulty: 2,
        prompt: 'A Beatriz estava ___ aborrecida porque vieram ___ pessoas e havia ___ cadeiras do que o previsto.',
        options: [
          'meia / bastantes / menas',
          'meio / bastantes / menos',
          'meio / bastante / menos',
          'meia / bastante / menos'
        ],
        answer: 1,
        speak: 'A Beatriz estava meio aborrecida porque vieram bastantes pessoas e havia menos cadeiras do que o previsto.',
        explanation: 'meio (un poco, invariable) + bastantes pessoas (variable = muitas) + menos (siempre invariable).'
      },
      {
        id: 'i9_03', moduleId: 9, type: 'error_hunt', skillTag: 'proibido_entrada', errorId: 'int_proibido_entrada', difficulty: 2,
        prompt: 'Detecta el error de concordancia nominal en este cartel:',
        segments: ['Por razões de higiene,', 'é proibido', 'a entrada de animais', 'neste estabelecimento.'],
        errorIndex: 1,
        correction: 'é proibida (ou: é proibido entrada)',
        speak: 'Por razões de higiene, é proibida a entrada de animais neste estabelecimento.',
        explanation: 'Como aparece el artículo femenino "a" ("a entrada"), el adjetivo debe concordar en femenino: "é proibida a entrada".'
      },
      {
        id: 'i9_04', moduleId: 9, type: 'fill', skillTag: 'auxiliar_haver', errorId: 'int_concordancia_partitivo_haver', difficulty: 2,
        prompt: 'Conjuga "dever" ante "haver" y ante "existir" (3.ª persona presente):',
        sentence: 'Segundo os técnicos, ___ (dever) haver várias causas, logo ___ (dever) existir várias soluções.',
        answers: ['deve / devem', 'deve, devem', 'deve devem'],
        hint: 'haver = impersonal singular | existir = concuerda con "várias soluções"',
        speak: 'Segundo os técnicos, deve haver várias causas, logo devem existir várias soluções.',
        explanation: '"Deve haver várias causas" (impersonal singular) frente a "devem existir várias soluções" (personal plural).'
      },
      {
        id: 'i9_05', moduleId: 9, type: 'mcq', skillTag: 'obrigado_quite', errorId: 'int_concordancia_anexo_obrigado', difficulty: 2,
        prompt: 'Ao despedir-se da biblioteca, a Sofia disse: "Muito ___ pela ajuda! Agora já estamos ___ com as devoluções."',
        options: ['obrigado / quite', 'obrigada / quites', 'obrigada / quite', 'obrigado / quites'],
        answer: 1,
        speak: 'Muito obrigada pela ajuda! Agora já estamos quites com as devoluções.',
        explanation: 'Quien agradece es mujer ("obrigada"); "nós estamos quites" (plural de "quite" = en paz / saldado).'
      },
      {
        id: 'i9_06', moduleId: 9, type: 'error_hunt', skillTag: 'meio_bastante', errorId: 'int_meio_bastante_menos', difficulty: 2,
        prompt: 'Localiza el error de concordancia:',
        segments: ['Depois da longa viagem,', 'as janelas ficaram', 'meias abertas', 'durante toda a tarde.'],
        errorIndex: 2,
        correction: 'meio abertas',
        speak: 'Depois da longa viagem, as janelas ficaram meio abertas durante toda a tarde.',
        explanation: '"Meio" modificando un adjetivo/participio (= parcialmente) es adverbio INVARIABLE: "meio abertas".'
      },
      {
        id: 'i9_07', moduleId: 9, type: 'mcq', skillTag: 'horas_meio_dia', errorId: 'int_meio_bastante_menos', difficulty: 2,
        prompt: 'A consulta está marcada para o meio-dia e ___, ou seja, ___ hora depois do almoço.',
        options: ['meio / meia', 'meia / meia', 'meia / meio', 'meio / meio'],
        answer: 1,
        speak: 'A consulta está marcada para o meio-dia e meia, ou seja, meia hora depois do almoço.',
        explanation: 'Se dice "meio-dia e meia" porque sobreentiende "meia HORA" (femenino).'
      },
      {
        id: 'i9_08', moduleId: 9, type: 'match', skillTag: 'concordancia_regras', errorId: 'int_proibido_entrada', difficulty: 2,
        prompt: 'Asocia cada oración con la forma correcta según las reglas de concordancia:',
        pairs: [
          ['É ___ paciência neste processo. (sin art.)', 'necessário'],
          ['É ___ a sua presença amanhã. (con art.)', 'necessária'],
          ['As candidatas são ___ qualificadas. (+ adj.)', 'bastante'],
          ['Recebemos ___ candidaturas hoje. (+ sust.)', 'bastantes']
        ],
        explanation: 'Estas 4 reglas diferencian al estudiante B1 estándar del B1+.'
      },
      {
        id: 'i9_09', moduleId: 9, type: 'fill', skillTag: 'auxiliar_haver', errorId: 'int_concordancia_partitivo_haver', difficulty: 3,
        prompt: 'Completa con "poder" (presente) y "tratar-se" (presente):',
        sentence: '___ (poder) haver atrasos hoje porque ___ (tratar-se) de obras urgentes na linha.',
        answers: ['Pode / se trata', 'Pode, se trata'],
        hint: 'Ambos en 3.ª singular; "porque" atrae "se"',
        speak: 'Pode haver atrasos hoje porque se trata de obras urgentes na linha.',
        explanation: 'Pode haver (singular) + porque se trata de (próclise + singular).'
      },
      {
        id: 'i9_10', moduleId: 9, type: 'mcq', skillTag: 'concordancia_percentagem', errorId: 'int_concordancia_partitivo_haver', difficulty: 3,
        prompt: 'Qual concordância verbal está CORRETA com percentagens?',
        options: [
          '1% dos eleitores faltaram / 25% da população apoia (ambas válidas segundo o núcleo escolhido).',
          '80% dos estudantes votou (única correta).',
          '1% da turma faltaram.',
          'Mais de um aluno faltaram à aula.'
        ],
        answer: 0,
        speak: 'Vinte e cinco por cento da população apoia a medida.',
        explanation: 'Con porcentajes, el verbo puede concordar con el número o con el sustantivo especificador ("25% da população apoia" o "apoiam"; "1% dos eleitores faltou" o "faltaram"). ¡Con "Mais de um aluno" sin reciprocidad va en singular ("Mais de um aluno faltou")!'
      },
      {
        id: 'i9_11', moduleId: 9, type: 'error_hunt', skillTag: 'auxiliar_haver', errorId: 'int_concordancia_partitivo_haver', difficulty: 2,
        prompt: 'Detecta la pluralización indebida del auxiliar con "fazer" temporal:',
        segments: ['No próximo verão,', 'vão fazer dez anos', 'que inaugurámos', 'este centro cultural.'],
        errorIndex: 1,
        correction: 'vai fazer dez anos',
        speak: 'No próximo verão, vai fazer dez anos que inaugurámos este centro cultural.',
        explanation: '"Fazer" indicando tiempo transcurrido transmite su singular al auxiliar "ir": "vai fazer dez anos" (nunca "vão fazer").'
      },
      {
        id: 'i9_12', moduleId: 9, type: 'mcq', skillTag: 'horas_bater_dar', errorId: 'int_concordancia_partitivo_haver', difficulty: 3,
        prompt: 'Com os verbos "dar", "bater" e "soar" indicando horas, com que concorda o verbo? Ex.: "Já ___ oito horas no relógio da torre."',
        options: ['deu', 'deram', 'dá', 'dava'],
        answer: 1,
        speak: 'Já deram oito horas no relógio da torre.',
        explanation: 'Cuando el reloj es complemento circunstancial ("no relógio"), "oito horas" es el sujeto → plural ("deram oito horas"). Si el reloj es sujeto ("O relógio deu oito horas"), concuerda con "o relógio" (singular).'
      },
      {
        id: 'i9_13', moduleId: 9, type: 'fill', skillTag: 'anexo_concordancia', errorId: 'int_concordancia_anexo_obrigado', difficulty: 2,
        prompt: 'Completa concordando "próprio" e "incluso" correctamente:',
        sentence: 'Elas ___ (próprio) entregaram as cartas com os recibos ___ (incluso).',
        answers: ['próprias / inclusos', 'próprias, inclusos', 'próprias inclusos'],
        hint: 'femenino plural | masculino plural',
        speak: 'Elas próprias entregaram as cartas com os recibos inclusos.',
        explanation: 'próprias (concuerda con "elas"); inclusos (concuerda con "os recibos").'
      },
      {
        id: 'i9_14', moduleId: 9, type: 'mcq', skillTag: 'alerta_pseudo', errorId: 'int_meio_bastante_menos', difficulty: 3,
        prompt: 'Os moradores mantiveram-se ___ durante a tempestade e houve ___ danos do que se temia.',
        options: ['alertas / menas', 'alerta / menos', 'alertas / menos', 'alerta / menas'],
        answer: 1,
        speak: 'Os moradores mantiveram-se alerta durante a tempestade e houve menos danos do que se temia.',
        explanation: 'En norma estricta, "alerta" (adverbio = atentamente) y "menos" son invariables.'
      },
      {
        id: 'i9_15', moduleId: 9, type: 'order', skillTag: 'proibido_entrada', errorId: 'int_proibido_entrada', difficulty: 2,
        prompt: 'Ordena esta norma pública respetando la concordancia:',
        tokens: ['Nesta sala', 'de leitura,', 'é proibida', 'a utilização', 'de telemóveis.'],
        speak: 'Nesta sala de leitura, é proibida a utilização de telemóveis.',
        explanation: 'Con el artículo "a" ("a utilização"), "proibida" concuerda en femenino.'
      },
      {
        id: 'i9_16', moduleId: 9, type: 'mcq', skillTag: 'haja_vista_concordancia', errorId: 'int_concordancia_partitivo_haver', difficulty: 3,
        prompt: 'Com a expressão "um dos que + verbo" (ex.: "Ela foi uma das artistas que mais ___ o fado"), qual concordância prefere a norma?',
        options: ['renovou / renovaram (ambas corretas, predominando o plural)', 'só renovou', 'renovámos', 'renova'],
        answer: 0,
        speak: 'Ela foi uma das artistas que mais renovaram o fado.',
        explanation: 'Tras "um(a) dos/das que", la norma prefiere el plural ("renovaram"), aunque admite el singular si se desea enfatizar la exclusividad del sujeto.'
      },
      {
        id: 'i9_17', moduleId: 9, type: 'transform', skillTag: 'anexo_concordancia', errorId: 'int_concordancia_anexo_obrigado', difficulty: 2,
        prompt: 'Cambia "em anexo" por el adjetivo concordado "anexo/a/os/as":',
        source: 'Seguem em anexo as declarações assinadas.',
        instruction: 'Reescribe sustituyendo "em anexo":',
        answers: ['Seguem anexas as declarações assinadas.', 'Seguem anexas as declarações assinadas'],
        hint: 'declarações = femenino plural',
        speak: 'Seguem anexas as declarações assinadas.',
        explanation: 'Sin "em", el adjetivo concuerda obligatoriamente con "declarações" → "anexas".'
      },
      {
        id: 'i9_18', moduleId: 9, type: 'error_hunt', skillTag: 'auxiliar_haver', errorId: 'int_concordancia_partitivo_haver', difficulty: 2,
        prompt: 'Detecta el error de concordancia con "tratar-se de":',
        segments: ['Os auditores explicaram', 'que não se tratam', 'de simples erros de cálculo,', 'mas de falhas estruturais.'],
        errorIndex: 1,
        correction: 'que não se trata',
        speak: 'Os auditores explicaram que não se trata de simples erros de cálculo, mas de falhas estruturais.',
        explanation: '"Tratar-se de" es SIEMPRE 3.ª persona del singular ("não se trata de...").'
      },
      {
        id: 'i9_19', moduleId: 9, type: 'mcq', skillTag: 'possivel_concordancia', errorId: 'int_concordancia_anexo_obrigado', difficulty: 3,
        prompt: 'Regra de "possível" com superlativo: "Queremos soluções o mais eficazes ___ / as mais eficazes ___."',
        options: ['possíveis / possível', 'possível / possíveis', 'possíveis / possíveis', 'possível / possível'],
        answer: 1,
        speak: 'Queremos soluções o mais eficazes possível. Queremos soluções as mais eficazes possíveis.',
        explanation: '¡Regla finísima! "possível" concuerda con el artículo que precede a "mais": "o mais ... possível" (sing.) frente a "as mais ... possíveis" (plural)!'
      },
      {
        id: 'i9_20', moduleId: 9, type: 'fill', skillTag: 'proibido_entrada', errorId: 'int_proibido_entrada', difficulty: 2,
        prompt: 'Completa con "bom" o "boa" según si hay determinante:',
        sentence: 'Água fresca é ___ para a saúde, mas a água desta fonte é particularmente ___.',
        answers: ['bom / boa', 'bom, boa', 'bom boa'],
        hint: 'sin artículo vs con artículo "a"',
        speak: 'Água fresca é bom para a saúde, mas a água desta fonte é particularmente boa.',
        explanation: 'Sin determinante → "bom"; con determinante "a" → "boa".'
      },
      {
        id: 'i9_21', moduleId: 9, type: 'mcq', skillTag: 'so_sos_a_sos', errorId: 'int_meio_bastante_menos', difficulty: 3,
        prompt: 'Contraste de "só" (adjetivo = sozinho) vs "só" (advérbio = apenas): "Elas ficaram ___ em casa, mas ___ leram dois capítulos."',
        options: ['só / sós', 'sós / só', 'sós / sós', 'só / só'],
        answer: 1,
        speak: 'Elas ficaram sós em casa, mas só leram dois capítulos.',
        explanation: 'Cuando equivale a "sozinhas" concuerda ("sós"); cuando equivale a "apenas/somente" es invariable ("só").'
      },
      {
        id: 'i9_22', moduleId: 9, type: 'mcq', skillTag: 'concordancia_sujeito_posposto', errorId: 'int_concordancia_partitivo_haver', difficulty: 2,
        prompt: 'No final do relatório, ___ apenas três páginas de anexos estatísticos.',
        options: ['falta', 'faltam', 'há falta', 'faltava'],
        answer: 1,
        speak: 'No final do relatório, faltam apenas três páginas de anexos estatísticos.',
        explanation: 'Aunque el sujeto ("três páginas") vaya después del verbo, "faltar" es personal y concuerda en plural: "faltam três páginas".'
      },
      {
        id: 'i9_23', moduleId: 9, type: 'error_hunt', skillTag: 'anexo_concordancia', errorId: 'int_concordancia_anexo_obrigado', difficulty: 2,
        prompt: 'Encuentra el error de concordancia en este correo formal:',
        segments: ['Cara Senhora Diretora,', 'envio-lhe em anexos', 'os certificados solicitados', 'na entrevista de ontem.'],
        errorIndex: 1,
        correction: 'envio-lhe em anexo (ou: envio-lhe anexos)',
        speak: 'Cara Senhora Diretora, envio-lhe em anexo os certificados solicitados na entrevista de ontem.',
        explanation: 'La locución prepositiva "em anexo" jamás lleva plural ("em anexo").'
      },
      {
        id: 'i9_24', moduleId: 9, type: 'fill', skillTag: 'meio_bastante', errorId: 'int_meio_bastante_menos', difficulty: 2,
        prompt: 'Completa diferenciando "bastante" adverbio y "bastantes" determinante:',
        sentence: 'Embora os exercícios sejam ___ difíceis, já fizemos ___ progressos esta semana.',
        answers: ['bastante / bastantes', 'bastante, bastantes', 'bastante bastantes'],
        hint: 'ante adjetivo (invariable) | ante sustantivo plural (= muitos)',
        speak: 'Embora os exercícios sejam bastante difíceis, já fizemos bastantes progressos esta semana.',
        explanation: 'bastante difíceis (adverbio); bastantes progressos (determinante plural).'
      },
      {
        id: 'i9_25', moduleId: 9, type: 'mcq', skillTag: 'concordancia_estados_unidos', errorId: 'int_concordancia_partitivo_haver', difficulty: 3,
        prompt: 'Com nomes próprios no plural (os Estados Unidos, os Açores, os Lusíadas), qual é a regra?',
        options: [
          'Com artigo definido plural, o verbo vai para o plural ("Os Açores ficam no Atlântico"); sem artigo, fica no singular ("Minas Gerais fica no Brasil").',
          'Fica sempre no singular.',
          'Vai sempre para o plural mesmo sem artigo.',
          'Depende da região do falante.'
        ],
        answer: 0,
        speak: 'Os Açores ficam no Atlântico. Os Estados Unidos anunciaram novas medidas.',
        explanation: 'Si lleva artículo plural ("Os Açores", "Os Estados Unidos"), el verbo va en plural; si no lleva artículo ("Estados Unidos anunciou", "Minas Gerais cresceu"), va en singular.'
      },
      {
        id: 'i9_26', moduleId: 9, type: 'match', skillTag: 'concordancia_mista', errorId: 'int_meio_bastante_menos', difficulty: 2,
        prompt: 'Empareja cada palabra con su comportamiento de concordancia:',
        pairs: [
          ['menos', 'Siempre invariable (nunca "menas")'],
          ['em anexo', 'Locución siempre invariable'],
          ['anexo / incluso', 'Concuerda en género y número'],
          ['meio (un poco)', 'Adverbio invariable ("meio cansada")']
        ],
        explanation: 'Cuatro reglas rápidas que blindan la corrección nominal en el examen.'
      },
      {
        id: 'i9_27', moduleId: 9, type: 'mcq', skillTag: 'concordancia_haver_impessoal', errorId: 'int_concordancia_partitivo_haver', difficulty: 2,
        prompt: 'Apesar da crise, ___ novos apoios à cultura e ___ várias bolsas disponíveis em breve.',
        options: ['haverá / existirão', 'haverão / existirão', 'haverá / existirá', 'haverão / existirá'],
        answer: 0,
        speak: 'Apesar da crise, haverá novos apoios à cultura e existirão várias bolsas disponíveis em breve.',
        explanation: 'haverá (singular impersonal) frente a existirão (plural concordando con "várias bolsas").'
      },
      {
        id: 'i9_28', moduleId: 9, type: 'error_hunt', skillTag: 'concordancia_sujeito_posposto', errorId: 'int_concordancia_partitivo_haver', difficulty: 2,
        prompt: 'Localiza el error de concordancia verbal:',
        segments: ['Na reunião de condomínio', 'surgiu diversas propostas', 'para reduzir o consumo', 'de eletricidade no prédio.'],
        errorIndex: 1,
        correction: 'surgiram diversas propostas',
        speak: 'Na reunião de condomínio surgiram diversas propostas para reduzir o consumo de eletricidade no prédio.',
        explanation: '"Diversas propostas" es el sujeto pospuesto plural → "surgiram diversas propostas".'
      },
      {
        id: 'i9_29', moduleId: 9, type: 'mcq', skillTag: 'concordancia_tal_qual', errorId: 'int_concordancia_anexo_obrigado', difficulty: 3,
        prompt: 'Com a expressão comparativa "tal qual": "As filhas são ___ a mãe."',
        options: ['tal qual', 'tais qual', 'tais quais', 'tal quais'],
        answer: 1,
        speak: 'As filhas são tais qual a mãe.',
        explanation: '¡Curiosidad de nivel avanzado! "Tal" concuerda con el sustantivo anterior ("As filhas → tais") y "qual" con el siguiente ("a mãe → qual"): "As filhas são tais qual a mãe"!'
      },
      {
        id: 'i9_30', moduleId: 9, type: 'fill', skillTag: 'auxiliar_haver', errorId: 'int_concordancia_partitivo_haver', difficulty: 2,
        prompt: 'Completa con el auxiliar "ir" en presente ante "haver" (plural: "muitos participantes"):',
        sentence: 'Não te preocupes com o espaço: amanhã ___ haver muitos participantes, mas o auditório é enorme.',
        answers: ['vai'],
        hint: 'Auxiliar de "haver" impersonal → 3.ª singular!',
        speak: 'Amanhã vai haver muitos participantes, mas o auditório é enorme.',
        explanation: '"Vai haver muitos participantes" (nunca "vão haver").'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 10+: PARÓNIMOS, HOMÓFONOS E IDIOMATISMOS LUSÓFONOS
  // =========================================================================
  {
    id: 10,
    code: 'M10+',
    title: 'Parónimos, Homófonos e Idiomatismos',
    subtitle: 'acerca/há cerca, afim/a fim de, ratificar/retificar, tampouco e giros naturais',
    estMinutes: 55,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'Los parónimos (palabras casi iguales con distinto significado) y las expresiones idiomáticas son el toque final que distingue un portugués correcto de uno verdaderamente natural.',
      blocks: [
        {
          heading: '1. Homófonos clave de escritura formal',
          points: [
            'acerca de (= sobre) | a cerca de (= a una distancia/plazo aproximado) | há cerca de (= hace aproximadamente).',
            'afim (= semejante, relacionado: "áreas afins") | a fim de (= con el objetivo de: "a fim de esclarecer").',
            'tampouco (= tampoco: "não ligou nem tampouco escreveu") | tão pouco (= tan poca cantidad: "tão pouco tempo").',
            'demais (= demasiado / los demás) | de mais (= en exceso, opuesto a "de menos": "não há nada de mais nisso").'
          ]
        },
        {
          heading: '2. Parónimos frecuentes en prensa y exámenes',
          points: [
            'cumprimento (saludo / cumplimiento) vs comprimento (longitud).',
            'ratificar (confirmar / validar) vs retificar (corregir / enmendar).',
            'eminente (ilustre / destacado) vs iminente (inmediato / a punto de ocurrir).',
            'descrição (descripción) vs discrição (discreción) | tráfego (tránsito) vs tráfico (comercio ilegal) | infligir (aplicar castigo) vs infringir (violar una ley).'
          ]
        },
        {
          heading: '3. Expresiones idiomáticas de alta frecuencia en B1+',
          points: [
            'fazer questão de (= insistir / tener mucho empeño en) | dar jeito (= venir bien / ser conveniente).',
            'estar à altura de (= estar a la altura) | passar despercebido (= pasar desapercibido).',
            'pôr de parte (= descartar / dejar de lado) | levar a sério (= tomar en serio) | dar-se conta de (= darse cuenta).',
            'ficar a ver navios (= quedarse con las manos vacías) | meter os pés pelas mãos (= liarse / meter la pata) | valer a pena (= merecer la pena).'
          ]
        }
      ],
      pitfall: '¡Jamás te despidas en un correo con *"Com os melhores comprimentos"* (estarías enviando "longitudes" en vez de saludos: "cumprimentos")! Y no confundas "retificar" (corregir) con "ratificar" (confirmar).'
    },
    exercises: [
      {
        id: 'i10_01', moduleId: 10, type: 'mcq', skillTag: 'acerca_trio', errorId: 'int_acerca_ha_cerca', difficulty: 2,
        prompt: 'Debatemos ___ medidas ambientais num centro que fica ___ dois quilómetros e abriu ___ cinco anos.',
        options: [
          'há cerca de / acerca de / a cerca de',
          'acerca de / a cerca de / há cerca de',
          'a cerca de / há cerca de / acerca de',
          'acerca de / há cerca de / a cerca de'
        ],
        answer: 1,
        speak: 'Debatemos acerca de medidas ambientais num centro que fica a cerca de dois quilómetros e abriu há cerca de cinco anos.',
        explanation: 'acerca de = sobre; a cerca de = a aproximadamente (distancia); há cerca de = hace aproximadamente (pasado).'
      },
      {
        id: 'i10_02', moduleId: 10, type: 'mcq', skillTag: 'paronimos', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'Detetámos um erro no valor da fatura; por isso, solicito que ___ o documento e envio os meus melhores ___.',
        options: [
          'ratifiquem / comprimentos',
          'retifiquem / cumprimentos',
          'retifiquem / comprimentos',
          'ratifiquem / cumprimentos'
        ],
        answer: 1,
        speak: 'Solicito que retifiquem o documento e envio os meus melhores cumprimentos.',
        explanation: 'retificar = corregir; cumprimentos = saludos.'
      },
      {
        id: 'i10_03', moduleId: 10, type: 'fill', skillTag: 'afim_tampouco', errorId: 'int_demais_afim_tampouco', difficulty: 2,
        prompt: 'Completa diferenciando "afim / a fim de" y "tampouco / tão pouco":',
        sentence: 'Ele tem ___ tempo que não foi ao cinema nem ___ leu o artigo ___ preparar o debate.',
        answers: ['tão pouco / tampouco / a fim de', 'tão pouco, tampouco, a fim de'],
        hint: 'tan poco | tampoco | para',
        speak: 'Ele tem tão pouco tempo que não foi ao cinema nem tampouco leu o artigo a fim de preparar o debate.',
        explanation: 'tão pouco = poca cantidad; tampouco = tampoco; a fim de = finalidad.'
      },
      {
        id: 'i10_04', moduleId: 10, type: 'error_hunt', skillTag: 'paronimos', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'Detecta el parónimo incorrecto en esta noticia:',
        segments: ['O cientista iminente', 'recebeu o prémio nacional', 'e alertou para o risco', 'iminente de seca severa.'],
        errorIndex: 0,
        correction: 'O cientista eminente',
        speak: 'O cientista eminente recebeu o prémio nacional e alertou para o risco iminente de seca severa.',
        explanation: '"Eminente" = ilustre/destacado; "iminente" = a punto de suceder ("risco iminente" sí es correcto!).'
      },
      {
        id: 'i10_05', moduleId: 10, type: 'mcq', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'A minha avó ___ de cozinhar para toda a família no domingo, embora tenha de passar horas na cozinha.',
        options: ['faz questão', 'dá jeito', 'põe de parte', 'fica a ver navios'],
        answer: 0,
        speak: 'A minha avó faz questão de cozinhar para toda a família no domingo.',
        explanation: '"Fazer questão de" = insistir / poner especial empeño en hacer algo.'
      },
      {
        id: 'i10_06', moduleId: 10, type: 'match', skillTag: 'paronimos', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'Empareja cada parónimo culto con su significado exacto:',
        pairs: [
          ['infringir', 'violar / quebrantar una norma'],
          ['infligir', 'aplicar una pena o castigo'],
          ['discrição', 'reserva / prudencia'],
          ['tráfego', 'circulación de vehículos o datos']
        ],
        explanation: 'Infringir una ley ↔ Infligir una multa; discrição ↔ descrição; tráfego ↔ tráfico.'
      },
      {
        id: 'i10_07', moduleId: 10, type: 'mcq', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'O que significa a expressão idiomática "ficar a ver navios"?',
        options: [
          'Ir passear de barco no Tejo.',
          'Ficar sem nada / ver uma expectativa frustrada.',
          'Trabalhar num porto marítimo.',
          'Ter muita sorte numa negociação.'
        ],
        answer: 1,
        explanation: '"Ficar a ver navios" (= quedarse compuesto y sin nada / frustrado) viene históricamente de la espera de D. Sebastião en Portugal.'
      },
      {
        id: 'i10_08', moduleId: 10, type: 'error_hunt', skillTag: 'acerca_trio', errorId: 'int_acerca_ha_cerca', difficulty: 2,
        prompt: 'Localiza el uso incorrecto de "acerca / há cerca":',
        segments: ['O museu municipal', 'foi totalmente renovado', 'acerca de três anos', 'e recebe milhares de visitas.'],
        errorIndex: 2,
        correction: 'há cerca de três anos',
        speak: 'O museu municipal foi totalmente renovado há cerca de três anos e recebe milhares de visitas.',
        explanation: 'Tiempo pasado aproximado ("hace unos 3 años") lleva siempre "há cerca de" (con h y separado).'
      },
      {
        id: 'i10_09', moduleId: 10, type: 'fill', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Completa con dos expresiones lusófonas muy usadas ("dar jeito" / "passar despercebido"):',
        sentence: 'Quinta-feira ___ (dar jeito, pres.) para a reunião? O teu trabalho excelente não ___ (passar despercebido, perf.).',
        answers: ['dá jeito / passou despercebido', 'dá-te jeito / passou despercebido', 'dá jeito, passou despercebido'],
        hint: '3.ª sing. pres. | 3.ª sing. pret. perfeito',
        speak: 'Quinta-feira dá jeito para a reunião? O teu trabalho excelente não passou despercebido.',
        explanation: '"Dar jeito" (= venir bien) y "passar despercebido" (= pasar desapercibido).'
      },
      {
        id: 'i10_10', moduleId: 10, type: 'mcq', skillTag: 'paronimos_sessao', errorId: 'int_paronimos_cultos', difficulty: 3,
        prompt: 'Três homófonos clássicos: "Na ___ de cinema, o filme teve uma ___ de direitos na ___ de cultura."',
        options: [
          'seção / sessão / cessão',
          'sessão / cessão / secção (ou seção)',
          'cessão / secção / sessão',
          'sessão / secção / cessão'
        ],
        answer: 1,
        speak: 'Na sessão de cinema, o filme teve uma cessão de direitos na secção de cultura.',
        explanation: 'sessão = reunión/proyección; cessão = acto de ceder derechos; secção (PT) / seção (BR) = sección/departamento.'
      },
      {
        id: 'i10_11', moduleId: 10, type: 'mcq', skillTag: 'demais_de_mais', errorId: 'int_demais_afim_tampouco', difficulty: 2,
        prompt: 'Trabalhei ___ esta semana, mas acho que não há nada ___ em pedir um dia de descanso.',
        options: ['de mais / demais', 'demais / de mais', 'de mais / de mais', 'demais / demais'],
        answer: 1,
        speak: 'Trabalhei demais esta semana, mas acho que não há nada de mais em pedir um dia de descanso.',
        explanation: '"Demais" (adverbio = demasiado: "trabalhei demais"); "de mais" (locución opuesta a "de menos": "nada de mais").'
      },
      {
        id: 'i10_12', moduleId: 10, type: 'order', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Ordena esta frase con expresión idiomática B1+:',
        tokens: ['A jovem equipa', 'provou', 'estar', 'à altura', 'deste enorme desafio.'],
        speak: 'A jovem equipa provou estar à altura deste enorme desafio.',
        explanation: '"Estar à altura de" (con crase obligatoria!) = estar a la altura de.'
      },
      {
        id: 'i10_13', moduleId: 10, type: 'error_hunt', skillTag: 'paronimos', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'Detecta la confusión entre "tráfego" y "tráfico":',
        segments: ['Nas horas de ponta,', 'o tráfico automóvel', 'na ponte 25 de Abril', 'fica completamente parado.'],
        errorIndex: 1,
        correction: 'o tráfego automóvel',
        speak: 'Nas horas de ponta, o tráfego automóvel na ponte vinte e cinco de Abril fica completamente parado.',
        explanation: '"Tráfego" = tránsito de vehículos o datos; "tráfico" = comercio ilícito.'
      },
      {
        id: 'i10_14', moduleId: 10, type: 'mcq', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Quando alguém fica nervoso durante uma apresentação e confunde tudo o que ia dizer, diz-se que:',
        options: [
          'meteu os pés pelas mãos.',
          'pôs os pontos nos is.',
          'deu no cravo.',
          'tirou o chapéu.'
        ],
        answer: 0,
        explanation: '"Meter os pés pelas mãos" = liarse / enredarse / meter la pata. ("Pôr os pontos nos is" = aclarar las cosas con firmeza).'
      },
      {
        id: 'i10_15', moduleId: 10, type: 'fill', skillTag: 'paronimos', errorId: 'int_paronimos_cultos', difficulty: 3,
        prompt: 'Completa diferenciando "descrição" y "discrição":',
        sentence: 'Agradeço a sua ___ sobre este assunto confidencial e peço uma ___ detalhada do incidente.',
        answers: ['discrição / descrição', 'discrição, descrição', 'discrição descrição'],
        hint: 'prudencia/secreto | relato detallado',
        speak: 'Agradeço a sua discrição sobre este assunto confidencial e peço uma descrição detalhada do incidente.',
        explanation: 'discrição = discreción; descrição = descripción.'
      },
      {
        id: 'i10_16', moduleId: 10, type: 'mcq', skillTag: 'paronimos_comprimento', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'O ___ da ponte Vasco da Gama ultrapassa os 17 km, e o ___ rigoroso das normas garantiu a segurança.',
        options: ['cumprimento / comprimento', 'comprimento / cumprimento', 'comprimento / comprimento', 'cumprimento / cumprimento'],
        answer: 1,
        speak: 'O comprimento da ponte ultrapassa os dezassete quilómetros, e o cumprimento rigoroso das normas garantiu a segurança.',
        explanation: 'comprimento = longitud; cumprimento = cumplimiento / saludo.'
      },
      {
        id: 'i10_17', moduleId: 10, type: 'match', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Empareja cada expresión idiomática portuguesa con su significado:',
        pairs: [
          ['pôr os pontos nos is', 'dejar las cosas muy claras'],
          ['dar-se conta de', 'percatarse / darse cuenta'],
          ['pôr de parte', 'dejar de lado / descartar'],
          ['vir a propósito', 'venir a cuento / ser oportuno']
        ],
        explanation: 'Cuatro expresiones que enriquecen mucho el habla y la redacción B1+.'
      },
      {
        id: 'i10_18', moduleId: 10, type: 'mcq', skillTag: 'afim_tampouco', errorId: 'int_demais_afim_tampouco', difficulty: 2,
        prompt: 'Procuramos licenciados em Economia ou áreas ___, ___ integrar a nossa equipa internacional.',
        options: ['a fim / afins de', 'afins / a fim de', 'afins / afim de', 'a fins / a fim de'],
        answer: 1,
        speak: 'Procuramos licenciados em Economia ou áreas afins, a fim de integrar a nossa equipa internacional.',
        explanation: '"Áreas afins" (adjetivo plural de "afim") + "a fim de" (locución de finalidad).'
      },
      {
        id: 'i10_19', moduleId: 10, type: 'error_hunt', skillTag: 'paronimos', errorId: 'int_paronimos_cultos', difficulty: 3,
        prompt: 'Detecta el verbo parónimo mal elegido:',
        segments: ['O condutor foi multado', 'por infligir o limite', 'de velocidade máxima', 'na autoestrada.'],
        errorIndex: 1,
        correction: 'por infringir o limite',
        speak: 'O condutor foi multado por infringir o limite de velocidade máxima na autoestrada.',
        explanation: 'Violar una norma = INFRINGIR. (La policía INFLIGE la multa al conductor!).'
      },
      {
        id: 'i10_20', moduleId: 10, type: 'mcq', skillTag: 'paronimos_ratificar', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'O Parlamento ___ ontem o tratado internacional que já tinha sido assinado em março.',
        options: ['retificou', 'ratificou', 'descriminou', 'infringiu'],
        answer: 1,
        speak: 'O Parlamento ratificou ontem o tratado internacional.',
        explanation: 'Confirmar/aprobar formalmente un tratado = RATIFICAR (corregir un error = retificar).'
      },
      {
        id: 'i10_21', moduleId: 10, type: 'fill', skillTag: 'acerca_trio', errorId: 'int_acerca_ha_cerca', difficulty: 2,
        prompt: 'Completa con "acerca de", "a cerca de" o "há cerca de":',
        sentence: 'Não encontrei livros ___ este autor; a biblioteca fica ___ 300 metros daqui.',
        answers: ['acerca de / a cerca de', 'acerca de, a cerca de'],
        hint: 'sobre | distancia aproximada',
        speak: 'Não encontrei livros acerca deste autor; a biblioteca fica a cerca de trezentos metros daqui.',
        explanation: 'acerca de = sobre; a cerca de = a aproximadamente.'
      },
      {
        id: 'i10_22', moduleId: 10, type: 'mcq', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Ao ler o contrato com atenção, ___ de que a cláusula de cancelamento tinha mudado.',
        options: ['dei-me conta', 'fiz questão', 'pus de parte', 'vim a propósito'],
        answer: 0,
        speak: 'Ao ler o contrato com atenção, dei-me conta de que a cláusula de cancelamento tinha mudado.',
        explanation: '"Dar-se conta de que..." = percatarse / darse cuenta de que.'
      },
      {
        id: 'i10_23', moduleId: 10, type: 'mcq', skillTag: 'paronimos_discriminar', errorId: 'int_paronimos_cultos', difficulty: 3,
        prompt: 'Distinção entre "discriminar" e "descriminar": "A fatura deve ___ todos os serviços prestados."',
        options: ['descriminar', 'discriminar', 'retificar', 'consertar'],
        answer: 1,
        speak: 'A fatura deve discriminar todos os serviços prestados.',
        explanation: '"Discriminar" = diferenciar / detallar partidas (o segregar); "descriminar" = quitar el carácter delictivo (despenalizar).'
      },
      {
        id: 'i10_24', moduleId: 10, type: 'transform', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Reescribe usando la expresión idiomática "levar a sério" (tomar en serio):',
        source: 'Eles não consideraram seriamente o nosso aviso.',
        instruction: 'Reescribe con "levaram a sério":',
        answers: ['Eles não levaram a sério o nosso aviso.', 'Eles não levaram o nosso aviso a sério.', 'Eles não levaram a sério o nosso aviso'],
        hint: 'levar a sério + objeto',
        speak: 'Eles não levaram a sério o nosso aviso.',
        explanation: '"Levar a sério" es mucho más idiomático y natural que "considerar seriamente".'
      },
      {
        id: 'i10_25', moduleId: 10, type: 'mcq', skillTag: 'paronimos_concertar', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'Levei o relógio para ___ (reparar) antes de os países ___ (harmonizar) uma posição comum.',
        options: ['concertar / consertar', 'consertar / concertar', 'consertar / consertar', 'concertar / concertar'],
        answer: 1,
        speak: 'Levei o relógio para consertar antes de os países concertarem uma posição comum.',
        explanation: 'conSertar (con S) = reparar/arreglar; conCertar (con C, como "concerto") = armonizar/acordar.'
      },
      {
        id: 'i10_26', moduleId: 10, type: 'error_hunt', skillTag: 'afim_tampouco', errorId: 'int_demais_afim_tampouco', difficulty: 2,
        prompt: 'Detecta la falta ortográfica en este correo:',
        segments: ['Escrevo-lhe afim de', 'solicitar o adiamento', 'da entrega do projeto', 'por mais três dias úteis.'],
        errorIndex: 0,
        correction: 'Escrevo-lhe a fim de',
        speak: 'Escrevo-lhe a fim de solicitar o adiamento da entrega do projeto por mais três dias úteis.',
        explanation: 'Locución final ("con el fin de") se escribe SIEMPRE separada: "a fim de" ("afim" junto significa afín/semejante).'
      },
      {
        id: 'i10_27', moduleId: 10, type: 'mcq', skillTag: 'paronimos_emigrar', errorId: 'int_paronimos_cultos', difficulty: 2,
        prompt: 'Os meus bisavós ___ de Portugal nos anos 60 e ___ para o Brasil em busca de novas oportunidades.',
        options: ['imigraram / emigraram', 'emigraram / imigraram', 'emigraram / emigraram', 'imigraram / imigraram'],
        answer: 1,
        speak: 'Os meus bisavós emigraram de Portugal e imigraram para o Brasil.',
        explanation: 'Emigrar = salir (E de "exterior"); Imigrar = entrar (I de "interior").'
      },
      {
        id: 'i10_28', moduleId: 10, type: 'fill', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Completa con la preposición fija de "fazer questão" y "dar-se conta":',
        sentence: 'Faço questão ___ agradecer pessoalmente; só agora me dei conta ___ quanto tempo passou.',
        answers: ['de / do', 'de, do', 'de do'],
        hint: 'fazer questão DE | dar-se conta DE + o',
        speak: 'Faço questão de agradecer pessoalmente; só agora me dei conta do quanto tempo passou.',
        explanation: 'Ambas expresiones rigen "de" (nunca "fazer questão em").'
      },
      {
        id: 'i10_29', moduleId: 10, type: 'mcq', skillTag: 'paronimos_mandado', errorId: 'int_paronimos_cultos', difficulty: 3,
        prompt: 'Na política e na justiça: "O deputado cumpriu o seu ___ de quatro anos; o juiz emitiu um ___ judicial."',
        options: ['mandado / mandato', 'mandato / mandado', 'mandato / mandato', 'mandado / mandado'],
        answer: 1,
        speak: 'O deputado cumpriu o seu mandato de quatro anos; o juiz emitiu um mandado judicial.',
        explanation: 'mandaTo = periodo de cargo político; mandaDo = orden judicial.'
      },
      {
        id: 'i10_30', moduleId: 10, type: 'order', skillTag: 'idiomatismos', errorId: 'int_idiomatismos_lusofonos', difficulty: 2,
        prompt: 'Ordena esta frase con "pôr de parte":',
        tokens: ['Temos de', 'pôr de parte', 'as diferenças', 'e trabalhar', 'num objetivo comum.'],
        speak: 'Temos de pôr de parte as diferenças e trabalhar num objetivo comum.',
        explanation: '"Pôr de parte" = dejar a un lado / apartar diferencias.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 11+: DISCURSO INDIRETO AVANÇADO E ATENUAÇÃO PRAGMÁTICA
  // =========================================================================
  {
    id: 11,
    code: 'M11+',
    title: 'Discurso Indireto Avançado e Diplomacia',
    subtitle: 'Conjuntivos no discurso indireto, verbos declarativos cultos e atenuação formal',
    estMinutes: 50,
    level: 'B1+ Intensivo',
    lesson: {
      summary: 'En un B1+ no basta con repetir "ele disse que...": hay que transformar tiempos subordinados (incluidos los conjuntivos), variar verbos introductorios y formular quejas o rechazos con diplomacia.',
      blocks: [
        {
          heading: '1. Transformación avanzada de Conjuntivos en Discurso Indireto',
          points: [
            'Cuando el verbo declarativo está en PASADO (afirmou, alegou, garantiu, advertiu):',
            '• Presente do Conjuntivo → Imperfeito do Conjuntivo: "Espero que cheguem cedo" → Disse que esperava que chegassem cedo.',
            '• Futuro do Conjuntivo → Imperfeito do Conjuntivo: "Quando puder, ligo-te" → Prometeu que, quando pudesse, me ligaria.',
            '• Pretérito Perfeito do Conjuntivo → Mais-que-perfeito do Conjuntivo: "Embora tenham avisado..." → Explicou que, embora tivessem avisado...'
          ]
        },
        {
          heading: '2. Verbos declarativos precisos (deja de repetir "disse")',
          points: [
            'Informar / Destacar: salientar que, sublinhar que, esclarecer que, acrescentar que, confirmar que.',
            'Argumentar / Defender: alegar que, sustentar que, contestar que, admitir que, reconhecer que.',
            'Pedir / Recomendar / Prometer: solicitar que (+ Conj.), advertir que / para que, comprometer-se a (+ inf.), sugerir que (+ Conj.).'
          ]
        },
        {
          heading: '3. Atenuación pragmática (negociar, rechazar y reclamar con elegancia)',
          points: [
            'En vez de ser brusco ("Isso está errado / Não aceito"), usa atenuadores B1+: "Lamento ter de informar que...", "Não me parece viável...", "Seria de todo conveniente reconsiderar...", "Receio que não seja possível...", "Agradeceria que verificassem...".'
          ]
        }
      ],
      pitfall: '¡Gran trampa del Discurso Indireto! Al pasar al pasado una frase con Futuro do Conjuntivo ("Se tiver tempo, irei"), el Futuro do Conjuntivo pasa a IMPERFEITO DO CONJUNTIVO: "Disse que, se tivesse tempo, iria" (NO *"se tiver"*!).'
    },
    exercises: [
      {
        id: 'i11_01', moduleId: 11, type: 'mcq', skillTag: 'indireto_fut_conj', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Discurso direto: O técnico disse: "Assim que receber a peça, repararei a máquina." → Em discurso indireto:',
        options: [
          'O técnico disse que assim que receber a peça, repararia a máquina.',
          'O técnico disse que assim que recebesse a peça, repararia a máquina.',
          'O técnico disse que assim que receba a peça, reparará a máquina.',
          'O técnico disse que assim que recebeu a peça, reparou a máquina.'
        ],
        answer: 1,
        speak: 'O técnico disse que assim que recebesse a peça, repararia a máquina.',
        explanation: 'Futuro do Conjuntivo ("receber") → Imperfeito do Conjuntivo ("recebesse"); Futuro ("repararei") → Condicional ("repararia").'
      },
      {
        id: 'i11_02', moduleId: 11, type: 'mcq', skillTag: 'atenuacao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Num e-mail profissional, precisas de recusar uma proposta de orçamento demasiado alta. Qual formulação demonstra maior domínio pragmático B1+?',
        options: [
          'O vosso preço é absurdo e não vou pagar isso.',
          'Agradecemos o orçamento enviado; contudo, receio que o valor ultrapasse a nossa disponibilidade atual, pelo que não nos parece viável avançar nestes moldes.',
          'Não quero o vosso orçamento porque é caro demais.',
          'Vocês têm de baixar o preço senão vou a outro lado.'
        ],
        answer: 1,
        speak: 'Agradecemos o orçamento enviado; contudo, receio que o valor ultrapasse a nossa disponibilidade atual.',
        explanation: 'Agradecer primero + "contudo, receio que..." + "não nos parece viável" es el estándar de cortesía profesional lusófona.'
      },
      {
        id: 'i11_03', moduleId: 11, type: 'fill', skillTag: 'indireto_pres_conj', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Pasa a Discurso Indireto: A médica disse: "Embora esteja melhor, continue o repouso."',
        sentence: 'A médica explicou que, embora eu ___ (estar) melhor, ___ (continuar) o repouso.',
        answers: ['estivesse / continuasse', 'estivesse, continuasse', 'estivesse continuasse'],
        hint: 'Pres. Conj. y Imperativo pasan ambos a Imperfeito do Conjuntivo!',
        speak: 'A médica explicou que, embora eu estivesse melhor, continuasse o repouso.',
        explanation: 'Tanto "esteja" como el imperativo "continue" pasan a Imperfeito do Conjuntivo: "estivesse / continuasse".'
      },
      {
        id: 'i11_04', moduleId: 11, type: 'error_hunt', skillTag: 'indireto_fut_conj', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Detecta la falta de adaptación verbal en discurso indirecto:',
        segments: ['O diretor prometeu', 'na reunião anterior que,', 'quando tiverem', 'mais fundos, aumentaria a equipa.'],
        errorIndex: 2,
        correction: 'quando tivessem',
        speak: 'O diretor prometeu na reunião anterior que, quando tivessem mais fundos, aumentaria a equipa.',
        explanation: 'Al depender de "prometeu" (pasado), "quando tiverem" debe pasar a Imperfeito do Conjuntivo ("quando tivessem").'
      },
      {
        id: 'i11_05', moduleId: 11, type: 'match', skillTag: 'verbos_declarativos', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Asocia cada verbo declarativo culto con la intención comunicativa que expresa:',
        pairs: [
          ['salientar / sublinhar', 'Destacar un punto importante'],
          ['alegar', 'Presentar una justificación o excusa'],
          ['contestar', 'Rebatir o expresar desacuerdo'],
          ['comprometer-se a', 'Asumir una promesa formal']
        ],
        explanation: 'Sustituir el repetitivo "disse que" por verbos declarativos precisos eleva de golpe tu nota en redacción y oral.'
      },
      {
        id: 'i11_06', moduleId: 11, type: 'mcq', skillTag: 'indireto_perf_conj', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Direto: "Espero que tenham recebido a encomenda." → Indireto (no passado):',
        options: [
          'Ela disse que esperava que tivessem recebido a encomenda.',
          'Ela disse que esperava que tenham recebido a encomenda.',
          'Ela disse que espera que tivessem recebido a encomenda.',
          'Ela disse que esperava que receberam a encomenda.'
        ],
        answer: 0,
        speak: 'Ela disse que esperava que tivessem recebido a encomenda.',
        explanation: 'Espero → esperava; tenham recebido (Perf. Conj.) → tivessem recebido (MQP Conj.).'
      },
      {
        id: 'i11_07', moduleId: 11, type: 'transform', skillTag: 'indireto_fut_conj', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Pasa a Discurso Indireto empezando por "Ele garantiu que...":',
        source: 'Ele disse: "Se puder, virei amanhã."',
        instruction: 'Adapta ambos verbos y el marcador temporal "amanhã":',
        answers: ['Ele garantiu que, se pudesse, viria no dia seguinte.', 'Ele garantiu que se pudesse viria no dia seguinte.', 'Ele garantiu que, se pudesse, viria no dia seguinte'],
        hint: 'puder → pudesse; virei → viria; amanhã → no dia seguinte',
        speak: 'Ele garantiu que, se pudesse, viria no dia seguinte.',
        explanation: 'Transformación completa de nivel B1+: puder→pudesse, virei→viria, amanhã→no dia seguinte.'
      },
      {
        id: 'i11_08', moduleId: 11, type: 'mcq', skillTag: 'atenuacao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Para sugerir uma correção a um colega de trabalho sem parecer agressivo, qual é a melhor abertura?',
        options: [
          'Fizeste tudo mal na segunda página.',
          'Talvez valesse a pena rever os valores da segunda página, pois parecem divergir da tabela inicial.',
          'Tens de corrigir já a segunda página.',
          'A segunda página está péssima, apaga isso.'
        ],
        answer: 1,
        speak: 'Talvez valesse a pena rever os valores da segunda página.',
        explanation: '"Talvez valesse a pena + infinitivo" es un recurso de cortesía diplomática excelente.'
      },
      {
        id: 'i11_09', moduleId: 11, type: 'fill', skillTag: 'verbos_declarativos', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Completa con el verbo declarativo adecuado ("comprometer-se" + prep. / "salientar"):',
        sentence: 'A empresa ___ a entregar o equipamento até sexta e ___ que não haverá custos adicionais.',
        answers: ['comprometeu-se / salientou', 'comprometeu-se, salientou', 'comprometeu-se / sublinhou'],
        hint: '3.ª sing. Pretérito Perfeito Simples',
        speak: 'A empresa comprometeu-se a entregar o equipamento até sexta e salientou que não haverá custos adicionais.',
        explanation: 'comprometer-se A + infinitivo; salientar QUE.'
      },
      {
        id: 'i11_10', moduleId: 11, type: 'order', skillTag: 'atenuacao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Ordena esta frase diplomática de correo institucional:',
        tokens: ['Lamento', 'ter de informar', 'que o prazo', 'de candidatura', 'já se encontra encerrado.'],
        speak: 'Lamento ter de informar que o prazo de candidatura já se encontra encerrado.',
        explanation: 'Fórmula oficial muy usada para comunicar malas noticias con tacto.'
      },
      {
        id: 'i11_11', moduleId: 11, type: 'mcq', skillTag: 'indireto_perguntas', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Direto: O jornalista perguntou: "Quanto tempo demorará a obra?" → Indireto:',
        options: [
          'O jornalista perguntou quanto tempo demoraria a obra.',
          'O jornalista perguntou se quanto tempo demoraria a obra.',
          'O jornalista perguntou que quanto tempo demorará a obra.',
          'O jornalista perguntou quanto tempo demorou a obra.'
        ],
        answer: 0,
        speak: 'O jornalista perguntou quanto tempo demoraria a obra.',
        explanation: 'En interrogativas parciales ("quanto tempo") no se añade "se" ni "que"; y futuro ("demorará") → condicional ("demoraria").'
      },
      {
        id: 'i11_12', moduleId: 11, type: 'error_hunt', skillTag: 'atenuacao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Identifica la expresión demasiado coloquial/brusca para una carta formal de reclamación:',
        segments: ['Exmos. Senhores,', 'venho reclamar do atraso', 'e exijo que vocês se despachem', 'a resolver esta situação.'],
        errorIndex: 2,
        correction: 'e solicito a máxima brevidade',
        speak: 'Exmos. Senhores, venho reclamar do atraso e solicito a máxima brevidade na resolução desta situação.',
        explanation: '"Vocês se despachem" es muy informal y brusco; en registro formal usa "solicito a máxima brevidade / peço que diligenciem".'
      },
      {
        id: 'i11_13', moduleId: 11, type: 'mcq', skillTag: 'indireto_deiticos', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Direto (numa segunda-feira): "Na semana passada entreguei este dossier aqui." → Indireto (um mês depois):',
        options: [
          'Ele afirmou que na semana anterior tinha entregue aquele dossier ali.',
          'Ele afirmou que na semana passada entregou este dossier aqui.',
          'Ele afirmou que na semana seguinte tinha entregue aquele dossier ali.',
          'Ele afirmou que ontem entregaria este dossier lá.'
        ],
        answer: 0,
        speak: 'Ele afirmou que na semana anterior tinha entregue aquele dossier ali.',
        explanation: 'semana passada → semana anterior; entreguei → tinha entregue; este → aquele; aqui → ali/lá.'
      },
      {
        id: 'i11_14', moduleId: 11, type: 'fill', skillTag: 'atenuacao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Completa esta sugerencia atenuada con "ser" (Condicional) y "reconsiderar":',
        sentence: '___ (ser) de todo conveniente ___ (reconsiderar) o calendário antes da votação.',
        answers: ['Seria / reconsiderar', 'Seria, reconsiderar', 'Seria reconsiderar'],
        hint: 'Condicional formal + infinitivo',
        speak: 'Seria de todo conveniente reconsiderar o calendário antes da votação.',
        explanation: '"Seria de todo conveniente + infinitivo" (= sería sumamente conveniente) es un giro formal muy elegante.'
      },
      {
        id: 'i11_15', moduleId: 11, type: 'mcq', skillTag: 'verbos_declarativos_modo', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Que modo verbal exigem "sugerir que", "recomendar que" e "exigir que" no passado?',
        options: [
          'Pretérito Imperfeito do Indicativo',
          'Pretérito Imperfeito do Conjuntivo',
          'Futuro do Conjuntivo',
          'Pretérito Perfeito Simples'
        ],
        answer: 1,
        explanation: 'Verbos de influencia/orden/sugerencia en pasado ("sugeriu que", "exigiu que") exigen Imperfeito do Conjuntivo ("sugeriu que reduzissem os custos").'
      },
      {
        id: 'i11_16', moduleId: 11, type: 'mcq', skillTag: 'indireto_imperativo_neg', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Direto: O guia avisou: "Não se afastem do trilho!" → Indireto:',
        options: [
          'O guia avisou para não se afastarem do trilho. (ou: que não se afastassem)',
          'O guia avisou que não se afastam do trilho.',
          'O guia avisou para não afastarem-se do trilho.',
          'O guia avisou que não se afastem ontem.'
        ],
        answer: 0,
        speak: 'O guia avisou para não se afastarem do trilho.',
        explanation: 'Ambas son correctas y naturales: "avisou para não se afastarem" (Inf. Pessoal + próclise por "não") o "avisou que não se afastassem" (Imp. Conj.).'
      },
      {
        id: 'i11_17', moduleId: 11, type: 'transform', skillTag: 'atenuacao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Suaviza esta petición brusca usando "Importar-se-ia de..." o "Importava-se de...":',
        source: 'Envie-me a ata da reunião agora.',
        instruction: 'Transforma en petición atenuada (usa "enviar-me"):',
        answers: ['Importava-se de enviar-me a ata da reunião?', 'Importava-se de me enviar a ata da reunião?', 'Importar-se-ia de me enviar a ata da reunião?', 'Importar-se-ia de enviar-me a ata da reunião?'],
        hint: 'Importava-se de me enviar...?',
        speak: 'Importava-se de me enviar a ata da reunião?',
        explanation: 'Fórmula sumamente cortés y auténtica en todo el mundo lusófono.'
      },
      {
        id: 'i11_18', moduleId: 11, type: 'mcq', skillTag: 'indireto_modais', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Direto: "Devo entregar o parecer hoje." → Indireto (no passado):',
        options: [
          'Ela referiu que devia entregar o parecer nesse dia.',
          'Ela referiu que deve entregar o parecer hoje.',
          'Ela referiu que tivesse devido entregar nesse dia.',
          'Ela referiu que devesse entregar hoje.'
        ],
        answer: 0,
        speak: 'Ela referiu que devia entregar o parecer nesse dia.',
        explanation: 'Presente modal ("devo") → Imperfeito ("devia"); "hoje" → "nesse dia".'
      },
      {
        id: 'i11_19', moduleId: 11, type: 'error_hunt', skillTag: 'indireto_pres_conj', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Detecta la falta de concordancia temporal en estilo indirecto:',
        segments: ['O porta-voz esclareceu', 'que, caso haja', 'novos dados científicos,', 'a norma seria atualizada.'],
        errorIndex: 1,
        correction: 'que, caso houvesse',
        speak: 'O porta-voz esclareceu que, caso houvesse novos dados científicos, a norma seria atualizada.',
        explanation: 'Como la cláusula principal y el resultado están en pasado/condicional ("esclareceu... seria"), "caso" exige Imperfeito do Conjuntivo ("caso houvesse").'
      },
      {
        id: 'i11_20', moduleId: 11, type: 'match', skillTag: 'atenuacao_pares', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Empareja cada frase directa/brusca con su versión diplomática B1+:',
        pairs: [
          ['Isso não vai funcionar.', 'Receio que essa solução não seja viável.'],
          ['Não concordo consigo.', 'Permita-me apresentar uma perspetiva distinta.'],
          ['Quero o dinheiro de volta.', 'Solicito o reembolso integral do montante pago.'],
          ['Diga-me logo a resposta.', 'Agradeceria que confirmasse assim que possível.']
        ],
        explanation: 'Cuatro transformaciones pragmáticas que multiplican la calidad de cualquier correo o debate.'
      },
      {
        id: 'i11_21', moduleId: 11, type: 'mcq', skillTag: 'discurso_indireto_livre', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'A porta-voz ___ que as acusações eram infundadas e ___ a necessidade de transparência.',
        options: ['contestou / sublinhou', 'perguntou / duvidou', 'sugeriu / obedeceu', 'alegou / desistiu'],
        answer: 0,
        speak: 'A porta-voz contestou que as acusações fossem fundadas e sublinhou a necessidade de transparência.',
        explanation: '"Contestar" (rebatir) y "sublinhar" (destacar) son colocaciones periodísticas exactas.'
      },
      {
        id: 'i11_22', moduleId: 11, type: 'fill', skillTag: 'indireto_fut_conj', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Pasa a Discurso Indireto: Ela prometeu: "Logo que saiba a decisão, telefono-te."',
        sentence: 'Ela prometeu que, logo que ___ (saber) a decisão, me ___ (telefonar).',
        answers: ['soubesse / telefonaria', 'soubesse, telefonaria', 'soubesse / telefonava'],
        hint: 'souber → soubesse | telefono → telefonaria',
        speak: 'Ela prometeu que, logo que soubesse a decisão, me telefonaria.',
        explanation: 'saber (Fut. Conj. "souber") pasa a Imperfeito do Conjuntivo ("soubesse") + condicional ("telefonaria").'
      },
      {
        id: 'i11_23', moduleId: 11, type: 'mcq', skillTag: 'atenuacao_cortesia', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Para pedir um favor importante por escrito, qual estrutura combina melhor cortesia e rigor gramatical?',
        options: [
          'Vimos por este meio pedir-vos que se dignem analisar o pedido.',
          'Agradeceríamos que analisassem a possibilidade de alargar o prazo por cinco dias úteis.',
          'Queremos que vocês alargam o prazo cinco dias.',
          'Alarguem lá o prazo, se faz favor.'
        ],
        answer: 1,
        speak: 'Agradeceríamos que analisassem a possibilidade de alargar o prazo por cinco dias úteis.',
        explanation: '"Agradeceríamos que + Imperfeito do Conjuntivo" es natural, moderno, profesional y nada arcaico.'
      },
      {
        id: 'i11_24', moduleId: 11, type: 'order', skillTag: 'indireto_perguntas', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Ordena esta pregunta indirecta formal:',
        tokens: ['A comissão', 'quis saber', 'se os candidatos', 'estavam disponíveis', 'para começar em setembro.'],
        speak: 'A comissão quis saber se os candidatos estavam disponíveis para começar em setembro.',
        explanation: 'Pregunta total en pasado indirecto: "quis saber se + Imperfeito".'
      },
      {
        id: 'i11_25', moduleId: 11, type: 'mcq', skillTag: 'indireto_sem_mudanca', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Quando o verbo declarativo está no PRESENTE (ex.: "O relatório afirma que..."), os tempos da frase citada mudam?',
        options: [
          'Não mudam os tempos verbais: "O relatório afirma que a economia crescerá 2%."',
          'Passam obrigatoriamente para o mais-que-perfeito.',
          'Passam todos para o conjuntivo.',
          'Elimina-se a conjunção "que".'
        ],
        answer: 0,
        explanation: 'Solo hay retroceso temporal cuando el verbo introductorio está en pasado ("afirmou que cresceria"). En presente ("afirma que"), los tiempos se mantienen ("crescerá").'
      },
      {
        id: 'i11_26', moduleId: 11, type: 'error_hunt', skillTag: 'verbos_declarativos', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Detecta el error de regencia en el verbo declarativo:',
        segments: ['O fornecedor', 'comprometeu-se em', 'substituir o aparelho avariado', 'sem encargos adicionais.'],
        errorIndex: 1,
        correction: 'comprometeu-se a',
        speak: 'O fornecedor comprometeu-se a substituir o aparelho avariado sem encargos adicionais.',
        explanation: '"Comprometer-se" exige preposición "a" ante infinitivo ("comprometer-se a fazer"), no "em".'
      },
      {
        id: 'i11_27', moduleId: 11, type: 'fill', skillTag: 'atenuacao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Completa con el conector formal consecutivo "pelo que" (= por lo cual):',
        sentence: 'O voo sofreu um atraso de cinco horas, ___ solicito a indemnização prevista na legislação europeia.',
        answers: ['pelo que'],
        hint: 'por + o + que',
        speak: 'O voo sofreu um atraso de cinco horas, pelo que solicito a indemnização prevista na legislação europeia.',
        explanation: '", pelo que + presente" es un enlace formal impecable para cartas de reclamación y solicitudes.'
      },
      {
        id: 'i11_28', moduleId: 11, type: 'mcq', skillTag: 'indireto_verdade_universal', errorId: 'int_discurso_indireto_avancado', difficulty: 2,
        prompt: 'Na frase "O professor lembrou-nos que a água ferve a cem graus", porque se mantém o presente "ferve"?',
        options: [
          'Porque se trata de uma verdade científica permanente.',
          'Porque o professor esqueceu o passado.',
          'Porque "ferver" não tem imperfeito.',
          'Porque está incorreto; deveria ser "fervia".'
        ],
        answer: 0,
        explanation: 'Para verdades universales o hechos que siguen vigentes hoy, se mantiene el Presente de Indicativo.'
      },
      {
        id: 'i11_29', moduleId: 11, type: 'mcq', skillTag: 'atenuacao_opiniao', errorId: 'int_atenuacao_pragmatica', difficulty: 2,
        prompt: 'Num debate oral B1+, queres relativizar uma generalização excessiva. Qual expressão é mais precisa?',
        options: [
          'Não é bem assim; convém distinguir entre os grandes centros urbanos e o interior.',
          'Estás completamente errado.',
          'Não sei nada disso.',
          'Tudo o que disseste é mentira.'
        ],
        answer: 0,
        speak: 'Não é bem assim; convém distinguir entre os grandes centros urbanos e o interior.',
        explanation: '"Não é bem assim; convém distinguir..." es una fórmula idiomática muy natural para matizar argumentos en oral B1+/B2.'
      },
      {
        id: 'i11_30', moduleId: 11, type: 'transform', skillTag: 'indireto_imperativo_neg', errorId: 'int_discurso_indireto_avancado', difficulty: 3,
        prompt: 'Pasa a Discurso Indireto usando "pediu que":',
        source: 'O diretor disse: "Não publiquem estes dados antes da conferência!"',
        instruction: 'Reescribe empezando por "O diretor pediu que..."',
        answers: ['O diretor pediu que não publicassem aqueles dados antes da conferência.', 'O diretor pediu que não publicassem aqueles dados antes da conferência'],
        hint: 'publiquem → publicassem; estes → aqueles',
        speak: 'O diretor pediu que não publicassem aqueles dados antes da conferência.',
        explanation: 'Imperativo negativo → Imperfeito do Conjuntivo ("não publicassem"); "estes" → "aqueles".'
      }
    ]
  },

  // =========================================================================
  // MÓDULO 12+: SIMULAÇÃO INTENSIVA B1+ / PUENTE B2
  // =========================================================================
  {
    id: 12,
    code: 'M12+',
    title: 'Simulação Intensiva B1+ / Puente B2',
    subtitle: 'Hífen AO90, precisão léxica culta e exercícios integradores de alta exigência',
    estMinutes: 60,
    level: 'Puente B2',
    lesson: {
      summary: 'Este módulo reúne las reglas del guion (hífen) del AO90, colocaciones léxicas cultas que reemplazan verbos comodín y ejercicios integradores donde se combinan 2 o 3 retos gramaticales a la vez.',
      blocks: [
        {
          heading: '1. Regla rápida del Hífen (Guion) según el AO90',
          points: [
            'Letras IGUALES se separan con guion: micro-ondas, anti-inflamatório, inter-regional, sub-bibliotecário.',
            'Vocales DIFERENTES se juntan sin guion: autoestrada, infraestrutura, extraescolar, aeroespacial, semiautomático.',
            'Vocal + R o S se juntan DOBLANDO la consonante: autorretrato, antissocial, minissaia, ultrassom, contrarregra.',
            'Expresiones sin guion (AO90): dia a dia, fim de semana, pôr do sol (en PT-PT tradicional aún se ve con guion, AO90 lo suprime en "dia a dia" y "fim de semana"). Con guion: bem-vindo, bem-estar, recém-nascido, pós-graduação, pré-requisito.'
          ]
        },
        {
          heading: '2. Precisión léxica: sustituir verbos comodín ("fazer / ter / dar / coisa")',
          points: [
            'En vez de "fazer uma lei / pesquisa / proposta / esforço" → aprovar legislação, realizar uma investigação, apresentar uma proposta, envidar esforços.',
            'En vez de "ter um problema / papel / objetivo" → enfrentar um desafio, desempenhar um papel, perseguir/atingir um objetivo.',
            'En vez de "coisa importante" → aspeto crucial, fator determinante, elemento essencial, questão prioritária.'
          ]
        },
        {
          heading: '3. Protocolo de revisión rápida de examen B1+/B2',
          points: [
            'Pasada 1 (Verbos): revisa derivados en Fut. Conj., participios dobles, conjuntivos compuestos e impersonalidad de haver/fazer.',
            'Pasada 2 (Sintaxis): revisa relativos con preposición ("a que", "de que", "cujo" sin artículo) y no contracción ante sujeto de infinitivo.',
            'Pasada 3 (Pragmática y Ortografía): revisa crase, hífen AO90, parónimos (cumprimentos/retificar) y conectores cultos.'
          ]
        }
      ],
      pitfall: 'En el salto a B2, dos detalles que impresionan a cualquier examinador son: evitar repetir "fazer/ter/coisa" usando colocaciones precisas y dominar el guion AO90 (infraestrutura, autoestrada, antissocial, micro-ondas, dia a dia).'
    },
    exercises: [
      {
        id: 'i12_01', moduleId: 12, type: 'mcq', skillTag: 'hifen_ao90', errorId: 'int_hifen_ao90_avancado', difficulty: 2,
        prompt: 'Segundo o Acordo Ortográfico vigente (AO90), qual conjunto de palavras está 100% bem escrito?',
        options: [
          'auto-estrada, infra-estrutura, anti-social, microondas',
          'autoestrada, infraestrutura, antissocial, micro-ondas',
          'autoestrada, infraestrutura, anti-social, microondas',
          'auto-estrada, infraestrutura, antissocial, micro-ondas'
        ],
        answer: 1,
        explanation: 'Vocales diferentes juntas (autoestrada, infraestrutura), vocal+s dobla s (antissocial), letras iguales con guion (micro-ondas).'
      },
      {
        id: 'i12_02', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] A norma ___ se referiu o jurista, embora ___ polémica, ___ grandes alterações no setor.',
        options: [
          'que / gerou / implica em',
          'à qual / tenha gerado / implica',
          'a qual / tenha gerado / implica em',
          'à qual / gerou / implica'
        ],
        answer: 1,
        speak: 'A norma à qual se referiu o jurista, embora tenha gerado polémica, implica grandes alterações no setor.',
        explanation: '3 reglas juntas: referir-se A + a qual = à qual; embora + Perf. Conj. ("tenha gerado"); implicar SIN "em".'
      },
      {
        id: 'i12_03', moduleId: 12, type: 'error_hunt', skillTag: 'hifen_ao90', errorId: 'int_hifen_ao90_avancado', difficulty: 2,
        prompt: 'Detecta la palabra mal escrita según el AO90:',
        segments: ['No seu dia a dia,', 'o jovem arquiteto', 'projeta infraestruturas', 'e usa um anti-inflamatório e um auto-retrato.'],
        errorIndex: 3,
        correction: 'e um autorretrato.',
        speak: 'No seu dia a dia, o jovem arquiteto projeta infraestruturas e faz um autorretrato.',
        explanation: 'Vocal + R se une doblando la R: "autorretrato" (¡"anti-inflamatório" sí lleva guion por i-i iguales!).'
      },
      {
        id: 'i12_04', moduleId: 12, type: 'mcq', skillTag: 'precisao_lexica', errorId: 'int_registo_elevado_precisao', difficulty: 2,
        prompt: 'Qual opção substitui melhor o registo pobre "A escola tem um papel importante e faz muitas medidas"?',
        options: [
          'A escola desempenha um papel fundamental e implementa diversas medidas.',
          'A escola faz um papel grande e tem coisas boas.',
          'A escola põe um papel e dá medidas.',
          'A escola possui coisas importantes.'
        ],
        answer: 0,
        speak: 'A escola desempenha um papel fundamental e implementa diversas medidas.',
        explanation: 'Colocaciones cultas: "desempenhar um papel" e "implementar / adotar medidas".'
      },
      {
        id: 'i12_05', moduleId: 12, type: 'fill', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Completa con derivado en Fut. Conj. ("manter") y parónimo ("retificar"):',
        sentence: 'Se eles ___ (manter) o erro no contrato, solicitaremos que o ___ (retificar, Pres. Conj.) hoje.',
        answers: ['mantiverem / retifiquem', 'mantiverem, retifiquem', 'mantiverem retifiquem'],
        hint: 'man+ter → Fut. Conj. | corregir = retificar',
        speak: 'Se eles mantiverem o erro no contrato, solicitaremos que o retifiquem hoje.',
        explanation: 'manter → mantiverem; corregir = retificar → retifiquem.'
      },
      {
        id: 'i12_06', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] ___ os custos tenham subido, o conselho ___ uma redução de preços, ___ contraria as previsões.',
        options: [
          'Porquanto / propôs / onde',
          'Conquanto / propôs / o que',
          'Conquanto / propôs / que',
          'Embora / propuseu / o que'
        ],
        answer: 1,
        speak: 'Conquanto os custos tenham subido, o conselho propôs uma redução de preços, o que contraria as previsões.',
        explanation: '"Conquanto" (= embora) + "propôs" (Pret. Perf. de propor) + ", o que" (retoma toda la oración).'
      },
      {
        id: 'i12_07', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Encuentra el único error oculto en esta frase compleja:',
        segments: ['O investigador', 'cujos estudos foram', 'premiados ontem', 'preferiu ficar em Coimbra do que mudar-se.'],
        errorIndex: 3,
        correction: 'preferiu ficar em Coimbra a mudar-se.',
        speak: 'O investigador cujos estudos foram premiados ontem preferiu ficar em Coimbra a mudar-se.',
        explanation: '"Cujos estudos" es impecable, pero "preferir" exige preposición "a" ("preferiu ficar a mudar-se"), nunca "do que".'
      },
      {
        id: 'i12_08', moduleId: 12, type: 'match', skillTag: 'precisao_lexica', errorId: 'int_registo_elevado_precisao', difficulty: 2,
        prompt: 'Sustituye cada expresión básica por su colocación culta B1+/B2:',
        pairs: [
          ['fazer uma meta', 'atingir um objetivo'],
          ['ter um problema grande', 'enfrentar um desafio complexo'],
          ['fazer uma lei nova', 'aprovar nova legislação'],
          ['dar uma opinião clara', 'manifestar uma posição firme']
        ],
        explanation: 'Estas 4 colocaciones elevan inmediatamente la calidad léxica de cualquier redacción.'
      },
      {
        id: 'i12_09', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] ___ de os documentos ___ prontos, ___ haver ainda um pequeno atraso na assinatura.',
        options: [
          'Apesar / estarem / pode',
          'Apesar / estiverem / podem',
          'Embora / estarem / pode',
          'Apesar / estejam / podem'
        ],
        answer: 0,
        speak: 'Apesar de os documentos estarem prontos, pode haver ainda um pequeno atraso na assinatura.',
        explanation: 'No contracción ("Apesar de os documentos") + Inf. Pessoal ("estarem") + auxiliar impersonal ("pode haver").'
      },
      {
        id: 'i12_10', moduleId: 12, type: 'fill', skillTag: 'hifen_ao90', errorId: 'int_hifen_ao90_avancado', difficulty: 2,
        prompt: 'Escribe correctamente según el AO90 ("bem + vindo" y "pós + graduação"):',
        sentence: 'Seja ___ à nossa faculdade! As inscrições para a ___ terminam amanhã.',
        answers: ['bem-vindo / pós-graduação', 'bem-vindo, pós-graduação', 'bem-vindo pós-graduação'],
        hint: 'Ambos llevan guion según el AO90',
        speak: 'Seja bem-vindo à nossa faculdade! As inscrições para a pós-graduação terminam amanhã.',
        explanation: 'Los prefijos tónicos (pós-, pré-, pró-, recém-) y "bem-" cuando la palabra siguiente tiene sentido autónomo llevan guion: bem-vindo, pós-graduação.'
      },
      {
        id: 'i12_11', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] A medida vai ___ necessidades dos moradores; ___, alguns comerciantes ainda se mostram ___ céticos.',
        options: [
          'de encontro às / todavia / meios',
          'ao encontro das / todavia / meio',
          'ao encontro das / ainda / meio',
          'de encontro às / contudo / meio'
        ],
        answer: 1,
        speak: 'A medida vai ao encontro das necessidades dos moradores; todavia, alguns comerciantes ainda se mostram meio céticos.',
        explanation: 'ao encontro das (a favor) + todavia (sin embargo) + meio (invariable ante adjetivo).'
      },
      {
        id: 'i12_12', moduleId: 12, type: 'order', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Ordena esta frase compleja de cierre institucional:',
        tokens: ['Seguem', 'em anexo', 'os documentos', 'a que', 'fiz referência', 'na carta anterior.'],
        speak: 'Seguem em anexo os documentos a que fiz referência na carta anterior.',
        explanation: 'Combina "em anexo" invariable + relativo con preposición regida ("a que fiz referência").'
      },
      {
        id: 'i12_13', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Detecta el único fallo gramatical:',
        segments: ['Quando o ministério', 'intervir no processo,', 'divulgar-se-ão', 'os resultados definitivos da investigação.'],
        errorIndex: 1,
        correction: 'intervier no processo,',
        speak: 'Quando o ministério intervier no processo, divulgar-se-ão os resultados definitivos da investigação.',
        explanation: '"Divulgar-se-ão" (mesóclise) es impecable, pero "intervir" en Futuro do Conjuntivo es "intervier"!'
      },
      {
        id: 'i12_14', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] ___ que os resultados foram excelentes, não ___ razão para ___ o ritmo de trabalho.',
        options: [
          'Haja vista / há / abrandarmos',
          'Embora / existe / abrandar-mos',
          'Posto / há / abrandarmos',
          'Visto / houveram / abrandarmos'
        ],
        answer: 0,
        speak: 'Haja vista que os resultados foram excelentes, não há razão para abrandarmos o ritmo de trabalho.',
        explanation: 'Causa + "não há razão" + "para + Inf. Pessoal" ("abrandarmos").'
      },
      {
        id: 'i12_15', moduleId: 12, type: 'transform', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: 'Reescribe esta frase coloquial elevándola al nivel B1+/B2 (corrige 3 fallos):',
        source: 'O filme que assistimos ontem era meio longo, mais eu preferi ele do que o outro.',
        instruction: 'Corrige "que assistimos", "mais" y "preferi... do que" (usa "o" o "ao outro"):',
        answers: ['O filme a que assistimos ontem era meio longo, mas preferi-o ao outro.', 'O filme a que assistimos ontem era meio longo, mas eu preferi-o ao outro.', 'O filme ao qual assistimos ontem era meio longo, mas preferi-o ao outro.'],
        hint: 'a que assistimos | mas | preferi-o ao outro',
        speak: 'O filme a que assistimos ontem era meio longo, mas preferi-o ao outro.',
        explanation: 'Combina regencia de relativo ("a que"), conjunción ("mas"), clítico ("preferi-o") y regencia de preferir ("ao outro").'
      },
      {
        id: 'i12_16', moduleId: 12, type: 'mcq', skillTag: 'hifen_ao90', errorId: 'int_hifen_ao90_avancado', difficulty: 2,
        prompt: 'Qual destas palavras compostas com "mini-", "semi-" e "extra-" está escrita corretamente segundo o AO90?',
        options: ['mini-saia / semi-automático / extra-escolar', 'minissaia / semiautomático / extraescolar', 'minisaia / semi-automático / extraescolar', 'minissaia / semiautomático / extra-escolar'],
        answer: 1,
        explanation: 'vocal+s → ss (minissaia); vocales diferentes → juntas (semiautomático, extraescolar).'
      },
      {
        id: 'i12_17', moduleId: 12, type: 'fill', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Completa con "senão" / "se não" y "aconteça o que ___":',
        sentence: '___ agirmos agora, perderemos o apoio; ___, teremos de avançar sozinhos, aconteça o que ___.',
        answers: ['Se não / senão / acontecer', 'Se não, senão, acontecer'],
        hint: 'condición negativa | de lo contrario | Fut. Conj.',
        speak: 'Se não agirmos agora, perderemos o apoio; senão, teremos de avançar sozinhos, aconteça o que acontecer.',
        explanation: 'Se não (condición) + senão (de lo contrario) + aconteça o que acontecer.'
      },
      {
        id: 'i12_18', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] O candidato ___ candidatura foi ___ pela comissão ___ ontem os documentos originais.',
        options: [
          'cuja a / aceitada / requís',
          'cuja / aceite / requereu',
          'que a sua / aceite / requereu',
          'cuja / aceitado / requereu'
        ],
        answer: 1,
        speak: 'O candidato cuja candidatura foi aceite pela comissão requereu ontem os documentos originais.',
        explanation: '3 trampas superadas: "cuja" (sin artículo), "foi aceite" (participio corto con ser) y "requereu" (regular en pasado!).'
      },
      {
        id: 'i12_19', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Identifica el fallo en este fragmento de informe:',
        segments: ['Em se tratando', 'de projetos complexos,', 'é necessário a colaboração', 'de todas as equipas envolvidas.'],
        errorIndex: 2,
        correction: 'é necessária a colaboração',
        speak: 'Em se tratando de projetos complexos, é necessária a colaboração de todas as equipas envolvidas.',
        explanation: 'Con artículo femenino ("a colaboração"), "necessária" debe concordar en femenino.'
      },
      {
        id: 'i12_20', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] ___ os indicadores económicos melhorem, ___ menos empresas em dificuldade, ___ o consumo interno recupere.',
        options: [
          'À medida que / haverá / desde que',
          'A medida que / haverão / visto que',
          'Na medida que / haverá / embora',
          'À medida em que / haverá / desde que'
        ],
        answer: 0,
        speak: 'À medida que os indicadores económicos melhorem, haverá menos empresas em dificuldade, desde que o consumo interno recupere.',
        explanation: '"À medida que" (con crase) + "haverá" (impersonal) + "desde que" (+ Conjuntivo).'
      },
      {
        id: 'i12_21', moduleId: 12, type: 'fill', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Completa con "cujo" (+ preposición) y "aonde" / "onde":',
        sentence: 'A ilha ___ (destino) vamos no verão tem uma vila ___ (em) praça principal se realiza o festival.',
        answers: ['aonde / em cuja', 'aonde, em cuja'],
        hint: 'ir A (destino) | realizar-se EM + praça (f. sing.)',
        speak: 'A ilha aonde vamos no verão tem uma vila em cuja praça principal se realiza o festival.',
        explanation: 'aonde (destino con "ir") + em cuja praça (posesión con preposición delante y sin artículo).'
      },
      {
        id: 'i12_22', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] A diretora salientou que, se a equipa ___ o prazo, ___ uma bonificação no mês seguinte.',
        options: [
          'cumprir / receberá',
          'cumprisse / receberia',
          'cumpra / receberia',
          'cumpriu / receberia'
        ],
        answer: 1,
        speak: 'A diretora salientou que, se a equipa cumprisse o prazo, receberia uma bonificação no mês seguinte.',
        explanation: 'Discurso indirecto en pasado: Futuro do Conjuntivo ("cumprir") → Imperfeito do Conjuntivo ("cumprisse"); Futuro → Condicional ("receberia").'
      },
      {
        id: 'i12_23', moduleId: 12, type: 'match', skillTag: 'hifen_ao90', errorId: 'int_hifen_ao90_avancado', difficulty: 2,
        prompt: 'Relaciona cada palabra AO90 con la regla que explica su escritura:',
        pairs: [
          ['micro-ondas', 'Vocales iguales → con guion'],
          ['autoestrada', 'Vocales diferentes → junta sin guion'],
          ['antissocial', 'Vocal + s → junta y dobla "ss"'],
          ['bem-estar', 'Prefijo "bem" + palabra autónoma → guion']
        ],
        explanation: 'Con estas 4 reglas resuelves el 95% de las dudas de hífen del AO90.'
      },
      {
        id: 'i12_24', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Qual destas frases NÃO apresenta qualquer erro gramatical ou ortográfico?',
        options: [
          'Não obstante as críticas, o projeto foi aprovado por unanimidade e realizar-se-á em maio.',
          'Não obstante às críticas, o projeto foi aprovado e realizará-se em maio.',
          'Apesar das críticas terem surgido, houveram poucos votos contra.',
          'Ele tinha dito-me que preferia trabalhar em casa do que no escritório.'
        ],
        answer: 0,
        speak: 'Não obstante as críticas, o projeto foi aprovado por unanimidade e realizar-se-á em maio.',
        explanation: 'La opción A es 100% normativa (conector culto + pasiva + mesóclise correcta).'
      },
      {
        id: 'i12_25', moduleId: 12, type: 'error_hunt', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Caza el error en esta frase de ensayo:',
        segments: ['Quanto mais se investe', 'na educação pública,', 'menas desigualdades sociais', 'surgem a longo prazo.'],
        errorIndex: 2,
        correction: 'menos desigualdades sociais',
        speak: 'Quanto mais se investe na educação pública, menos desigualdades sociais surgem a longo prazo.',
        explanation: '"Menos" es SIEMPRE invariable — nunca existe "menas"!'
      },
      {
        id: 'i12_26', moduleId: 12, type: 'fill', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Completa con "vi-os" + infinitivo ("sair") y "há cerca de":',
        sentence: '___ (ver + os, perf.) ___ (sair) do edifício ___ dez minutos.',
        answers: ['Vi-os / sair / há cerca de', 'Vi-os, sair, há cerca de'],
        hint: 'Tras pronombre clítico con "ver", el infinitivo NO se flexiona; tiempo pasado aprox.',
        speak: 'Vi-os sair do edifício há cerca de dez minutos.',
        explanation: 'Vi-os sair (infinitivo impersonal) + há cerca de (hace aproximadamente).'
      },
      {
        id: 'i12_27', moduleId: 12, type: 'mcq', skillTag: 'precisao_lexica', errorId: 'int_registo_elevado_precisao', difficulty: 2,
        prompt: 'Num relatório técnico, qual verbo substitui melhor "fazer" em "O estudo ___ conclusões muito relevantes"?',
        options: ['chegou a / apresentou', 'fez', 'deu', 'pôs'],
        answer: 0,
        speak: 'O estudo apresentou conclusões muito relevantes.',
        explanation: '"Apresentar conclusões" / "chegar a conclusões" es la colocación académica exacta.'
      },
      {
        id: 'i12_28', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Quando vocês ___ o formulário e ___ a taxa, ___ o comprovativo em anexo.',
        options: [
          'tiverem preenchido / pagarem / enviem-nos',
          'terão preenchido / pagam / nos enviem',
          'tenham preenchido / pagarem / enviem-nos',
          'tiverem preenchido / pagarem / enviam-nos'
        ],
        answer: 0,
        speak: 'Quando vocês tiverem preenchido o formulário e pagarem a taxa, enviem-nos o comprovativo em anexo.',
        explanation: 'Futuro Composto do Conjuntivo ("tiverem preenchido") + Futuro do Conjuntivo ("pagarem") + Imperativo formal con ênclise ("enviem-nos").'
      },
      {
        id: 'i12_29', moduleId: 12, type: 'order', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Ordena esta frase argumentativa de nivel puente B2:',
        tokens: ['Na medida em que', 'os recursos', 'são limitados,', 'impõe-se', 'uma gestão', 'mais rigorosa.'],
        speak: 'Na medida em que os recursos são limitados, impõe-se uma gestão mais rigorosa.',
        explanation: 'Combina conector causal culto ("Na medida em que") + pasiva sintética formal ("impõe-se uma gestão").'
      },
      {
        id: 'i12_30', moduleId: 12, type: 'mcq', skillTag: 'integracao_b1plus', errorId: 'int_integracao_sintaxe', difficulty: 3,
        prompt: '[Integración B1+] Se nós ___ previsto este cenário antes, hoje ___ numa posição muito mais favorável.',
        options: [
          'tivéssemos / estaríamos',
          'tivermos / estaríamos',
          'tínhamos / estaremos',
          'tivéssemos / teríamos estado hoje'
        ],
        answer: 0,
        speak: 'Se nós tivéssemos previsto este cenário antes, hoje estaríamos numa posição muito mais favorável.',
        explanation: 'Condicional mixta impecable: condición pasada irreal ("tivéssemos previsto") + situación presente ("hoje estaríamos").'
      }
    ]
  }
];
