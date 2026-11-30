# Projeto: Reef Nano 64L

## Sobre o projeto
Aquário marinho nano reef de 64 litros — foco em ANÊMONA + corais moles (manejo mínimo; era LPS). POVOADO desde 10/07/2026 (1 Ocellaris Snowflake + 8 corais; o 2º palhaço morreu em 11/07).
Tanque: Ocean Tech 64L, sem sump. Filtração interna YBF-500. Skimmer AquaExcel 50D REMOVIDO 04/07 (skimmerless — ver Situação 04/07).
Proprietário: André Luis, Botucatu SP.

## Status atual
**1 Ocellaris (Snowflake) + Blênio + CUC. SEM CORAIS.**
Todos os 8 corais morreram (confirmado 15/08/2026). Próxima tentativa: **meados de outubro/2026**.
Fotoperíodo em vigor: **10:00–17:00** (envelope 7h · pico 11:00–16:00 · canais 35/30/10/5).
Atualizado 15/08/2026.

## Atualização (15/08/2026) — parâmetros pós-TPA e plano de manutenção até outubro
- **TPA de 10L feita hoje.** Intervalo atual: 15 dias.
- **Ca 350** (medido após TPA) — provavelmente real; era baixo porque LPS consumiam Ca com TPA a cada 15 dias. **Com tanque sem corais, Ca sobe naturalmente nas próximas TPAs com Ocean Tech** (sem consumo para segurar).
- **Mg 800** (medido após TPA) — **quase certo erro de teste (undershoot de titulação)**. Calculando 3 ciclos de 15 dias com Ocean Tech a partir de Mg 1000 (14/07), valor esperado hoje é ~1130–1145. Reteste com controle de água nova antes de agir.
- **All for Reef: NÃO usar agora.** Sem corais calcificando, não há consumo de Ca/Mg/KH para repor — dosando sem âncora de consumo a química sobe descontrolada. All for Reef entra em outubro, após a entrada dos novos corais e somente se a TPA não acompanhar o consumo.
- **Manutenção até outubro:** TPA de 10L a cada 15 dias com Ocean Tech. Isso eleva Ca gradualmente ao alvo (~430) e Mg se confirmar que está baixo. Nenhum suplemento necessário.
- **⚠ PENDÊNCIA — próxima TPA (~30/08): protocolo de diagnóstico do Mg**
  O Mg 800 de hoje (medido 2×, dentro da escala) é incompatível com a progressão esperada de TPAs com Ocean Tech (que deveria ter elevado de 1000 → ~1134). Causa possível: o sal entrega Mg bem abaixo do prometido. Na próxima TPA, testar **três amostras em sequência**:
  1. **Antes da TPA** — água do tanque (baseline)
  2. **Água nova do Ocean Tech** — antes de despejar (controle do sal)
  3. **Após a TPA** — tanque homogeneizado
  Se o Ocean Tech der ~800 = o sal é o problema; Mg real e o tanque segue o sal. Se der ~1300 = o sal está ok; retestar tanque com atenção ao viraje da titulação.

## Atualização (06/08/2026) — fotoperíodo REAL do perfil `Reef_Peixes`
Lido **na tela do app ForFish** (não estimado, não deduzido do arquivo `.forfish`):

| | rampa ↑ | pico | rampa ↓ | envelope | C1 RB+UV+V | C2 Ocean Blue | C3 Cool White | C4 Warm Red |
|---|---|---|---|---|---|---|---|---|
| **06/08 (em vigor)** | 10:00→11:00 | **11:00–16:00** (5h) | 16:00→17:00 | **7h** | **35** | **30** | **10** | **5** |
| 22/07 (anterior) | 09:00→11:00 | 11:00–17:00 (6h) | 17:00→19:00 | 10h | 45 | 40 | 30 | 25 |

Sem moonlight nos dois. Mudanças: envelope 10h→7h, rampas 2h→1h, pico 6h→5h, **Cool White 30→10**
e **Warm Red 25→5** (os cortes fortes).

**Leitura:** vai na direção certa para corais saindo de branqueamento — a regra já registrada aqui é
*"a alavanca na aclimatação é INTENSIDADE, não cortar horas"*, e a intensidade caiu. Dois pontos a vigiar:
1. **⚠ Atomic Broccoli × Warm Red.** Quem sustenta a macro vermelha é o **C4** (ficoeritrina), não o
   Cool White — e ele foi de 25 para **5**. O plano histórico trabalhava com ~15% justamente para
   segurar a macro sem favorecer alga ruim. **Se a macro perder cor ou desintegrar, a primeira alavanca
   é subir o C4 para ~12–15 (passos de 5%)** — não mexer no resto do perfil.
2. **⚠ 7h de envelope está no piso.** O recomendado para coral em recuperação são 8–9h com rampas
   (piso prático ~6h). Não é problema agora; mas **quando os corais abrirem e firmarem, alongar horas
   ANTES de subir intensidade** — subir PAR cedo demais re-branqueia.

⚠ Isto **supersede** os números da seção "Atualização (~21–22/07)" (09:00–19:00 a [45,40,30,25]) e o
"45%/40%/37%/15%, fotoperíodo ~11h" citado na seção *Iluminação* de 10/07. Registrado no guia como
**v3.13** (bloco "o que está programado hoje" + linha ★ EM VIGOR na tabela de fases).
A tabela "Ciclo de referência Fase 3 · LPS" do guia **continua lá de propósito** — é alvo de projeto,
não o que roda; ela é ~2× o programado (C1 70 vs 35) num envelope de 12h, coerente com a virada de
05/07 de LPS para anêmona + moles.

## Guia ilustrado — anatomia dos corais (15/07/2026)
As **8 anatomias de coral** foram geradas (GPT-image) e inseridas no guia
`reef_64l_andre.html`, no topo de cada card accordion da seção `id="corais"`
(Enciclopédia), com `onclick="openZoomReef(this.src)"`:
`img/coral-01-duncan.png` · `coral-02-gsp` · `coral-03-xenia` · `coral-04-pagoda` ·
`coral-05-zoanthus` · `coral-06-leather` · `coral-07-blastomussa` · `coral-08-trumpet`.
Prompts blindados em `prompts-anatomia-corais.md` (paleta azul-actínico, rótulos PT-BR,
4:3). Todas conferidas 1-a-1 contra o prompt (espécie/rótulos/painéis corretos, sem drift).
⚠ Pesam ~2,1–2,3 MB cada (~17 MB no total) → se publicar, considerar WebP.
Registrado no changelog do HTML como **v3.12**; selo do cabeçalho → `15/07/2026 · v3.12`.

## Situação 17/07/2026 — corais fechados + branqueamento: diagnóstico revisado (luz → alelopatia)
1 semana após a entrada dos 8 corais (10/07→17/07): **ainda fechados e com certo branqueamento**.
Parâmetros estáveis, sal 1.026, TPAs elevaram Ca/Mg, frags muito pequenos. André pergunta "onde estou
errando?". **Fotoperíodo atual** (perfil `Reef_Peixes` na NanoReef/ForFish): pico **35 / 30 / 20 / 15%**
(RB+UV/V · Ocean Blue · Cool White · Warm Red), **platô cheio de 6 h (11h→17h)**, ~10 h de luz total com
rampas (liga ~09h, desliga ~19h). Já é redução do 45/40/37/15 anterior.

**Fatos que corrigem o 1º palpite (André informou):**
- **Wavemaker LIGADA desde ~11/07** (após a morte do 2º Ocellaris — o Snowflake solitário já estava
  adaptado a ela ligada). Ou seja: **fluxo NÃO é baixo.** 2000 L/h em ~55 L ≈ **~36× volume/h = fluxo forte**.
  (Supersede o registro de 30/06 "wavemaker desligada".) A questão agora é DIREÇÃO, não quantidade.
- **Todos os corais estão no NÍVEL DO SUBSTRATO** — já na zona de menor PAR (aclimatação). Não há "descer
  mais" a fazer.
