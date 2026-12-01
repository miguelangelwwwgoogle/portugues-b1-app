// 40 Errores Avanzados de Portugués B1 Intensivo (B1+ / Puente a B2 — DEPLE Alto & Celpe-Bras)
// + 4 Chuletas Avanzadas Compiladas

export const COMMON_ERRORS_INT = [
  // === 1. REGÊNCIA AVANÇADA E CRASE COMPLEXA ===
  {
    id: 'int_preferir_a',
    cat: 'Regência e Crase Avançada',
    title: 'Usar "preferir mais ... do que" en vez de "preferir X a Y"',
    wrong: 'Prefiro muito mais viajar de comboio do que de avião.',
    right: 'Prefiro viajar de comboio a viajar de avião.',
    why: 'En norma culta, "preferir" ya contiene la idea de superioridad (no admite "mais / muito mais") y rige SIEMPRE la preposición "a" (nunca "do que").',
    tip: 'Fórmula infalible de examen: preferir [algo] A [outra coisa].',
    moduleId: 1
  },
  {
    id: 'int_implicar_sem_em',
    cat: 'Regência e Crase Avançada',
    title: 'Añadir "em" tras "implicar" (= acarrear / suponer)',
    wrong: 'Esta reforma implica em grandes custos financeiros.',
    right: 'Esta reforma implica grandes custos financeiros.',
    why: 'Con el sentido de acarrear/conllevar, "implicar" es transitivo directo: NO lleva preposición "em".',
    tip: 'Implicar = acarrear → SIN preposición ("implica mudanças", "implica esforço").',
    moduleId: 1
  },
  {
    id: 'int_encontro_a',
    cat: 'Regência e Crase Avançada',
    title: 'Confundir "ao encontro de" (a favor) con "de encontro a" (en contra)',
    wrong: 'A proposta vai de encontro aos nossos desejos — adorámos!',
    right: 'A proposta vai ao encontro dos nossos desejos! ("de encontro a" = chocar / ir en contra)',
    why: 'Trampa clásica de B1+/B2: "ir ao encontro de" = coincidir/favorecer; "ir de encontro a" = chocar/oponerse.',
    tip: 'AO encontro = A favor / Al encuentro. DE encontro = Choque / En contra.',
    moduleId: 1
  },
  {
    id: 'int_a_medida_que',
    cat: 'Regência e Crase Avançada',
    title: 'Confundir "à medida que" (proporción) con "na medida em que" (causa)',
    wrong: 'A medida que estudamos, melhoramos; e à medida em que há procura, subimos a oferta.',
    right: 'À medida que estudamos, melhoramos; e na medida em que há procura, aumentamos a oferta.',
    why: '"À medida que" (siempre con crase!) indica progresión paralela (= a medida que). "Na medida em que" indica causa (= dado que / puesto que). ¡Nunca mezcles *"à medida em que"*!',
    tip: 'Proporción = À medida que. Causa = NA medida EM que.',
    moduleId: 1
  },
  {
    id: 'int_crase_relativo',
    cat: 'Regência e Crase Avançada',
    title: 'Omitir la crase en "àquele / àquela / à qual"',
    wrong: 'Não me refiro a aquela lei, mas sim a lei a qual aludiste.',
    right: 'Não me refiro àquela lei, mas sim à lei à qual aludiste.',
    why: 'Los verbos regidos por "a" (referir-se a, aludir a, obedecer a, assistir a) funden su "a" con "aquele(s)/aquela(s)" → àquele(s)/àquela(s) y con "a qual" → à qual.',
    tip: 'Cambia el sustantivo por masculino: "ao qual" → femenino lleva "à qual"; "a este" → "àquele".',
    moduleId: 1
  },
  {
    id: 'int_visar_aspirar',
    cat: 'Regência e Crase Avançada',
    title: 'Olvidar la preposición "a" en "visar a", "aspirar a" y "chegar a"',
    wrong: 'O candidato aspira o cargo e o projeto visa melhorar a rede.',
    right: 'O candidato aspira ao cargo e o projeto visa a melhorar (ou: visa) a rede.',
    why: '"Aspirar a" (desear un puesto) exige "a" ("aspirar ao cargo"; sin "a" significa inhalar aire!). "Chegar" en norma culta exige "a" ("chegar ao escritório"), y "visar a" (tener como objetivo) pide "a" ante sustantivo ("visa ao bem-estar").',
    tip: 'Aspirar o ar (inhalar) vs Aspirar AO cargo (pretender).',
    moduleId: 1
  },

  // === 2. PRETÉRITOS, MQP SIMPLES E PARTICÍPIOS DUPLOS ===
  {
    id: 'int_mqp_simples_leitura',
    cat: 'Tempos Verbais Avançados',
    title: 'Interpretar mal el Mais-que-perfeito Simples (-ra) como subjuntivo',
    wrong: 'Pensar que "O autor escrevera o romance em 1990" significa "escribiera".',
    right: '"Escrevera" = "tinha escrito" (Pretérito Mais-que-perfeito Simples do Indicativo).',
    why: 'En prensa culta, biografías y literatura lusófona, "-ra" (fora, fizera, tivera, escrevera) equivale SIEMPRE a "tinha + particípio", nunca al subjuntivo español.',
    tip: 'En portugués: -RA = había hecho (indicativo); -SSE = hiciera/hiciese (conjuntivo).',
    moduleId: 2
  },
  {
    id: 'int_participios_duplos',
    cat: 'Tempos Verbais Avançados',
    title: 'Confundir participio regular e irregular en verbos abundantes',
    wrong: 'O presidente foi elegido ontem e o relatório já estava imprimido.',
    right: 'O presidente foi eleito ontem e o relatório já estava impresso. (Mas: tinham elegido / tinham imprimido).',
    why: 'Regla normativa B1+/B2: con TER/HAVER se usa el participio regular (tinha aceitado, tinha elegido, tinha imprimido, tinha extinguido); con SER/ESTAR/FICAR se usa el corto/irregular (foi aceite/aceito, foi eleito, está impresso, foi extinto, está suspenso, está solto).',
    tip: 'TER/HAVER = largo (-ado/-ido). SER/ESTAR/FICAR = corto (eleito, impresso, suspenso, aceso, morto, solto).',
    moduleId: 2
  },
  {
    id: 'int_aspeto_vir_a',
    cat: 'Tempos Verbais Avançados',
    title: 'Confundir "tenho vindo a + inf." con "acabei de + inf."',
    wrong: 'Nos últimos anos acabei de estudar este tema gradualmente.',
    right: 'Nos últimos anos tenho vindo a estudar este tema gradualmente.',
    why: '"Ter vindo a + infinitivo" indica un proceso progresivo que comenzó en el pasado y sigue evolucionando hoy. "Acabar de" solo expresa una acción recién finalizada.',
    tip: 'Evolución progresiva hasta hoy → "tenho vindo a + inf." / "tem vindo a melhorar".',
    moduleId: 2
  },

  // === 3. CONJUNTIVO COMPOSTO E CORRELAÇÃO TEMPORAL ===
  {
    id: 'int_conjuntivo_composto',
    cat: 'Conjuntivo Avançado',
    title: 'Usar presente simple cuando la acción subordinada ya terminó (Pret. Perf. do Conjuntivo)',
    wrong: 'Espero que eles cheguem bem ontem à noite.',
    right: 'Espero que eles tenham chegado bem ontem à noite.',
    why: 'Para expresar duda, deseo o concesión sobre un hecho YA OCURRIDO desde el presente, se usa el Pretérito Perfeito do Conjuntivo: tenha/tenham + particípio ("Espero que tenha gostado", "Embora tenham tentado").',
    tip: 'Valoración presente sobre hecho pasado → "tenha(m) + particípio".',
    moduleId: 3
  },
  {
    id: 'int_mqp_conjuntivo',
    cat: 'Conjuntivo Avançado',
    title: 'Mezclar tiempos en condicionales irreales pasadas y mixtas',
    wrong: 'Se eu soubesse ontem do erro, não tinha assinado o contrato.',
    right: 'Se eu tivesse sabido ontem do erro, não teria assinado o contrato.',
    why: 'Hipótesis irreal sobre el PASADO: Se + tivesse + particípio, teria + particípio. Solo se mezcla ("Se tivesse estudado, hoje falaria melhor") cuando la condición es pasada y la consecuencia es PRESENTE.',
    tip: 'Condición pasada irreal = "Se tivesse + particípio" (nunca simple).',
    moduleId: 3
  },
  {
    id: 'int_futuro_composto_conj',
    cat: 'Conjuntivo Avançado',
    title: 'Desconocer el Futuro Composto do Conjuntivo ("quando tiver terminado")',
    wrong: 'Quando eu terei acabado o curso, candidatarei-me à vaga.',
    right: 'Quando eu tiver acabado o curso, candidatar-me-ei à vaga.',
    why: 'Para una acción futura anterior a otra acción futura, el portugués usa "tiver / tiveres / tivermos / tiverem + particípio" (nunca "terei" tras "quando/assim que/se").',
    tip: 'Futuro anterior tras quando/se/logo que → "tiver + particípio".',
    moduleId: 3
  },

  // === 4. DERIVADOS IRREGULARES E EXPRESSÕES COM FUTURO DO CONJUNTIVO ===
  {
    id: 'int_derivados_ter_vir',
    cat: 'Conjuntivo Avançado',
    title: 'Regularizar derivados de "ter" e "vir" (manter, obter, intervir, convir)',
    wrong: 'Se eles manterem a calma e o governo intervir rapidamente...',
    right: 'Se eles mantiverem a calma e o governo intervier rapidamente...',
    why: 'Todos los derivados heredan íntegramente la conjugación irregular del verbo raíz: manter→mantiverem, obter→obtiver, deter→detiver, conter→contiver, intervir→intervier, convir→convier, provir→provier.',
    tip: 'Separa el prefijo: man + TER (tiverem) = mantiverem; inter + VIR (vier) = intervier!',
    moduleId: 4
  },
  {
    id: 'int_derivados_por_ver_fazer',
    cat: 'Conjuntivo Avançado',
    title: 'Regularizar derivados de "pôr", "ver" e "fazer" (propor, dispor, prever, satisfazer)',
    wrong: 'Quando eles proporem o plano e se nós prevermos os riscos e satisfazermos o cliente...',
    right: 'Quando eles propuserem o plano e se nós previrmos os riscos e satisfizermos o cliente...',
    why: 'pôr→puser (propor→propuserem, dispor→dispuser, impor→impuser); ver→vir (prever→previrmos, rever→revir); fazer→fizer (satisfazer→satisfizermos, desfazer→desfizer). ¡Atención a "requerer": NO sigue a "querer", es regular en pasado/fut. conj. ("requereu / requerer")!',
    tip: 'pro+PÔR = propuser; pre+VER = previr; satis+FAZER = satisfizer. Excepción: requerer→requereu/requerer!',
    moduleId: 4
  },
  {
    id: 'int_expressoes_reduplicadas',
    cat: 'Conjuntivo Avançado',
    title: 'Construir mal concesivas reduplicadas (seja quem for, custe o que custar)',
    wrong: 'Aconteça o que aconteça e seja o que seja, vamos conseguir!',
    right: 'Aconteça o que acontecer e seja o que for, vamos conseguir!',
    why: '¡Estructura genuinamente portuguesa! El primer verbo va en Presente do Conjuntivo y el segundo en FUTURO do Conjuntivo: "seja quem for", "custe o que custar", "faça o que fizer", "aconteça o que acontecer", "venha quem vier".',
    tip: 'Fórmula B1+: [Pres. Conj.] + o que / quem + [Fut. Conj.]!',
    moduleId: 4
  },

  // === 5. INFINITIVO PESSOAL AVANÇADO E ORAÇÕES REDUZIDAS ===
  {
    id: 'int_inf_pessoal_contracao_proibida',
    cat: 'Infinitivo Pessoal e Reduzidas',
    title: 'Contraer "de/em" con el artículo del sujeto de un infinitivo',
    wrong: 'Chegou a hora dos alunos apresentarem o trabalho apesar das regras serem rígidas.',
    right: 'Chegou a hora de os alunos apresentarem o trabalho apesar de as regras serem rígidas.',
    why: 'En norma culta escrita (DEPLE/Celpe-Bras alto), cuando el artículo determina al SUJETO de un verbo en infinitivo, no se contrae con la preposición anterior: "de os alunos apresentarem", "de as regras serem", "o facto de o relatório estar pronto".',
    tip: 'Si después del sustantivo viene un infinitivo suyo → NO contraigas ("de o / de a / de os / de as").',
    moduleId: 5
  },
  {
    id: 'int_inf_causativos',
    cat: 'Infinitivo Pessoal e Reduzidas',
    title: 'Flexionar el infinitivo tras pronombre clítico con "mandar/deixar/fazer/ver/ouvir"',
    wrong: 'Vi-os saírem cedo e mandei-os entrarem.',
    right: 'Vi-os sair cedo e mandei-os entrar. (Mas con sustantivo se acepta: "Vi os alunos sair / saírem").',
    why: 'Con verbos causativos/perceptivos (mandar, deixar, fazer, ver, ouvir), si el sujeto del infinitivo es un PRONOMBRE átono (os, as, nos), el infinitivo queda IMPERSONAL ("Deixei-os falar", "Ouvi-as cantar").',
    tip: 'Pronombre clítico + infinitivo tras ver/ouvir/deixar/mandar → Infinitivo SIN flexionar ("vi-os partir").',
    moduleId: 5
  },
  {
    id: 'int_reduzidas_equivalencia',
    cat: 'Infinitivo Pessoal e Reduzidas',
    title: 'Confundir preposición + Infinitivo Pessoal con conjunción + Conjuntivo',
    wrong: 'Sem eles soubessem, mudámos o plano; e antes de que cheguem, fechamos.',
    right: 'Sem eles saberem (ou: Sem que eles soubessem), mudámos o plano; e antes de chegarem (ou: antes que cheguem), fechamos.',
    why: 'Sin "que" (preposición pura: sem, antes de, depois de, para, apesar de, por, ao) → Infinitivo Pessoal (siempre regular: saberem, chegarem, fazerem). Con "que" (sem que, antes que, para que) → Conjuntivo (soubessem, cheguem, façam). ¡Y nunca *"antes de que"*!',
    tip: '¡Elimina el "de" en *"antes de que"* y *"para de que"*! Es "antes que + Conj." o "antes de + Inf.".',
    moduleId: 5
  },

  // === 6. COLOCAÇÃO PRONOMINAL AVANÇADA E MESÓCLISE ===
  {
    id: 'int_locucao_pronomes',
    cat: 'Colocação Pronominal Avançada',
    title: 'Colocar mal el pronombre en tiempos compuestos o locuciones con atractor',
    wrong: 'Ele não tinha dito-me a verdade e nunca vai esquecer-me.',
    right: 'Ele não me tinha dito a verdade (ou: não tinha me dito [BR]) e nunca me vai esquecer / nunca vai esquecer-me.',
    why: 'Con participios NUNCA se usa ênclise (*tinha dito-me es SIEMPRE incorrecto!). El pronombre va unido al auxiliar ("tinha-me dito" / con atractor "não me tinha dito"). Con infinitivo, si hay atractor, el pronombre va antes del auxiliar ("não te posso ajudar") o tras el infinitivo ("não posso ajudar-te").',
    tip: 'Regla de oro: JAMÁS pongas guion + pronombre detrás de un participio (*tinha falado-me ❌ → tinha-me falado ✅)!',
    moduleId: 6
  },
  {
    id: 'int_mesoclise_formal',
    cat: 'Colocação Pronominal Avançada',
    title: 'Usar ênclise tras Futuro do Presente o Condicional',
    wrong: 'Realizará-se a conferência amanhã e informaremos-lhe os detalhes.',
    right: 'Realizar-se-á a conferência amanhã (ou: A conferência realizar-se-á / vai realizar-se) e informar-lhe-emos os detalhes.',
    why: 'En portugués normativo está prohibida la ênclise tras verbos en Futuro (-ei/-á/-ão) o Condicional (-ia/-iam). Sin atractor se usa MESÓCLISE (verbo sin desinencia + pronombre + terminación: dar-te-ei, far-se-á, dizer-lhe-ia) o se antepone un sujeto/atractor ("Não se realizará").',
    tip: 'Futuro/Condicional + pronombre sin atractor → Mesóclise (enviar-lhe-ei) o perífrasis (vou enviar-lhe).',
    moduleId: 6
  },
  {
    id: 'int_se_valores',
    cat: 'Colocação Pronominal Avançada',
    title: 'Confundir "se" pasivo (concuerda) con "se" indeterminado (siempre singular)',
    wrong: 'Precisam-se de médicos experientes e confia-se em bons profissionais vs Aluga-se quartos.',
    right: 'Precisa-se de médicos experientes e confia-se em bons profissionais (sing.) | Alugam-se quartos (pl.).',
    why: 'Con verbo transitivo indirecto (preposición: precisar DE, confiar EM, tratar DE, assistir A), "se" indica sujeto indeterminado → verbo SIEMPRE 3.ª singular! Con transitivo directo sin preposición (alugar quartos, vender casas), es pasiva sintética → verbo concuerda con el sustantivo plural.',
    tip: '¿Hay preposición tras el verbo? → SIEMPRE singular ("trata-se de casos", "precisa-se de técnicos"). ¿Sin preposición? → Concuerda ("alugam-se casas").',
    moduleId: 6
  },

  // === 7. PRONOMES RELATIVOS AVANÇADOS ===
  {
    id: 'int_cujo_artigo',
    cat: 'Pronomes Relativos',
    title: 'Poner artículo después de "cujo/cuja" o evitarlo con "que o seu"',
    wrong: 'A autora, cuja a obra ganhou o prémio, vive no Porto. / A empresa que o seu diretor falou...',
    right: 'A autora, cuja obra ganhou o prémio, vive no Porto. / A empresa cujo diretor falou...',
    why: '"Cujo/cuja/cujos/cujas" concuerda en género y número con lo POSEÍDO (que viene después) y JAMÁS lleva artículo detrás (*cuja a ❌ → cuja ✅). Además sustituye al coloquialismo *"que o seu"*.',
    tip: 'Cujo + sustantivo SIN artículo. Si el verbo exige preposición, esta va ANTES de cujo ("a cidade em cujas ruas passeámos").',
    moduleId: 7
  },
  {
    id: 'int_onde_aonde',
    cat: 'Pronomes Relativos',
    title: 'Confundir "onde" (estático/lugar físico) con "aonde" (movimiento) o usarlo para tiempo',
    wrong: 'A cidade onde vamos amanhã é linda; numa época onde tudo muda depressa.',
    right: 'A cidade aonde vamos amanhã é linda; numa época em que tudo muda depressa.',
    why: '"Onde" solo sirve para LUGARES FÍSICOS sin idea de destino ("a casa onde moro"). Con verbos de destino (ir, chegar, levar) se usa "aonde" ("aonde vais?"). Para tiempo, libros, reuniones o situaciones usa "em que / no qual / na qual" (¡nunca "onde"!).',
    tip: 'Lugar físico estático = onde. Movimiento hacia = aonde. Tiempo/situación/tema = em que / no qual.',
    moduleId: 7
  },
  {
    id: 'int_relativo_preposicao',
    cat: 'Pronomes Relativos',
    title: 'Omitir la preposición regida antes del relativo ("queísmo")',
    wrong: 'O filme que assistimos ontem e a colega que confio muito são incríveis.',
    right: 'O filme a que assistimos ontem e a colega em quem confio muito são incríveis.',
    why: 'Si el verbo de la subordinada exige una preposición (assistir A, confiar EM, gostar DE, referir-se A, simpatizar COM), esa preposición DEBE ir delante del relativo ("o filme a que assistimos", "o livro de que gostei", "as pessoas com quem trabalho").',
    tip: 'Haz la prueba: "assisti AO filme" → "o filme A que assisti"; "gostei DO livro" → "o livro DE que gostei".',
    moduleId: 7
  },

  // === 8. CONECTORES CULTOS E MATIZES DISCURSIVOS ===
  {
    id: 'int_entretanto_falso',
    cat: 'Conectores Cultos',
    title: 'Usar "entretanto" mal o confundir "senão" con "se não"',
    wrong: 'Se não chover, saímos; senão, ficamos — confundir cuándo va junto o separado.',
    right: '"Se não" (separado = caso não: condición negativa) vs "senão" (junto = do contrário / caso contrário / a não ser).',
    why: 'Y atención a "entretanto": en PT-PT suele significar "mientras tanto", mientras que en PT-BR y escritura culta funciona muy a menudo como "sin embargo / no obstante" (= contudo).',
    tip: 'Si puedes sustituir por "caso não" → separado ("se não vieres"). Si significa "de lo contrario" o "sino" → junto ("senão").',
    moduleId: 8
  },
  {
    id: 'int_conectores_cultos_modo',
    cat: 'Conectores Cultos',
    title: 'Confundir el modo verbal que exigen "conquanto", "não obstante", "posto que", "porquanto"',
    wrong: 'Conquanto o projeto é caro, foi aprovado; porquanto que todos concordam.',
    right: 'Conquanto o projeto seja caro, foi aprovado; porquanto todos concordam.',
    why: '"Conquanto" y "posto que" (en norma culta) son CONCESIVOS (= embora) → exigen Conjuntivo ("conquanto seja"). "Porquanto" es CAUSAL (= porque / visto que) → Indicativo. "Não obstante" equivale a "apesar de / contudo".',
    tip: 'Conquanto = Embora (+ Conj.). Porquanto = Porque (+ Ind.).',
    moduleId: 8
  },
  {
    id: 'int_correlativos_avancados',
    cat: 'Conectores Cultos',
    title: 'Construir mal correlaciones ("quanto mais... mais", "quer... quer", "nem sequer")',
    wrong: 'Entre mais leio, melhor escrevo; já seja hoje ou amanhã.',
    right: 'Quanto mais leio, melhor escrevo; quer hoje, quer amanhã (ou: seja hoje, seja amanhã).',
    why: '¡Evita el calco español *"entre mais"* o *"mientras más"*! En portugués es SIEMPRE "quanto mais..., (tanto) mais / melhor". Para alternativas disyuntivas usa "quer... quer" o "seja... seja".',
    tip: 'Mientras más = QUANTO MAIS (nunca *"entre mais"*).',
    moduleId: 8
  },

  // === 9. CONCORDÂNCIA VERBAL E NOMINAL EXIGENTE ===
  {
    id: 'int_concordancia_anexo_obrigado',
    cat: 'Concordância Exigente',
    title: 'Dejar invariables "anexo", "incluso", "obrigado", "próprio" o concordar "em anexo"',
    wrong: 'Segue anexo a fatura e muito obrigado (dito por uma mulher).',
    right: 'Segue anexa a fatura (ou: Segue em anexo a fatura) e muito obrigada (mulher).',
    why: 'Adjetivos que concuerdan con el sustantivo/hablante: anexo/anexa/anexos, incluso/inclusa, obrigado/obrigada, próprio/própria, quite/quites. En cambio, la locución "em anexo" es INVARIABLE ("seguem em anexo os documentos").',
    tip: 'Anexa a fatura (concuerda) | EM anexo a fatura (invariable).',
    moduleId: 9
  },
  {
    id: 'int_meio_bastante_menos',
    cat: 'Concordância Exigente',
    title: 'Concordar "meio" adverbio ("meia cansada"), dejar fijo "bastante" adjetivo o decir "menas"',
    wrong: 'Ela ficou meia nervosa porque havia bastante pessoas e menas cadeiras.',
    right: 'Ela ficou meio nervosa porque havia bastantes pessoas e menos cadeiras.',
    why: '"Meio" = un poco (adverbio) es INVARIABLE ("meio cansada", "meio fechada"); solo varía como fracción ("meia hora", "meia garrafa"). "Bastante" varía ante sustantivo plural (= muitos: "bastantes pessoas") y es invariable ante adjetivo ("bastante cansadas"). "¡Menos" es SIEMPRE invariable (jamás *"menas"*)!',
    tip: 'Un poco = MEIO (invariable). Suficientes/muchos = BASTANTES. Menos = SIEMPRE "menos".',
    moduleId: 9
  },
  {
    id: 'int_proibido_entrada',
    cat: 'Concordância Exigente',
    title: 'Ignorar la regla del determinante en "É proibido / É necessário / É bom"',
    wrong: 'É proibida entrada de animais / É proibido a entrada de animais.',
    right: 'É proibido entrada de animais (sin artículo → masc.) | É proibida a entrada de animais (con artículo → fem.).',
    why: 'Con expresiones "é bom / é necessário / é proibido / é permitido": SIN artículo/determinante quedan en masculino invariable ("Água é bom para a saúde", "É proibido entrada"); CON artículo concuerdan ("A água é boa", "É proibida a entrada").',
    tip: 'Sin artículo = masculino invariable. Con "a / esta / a sua" = concuerda en femenino.',
    moduleId: 9
  },
  {
    id: 'int_concordancia_partitivo_haver',
    cat: 'Concordância Exigente',
    title: 'Pluralizar auxiliares con "haver/fazer" o concordar mal "trata-se de" y porcentajes',
    wrong: 'Podem haver falhas, devem fazer dois anos e tratam-se de assuntos sérios.',
    right: 'Pode haver falhas, deve fazer dois anos e trata-se de assuntos sérios.',
    why: 'Cuando "haver" (existir) o "fazer" (tiempo) llevan auxiliar (poder, dever, ir, chegar a), el auxiliar hereda la impersonalidad → SIEMPRE singular. Y "trata-se de" lleva preposición → siempre singular!',
    tip: 'Pode haver / Deve fazer / Trata-se de → SIEMPRE en 3.ª persona singular.',
    moduleId: 9
  },

  // === 10. PARÓNIMOS, HOMÓFONOS E IDIOMATISMOS ===
  {
    id: 'int_acerca_ha_cerca',
    cat: 'Parónimos e Idiomatismos',
    title: 'Confundir "acerca de", "a cerca de" y "há cerca de"',
    wrong: 'Falámos há cerca de política num evento que fica acerca de dez quilómetros.',
    right: 'Falámos acerca de política num evento que fica a cerca de dez quilómetros (e abriu há cerca de um ano).',
    why: '"Acerca de" (junto) = sobre / a respecto de. "A cerca de" = aproximadamente a (distancia/futuro). "Há cerca de" = hace aproximadamente (tiempo pasado).',
    tip: 'Sobre = ACERCA DE. Distancia aprox. = A CERCA DE. Tiempo pasado aprox. = HÁ CERCA DE.',
    moduleId: 10
  },
  {
    id: 'int_demais_afim_tampouco',
    cat: 'Parónimos e Idiomatismos',
    title: 'Confundir "demais / de mais", "afim / a fim de" y "tampouco / tão pouco"',
    wrong: 'Estudou a fim de passar, mas tinha livros demais e tampouco tempo.',
    right: 'Estudou a fim de passar, mas tinha livros de mais (ou demais) e tão pouco tempo.',
    why: '"Afim" (junto) = semejante/afín ("áreas afins"); "a fim de" (separado) = para. "Tampouco" (junto) = tampoco ("não veio nem tampouco avisou"); "tão pouco" (separado) = tan poco ("tão pouco tempo"). "Demais" = demasiado (adv.) / os restantes; "de mais" = em excesso (opuesto a "de menos").',
    tip: 'Tampoco = TAMPOUCO. Tan poco = TÃO POUCO. Para = A FIM DE. Afín = AFIM.',
    moduleId: 10
  },
  {
    id: 'int_paronimos_cultos',
    cat: 'Parónimos e Idiomatismos',
    title: 'Confundir parónimos frecuentes (comprimento/cumprimento, ratificar/retificar, eminente/iminente)',
    wrong: 'Envio os meus comprimentos e venho ratificar o erro na fatura.',
    right: 'Envio os meus cumprimentos e venho retificar o erro na fatura.',
    why: 'comprimento = longitud | cumprimento = saludo/cumplimiento. ratificar = confirmar | retificar = corregir. eminente = ilustre/destacado | iminente = próximo a ocurrir. descrição = descripción | discrição = discreción. tráfego = tránsito | tráfico = comercio ilegal.',
    tip: 'Retificar = RE-hacer/corregir. Ratificar = confirmar. Cumprimento = saludo (con U de "saUdar").',
    moduleId: 10
  },
  {
    id: 'int_idiomatismos_lusofonos',
    cat: 'Parónimos e Idiomatismos',
    title: 'Traducir literalmente expresiones idiomáticas en vez de usar el giro portugués natural',
    wrong: 'Ele faz questão em ir, mas não me dá maneira hoje; passou sem se notar.',
    right: 'Ele faz questão de ir, mas não me dá jeito hoje; passou despercebido.',
    why: 'Giros de alta frecuencia en B1+: "fazer questão DE" (insistir/tener empeño), "dar jeito" (venir bien), "passar despercebido" (pasar desapercibido), "estar à altura" (estar a la altura), "pôr de parte" (dejar de lado), "levar a sério" (tomar en serio), "dar-se conta de" (darse cuenta).',
    tip: 'Aprende las preposiciones fijas: fazer questão DE, dar-se conta DE, estar À altura DE.',
    moduleId: 10
  },

  // === 11. DISCURSO INDIRETO AVANÇADO E ATENUAÇÃO PRAGMÁTICA ===
  {
    id: 'int_discurso_indireto_avancado',
    cat: 'Discurso Indireto e Pragmática',
    title: 'No transformar conjuntivos ni verbos introductorios variados en Discurso Indireto',
    wrong: 'Ele alegou: "Embora esteja cansado, irei amanhã" → Ele alegou que embora esteja cansado, vai amanhã.',
    right: 'Ele alegou que, embora estivesse cansado, iria no dia seguinte.',
    why: 'En discurso indirecto en pasado, también los subjuntivos cambian: Presente do Conjuntivo ("esteja") y Futuro do Conjuntivo ("quando puder") pasan a Imperfeito do Conjuntivo ("estivesse", "quando pudesse")!',
    tip: 'En pasado indirecto: Pres. Conj. y Fut. Conj. → Imperfeito do Conjuntivo (-sse).',
    moduleId: 11
  },
  {
    id: 'int_atenuacao_pragmatica',
    cat: 'Discurso Indireto e Pragmática',
    title: 'Sonar demasiado brusco en negociaciones o quejas formales B1+',
    wrong: 'O vosso serviço é péssimo e têm de me devolver o dinheiro já.',
    right: 'Lamento ter de informar que o serviço não correspondeu ao contratado, pelo que solicito o reembolso.',
    why: 'En niveles B1+/B2, la cortesía diplomática y la atenuación ("lamento ter de informar", "não me parece viável", "seria de todo conveniente", "importava-se de verificar") puntúan alto en adecuación pragmática.',
    tip: 'Sustituye órdenes directas por atenuadores: "solicito que", "seria recomendável", "importar-se-ia de".',
    moduleId: 11
  },

  // === 12. INTEGRACIÓN INTENSIVA B1+ / PUENTE B2 ===
  {
    id: 'int_integracao_sintaxe',
    cat: 'Precisión Intensiva B1+',
    title: 'Perder coherencia sintáctica en oraciones largas con varias subordinadas',
    wrong: 'O relatório que o diretor referiu-se ontem, embora foi revisto, implica em atrasos.',
    right: 'O relatório a que o diretor se referiu ontem, embora tenha sido revisto, implica atrasos.',
    why: 'En frases largas de examen B1+ hay que revisar 3 ejes simultáneos: regencia del relativo ("a que se referiu"), próclise por "que" ("se referiu"), modo/tiempo tras "embora" ("tenha sido revisto") y regencia principal ("implica atrasos").',
    tip: 'Antes de entregar un texto, haz una lectura exclusiva para: 1) preposiciones/crase, 2) pronombres, 3) conjuntivos.',
    moduleId: 12
  },
  {
    id: 'int_hifen_ao90_avancado',
    cat: 'Precisión Intensiva B1+',
    title: 'Errores avanzados de guion (hífen) según el Acordo Ortográfico (AO90)',
    wrong: 'A infra-estrutura do anti-social e o auto-retrato no dia-a-dia do bem vindo.',
    right: 'A infraestrutura do antissocial e o autorretrato no dia a dia do bem-vindo.',
    why: 'Regla rápida del hífen AO90: letras IGUALES se separan (micro-ondas, anti-inflamatório); vocal + R/S se juntan doblando R/S (autorretrato, antissocial, minissaia); vocales DIFERENTES se juntan (infraestrutura, autoestrada). "Dia a dia" y "fim de semana" van SIN guion; "bem-vindo" SÍ lleva guion.',
    tip: 'Iguales → guion (micro-ondas). Diferentes → junto (autoestrada). Vocal + r/s → rr/ss (antissocial).',
    moduleId: 12
  },
  {
    id: 'int_registo_elevado_precisao',
    cat: 'Precisión Intensiva B1+',
    title: 'Usar verbos comodín ("fazer", "ter", "coisa") en vez de léxico preciso B1+',
    wrong: 'O governo vai fazer uma lei que tem muitas coisas boas para fazer menos poluição.',
    right: 'O governo vai aprovar uma legislação que comporta medidas eficazes para reduzir a poluição.',
    why: 'Para superar el B1 con solvencia, sustituye verbos comodín por colocaciones precisas: apresentar uma proposta, tomar uma medida, reduzir a poluição, desempenhar um papel, atingir um objetivo, enfrentar um desafio.',
    tip: 'Cambia "fazer" por: elaborar, realizar, aprovar, implementar, adotar, promover.',
    moduleId: 12
  }
];