- **Macroalga Atomic Broccoli precisa de luz branca/quente** → André (com razão) não quer cortar o branco.

**Diagnóstico revisado (honesto):** com os corais já no fundo + água estável + fluxo presente, o "todos
fechados" a 1 semana é majoritariamente **tempo de aclimatação + ALELOPATIA**, NÃO erro de manejo — André
está fazendo o principal certo. O único sinal que merece ação é o **branqueamento**, e só depois de confirmar
que não é muda. **Não é caso de reformar a iluminação.**

**Ações priorizadas:**
1. **IDENTIFICAR QUAL peça branqueou (portão).** Se for o **Leather**, quase certo que é a **muda cerosa
   periódica** (fecha, esbranquiça, solta película, reabre) = normal, não fazer nada. Só Duncan/Blasto/Pagoda
   pálidos = fotoinibição/estresse real.
2. **Alavanca nº 1 agora = CARVÃO ATIVO** (terpenos: 8 moles — Xenia/GSP/Leather — em 55 L, fluxo forte
   espalha a guerra química). Inócuo; já previsto no plano da anêmona. **Espaçar as peças** no substrato
   (moles se tocam e se picam).
3. **Luz — NÃO cortar o Cool White** (poupar a macroalga). Distinção de canal: quem sustenta a Atomic
   Broccoli é o **Warm Red 15%**, não o branco frio (macro vermelha não depende de Cool White). **Se** houver
   branqueamento real, reduzir a DOSE de forma NEUTRA em espectro **encurtando o platô de 6 h → ~4 h**
   (mantém Warm Red p/ a macro), ou **sombrear só a peça** branqueada com rocha/tela. Não mexer no perfil
   inteiro por causa de uma peça.
4. **Fluxo forte + corais no substrato:** apontar a wavemaker p/ **varrer a superfície / atravessar** o
   tanque, **NÃO jato direto nos frags** (fluxo direto fecha mole + jateia areia/detrito sobre o tecido =
   irritação). Nenhum coral na boca do jato; fluxo indireto/turbulento.
5. **Estabilidade:** pH 7,6 (14/07) + KH 5→9–10 (swing das TPAs) são estressores reais — manter agitação de
   superfície (pH/CO₂) e **TPAs pequenas e regulares, sem saltos de KH**.

**Julgar a TENDÊNCIA em 10–14 dias** com carvão ligado + peças espaçadas + fluxo indireto. Branqueado ≠ morto:
se o tecido segurar na peça, repigmenta em semanas se estabilizar.

## Log de testes (Labcon) — reef 64L (ciclagem iniciada 06/06)
> ⚠ Coluna **Amônia = teste Labcon, que dá FALSO-POSITIVO em água salgada** (estoura até em RO/DI com o
> sal Ocean Tech — anotado pelo André). **IGNORAR o valor**; monitorar por comportamento + NO₂ + NO₃.

| Data | Temp aq | Sal | pH | Amônia (Labcon)* | KH | NO₃ | NO₂ | Ca | Mg | CO₂(calc) | TPA |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 06/06 | 22,0 | 1.015 | — | — | — | — | — | — | — | — | — |
| 12/06 | 24,1 | 1.040 | — | — | — | — | — | — | — | — | 20L |
| 14/06 | 25,9 | 1.026 | 8,0 | 0,25 (tóx 0,014) | 5 | 0 | 0 | 225 | 1200 | 1,47 | — |
| 20/06 | 24,8 | 1.026 | 8,0 | 0 | 7 | 0 | 0 | — | — | 2,1 | — |
| 29/06 | 25,0 | 1.023 | 8,0–8,2 | 0,5 (tóx 0,042) → Prime 2ml | — | — | — | — | — | — | 15L |
| 01/07 | — | — | — | 0,5→0,25 → Prime 3ml | — | — | — | — | — | — | — |
| 02/07 | 25,0 | 1.025 | 8,0–8,2 | 0,5→0,26 → Prime 2ml | — | — | — | — | — | — | — |
| 08/07 | 25,0 | 1.023 | — | (Prime 1ml) | 8 | — | — | — | — | — | 32L |
| **14/07** | 24,8 | 1.026 | **7,6** | **3\*** (falso+) | **9–10** | **5** | **0,25** | **390** | **1000** | **~7** | *(antes da TPA)* |
| **15/07** | — | 1.026 | — | — | — | — | — | — | — | — | **11L** |
| **21/07** | 25 | 1.026 | **7,6–7,8** | — | **11** | — | — | **350** | **2800 ⚠erro** | **~7–8** | *(2ª medição completa; 13:36)* |
| 22/07 | — | — | — | — | — | — | — | — | — | — | 10L (planejada) |

**Leitura do 14/07 (1º teste completo pós-povoamento de 10/07):**
- **Amônia 3 = IGNORAR** — Labcon falso-positivo em salgada (confirmado; estoura até em RO/DI).
- **pH 7,6** (caiu de 8,0–8,2) com KH 9–10 → **CO₂ dissolvido alto (~7 ppm calc.,** vs 1,5–2 antes**)**.
  Causa: skimmerless + tanque POVOADO (mais respiração) + pouca agitação de superfície + casa fechada
  no frio (amb. 11°C → CO₂ ambiente alto). Teste foi 09:30 (perto do mínimo diário de pH).
  **Ação: aumentar agitação de superfície / airstone** (desgaseifica CO₂ → pH sobe); medir pH à tarde p/
  ver o swing. Não é emergência (7,6 é vivível; estabilidade > valor absoluto).
- **NO₂ 0,25** (era 0) → **mini-ciclo esperado** do bioload novo (8 corais + 2 pedras, 10/07); biofiltro
  absorvendo. Nitrito é pouco tóxico em salgada. A TPA ajuda; deve voltar a 0.
- **NO₃ 5** baixo/ok. **Ca 225→390** subindo ✓. **KH 5→9–10** subiu ✓. **Mg ~1000** (André confirma: a leitura de 1200 em 14/06 foi ERRO de teste; Mg esteve ~1000 o
  tempo todo — baixo-ish. P/ anêmona/moles não é crítico; ideal ~1250–1350, dá p/ subir devagar).
- **Transição do sal (VeroSal Peixes → Ocean Tech) — projeção do André, correta:** Ca/Mg sobem a cada
  TPA porque é DILUIÇÃO sucessiva — cada TPA troca uma fração da água velha (pobre em Ca/Mg) por Ocean
  Tech; Ca/Mg sobem rumo aos valores do sal novo de forma ASSINTÓTICA (cada TPA faz menos que a anterior).
  Fórmula: valor_n ≈ alvo − (alvo − atual)·(1−f)^n, f = fração trocada por TPA. Nº de TPAs depende do
  TAMANHO: com 10L (~18%) leva ~8–10 p/ trocar quase tudo; com TPAs grandes, ~3–4. **Ca já quase lá**
  (390; alvo ~420–440 → 2–3 TPAs pequenas). **Mg é o que mais demora** (1000→~1300; com 18% chega a
  ~1165 em 4 TPAs, ~1240 em 8). ⚠ Mas p/ anêmona/moles NÃO precisa correr — 1000/390 é utilizável;
  deixar subir sozinho nas TPAs de rotina é o ideal (forçar TPA grande só p/ isso derrubaria o nutriente).
  Se um dia quiser Mg no alvo sem TPA grande, aí sim um suplemento de Mg — desnecessário nesta direção.
- **⚠ VOLUME REAL ~55L (não os 64L nominais):** o deslocamento de 5kg de substrato + 5kg de rocha + 2
  rochas extras + a peça de resina da anêmona tira volume de água. Estimativa do André (otimista): **55–57L,
  provavelmente menos**. ⇒ **recalcular TODA % de TPA sobre ~55L**, não 64L. Corrige p/ cima os percentuais
  antigos do log (as "TPA ~18%" de 10L eram na verdade ~18–20%). Não muda a conduta, mas alinha a leitura.
- **TPA de 11L FEITA (15/07, ~17h):** **~20%** (sobre o volume real ~55L) — modesta e correta. André: com
  ~20%/TPA, ~4–5 trocas renovam a maior parte da água e devem melhorar sensivelmente os parâmetros
  (lembrar: Ca converge rápido, **Mg é o lento** — gap de 1000→~1300). **Medição completa agendada p/
  terça ou quarta da semana que vem (21–22/07)** p/ ver o quanto Ca/Mg/KH subiram. Dilui o NO₂, repõe Ca/Mg com Ocean Tech
  (subida ASSINTÓTICA, sem forçar), água nova aerada (pH ~8,2) empurra o pH pra cima (ataca o CO₂ alto do
  14/07) e promove limpeza. **BIO Active (Ocean Tech) misturado no sal novo a 1.026** — ok: a água nova
  entra logo no tanque (exposição breve), então a bactéria não se perde como se perderia num balde aerando
  por horas. Não derruba nutriente (ao contrário da de 32L). **Feita às 17h com pouco fotoperíodo restante
  → sem reação visível dos corais hoje é ESPERADO** (não julgar abertura à noite).
- **⚠ Corais ainda TOTALMENTE retraídos (15/07), MAS estáveis — não pioraram.** Estabilidade pós-estresse
  é bom sinal (não está derretendo/declinando); fechamento total na 1ª–2ª semana pós-entrada (10/07) segue
  dentro do normal de aclimatação. O que importa é a TENDÊNCIA nos próximos dias com a água mais estável.
- **Prime (15/07) — decisão de NÃO dosar hoje = correta.** Última dose 2ml em **segunda 13/07, 20h**.
  André não vai dosar hoje (confessa medo, pela história de perdas) e **não vai alimentar os 2 peixes à
  noite**. Por que não dosar é o certo: (1) o problema dos corais é LUZ/estabilidade, não amônia — Prime não
  ajuda coral; (2) a amônia é FANTASMA no salgado (Labcon falso-positivo); e a pH 7,6 o equilíbrio
  NH₃⇌NH₄⁺ está ainda MAIS deslocado p/ NH₄⁺ (não-tóxico) do que a pH 8,2 — ou seja, pH baixo joga A FAVOR
  na questão amônia; (3) a TPA de 11L de hoje já diluiu tudo; (4) não alimentar à noite corta a entrada de
  amônia. **O risco noturno real é O₂, não amônia** — e está coberto: **bastante movimento de superfície
  p/ oxigenar** (foi O₂ baixo de madrugada que matou o 1º Ocellaris em 27/06; agora está mitigado).
  Conferência de madrugada planejada. **Gatilho objetivo:** se de madrugada um peixe estiver ofegante/
  parado na superfície = O₂ → reforçar aeração (airstone), NÃO Prime. Manter o Prime à mão como seguro,
  dosar só diante de um sintoma concreto (não por medo). Dosar hoje seria repetir o erro do "Prime à toa".
- **✅ ACHADO — esgotamento pela VÁLVULA DE EXPURGO do YBF-500 (sem abrir o filtro):** a TPA de hoje puxou
  bastante resíduo de dentro do filtro pela válvula de expurgo. Ou seja, dá p/ exportar o detrito acumulado
  drenando pela válvula, SEM desmontar/abrir o YBF-500 (ao contrário da abertura de 04/07). Muito melhor:
  não revolve a biomídia nem perturba os nitrificantes. **Adotar como rotina junto de cada TPA** — cobre em
  boa parte a manutenção-dos-30-dias (lembrete 03/08); só abrir de fato se, mesmo com o expurgo, estiver
  muito sujo dentro.
- **⚠ CORAIS ESTRESSADOS (14/07):** ~nenhum abriu e **1 BRANQUEOU** — é a preocupação central agora.
  Contexto: 10/07 entraram DE UMA VEZ 8 corais + 3 rochas novas + 2º peixe = carga grande simultânea
  (o "muitos de uma vez"). Fechados na 1ª–2ª semana = NORMAL (aclimatação). O **branqueamento é o
  sinal real** → causa mais provável: **choque de LUZ** (a ForFish é forte; coral novo no topo/zona
  PAR 150–200 branqueia) + instabilidade somada (pH 7,6, NO₂, rochas novas). AÇÕES p/ os corais:
  (1) reduzir estresse de LUZ nas semanas de aclimatação — baixar fotoperíodo/intensidade OU pôr os
  novos (sobretudo o branqueado) BAIXO/na sombra, fora do topo; (2) ESTABILIDADE — fazer a TPA, ligar
  agitação de superfície (pH + O₂), fluxo suave nos corais; (3) NÃO perseguir o NO₂ com Prime (não
  ajuda coral); (4) não alimentar pesado nem adicionar mais nada (tanque em mini-ciclo). Branqueado ≠
  morto: se o tecido segue na peça, recupera as zooxantelas em semanas SE estabilizar. **Se o branqueado
  for o Leather, pode ser só a "muda" periódica dele** (fecha e solta uma película — normal). Ver QUAL peça.
- **Ammonia Alert cinza (entre amarelo/verde):** NÃO é leitura confiável em salgada (o controle provou —
  disco fica cinza até em salgada NOVA, zero amônia). NÃO dosar Prime com base nele. O NO₂ 0,25 é real
  mas BAIXO e pouco tóxico em salgada; um micro-Prime como ponte é ok, mas o problema dos corais **não é
  amônia — é luz/estabilidade**. Deixar biofiltro + TPA zerarem o NO₂.

**Leitura do 21/07 (2ª medição completa; 13:36, perto do pico diário de pH):**
- **⚠ Mg 2800 = DESCARTAR — erro de teste (o próprio André marcou "fora da escala, testado 2×").** É
  FISICAMENTE IMPOSSÍVEL: a água natural do mar tem Mg ~1280–1350 e o sal Ocean Tech mira nessa faixa;
  **TPA só move o Mg RUMO ao valor do sal (~1300), nunca para 2800** — não há mecanismo que dobre o Mg
  num tanque. **Amostra do teste Labcon Mg = 5ml (confirmado pelo André).** Se usou 5ml corretamente, o
  erro NÃO é o volume — é a titulação: **2800 ≈ 2× o esperado (~1300–1400)**, e num teste gota×fator o
  dobro costuma ser (1) **overshoot do viraje** — no Mg a virada de cor é gradual/sutil, fácil passar do
  ponto e contar gotas demais [MAIS PROVÁVEL]; (2) contagem/fator dobrado; (3) reagente velho/seringa
  imprecisa. **Mg real hoje provavelmente ~1100–1300** (subindo devagar do 1000 de 14/07 via as TPAs).
  AÇÃO — reteste limpo: medir 5ml com SERINGA; perto do fim pingar 1 gota por vez girando o frasco e
  **parar na PRIMEIRA mudança de cor estável**; rodar um CONTROLE (água salgada NOVA, só sal+RO/DI, na
  mesma densidade) — se o controle também der ~2× alto = kit/fator; se der ~1300 = foi overshoot na
  amostra. Até lá, ignorar o 2800.
- **⚠ Ca 350 (caiu de 390 em 14/07) — suspeito, provável ruído da MESMA sessão problemática.** Dois
  indícios de que a leitura de Ca desta sessão não é confiável: (1) veio junto do Mg 2800 (claramente
  furado); (2) **não casa com o KH 11** — Ca e KH costumam andar juntos, e KH subindo enquanto Ca "cai"
  com TPAs de Ocean Tech (que ADICIONA Ca) é contraditório. A resolução do Labcon é ±20–40 ppm, então um
  "delta" de 40 pode ser só ruído. Se o consumo fosse real (LPS calcificando + coralina), com os corais
  RETRAÍDOS o consumo é baixo. AÇÃO: **retestar Ca junto do Mg**; não tratar o 350 como queda real ainda.