export const REFERENCE_SHEETS_INT = {
  customTables: [
    {
      title: '1. Derivados Irregulares Clave (Pret. Perfeito → Fut. Conjuntivo)',
      headers: ['Verbo derivado', 'Verbo base', 'Pret. Perfeito (eles)', 'Fut. Conj. (eu/ele)', 'Fut. Conj. (eles)'],
      rows: [
        ['manter / obter / deter', 'ter', 'mantiveram / obtiveram', 'mantiver / obtiver', 'mantiverem / obtiverem'],
        ['intervir / convir / provir', 'vir', 'intervieram / convieram', 'intervier / convier', 'intervierem / convierem'],
        ['prever / rever', 'ver', 'previram / reviram', 'previr / revir', 'previrem / revirem'],
        ['propor / dispor / impor', 'pôr', 'propuseram / dispuseram', 'propuser / dispuser', 'propuserem / dispuserem'],
        ['satisfazer / desfazer', 'fazer', 'satisfizeram / desfizeram', 'satisfizer / desfizer', 'satisfizerem / desfizerem'],
        ['requerer (¡EXCEPCIÓN!)', 'regular*', 'requereram', 'requerer', 'requererem'],
        ['contradizer / bendizer', 'dizer', 'contradisseram', 'contradisser', 'contradisserem']
      ]
    },
    {
      title: '2. Parónimos y Homófonos de Examen B1+',
      headers: ['Par conflictivo', 'Forma 1 (significado)', 'Forma 2 (significado)'],
      rows: [
        ['ao encontro de / de encontro a', 'ao encontro de = a favor / coincidir', 'de encontro a = chocar / en contra'],
        ['à medida que / na medida em que', 'à medida que = proporción progresiva', 'na medida em que = causa (dado que)'],
        ['acerca de / a cerca de / há cerca de', 'acerca de = sobre; a cerca de = distancia aprox.', 'há cerca de = hace aprox. (pasado)'],
        ['senão / se não', 'senão = de lo contrario / sino', 'se não = caso não (condición negativa)'],
        ['afim / a fim de', 'afim = semejante, relacionado', 'a fim de = con la finalidad de'],
        ['tampouco / tão pouco', 'tampouco = tampoco (ni siquiera)', 'tão pouco = tan poca cantidad'],
        ['ratificar / retificar', 'ratificar = confirmar / validar', 'retificar = corregir / enmendar'],
        ['comprimento / cumprimento', 'comprimento = longitud', 'cumprimento = saludo / cumplimiento'],
        ['eminente / iminente', 'eminente = ilustre, elevado', 'iminente = a punto de suceder'],
        ['onde / aonde', 'onde = lugar físico estático', 'aonde = movimiento hacia un destino']
      ]
    },
    {
      title: '3. Pronombres Relativos con Preposición y Concordancia Especial',
      headers: ['Estructura', 'Ejemplo correcto', 'Error que debes evitar'],
      rows: [
        ['cujo / cuja (sin artículo)', 'A autora cuja obra premiaram', '❌ cuja a obra / que a sua obra'],
        ['regencia + que / qual', 'O filme a que assistimos; a pessoa em quem confio', '❌ o filme que assistimos'],
        ['Infinitivo con sujeto propio', 'Apesar de os dados serem claros', '❌ apesar dos dados serem'],
        ['anexo vs em anexo', 'Segue anexa a fatura / Seguem em anexo as faturas', '❌ segue anexo a fatura'],
        ['meio (adv.) vs meia (frac.)', 'Ela está meio cansada / Meia hora', '❌ ela está meia cansada'],
        ['É proibido (con/sin art.)', 'É proibido entrada / É proibida a entrada', '❌ é proibida entrada'],
        ['Auxiliar + haver / fazer', 'Pode haver problemas / Deve fazer três anos', '❌ podem haver / devem fazer']
      ]
    },
    {
      title: '4. Conectores Cultos, Idiomatismos y Atenuación B1+',
      groups: [
        { group: 'Concesión culta (+ Conjuntivo)', items: ['conquanto', 'posto que', 'ainda que', 'por mais que', 'seja qual for', 'custe o que custar'] },
        { group: 'Oposición y Matiz', items: ['não obstante', 'contudo', 'todavia', 'entretanto', 'em contrapartida', 'pelo contrário'] },
        { group: 'Causa y Condición culta', items: ['porquanto (+ Ind.)', 'na medida em que', 'haja vista', 'caso contrário', 'salvo se', 'a menos que (+ Conj.)'] },
        { group: 'Proporción y Correlación', items: ['à medida que', 'à proporção que', 'quanto mais... mais', 'quer... quer', 'ora... ora', 'nem sequer'] },
        { group: 'Atenuación diplomática', items: ['lamento ter de informar', 'não me parece viável', 'seria de todo conveniente', 'importar-se-ia de', 'pelo que solicito'] },
        { group: 'Idiomatismos frecuentes', items: ['fazer questão de', 'dar jeito', 'estar à altura', 'passar despercebido', 'pôr de parte', 'dar-se conta de', 'levar a sério'] }
      ]
    }
  ]
};