- **KH 11 — subiu (era 9–10):** vindo do sal Ocean Tech, esperado. Levemente acima do alvo 8–9, mas SEM
  problema p/ moles/anêmona (firmeza > número). É a única leitura de "dureza" confiável desta sessão.
- **pH 7,6–7,8 — persiste baixo apesar da agitação de superfície.** Medido 13:36 (perto do pico diário) e
  ainda 7,6–7,8, vs baseline 8,0–8,2 → **CO₂ dissolvido ainda alto** (calc ~7–8 ppm, igual ao 14/07). A
  agitação ajudou um pouco (topo chegou a 7,8), mas não resolveu. Não é emergência (estabilidade > valor),
  porém p/ subir o pH: **airstone dedicado à noite** (desgaseifica CO₂ no vale noturno) e casa arejada
  quando possível. KH 11 + pH 7,6 = assinatura clássica de CO₂, não de falta de alcalinidade.
- **Resumo acionável do 21/07:** KH subiu ✓; **a sessão de Ca/Mg está contaminada por erro → RETESTAR
  Ca e Mg antes de qualquer conclusão**; pH/CO₂ segue sendo o ponto a trabalhar (troca gasosa). TPA de
  10L (~18%) planejada p/ 22/07 continua o programa de reposição gradual.
- **PLANO DO PONTO DE CONTROLE (22/07, junto da TPA) — desenho do André, correto:** medir a **água nova
  da TPA ANTES** de despejar (= o "alvo" que o sal Ocean Tech entrega, e o controle do teste) e o **tanque
  DEPOIS** de diluir. Cuidados p/ valer: (1) sal **totalmente dissolvido/aerado** (horas, ideal overnight)
  antes de ler — salmoura recém-batida lê Ca/Mg/KH errado; (2) casar **1.026 + temperatura** na amostra
  nova; (3) ler o tanque um tempo APÓS a TPA (deixar o wavemaker homogeneizar). Interpretação: cada TPA
  ~20% move o tanque só ~20% rumo ao valor da água nova (ASSINTÓTICO) → "sobe devagar" é o esperado p/
  Ca/Mg. **⚠ KH:** o tanque está em 11 e o Ocean Tech mira ~8–9 → se a água nova der KH 8–9, as TPAs
  **puxam o KH levemente PARA BAIXO** rumo a ~9 (desejável), não para cima; não estranhar se o KH ceder.
  O controle também valida o teste: água nova com Mg ~1300 = teste ok (2800 foi overshoot); água nova
  ~2800 = problema no kit/método.
- **A MISTURA DE SAIS explica a "estranheza geral", mas NÃO o Mg 2800 (pergunta do André).** O blend em
  transição (resíduo de VeroSal pobre em Mg + Ocean Tech) produz valores INTERMEDIÁRIOS que não batem com
  a ficha de nenhum dos dois sais → Ca 350–390 e ratios tortos são plausíveis, não irreais. MAS misturar
  duas águas dá sempre **média ponderada LIMITADA pelos inputs**: se VeroSal faz Mg ~1000 e Ocean Tech
  ~1300, nenhuma proporção chega a 1400, quanto menos 2800. Conservação de massa (Mg é Mg; misturar não
  cria íon) + a única interação real ao misturar é PRECIPITAÇÃO (Ca+carbonato→CaCO₃, que ABAIXA Ca/KH,
  nunca dobra Mg). ⇒ o 2800 não tem caminho físico = erro de teste; o resto do painel = blend legítimo.

## Atualização (~21–22/07) — corais SAINDO do branqueamento (marrom = recuperação) + fotoperíodo
**André observou:** corais ainda majoritariamente FECHADOS, mas saíram da fase de branqueamento e estão
**ficando marrons** — perguntou se é necrose/morte. **Resposta: quase certo que é RECUPERAÇÃO, não necrose.**
- Ciclo de coral branqueado: **branco → marrom/bege → (com estabilidade) volta a cor.** O marrom = as
  **zooxantelas repovoando o tecido** (elas são douradas-marrons). Coral carregando zooxantelas p/ voltar a
  fotossintetizar = tecido VIVO. Fechado + marrom = energia indo p/ sobreviver (algas), não p/ esticar o
  pólipo; a abertura vem depois.
- **Necrose (RTN/STN) é o OPOSTO:** esqueleto branco NU aparecendo, tecido descolando/desfiando, brown
  jelly/muco, cheiro de podre, peça ENCOLHENDO. Necrose = PERDER tecido e expor esqueleto; marrom = GANHAR
  zooxantelas. Se não há esqueleto nu nem tecido derretendo/fedendo → não é necrose. (Leather morto vira
  mingau; zoa morta "derrete" — escurecer uniforme não é isso.)
- **Fotoperíodo (recuperação):** piso prático **~6h**; recomendado **8–9h** total com rampas suaves
  (30–60 min entrada/saída), **pico ~6h**, horário CONSISTENTE. Abaixo de ~6h "passa fome" o coral. **A
  alavanca na aclimatação é INTENSIDADE, não cortar horas.** ⚠ NÃO aumentar intensidade agora p/ "colorir"
  — pode RE-BRANQUEAR; quem devolve cor é estabilidade + luz moderada constante. Peças já no substrato
  (PAR baixo) → manter. Subir PAR só semanas depois, por POSIÇÃO (não canal), com corais abertos/firmes.
  Timer sugerido (casa com o atual): liga 10:50 → rampa 60' → pico até ~16:50 → rampa 60' → desliga ~17:50 (~8h).
- **Programa ForFish REAL (arquivo `Reef_Peixes.forfish`, Downloads):** 09:00→11:00 rampa de subida (2h) →
  **pico 6h (11:00–17:00) a canais [45,40,30,25]** (RB / Ocean Blue / Cool White / Warm Red) → 17:00→19:00
  rampa de descida (2h) → desligado. **Envelope 10h, pico 6h.** ⇒ NÃO está "no mínimo"; está no/acima do
  recomendado. **Decisão: NÃO aumentar duração/intensidade agora** (risco de re-branquear na recuperação);
  só subir semanas depois, por POSIÇÃO, com corais abertos/firmes. ⚠ Pontos do pico estavam `is_sent:false`
  (não enviados à luminária) → **sincronizar o programa** senão roda um antigo. Sugerido: **baixar Warm Red
  25→15** (o resto igual) — mais azul, menos alga; alinha com o plano (warm red ~15% sustenta a macroalga
  sem favorecer alga ruim). O 45/40/37/15 citado na seção "Iluminação" do guia era a versão anterior.
- **✅ PROGRAMA ENVIADO E ATIVO:** André reenviou o `.forfish` — todos os 6 pontos agora `is_sent:true`
  (os pontos 3/4/5 do pico estavam pendentes). O esquema 09:00–19:00 (envelope 10h, pico 6h a [45,40,30,25])
  está de fato rodando na luminária. André optou por **manter Warm Red em 25** (não baixou p/ 15) — ajuste
  fino opcional, não atrapalha a recuperação; só vigiar alga se aparecer.

## Situação 11/07/2026 — morte do 2º Ocellaris
O Ocellaris preto-e-branco adicionado em 10/07 (o menor, que formaria o par) morreu após ~24h.
Comportamento antes da morte muito semelhante ao que matou os Ramirezi no Amazônico: estresse por
agressão/territorialismo do residente (Snowflake, maior, estabelecido). Parâmetros da água ok.
**Decisão: sem reposição.** O casal não será tentado novamente. O tanque segue com 1 Ocellaris
(Snowflake), 8 corais, Blênio e CUC. A anêmona BTA pode ser hospedada pelo Ocellaris solitário —
isso é comum. Pausa no acréscimo de fauna; André precisa de um período sem perdas.

## Situação 10/07/2026 — ★ POVOAMENTO + os testes de amônia marinha DESCARTADOS ★
Decisão fundamentada (não impulsiva): parâmetros firmes, frags MUITO pequenos (bioload/competição
baixos), todos com Reef Dip (2ml/1,5L) + aclimatados, e a compreensão de que a "crise de amônia"
era FANTASMA (ver abaixo). +2 pedras novas para os alastradores.

**PEIXE — casal de Ocellaris formado:** +1 Ocellaris preto-e-branco (menor) junto ao residente
Snowflake (maior). Disputa inicial → tensão perto da superfície com ensaio de salto → TELA
improvisada instalada na hora → 3h depois nadando juntos, sem agressão; o Snowflake abandonou o
território antigo p/ seguir o novo = CASAL. Snowflake (maior) tende a fêmea; novo (menor) a macho.
⚠ MANTER A TELA por precaução alguns dias. Casal + futura anêmona = simbiose-alvo.

**8 CORAIS adicionados:** Duncan, GSP, Xenia pompom, Pagoda, Zoanthus, Leather, Blastomussa, Trumpet.
Aclimatação — cedo p/ avaliar; esperar tendência de abertura em 1–2 semanas (fechado = normal;
derretendo = problema). **Pagoda** = a mais exigente do lote (LPS intermediário) → atenção especial.
**Duncan** = das mais fáceis/tolerantes.

**✅ FUNDO PRETO instalado** (era pendência estética — feito).

**✅ GSP × blênio RESOLVIDO:** o blênio (*Ophioblennius trinitatis*) tomou a pedra que era do GSP
como poleiro e o chutou de lá (territorialidade típica). Solução aplicada (10/07): **GSP colado na
PARTE DA FRENTE da pedra e o resto deixado para o blênio** — dividiram a pedra. GSP encrusta bem;
fica contido nessa pedra (não vai p/ a rocha principal, senão perde a contenção).

### A descoberta da amônia (CORREÇÃO GRANDE — supersede os registros de 27–30/06)
**Os DOIS testes de amônia dão FALSO-POSITIVO em água salgada:**
- Labcon líquido: dá esverdeado (não amarelo) mesmo em RO/DI PURO e em água salgada NOVA →
  interferência da matriz salina, não amônia.
- Ammonia Alert (disco): ficava cinza no marinho; PROVOU que funciona (foi ao amarelo overnight no
  tanque DOCE com neons). O controle final — disco em água salgada NOVA (zero amônia) por 10h = CINZA
  — provou que o cinza no marinho é zero-deslocado pela matriz salina, NÃO NH₃ real.
→ A "crise de amônia" foi FANTASMA: mais de uma semana dosando Prime à toa, enganado por testes que
falham em marinho. Os ANIMAIS sempre disseram a verdade (peixes ativos, paguro recuperado).
**Monitorar amônia no marinho = comportamento dos animais + NITRITO (teste cruzado que funciona) +
NITRATO.** PRIME SUSPENSO. Química: NH₃⇌NH₄⁺ é equilíbrio instantâneo por pH (a pH 8 ≈ 95% NH₄⁺ /
5% NH₃), ambos descem juntos, sem "resíduo tóxico isolado"; nitrito é bem menos tóxico em salgada.

### Equipamento / química (mudanças)
- **⚠ PURIGEN REMOVIDO** (p/ LIBERAR nutriente — agora o objetivo é SUBIR nutriente, não baixar).
  Correção do registro de 04/07 (que havia integrado ~120g de Purigen no filtro): **saiu**.
- Mídia Matrix (antiga + 30g nova) + acelerador bacteriano. Inkbird, temp **25°C** cravada.
- **Parâmetros firmes:** pH **8,0** · KH **8–9** · Salinidade **1.026** · Temp **25°C** · Ca e Mg
  SUBINDO semana a semana (migração VeroSal Peixes → Ocean Tech corrige o déficit de Ca/Mg).
- **TPA de 32L (~50%) feita** — corrigiu Ca/Mg/KH e salinidade (1.023→1.026). Daqui pra frente TPA de
  manutenção MODESTA (~10–15%) p/ não derrubar o nutriente que se quer subir. Alimentar 2×/dia em
  porções pequenas p/ subir nutriente. All for Reef só quando houver LPS calcificando + KH caindo.
- **FURO de instrumentação:** falta teste de FOSFATO low-range (Salifert/Red Sea; Hanna ULR é caro/
  desnecessário e mede P, não PO₄).

### Iluminação (mapas PAR oficiais ForFish NanoReef — 42W, 8 LEDs, a 20cm da lâmina)
Luminária MUITO mais capaz que o wattage sugere. 20cm de ar + 30cm de água = gradiente de luz por
ALTURA: topo/rocha suspensa PAR alto (~150–200 → Leather/anêmona) → meia-água médio (~100–150 →
Euphyllia/zoas/LPS) → base/sombra baixo (~60–100 → Ricordea/moles). Decisões: luz NUNCA foi limitação
(risco = excesso); NÃO baixar a luminária (preserva o gradiente); anêmona rainbow NÃO precisa de
upgrade de luz; não mexer nos canais agora (RB+UV+V 45% / Ocean Blue 40% / Cool White 37% / Warm Red
15%; fotoperíodo ~11h, 8h pico). Ajuste futuro por POSIÇÃO/altura, não canal (canal só em passos de 5%,
priorizando azul). Warm Red 15% sustenta a macroalga sem favorecer alga ruim.

### Layout / seleção
Zonas: rocha vertical direita (luz alta), horizontal esquerda (média), pedras isoladas p/ alastradores,
**rocha suspensa reservada só p/ a anêmona rainbow futura** (trono — grade obrigatória na bomba quando
ela entrar; anêmona anda e, sugada pelo rotor, morre e envenena). Alastradores: cada um em pedra isolada
cercada de areia; **NÃO juntar Xenia + GSP na mesma pedra** (não se contêm, se somam). **Erros de vendedor
pegos por foto:** "Forest Fire" era Montipora (SPS) e "Leather Ora Farm" era Goniopora (LPS difícil) →
ambos DESCARTADOS (sem SPS; Goniopora = mortalidade alta, exige tanque muito maduro).

### Próximos dias / rumo aos 14
Monitorar: NITRITO (biofiltro absorve o bioload novo? provável zero — Matrix + bioativador), abertura
progressiva dos corais, estabilidade do casal (quando tirar a tela), **Pagoda** (maior risco),
alimentação enxuta. Entraram 8 corais; faltam ~6 vagas: Euphyllia **Hammer** e depois **Torch**
(separados por alelopatia), **anêmona rainbow** (fase final, tanque maduro), possíveis Ricordea Yuma e
Cloves/Clavularia. Pendências: teste de fosfato low-range; diagrama definitivo dos 14.

## Situação 04/07/2026 — skimmer REMOVIDO (skimmerless) + turbidez do BIO Active
André DESINSTALOU o skimmer AquaExcel 50D (vai reaproveitar num projeto maior futuro) e decidiu
rodar este nano SKIMMERLESS, simplificando. No mesmo dia o pó BIO Active (~4g) deixou a água
TURVA e incomodou o Ocellaris e o Breno.
- TURBIDEZ: não é tóxica — bloom bacteriano/pó em suspensão; clareia em ~24–72h.
- ⚠ RISCO REAL = O₂: o skimmer também oxigenava/agitava a superfície; um bloom CONSOME O₂; e foi
  O₂ baixo de madrugada que matou o 1º Ocellaris (27/06). Skimmer fora + wavemaker off = O₂
  noturno no mínimo justo quando a demanda subiu.
- AÇÃO: airstone/bomba de ar suave à noite até clarear; alimentar pouquíssimo; Prime à mão;
  NÃO reagir com TPA grande (só modesta se o peixe ofegar na superfície).
- SKIMMERLESS (avaliação): VIÁVEL num nano leve (2 peixes) com TPA regular + Purigen + macroalga
  fazendo a exportação. Mas a troca gasosa/O₂ do skimmer precisa ser reposta À MÃO (airstone ou
  fluxo de superfície). REVER quando entrarem corais/mais bioload (~out/2026): as premissas de
  husbandry do guia ("skimmer 24/7") assumem skimmer; skimmerless exige mais disciplina de TPA.

## Situação 04/07/2026 — abertura do filtro YBF-500
André abriu o YBF-500 (HBF-500 Aquatank) por receio de detrito apodrecendo dentro
contribuindo p/ a amônia persistente. Desmontagem ~15 min. O que fez:
- Removeu as camadas inferiores de Perlon (estavam degradando, não muito) e TODAS as
  esponjas — SEM mídia mecânica agora.
- Manteve a biomídia (moveu da 1ª gaveta de saída).
- Integrou ~120g de Purigen/AquaPure no espaço que sobrou (executa o plano de integrar
  a resina no filtro — ~8× mais que os ~16-25g necessários p/ 64L, mas inofensivo).
- Removeu TODA a água do filtro (tinha detrito) e repôs com água salgada nova.
- + TPA de ~3L (1,5 + 1,5).
AVALIAÇÃO: decisão defensável, executada com mais cuidado que o colapso do 200L — aqui ele
REMOVEU o detrito (não revolveu p/ dentro da água). Biofiltro principal = ROCHA VIVA (intacta)
+ biomídia mantida; 15 min ao ar são sobrevivíveis p/ nitrificantes. Se o detrito era a fonte
da amônia, pode ter MELHORADO.
RISCO: possível bump transitório de NH₃/NO₂ 2-3 dias enquanto reassenta. AÇÃO: monitorar
NH₃(Labcon/TAN)+NO₂ 48-72h; Prime à mão; alimentar pouco. Mecânica: ver raciocínio abaixo.
AMMONIA ALERT: André nota oscilação verde↔amarelo e o acha impreciso — correto (selo lento/
subjetivo; companheiro, não juiz). Amarelo ≠ perigo automático.
ESPONJAS/MECÂNICA (raciocínio do André — VÁLIDO): não pôs esponja agora porque o YBF-500 tem
reservatório lateral p/ sujeira + skimmer de superfície → mecânica coberta no curto prazo. Só
se aos 30 dias estiver muito sujo dentro → aí uma camada de espuma + as mídias da gaveta de baixo.
⏰ LEMBRETE agendado p/ 03/08/2026 (scheduled-task 'reef-ybf500-manutencao-30d').
PLANO DE SAL (corrigido): (1) PRÓXIMA SEMANA — TPA de ~5L p/ acabar o VeroSal Peixes (~9%, gentil).
(2) ~10 DIAS DEPOIS — TPA GRANDE de ~40% já com OCEAN TECH REEF ACTIVE, iniciando o PASSO 2 da
escada de sal (Ca/KH/Mg começam a subir). 40% é aceitável NESSE momento SE o tanque estiver
estável (biofiltro reassentado pós-abertura), com salinidade e temperatura casadas (refratômetro)
e feita GRADUAL (2-3 despejos, observando os peixes) — é troca de sal também, cuidado dobrado.
Ocean Tech adicionado à calculadora de sal do guia (~35 g/L, confirmar no refratômetro).

**CUC (atualizado 28/06):**
- 1 Turbo (3 removidos mortos em 28/06; de 4 iniciais)
- 1 Paguro (3 removidos mortos em 28/06; de 4 iniciais)
- 1 macroalga Atomic Broccoli — ⚠ 01/07: perdendo cor vermelha (base/pontas), provável fome
  de NO₃ + instabilidade; sinal de possível "ir a sexual". Plano: mover p/ cima de rocha (mais
  fluxo/luz, base fora do detrito); NÃO dosar nitrato agora; vigiar desintegração.

**Peixes (situação 30/06):**
- 1 Blênio Verde — **Breno** · ativo, saiu da toca, comendo normalmente
- 1 Ocellaris Snowflake — **SOBREVIVENTE** · recuperando; ficou tombado no pico, está melhorando
  (Correção: inicialmente dado por morto em 27/06. 1 morto confirmado, 1 sobreviveu.)

**Equipamentos adquiridos 30/06:**
- Ammonia Alert (Seachem) — monitor contínuo passivo de NH₃ livre, instalado no aquário
- AquaTank AquaPure 125g — filtragem sintética premium, polímero microporoso regenerável,
  EQUIVALENTE NACIONAL DO PURIGEN (trata até 500L). (Antes registrado por engano como
  "Purigen" — é o mesmo saquinho.) Bag pendurada na frente da SAÍDA DE ÁGUA do filtro YBF-500
  (wavemaker DESLIGADA desde 30/06) — o retorno dá corrente suave que movimenta a resina sem
  estressar o peixe. MOTIVO: o YBF-500 não tem espaço livre p/ a mídia → bag externa é a
  solução de curto prazo, até o pico de amônia passar, apoiando skimmer + Prime.
  NOTA TÉCNICA: adsorve DOC (precursor da amônia). O marketing diz "remove amônia/nitrito/
  nitrato" — EXAGERO: não remove os íons inorgânicos diretamente, só o precursor orgânico →
  ajuda indireta (reduz carga orgânica) e NÃO estagna a ciclagem do biofiltro. Quem segura
  o NH₃ tóxico é Prime + biofiltro. Compatível c/ Prime. Vigiar cor da bag (branco→marrom =
  saturando) → regenerar.
  SUPERDIMENSIONADO: 125g tratam 500L = 0,25 g/L; p/ 64L bastam ~16g (≈8× a mais).
  ✅ FEITO (04/07): integrado DENTRO do YBF-500 — mas André usou ~120g (a bag inteira, não a
  fração ~16-25g) e removeu TODAS as esponjas + o perlon degradado (foi além do plano; sem
  mídia mecânica agora). Excesso de resina é inofensivo; biomídia mantida. Ver "Situação 04/07".

## Situação 30/06/2026
- 1 Ocellaris sobreviveu à crise (correção do registro de 27/06).
- EVOLUÇÃO Ocellaris (noite 30/06): começou a NADAR circundando a pedra (melhora real) com
  wavemaker desligada. Ao RELIGAR a wavemaker, voltou a se esconder → corrente ainda o estressa.
  DECISÃO (30/06): wavemaker DESLIGADA; bag do AquaPure movida p/ a frente da saída de água do
  filtro (retorno dá corrente suave que movimenta a resina sem estressar o peixe).
  ⚠ O₂ NOTURNO: com a wave desligada, o O₂ de madrugada vem só do retorno do filtro + skimmer.
  Foi O₂ baixo de madrugada que matou o 1º Ocellaris (27/06). Se notar peixe ofegante/na
  superfície ao amanhecer → airstone suave à noite (seguro barato; não precisa da wave p/ isso).
  Wavemaker 2000 L/h num 64L = ~31× volume/h = forte demais p/ enfermaria. Religar no papel
  normal só quando ele firmar no meio da coluna por dias.
  NOTA (utilidade da wavemaker): está apontada p/ o vidro onde fica a bag de AquaPure → a corrente
  movimenta os grânulos dentro da bag, o que MELHORA o contato água-resina (evita canalização).
  Útil p/ a resina, mas NÃO precisa de jato forte — corrente suave (retorno do YBF-500 ou wavemaker
  no mínimo) já basta. A wavemaker não é inútil no projeto (é peça do reef); só está forte demais e
  no lugar errado p/ a fase de enfermaria. Lembrar: nem wavemaker nem AquaPure "reduzem amônia".
- OCORRÊNCIA skimmer (30/06): ao religar a wavemaker, o skimmer (regulado em 9) TRANSBORDOU.
  CAUSA = mudança de regime hidrodinâmico (microbolhas + mais orgânico levado ao skimmer), NÃO
  o AquaPure (resina sólida não causa overflow). Contido baixando a bomba do skimmer 9→4.
  AÇÃO: recalibrar o skimmer COM a wavemaker ligada, subindo gradual 4→6→8 conforme estabilizar
  (ponto de equilíbrio novo pode ser 7–8, não 9). Reposicionar wavemaker p/ não jogar bolha na
  tomada do skimmer.
- Breno ativo e comendo — bom sinal clínico.
- TAN 0,25–0,50 persistente — residual real baixo OU ruído de resolução da escala (Labcon é
  método indofenol, não Nessler — lê TAN corretamente com Prime; sem falso positivo).
- NO₂ = 0 → biofiltro íntegro.
- Ammonia Alert instalado → guia desmame gradual do Prime (½ → ¼ → 1/8, condicionado ao Alert).
- Wavemaker desligado — corrente estressava Ocellaris em recuperação. Religar quando subir ao
  meio da coluna d'água. Opção: religar em baixa potência apontado para o vidro.
- Não introduzir nada vivo por 15–20 dias. Alimentar grão a grão.
- Medir TAN sempre ANTES da dose de Prime.
- Critério de saída do Prime: TAN ≈ 0 estável por 5–7 dias após alimentação normal, NO₂ = 0.

## Situação 28/06/2026
- CUC morto retirado (3 Turbo + 3 Paguro).
- 2ml Prime dosado por precaução pós-remoção.
- Parâmetros: NH₃ total 0,25 (residual real baixo ou ruído de escala), NO₂ zero.
- Substrato: 5kg Colombo (confirmado).
- Plano de TPA: ~29–30/06 → 15L (sal atual); ~05–07/07 → 8L (sal atual); ~13–15/07 → primeira TPA com Oceantech Reef Active (10–12L recomendado).

## Escada de sal (definida 28/06/2026)
Progressão planejada de sal, alinhada à fase do tanque:
1. **VeroSal/Veromar Peixes** (atual) — fase peixe-only/CUC. Sem coral consumindo Ca/KH;
   sal de peixe basta e é econômico. Sair dele agora.
2. **Ocean Tech Reef Active** — pacote 6,7kg. Fase de transição: sobe os parâmetros
   (Ca 420–440, KH 8–9, Mg 1300–1350) para a faixa-alvo e traz cultura bacteriana
   (reforça biofiltro pós-crise). Objetivo: SUBIR parâmetros.
3. **Tropic Marin** — quando o Ocean Tech acabar, migrar via TPAs de 10L semanais.
   Mesma casa do **All for Reef** (dosadora) que André usará → química coerente
   (o suplemento repõe na proporção exata que o sal consome). Objetivo: ESTABILIZAR
   para a fase de corais. Tropic Marin = sal premium de referência mundial.
Lógica: subir parâmetros agora (Ocean Tech) → estabilizar depois (Tropic Marin + All for Reef).

**Saché BIO Active (vem junto do Ocean Tech Reef Active) — 04/07:** é CULTURA DE BACTÉRIAS
(nitrificantes + degradadoras de matéria orgânica), o mesmo princípio do avulso "Ocean Tech Bio
Active". ⚠ NÃO é anti-umidade/sílica — não jogar fora. Starter de biofiltro.
- Dose do saché: 10g de PÓ. RÓTULO: 2g/100L na água doce, o DOBRO no salgado (4g/100L) →
  p/ 64L ≈ ~2,5g (bate com a razão 10g/250L de tanque novo). Overdose de bactéria é INÓCUA
  → não precisa de balança. Guardar a sobra seca e fechada (pó dura). NÃO é sílica.
  ✅ 04/07: André adicionou ~4g (≈1,6× o rótulo p/ 64L) — um pouco acima, inócuo; sobram ~6g.
- Onde: direto no tanque perto da entrada do YBF-500 (ou dentro do filtro), NÃO no balde de
  mistura aerando (sem superfície a bactéria se perde). Skimmer DESLIGADO 2–4h após dosar
  (senão "pesca" a bactéria). Prime é compatível (mantém a amônia disponível como alimento).
- Quando: bom AGORA (biofiltro reassentando pós-abertura do filtro; TAN residual 0,25–0,50 =
  comida) OU junto da TPA de 40% com Ocean Tech (~10 dias).
- Preparo do sal (embalagem): 1kg/28–30L RO → ~33–36 g/L (bate com os 35 g/L da calculadora do
  guia). P/ alvo 1.025–1.026 usar o lado ~28L/kg; confirmar no refratômetro.

## Crise — 27/06/2026
Spike de amônia noturno. 3 peixes introduzidos simultaneamente sobrecarregaram o
biofiltro jovem (apenas 6 dias de CUC). O₂ cai à noite sem fotossíntese → colapso.
1 Ocellaris morto confirmado. 1 Ocellaris sobreviveu (ficou tombado; recuperação
confirmada em 30/06 — estava vivo). Breno sobreviveu por ser intertidal.
TPA emergencial: 30L removidos, reposição em lotes de 10L. Prime ~2mL dosado.
Lição (Erro #03): introduzir peixes um a um. Aguardar 3–4 semanas entre
introduções. Ter Prime disponível como resposta imediata.

## Incidente — 26/06/2026
Durante a introdução do Breno, ele se assustou com a água do saquinho sendo
transferida, bateu na superfície e caiu atrás do aquário (~0,5m de queda).
Ficou ~1 minuto fora d'água. André resgatou e devolveu ao tanque. Breno
sobreviveu: estava assustado e reativo ao ser observado — sinal positivo.
Blênios são intertidais e toleram breve exposição ao ar, mas 1 minuto é limite.
Alimentação: nada no dia do incidente. A partir do dia seguinte: artêmia FD.
Lição: cobrir o tanque antes de qualquer introdução de peixe.

Próximos passos: monitorar parâmetros após o bioload inicial e estabilizar
antes de introduzir os primeiros corais LPS.

## Plano de fauna (definido 21/06/2026)
Estoque-alvo (4 peixes = teto do 64L, exige husbandry rigorosa):
- Casal de palhaços (Amphiprion ocellaris, captive-bred) — centro. Anêmona Lemon BTA
  (Entacmaea quadricolor) planejada só p/ ~8 meses (maturação); não em nano jovem.
- Blênio Bicolor (pastador de alga)
- Neon Goby (Elacatinus oceanops azul / figaro amarelo nativo BR) — limpador
  funcional, R$89, escolhido no lugar do Clown Goby (R$189, só charme). Pode ser
  1 ou 2 (minúsculos, bioload irrelevante; 2 da mesma cor juntos = chance de casal).
- Cleaner Shrimp (Lysmata amboinensis)
- Peppermint Shrimp (Lysmata wurdemanni) — reef-safe, come Aiptasia
Descartados: Azure Damsel (briga, mesma família dos palhaços) · Camarão Bailarino
(Rhynchocinetes belisca corais → trocado pelo Peppermint).
Husbandry obrigatória: skimmer 24/7 · TPA semanal 15–20% · alimentação contida ·
olho no NO₃/PO₄ (limite real, não amônia) · reforço de Stability na semana de cada
entrada de peixe · introdução gradual (nunca todos juntos).
Corais: começar ~out/2026 (4 meses), ~2 mudas/mês, moles antes de LPS, sem SPS.
Alimentação da CUC e dos peixes: ver reef_64l_andre.html (seção Alimentação).

## Foco do tanque
**MUDANÇA DE DIREÇÃO (05/07/2026): de LPS para ANÊMONA + CORAIS MOLES — manejo mínimo.**
Motivo central: André não quer perseguir parâmetro (Ca/KH/Mg no alvo + dosadora + teste
frequente). Anêmona e moles (Zoanthus, Palythoa, cogumelos/Discosoma/Ricordea, Sarcophyton/Leather (inclui o Leather japonês),
Xenia, GSP, Kenya tree) NÃO calcificam → TPA mensal sozinha repõe o consumo. Sem dosadora,
sem All for Reef, sem teste de Ca/Mg de rotina — só salinidade, NO₃ e temperatura.
FICA FORA: LPS (Euphyllia/Hammer/Torch/Duncan/Acan/Blasto) e SPS (reintroduzem exigência de
Ca/KH no alvo + estabilidade fina). Anêmona: BTA/Lemon (Entacmaea quadricolor) ou mini-maxi
carpet (Stichodactyla tapetum). ❌ Haddoni/Gigantea/Magnifica (>50cm, exigem 300L+).
EXIGE (manejo, não química): maturação 6–8 MESES antes da 1ª anêmona (mais que os 4m do plano
LPS — anêmona em nano jovem morre e pode nuclear o tanque); GRADE obrigatória em toda bomba/
wavemaker (anêmona anda, sugada pelo rotor morre e envenena — risco nº1); LUZ forte (BTA quer
mais PAR que LPS); estabilidade > valor absoluto; carvão ativado no filtro trocado mensal
(alelopatia: couro/cogumelo soltam terpenos + anêmona compete, concentra em 64L).
O Ocellaris hospeda a anêmona (simbiose clássica). Consequência do All for Reef: entra SÓ se
um dia voltar a ter coral consumindo Ca/KH — não nesta direção.

Consequência p/ o ESCADA DE SAL: com anêmona+moles, subir Ca/KH/Mg ao alvo deixa de ser
crítico. Ainda vale trocar VeroSal→Ocean Tech (melhor qualidade geral + bactéria), mas sem
pressa de cravar Ca 420. Ver TPAs de reposição gradual.

### Sequência de inserção da fauna (definida 05/07) — um por vez, 3–4 sem. entre entradas
- Passo 0 — ESTABILIZAR (inegociável, antes de qualquer bicho): TAN 0 estável 5–7 dias FORA
  do Prime, NO₂ 0, água limpa do bloom do BIO Active, Ocellaris robusto (comendo forte, firme
  no meio da coluna), regime skimmerless com O₂ noturno provado (airstone). Semanas — ~agosto.
- Passo 1 — 2º Ocellaris (formar par): 3–4 sem. após estável. Pegar um nitidamente MENOR que o
  sobrevivente (estabelecido = fêmea dominante; menor = macho). Iguais brigam até a morte.
- Passo 2 — Cleaner Shrimp (Lysmata amboinensis): 3–4 sem. após o palhaço, só com água
  rocha-firme (invertebrado não perdoa oscilação). Gotejamento 60–90 min. Palhaço ANTES do
  camarão (camarão é mais sensível à água).
- Passo 3 — anêmona por último: tanque maduro (6–8m), grade nas bombas, luz dimensionada.
Registrado em reef_64l_andre.html (2 callouts no topo + caixa "Nova direção" na seção Fauna).

### Maturidade & cuidados da anêmona (registrado 05/07 — caixa própria na seção Fauna)
- MATURIDADE não é a água (Ca/KH no alvo) — é a biologia SÉSSIL fixa na rocha/substrato/
  biofilme (ciclo do N profundo c/ desnitrificação + microfauna + fase feia de tanque novo
  superada). Por isso a TPA NÃO reseta o relógio: troca a água, não a biologia grudada nas
  superfícies. A troca de 30L (~58%) é swing de química transitório (recupera em horas),
  risco de estabilidade e não de maturidade — e no timing certo (antes da anêmona). O que
  RESETA o relógio: desmontar/revolver rocha ou mídia (erro do 200L), lavar biomídia,
  revolver areia (H₂S), cobre/antibiótico, die-off em massa. TPA/alimentação não resetam.
- CENÁRIO IDEAL da anêmona (ordem): ① estabilidade acima de tudo (sal 1.025–1.026 cravada,
  repor evap. c/ RO diário; temp 25–26±0,5; KH firme 7–9 — firmeza > número); ② luz forte e
  CONSTANTE (~150–250 PAR, mais que LPS; subir gradual e não mexer); ③ fluxo variado c/ GRADE
  obrigatória nas bombas; ④ alimentar direto 1–2×/sem (mysis/camarão); ⑤ O₂ (skimmerless →
  airstone à noite); ⑥ NO₃ baixo mas não zero (2–10 ppm); ⑦ deixar ELA escolher o lugar, não mover.
- QUANTAS ANÊMONAS: risco escala com AGRESSÃO + MOBILIDADE, não com o número. NÃO misturar
  várias móveis/agressivas em 64L. EXCEÇÃO VIÁVEL E COMUM: 1 BTA + 1 Rock Flower (Epicystis/
  Phymanthus crucifer — SÉSSIL, pacífica, gênero diferente, rústica, não hospeda palhaço; o
  Ocellaris hospeda a BTA). Colocação: Rock Flower embaixo (ancora no Colombo/rocha baixa),
  BTA no alto (luz/fluxo), espaçadas. Único risco = BTA passear e encostar (ela é a que anda) →
  vigiar; carvão+TPA cobrem alelopatia leve. Rock Flower tolera tanque menos maduro (~4–6m) e
  menos luz que a BTA. Várias da MESMA = deixar 1 BTA clonar (1–2 anos → 3–4). Nem "3 BTA de
  cores diferentes" (morfos não são clones, se picam). Rainbow, Lemon, Lemon Drop = TODOS
  morfos de E. quadricolor (BTAs móveis) → só cabe UMA BTA móvel; 3ª anêmona = Rock Flower séssil.
- HOSPEDAR O PALHAÇO É PELA ESPÉCIE, NÃO PELA COR: qualquer BTA (E. quadricolor — Rainbow/
  Lemon/Lemon Drop/Rose) HOSPEDA o Ocellaris; qualquer Rock Flower (Epicystis/Phymanthus,
  inclusive amarelas/"fire"/"lemon") NÃO hospeda (só cor). No plano, o Ocellaris hospeda a BTA;
  a Rock Flower é cor extra. (Cuidado: "lemon" nomeia tanto uma BTA quanto uma Rock Flower —
  comportamento oposto de hospedagem; confirmar a espécie.)
- BIOLOAD: anêmona/coral mole NÃO pesa no biofiltro como peixe. Fotossintética (zooxantelas
  consomem N) + metabolismo lento + séssil → quase neutra (levemente favorável), NÃO conta
  contra o teto de bioload (o teto são os PEIXES + comida). Risco da anêmona é outro: ① comida
  dela sobe NO₃/PO₄ (TPA mensal cobre); ② MORTE = pico agudo de amônia/orgânico ("nuclear o
  nano"). Perigo não é a carga contínua, é o pico se uma morrer → tanque maduro + não superlotar.
- ⚠ "FIRE ANEMONE" É NOME GUARDA-CHUVA: se for Rock Flower (Epicystis/Phymanthus) = OK. Se for
  Hell's Fire (Actinodendron/Megalactis) = NUNCA — venenosa, sting necrótico perigoso à pele do
  André, predadora não-reef-safe, não hospeda palhaço. Sempre confirmar nome científico antes de comprar.
- PRAZO HONESTO: os 6–8 meses contam de um baseline ESTÁVEL; o tanque ainda não está lá
  (pós-crise/filtro aberto/skimmerless/Prime). Relógio corre limpo só quando a recuperação
  fechar (~agosto) → janela realista da anêmona ~fev–abr/2027 (não jan).

## Foco antigo (superado)
LPS Reef Nano — corais de polipação longa. Substituído pela direção anêmona+moles em 05/07.

## Arquivos relevantes
- `reef_64l_andre.html` — guia completo do projeto (referência principal)
- `planodeimplantacao.png` — plano de implantação visual
- `meu-hardscape.png` — foto do hardscape atual
- `inforeef.png` — informações de referência do reef

## Relação com outros projetos
Este projeto está fisicamente na pasta `aquarios/reef-64L/` (era
`aquario_doce-200L/aquariomarinho/` até a reorganização de 30/06/2026),
mas é um projeto independente do aquário plantado 200L (`aquarios/amazonico-200L/`).
O aquário marinho principal (nano reef 60x30x36cm com sump) está em
`/home/andre/projetos/aquario_marinho/`.
