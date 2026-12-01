# Registro histórico de decisão do Harness

> **Arquivo histórico, não operacional.** Preserva a auditoria e as propostas anteriores à simplificação registrada em CHG-045. Não é fonte de instruções vigentes nem concede autorização para mudanças no aplicativo.

**Auditoria:** 01/12/2026 · **Baseline:** branch `feat/integracao-fatiamatica-v2`, HEAD `d60bcac`.

## 1. Objetivo e limites desta auditoria

Organizar a divergência entre o estado parcial já implementado da FatiaMática V2, o estado declarado nos documentos de engenharia e as permissões atuais do Harness. Preparar uma pauta verificável para a revisão humana do G1 e propor, sem ativar, um escopo restrito de manutenção corretiva durante o gate.

Não houve alteração de código, Harness, tokens oficiais, requisitos, matriz BNCC ou testes. Não foram executados testes automatizados, testes físicos Android, TalkBack ou avaliação com estudantes nesta rodada.

## 2. Diagnóstico do estado documental

| Fonte | Estado encontrado | Divergência ou consequência |
|---|---|---|
| `AGENTS.md` | Exige MVVM, Design System oficial, registro CHG e checklist de comandos reais; declara G1 aberto até decisão documentada da equipe. | Não define uma exceção para manutenção visual/corretiva enquanto G1 está aberto. |
| `harness.config.json` | `phase=implementation-partial`, `activeGate=G1`, `gateApproved=false`, `appImplementationAllowed=false`; lista RF02–RF12 como implementados e RF13–RF14 como futuros. | O app existe apesar de a permissão de implementação estar `false`; o campo não distingue implementação nova de manutenção corretiva. RF01 não consta na lista de RF implementados, embora existam tela de mapa/trilha e UC10/RF01. Isso requer confirmação, não inclusão automática. |
| `docs/harness/00-estado-e-gates.md` | G1 pendente; sua condição é wireframes Android aprovados, decisões de interação/arquitetura registradas e revisão humana. Diz que G1 bloqueia novas implementações funcionais. | O texto não define se manutenção corretiva está permitida. A evidência deve ter caminho/ID, data, ambiente e escopo. |
| `scripts/check_harness.py` | Na fase `implementation-partial`, verifica estrutura de camadas, vocabulário e imports. | O caminho atual não valida `appImplementationAllowed` nem decide se uma manutenção é permitida. Um resultado PASSOU não é aprovação de gate ou autorização de código. |
| `docs/engenharia/requisitos.md` | O título e a introdução descrevem os requisitos como planejados/não implementados; RNF02 e RNF03 registram responsividade, alvo de toque e contraste. | O estado de implementação está desatualizado frente ao código, à configuração e aos registros CHG. |
| `docs/engenharia/casos-de-uso.md` | UC01–UC08 e UC10 descrevem fluxos; controles dependentes de decisão visual/pedagógica aguardam registro dos responsáveis. | A especificação continua útil como contrato, mas não marca claramente quais fluxos já existem no app e quais ainda são propostas. |
| `docs/engenharia/criterios-de-aceite.md` | CA01–CA22 estão marcados como planejados/não executados. Inclui alvos ≥48 dp, contrastes, responsividade, arquitetura e privacidade. | O estado de execução não acompanha os registros mais recentes. Não se deve converter resultados históricos em validação atual sem repetir os comandos. |
| `docs/engenharia/plano-testes.md` | T01–T15 aparecem como não executados, com a justificativa de que o app ainda não foi implementado. | A justificativa conflita com o app presente e com os registros recentes; os testes planejados e a evidência já registrada precisam ser separados. |
| `docs/engenharia/matriz-bncc.md` | Declara vínculos curriculares planejados e nenhuma implementação/avaliação de aprendizagem verificada. | A ressalva sobre aprendizagem/BNCC permanece válida; o status de implementação técnica deveria ser separado do status de validação pedagógica. |
| `docs/design-system/` | É a referência oficial; os pares de cor e critérios de acessibilidade estão documentados. A paleta Ateliê está explicitamente pendente de aprovação. | A paleta de execução em `src/view/theme.ts` não coincide integralmente com os tokens oficiais. A divergência precisa de decisão; não se deve substituir tokens automaticamente. |
| `docs/design-proposta/` | Há dez wireframes estáticos e proposta de navegação, responsividade e acessibilidade, todos identificados como pendentes de aprovação. | O conteúdo é uma proposta, não a interface aprovada nem evidência de funcionamento Android. |
| `docs/harness/04-checklist-entrega.md` | Ainda apresenta, entre outros dados, 177 testes e cobertura abaixo de 80%, além de Playwright 5/13. | Está desatualizado em relação ao registro posterior do CHG-044 C1, que relata 384 testes, 88 suítes e branches em 80,31%. O número posterior também é evidência histórica, não execução desta auditoria. |
| `docs/harness/07-registro-de-mudancas.md` | CHG-044 registra Etapa A, C1, capturas e validações; mantém G1 não executado. | É a fonte mais recente do estado técnico registrado, mas não contém aprovação formal de G1 nem um procedimento de exceção para manutenção. |

### Estado técnico observado

- O branch estava em `feat/integracao-fatiamatica-v2`, HEAD `d60bcac`, com a ZIP C1 já não rastreada. A ZIP foi preservada.
- O código contém rotas e telas para Mapa, Arcade, Aventura, Perfil, jogos e atividades; não é correto descrever o app como ainda não implementado.
- O registro de CHG-044 C1 informa Playwright em seis viewports para `/pizza` e `/monster`, 12 capturas e 384 testes/88 suítes; informa também G1 **NÃO EXECUTADO**.
- Foram inspecionadas capturas existentes de Pizza e Monstrinho em viewports móveis e amplo. A inspeção confirma visualmente que essas telas ainda têm comanda marrom, superfícies internas e áreas vazias, conforme descrito no pedido. A captura ampla de Pizza também mostra grande distância entre a pizza e os controles.
- Na tela de Monstrinho, o código atual já apresenta o personagem, pizzas e as ações “Limpar prato” e “Alimentar Monstrinho”; o pedido de reações adicionais deve ser classificado como mudança de comportamento caso ainda não exista no fluxo.
- O componente `FractionDisplay` já desenha numerador, barra e denominador verticalmente. Isso não prova que todas as telas/feedbacks usem a representação, nem que as frações estejam corretas em cada contexto.
- Há um achado concreto de contraste a revisar: o badge de Queijos usa `hudButton` (`#432E24`) com texto `onSurface` (`#261911`). A razão teórica calculada para esse par é **1,35:1**, inferior ao critério de texto normal do Design System. O screenshot confirma baixa legibilidade visual do saldo. A medição do par de tokens não substitui verificar outros estados renderizados.
- A paleta oficial documenta `color.action` como `#8C3900`; o tema de execução usa `#E04F16` como `action`. A equipe deve decidir se é uma adaptação aprovada ou divergência a corrigir.
- O onboarding atual pergunta e aceita o nome do Chef (`src/view/index.tsx`), enquanto CA22 diz que o MVP não solicita nome ou identificador pessoal. Essa inconsistência de requisito/privacidade precisa de decisão humana; esta proposta não escolhe uma solução.

## 3. Wireframes G1 e diferenças para o app atual

Os dez wireframes existentes estão em `docs/design-proposta/prototipos.html`. A proposta de navegação e os estados estão em `docs/design-proposta/navegacao.md`. Na data da auditoria, ainda eram propostas de interface.

| Wireframe | Diferença observável ou ponto a confirmar no app atual |
|---|---|
| 1 — Início | O app tem onboarding com boas-vindas, tutorial e entrada de nome; o wireframe mostra início com saudação, retomada/configurações e não representa essa sequência. Decidir se o onboarding e a coleta do nome permanecem no MVP. |
| 2 — Mundos | O app apresenta “Estações da Pizzaria” e cartões de jogos, com estrelas e recomendações; o wireframe propõe quatro mundos agrupados por habilidade BNCC. Nomes, agrupamento e efeitos sobre progresso precisam de decisão. |
| 3 — Atividades | O wireframe prevê seleção dentro de um mundo. No app, há o Mapa de jogos e uma trilha Aventura; a correspondência entre essas navegações e a seleção proposta não está formalizada. |
| 4 — Aula | O wireframe apresenta aula/conceito antes do exercício. O app tem rota de lição e conteúdo de Aventura; a sequência, persistência de etapa e retorno precisam ser conferidos por habilidade. |
| 5 — Exercício | O wireframe é um exercício genérico de pizza. O app possui composições específicas para Pizza, Duelo, Equivalência, Decimal, Quantidade, Operações e outros jogos; um único wireframe não valida essas hierarquias e interações específicas. |
| 6 — Feedback | O wireframe apresenta explicação e tentativa novamente. O app possui componentes de feedback, mas a revisão precisa conferir texto, foco, anúncio e preservação da resposta em cada jogo. |
| 7 — Resultado | O wireframe mostra resultado e próximos passos. O app possui estados de vitória, estrelas e recompensas; confirmar se a recompensa e a progressão exibidas são as aprovadas e se o retorno não duplica registros. |
| 8 — Progresso | O wireframe apresenta progresso por habilidade. A tela atual “Perfil” agrega Chef, nível, estrelas, acertos/XP, personalização e conquistas. É uma diferença de escopo e hierarquia, não apenas de cor. |
| 9 — Caderno de erros | O wireframe propõe destino raiz próprio. Existe rota de revisão, mas o app atual a associa à navegação existente; decidir destino, rótulo e retorno. |
| 10 — Configurações | O wireframe mostra preferências de leitura; as configurações atuais ficam dentro do Perfil e incluem som, nome e reset. Tema, escala e painel de acessibilidade do protótipo não são funções implementadas no app. |

### Inconsistências de navegação a decidir

1. A proposta G1 usa **Início, Mundos, Progresso e Caderno de erros**.
2. O Design System registra **Início, Sobre e Progresso**.
3. O app usa **Mapa, Arcade, Aventura e Perfil**.

Nenhuma dessas três composições deve ser escolhida automaticamente por este documento. A equipe deve aprovar a navegação raiz, sua semântica, a localização de configurações e revisão, e a regra de voltar do Android.

### Evidência visual disponível e limites

- A ZIP `FatiaMatica-CHG044-C1-Evidencias.zip` contém 12 capturas registradas para Pizza/Monstrinho em seis viewports. Foram inspecionadas algumas capturas; não foi feita inspeção de todas as imagens nem captura nova.
- O registro da Etapa A menciona 18 capturas em seis resoluções, mas esta auditoria não localizou nem abriu essa ZIP.
- Não há nesta auditoria evidência renderizada de todos os dez wireframes contra todas as telas do app. As diferenças de telas fora de Pizza/Monstrinho são comparação documental/source-level e devem ser confirmadas em sessão humana.
- Capturas web em pixels não provam dimensões físicas em dp, Safe Area Android, teclado, TalkBack ou comportamento em aparelho.

## 4. Matriz de aprovação do G1

| Requisito | Situação | Evidência disponível | O que falta |
|---|---|---|---|
| Wireframes Android aprovados | **PENDENTE** | Dez wireframes estáticos e texto de navegação existem. | Revisão humana dos dez quadros e registro de aceite/revisões por tela. |
| Decisões de interação registradas | **PARCIAL** | `navegacao.md` propõe fluxos, voltar, seleção, interrupção, acessibilidade e estados. | Aprovação/rejeição de navegação, nomes dos mundos, rascunhos/retomada, confirmação, feedback e affordances. |
| Decisões de arquitetura registradas | **PARCIAL** | O projeto implementa MVVM e possui regras de arquitetura. | Confirmar que os fluxos aprovados cabem na arquitetura existente; registrar qualquer impacto de navegação/estado sem alterar escopo por inferência. |
| Revisão humana da equipe | **PARCIAL** | CHG-043 registra confirmação do responsável sobre testes físicos satisfatórios no Expo Go. | Revisão formal dos wireframes e decisões pela equipe; o próprio CHG-043 mantém essa pendência. |
| Responsividade visual | **PARCIAL** | Registros Playwright/capturas para rotas selecionadas em seis viewports; Perfil tem clipping conhecido até 412 dp. | Validar os quadros e telas do escopo em Android, escala de fonte, insets e teclado. |
| Acessibilidade em execução | **PENDENTE** | Requisitos e especificação documentados no Design System e nos wireframes. | TalkBack, foco, rótulos, estados, alvos e contraste não textual em aparelho Android. |
| Contraste renderizado | **PARCIAL / ACHADO** | Pares teóricos do Design System; screenshot do saldo sugere baixa legibilidade; par atual de token calculado em 1,35:1. | Rever cores em contexto real e medir os pares e estados efetivamente renderizados. |
| Validação pedagógica por estudantes | **NÃO EXECUTADA** | Nenhuma evidência desta auditoria. | Não é substituível por testes automatizados; qualquer avaliação exige planejamento e consentimento apropriados. |

Os testes automatizados, builds, exports e percentuais de cobertura são evidência técnica útil, mas **não substituem** aprovação humana do G1 nem avaliação visual/acessível em Android.

## 5. Checklist para a revisão humana

### Decisões de produto, UX e arquitetura

- [ ] Decidir a navegação raiz entre proposta, Design System e app atual.
- [ ] Aprovar/rejeitar os quatro nomes e agrupamentos de mundos e mapear cada destino aos RF/UC existentes.
- [ ] Revisar onboarding, necessidade de nome e consistência com CA22/privacidade local.
- [ ] Aprovar hierarquia das telas de progresso, Perfil, personalização e conquistas.
- [ ] Confirmar voltar Android, retorno ao exercício, preservação de seleção e prevenção de envio/gravação duplicados.
- [ ] Definir se rascunhos são persistidos, quando retomam e como falhas de persistência são apresentadas.
- [ ] Aprovar seleção/conferência em cada tipo de jogo; identificar interações que são apenas apresentação e as que mudam comportamento.
- [ ] Aprovar como a fração é narrada e representada em instrução, pergunta, resposta, feedback e progresso.
- [ ] Decidir se o app usa os tokens oficiais atuais ou se há uma proposta formal de alteração; não misturar paletas sem aprovação.
- [ ] Registrar decisão por wireframe, telas afetadas, pessoa responsável, data e evidência.

### Checklist de acessibilidade

- [ ] Alvos interativos com pelo menos 48 × 48 dp, sem sobreposição.
- [ ] Contraste medido em texto, controles, estados, foco, gráficos e partes da pizza; não apenas tokens isolados.
- [ ] Acerto/erro/seleção/desabilitado comunicados além da cor.
- [ ] Botões com rótulo que descreve ação; controles com papel/estado selecionado/desabilitado.
- [ ] Fração acessível com numerador, denominador e relação visual; não duplicar leitura decorativa.
- [ ] Foco segue a ordem visual e volta a posição coerente após feedback e navegação.
- [ ] Mensagem de erro/técnica anunciada sem apagar a tentativa nem mover foco indevidamente.
- [ ] Texto ampliado quebra linha e aumenta área; sem corte, truncamento ou redução arbitrária.
- [ ] Redução de movimento respeitada; informação não depende de som ou animação.
- [ ] Sem armadilhas de foco; controles desabilitados não ativam.
- [ ] TalkBack verificado em Android real e resultado registrado por tela/estado.

### Checklist de responsividade

- [ ] Verificar largura útil **320, 393 e 430 dp** conforme os wireframes G1.
- [ ] Incluir os viewports históricos **320×568, 360×640, 390×844, 412×915, 768×1024 e 1440×900** como evidência complementar; registrar se cada um foi em browser, emulador ou dispositivo e não chamar pixels de dp.
- [ ] Conferir retrato, paisagem conforme política aprovada, Safe Area, barras/gestos e teclado.
- [ ] Conferir escala de fonte do sistema (incluindo 150% e 200%) em telas e estados relevantes.
- [ ] Confirmar ausência de clipping, sobreposição, rolagem horizontal e controles encobertos.
- [ ] Confirmar que os elementos centrais do jogo permanecem visíveis e que os alvos não mudam de posição/tamanho durante feedback.
- [ ] Registrar dimensões em dp obtidas no dispositivo/emulador, screenshots, rota, estado, commit e resultado.

## 6. Roteiro de validação física Android

1. Registrar modelo do dispositivo/emulador, versão Android, versão Expo Go/build de teste, commit, idioma, escala de fonte e preferências de movimento.
2. Iniciar em estado limpo e em estado com progresso local; verificar que a coleta/uso de dados corresponde à decisão aprovada.
3. Percorrer os quatro destinos raiz aprovados, abrir cada fluxo interno, usar voltar do cabeçalho/sistema e confirmar restauração de foco e estado.
4. Executar os fluxos de cada wireframe: início, mapa, atividades, aula, exercício, feedback, resultado, progresso, revisão e configurações.
5. Em cada jogo aprovado, fazer uma tentativa correta e incorreta; verificar representação matemática, feedback, retry, próxima etapa e ausência de gravação/recompensa duplicada.
6. Repetir em largura compacta e ampla, orientação aprovada, fonte ampliada, teclado aberto quando houver campo, insets e navegação por gestos/botões.
7. Conferir alvos físicos com instrumento/medição de layout; registrar dp, não estimar pelo screenshot.
8. Desativar rede e repetir fluxos locais pertinentes; confirmar mensagens de erro de persistência e preservação de estado.
9. Capturar screenshots por rota e estado com nome que identifique resolução/ambiente; não reutilizar uma imagem para afirmar outro estado.
10. Registrar PASSOU/FALHOU/NÃO EXECUTADO por critério. Teste físico não autoriza marcar G1 sem decisão humana.

## 7. Roteiro de testes com TalkBack

1. Ativar TalkBack e iniciar no primeiro destino aprovado; confirmar título, destino, papel de aba e estado selecionado.
2. Percorrer a tela em ordem: título/instrução → representação e resumo matemático → controles → ação principal → feedback/próximo passo.
3. Conferir cada alvo de toque, incluindo voltar, configurações, reiniciar, escolhas, fatias equivalentes, conferir, próxima fase e cancelar.
4. Na pizza, verificar que a descrição informa partes totais/selecionadas e que alternativas textuais são identificáveis sem duplicar cada detalhe gráfico.
5. Fazer resposta correta/incorreta; verificar anúncio de status, explicação, preservação do foco e releitura do feedback.
6. Tentar ativar controles indisponíveis e conferir anúncio de estado, bloqueio real e orientação acessível.
7. Navegar de volta e retomar; confirmar foco coerente e ausência de envio/gravação duplicados.
8. Usar escala de texto ampliada e redução de movimento; confirmar compreensão sem depender de cor, som ou animação.
9. Registrar versão do TalkBack/Android, passos, anúncios observados, rota/estado, resultado e evidência. Não alegar validação com estudantes.

## 8. Proposta de manutenção corretiva controlada

> **Proposta não vigente.** A autorização abaixo só existiria após aprovação humana formal. Até lá, `appImplementationAllowed=false` permanece sem alteração e não há autorização para editar o app.

### Escopo proposto para avaliação

Permitir, enquanto G1 continua pendente, somente correções em funcionalidades já existentes e rastreadas a RF/RNF/UC aprovados:

- Bugs reproduzíveis que violam comportamento existente ou critério de aceite aprovado.
- Contraste, foco, rótulos, alvos, leitura por tecnologia assistiva e responsividade que falhem critérios existentes.
- Ajustes visuais de tokens, ilustração, alinhamento, superfície ou fração que preservem valor matemático, dados, regras e ações.
- Refatorações internas sem mudança observável de comportamento, desde que preservem arquitetura e contratos.
- Correção de representação matemática comprovadamente divergente do valor/regra já aprovada; não criar conteúdo pedagógico novo.
- Testes de regressão que falhem antes da correção e comprovem o defeito corrigido.

### Exclusões explícitas

- Novos jogos, rotas ou objetivos.
- Novas funcionalidades, campos, estados persistidos ou serviços.
- Alterações de regra de negócio, dificuldade, mecânica, recompensa, economia ou progressão.
- Alterações em conteúdo/BNCC, política matemática ou tolerância de acerto sem aprovação pedagógica.
- Mudança de interação como “menos cliques”, confirmação, sequência, temporizador ou seleção quando alterar o que o estudante faz ou como a resposta é avaliada.
- FatiaMática World V3, APK, publicação, push ou merge.

### Critérios de classificação e aceite propostos

1. Antes de editar, registrar o defeito com reprodução, comportamento esperado existente e camada afetada.
2. Mapear RF/RNF → UC → CA → T; usar `N/A` com justificativa se a manutenção não altera comportamento rastreável.
3. Classificar: corretiva, visual, refatoração sem mudança, alteração de comportamento ou funcionalidade nova. Categorias 4 e 5 ficam fora da exceção proposta e exigem decisão separada.
4. Obter aprovação humana do escopo antes da edição. “Parece visual” não é critério suficiente quando altera seleção, ordem, tempo, feedback, conteúdo ou persistência.
5. Preservar MVVM, Design System, economia, estado local e affordances existentes; sem alterações a `AGENTS.md`, flags ou checker para contornar uma falha.
6. Exigir teste de regressão significativo para bug comportamental e evidência antes/depois para correção visual/responsiva.
7. Executar verificações aplicáveis com resultados reais; manter branches ≥80% e demais gates sem reduzir limiares/exclusões.
8. Atualizar CHG e checklist; registrar limite das evidências e manter `G1 NÃO APROVADO` até revisão humana própria.
9. Se a correção exigir regra ou interação nova, parar e solicitar decisão de produto/UX/arquitetura antes de continuar.

### Justificativa, riscos e mitigação

Uma exceção restrita evitaria que um defeito reproduzível de acessibilidade, leitura ou interação existente permaneça sem correção apenas porque a aprovação completa de wireframes ainda não ocorreu. O risco é rotular uma mudança de comportamento como “visual”, criar deriva em relação ao Design System ou confundir uma correção local com aprovação global da interface. Mitigações propostas: lista de exclusões, classificação prévia, aprovação humana por escopo, regressão, evidência, rastreabilidade e proibição explícita de marcar G1 aprovado.

## 9. Classificação das pendências CHG-044

As classificações descrevem a intenção planejada; a condição real de cada implementação deve ser confirmada antes de editar. “Pode ser submetido” não significa autorização vigente.

### Etapa A — Mapa, Aventura e Perfil

| Item | Classe proposta | Submissão à equipe / decisão necessária |
|---|---|---|
| Transparência de herói/cartões, redução de molduras, cabeçalho claro e menor densidade | Ajuste visual/refatoração | Submeter como manutenção visual, validando a composição contra tokens oficiais e wireframes. Não implica autorização automática. |
| Preservar FlatList, navegação, economia e progressão | Preservação de comportamento | Critério de regressão. |
| Três elementos interativos do Perfil cortados em larguras ≤412 dp | Correção responsiva | Submeter como manutenção corretiva; requer screenshots antes/depois e teste em fonte ampliada/Safe Area. |

### Etapa B — Cinco jogos

| Jogo | Correções visuais/corretivas para submeter | Decisões adicionais de interação |
|---|---|---|
| Monte a Pizza | Comanda clara, menos superfícies, pizza maior/central, controles próximos e espaço responsivo: visual. | Denominador automático e alteração de quais controles aparecem mudam comportamento do desafio; aprovar o critério por tipo de questão. Manter seleção, reinício e entrega existentes. |
| Monstrinho Comilão | Remover superfícies desnecessárias, ampliar personagem/pizzas, expor quantidade selecionada e reposicionar reinício: visual. | Reações novas ao alimentar mudam feedback/comportamento; aprovar antes. Preservar múltiplas pizzas e frações impróprias já existentes. |
| Duelo de Pizzas | Pizzas de dimensão igual, bandejas menores, layout adaptável, fração próxima e destaque visual da seleção: visual se a regra de seleção não mudar. | Preservar Empate; decidir se confirmação é necessária. Remover confirmação ou mudar número de ações é decisão de interação, não presumir como cosmético. |
| Fornada Equivalente | Remover caixas e integrar pizzas, frações e operadores: visual. | Representação matematicamente proporcional é corretiva somente se um caso atual estiver comprovadamente incorreto; não mudar a regra de equivalência. |
| Fábrica de Decimais | Remover moldura da incógnita, ampliar visual e integrar fração/decimal/representação concreta: visual. | Preservar o medidor se seu papel estiver aprovado; mudança de cálculo, precisão, arredondamento ou resposta exige decisão pedagógica. |

### Etapa C — Jogos de interação

| Item | Classe proposta | Decisão/limite |
|---|---|---|
| Memória das Fatias: toque que seleciona carta errada ou mais de uma | Bug corretivo se reproduzido; teste de regressão | Investigar eventos/IDs/temporizadores e provar causa antes da correção. A etapa continua bloqueada pelo plano do usuário até revisão visual da B. |
| Memória: tabuleiro, tamanho estável, posições, estado das cartas e verso | Ajuste visual/responsivo | A especificação já lista contagens/grades; confirmar se isso preserva a dificuldade aprovada e cabe em altura disponível. |
| Chef de Memória: ilustrações e grade 2×2 | Visual se a sequência atual e o input permanecerem iguais | Substituir a mecânica por sequência tipo Genius, novos sons ou regra de bloqueio é mudança de interação se não existir hoje; requer decisão separada. |
| Chefão da Fornalha: personagem 2D original | Visual | Barra/corações podem ser apresentação dos estados já existentes. Novas reações, animações ou mecânicas exigem avaliação de comportamento, redução de movimento e acessibilidade. |
| Pizzaria Maluca/Festa dos Pedidos: objetos, ingredientes, menos molduras e centralização | Visual se todas as ações atuais forem preservadas | Reduzir cliques, adicionar objetos acionáveis ou alterar seleção/entrega requer decisão de interação e teste de regressão. |

### Etapa D — Demais telas

| Item | Classe proposta | Submissão/limite |
|---|---|---|
| Mapa, Arcade, Aventura, Perfil e personalização | Ajuste visual ou corretivo conforme defeito reproduzido | Há sobreposição com a Etapa A; consolidar para evitar duas implementações/evidências para a mesma tela. |
| Configurações, onboarding, feedback, vitória e derrota | Correção visual/acessível se estados e fluxo não mudarem | Adicionar controles, persistência, tela nova ou comportamento novo não entra na exceção proposta. |
| Saldo de Queijos | Correção de contraste prioritária | O par atual calculado é 1,35:1; medir todos os estados/renderização e submeter a correção. |
| Últimos jogos esticados/grade de cards | Correção responsiva/visual | Validar todas as contagens de colunas e estados no tamanho compacto/amplo. |
| Ilustrações distintas de Chef de Memória e Memória das Fatias | Visual | Não criar asset/identidade até aprovação de direção artística e escopo; preservar imagens já aprovadas. |

## 10. Plano de regularização do Harness

Este plano não será aplicado nesta rodada.

1. **Decisão humana sobre a permissão:** escolher entre (a) interpretar `appImplementationAllowed=false` como bloqueio de toda edição do app até G1, ou (b) aprovar formalmente uma exceção limitada de manutenção enquanto G1 continua pendente. Não inferir a opção por histórico de commits.
2. **Reconciliar estados técnicos:** depois da decisão, alinhar `AGENTS.md`, `harness.config.json`, documentação dos gates e `scripts/check_harness.py` para que declarem e verifiquem a mesma política. Não reduzir verificações ou mudar a flag antes da decisão.
3. **Corrigir status documental:** atualizar títulos/estado de requisitos, casos de uso, critérios, plano de testes e matriz para separar “implementado no código”, “testado tecnicamente” e “validado pedagogicamente”. Não marcar aprendizagem/BNCC como comprovada pela existência do código.
4. **Revisar rastreabilidade:** decidir se RF01 está implementado, parcial ou pendente; registrar evidências antes de atualizar a lista `implementedRFs`.
5. **Reconciliar Design System:** decidir a relação entre tokens oficiais, `theme.ts` e paleta Ateliê; atualizar documentos oficiais apenas após aprovação formal da equipe.
6. **Atualizar checklist:** substituir estatísticas antigas somente com execução atual e preservar histórico em CHG. Registrar Android/TalkBack como NÃO EXECUTADO até realização.
7. **Aprovar o G1:** só depois de wireframes, decisões e revisão humana documentados, atualizar os estados/flags para refletir a decisão real. A autoria da atualização não substitui a aprovação.

## 11. Modelo para registrar decisões humanas

```text
ID da decisão/CHG:
Data e horário:
Participantes e papel na revisão:
Escopo revisado:
Wireframes revisados (W1–W10):
Decisão por wireframe: APROVADO / REVISAR / REJEITADO
Decisões de navegação e arquitetura:
Decisão sobre paleta/tokens:
Decisão sobre onboarding/nome e privacidade:
Decisão sobre retorno, tentativa, persistência e recuperação:
Checklist de acessibilidade: itens PASSOU / FALHOU / NÃO EXECUTADO
Checklist de responsividade: dispositivo, dp, escala, estado e resultado
TalkBack: dispositivo/versão, passos e resultado
Escopo de manutenção corretiva aprovado? SIM / NÃO
Limites e exclusões da manutenção aprovada:
Evidências: caminho/ID, data, ambiente e escopo
Pendências que mantêm G1 aberto:
Responsável humano pela decisão:
Forma/local do registro de aprovação:
Arquivos e registros a atualizar após a decisão:
```

O documento atual não prescreve ata assinada ou formulário específico. A equipe deve escolher um registro humano verificável e vinculá-lo ao CHG; aprovação não pode ser inferida de screenshots, testes automatizados ou texto criado por agente.

## 12. Plano de continuidade do CHG-044

1. Apresentar este documento e os dez wireframes para revisão humana.
2. Resolver a decisão de navegação, paleta, onboarding/privacidade e escopo da exceção de manutenção.
3. Registrar clipping do Perfil e contraste do saldo como candidatos a correção; manter fora do código até autorização.
4. Se a equipe aprovar manutenção restrita, executar a Etapa B primeiro com alterações separadas por classificação; qualquer mudança de interação fica em decisão/escopo separado.
5. Revisar visualmente a Etapa B em sessão humana antes de iniciar C; não avançar automaticamente.
6. Em C, tratar bug de toque da Memória como defeito reproduzível com regressão; separar atualização visual de qualquer mudança de mecânica.
7. Em D, consolidar itens duplicados da Etapa A, executar uma tela/fluxo por vez e não adicionar telas/controles fora do escopo aprovado.
8. Ao fim de cada mudança autorizada, atualizar CHG e checklist com comandos reais, evidências e pendências. Manter G1 pendente até aprovação formal independente.

## 13. Resultado desta rodada

- Auditoria documental e source-level: **CONCLUÍDA**, com divergências e limites descritos acima.
- Aprovação humana do G1: **NÃO EXECUTADA**.
- Aprovação da exceção de manutenção: **NÃO EXECUTADA**.
- Código, Harness vigente, flags e verificadores: **NÃO ALTERADOS**.
- Testes automatizados, Android físico, TalkBack e avaliação com estudantes: **NÃO EXECUTADOS nesta rodada**.
- Revisão visual renderizada: **PARCIAL** — capturas históricas de Pizza/Monstrinho inspecionadas; demais diferenças são documentais/source-level e precisam de revisão humana.

## 14. Minuta de autorização de manutenção controlada — CHG-044

> **RASCUNHO — NÃO VIGENTE.** A autorização só produzirá efeito após confirmação explícita da autoridade identificada abaixo e sincronização posterior dos documentos e verificadores aplicáveis. Esta minuta não altera `appImplementationAllowed`, `gateApproved` ou `activeGate`.

### Autoridade e natureza da decisão

- **Autoridade proponente:** Nilson Rodrigo, identificado nesta solicitação como principal responsável pela implementação e manutenção técnica da FatiaMática V2.
- **Base da identificação:** declaração explícita do solicitante nesta conversa; não há afirmação de aprovação coletiva, ata de equipe ou decisão do professor.
- **Confirmação da autoridade:** **RECUSADA** em resposta explícita anterior; esta minuta não está vigente.
- **Natureza:** autorização técnica limitada para manutenção corretiva de funcionalidades já existentes no escopo CHG-044. Não é aprovação de wireframes, de mudança de produto, de G1 ou de qualquer gate posterior.
- **Vigência proposta:** somente após confirmação explícita desta minuta e atualização coerente da documentação/política do Harness; não retroativa.

### Escopo proposto

Após vigência, autorizar somente no FatiaMática V2 e em fluxos já existentes:

1. Corrigir bugs reproduzíveis, inclusive eventos duplicados que violem a interação existente.
2. Corrigir contraste e acessibilidade segundo critérios documentados.
3. Corrigir responsividade, clipping, sobreposição e posicionamento.
4. Reduzir caixas, bordas, fundos e molduras sem função visual ou semântica.
5. Padronizar ilustrações existentes e representação vertical das frações, preservando valor, significado, resposta e regras.
6. Refatorar Views/componentes sem alterar regras de negócio, estado persistido, progressão, economia ou ações disponíveis.
7. Criar e manter testes de regressão que demonstrem o defeito e a correção.

Cada alteração precisa estar ligada a um defeito ou critério existente, ser classificada antes da edição, preservar MVVM/Design System, incluir evidência apropriada e ser registrada em CHG com comandos e resultados reais.

### Limites explícitos

Ficam fora da autorização:

- Novos jogos, rotas ou funcionalidades.
- Alterações de regra de negócio, conteúdo pedagógico, cálculo, avaliação, mecânica ou quantidade de ações.
- Alterações de economia, recompensas ou progressão.
- Novos serviços, persistência ou coleta de dados.
- FatiaMática World V3.
- Push, merge, geração de APK ou publicação.

Se uma correção exigir mudança de comportamento além de restaurar um comportamento existente e documentado, o trabalho deve parar para decisão específica; não pode ser tratado como manutenção visual.

### Limites de etapa do CHG-044

- **Etapas A e B:** podem ser submetidas para execução dentro do escopo desta minuta somente depois de sua confirmação e da sincronização das regras autorizadoras.
- **Etapa C:** embora correção de eventos duplicados esteja na categoria de manutenção proposta, permanece sujeita à instrução anterior de não iniciar C antes da aprovação visual humana da Etapa B. Esta autorização, isoladamente, não declara essa aprovação.
- **Etapa D:** permanece bloqueada até autorização/scope review próprio após a revisão das etapas anteriores.

### G1 e evidências

- `activeGate` continua G1 e `gateApproved` continua `false`.
- A autorização de manutenção, se confirmada, **não** aprova G1 e não substitui revisão humana dos wireframes.
- Para cada correção, registrar reprodução, comportamento existente esperado, RF/RNF/UC/CA/T aplicável, arquivos/camadas, teste, evidência antes/depois, riscos e estado das validações.
- Testes automatizados e screenshots não equivalem a aprovação visual humana ou teste físico Android.
- A manutenção só pode operar dentro dos limites acima; qualquer ambiguidade de escopo suspende a alteração até decisão humana.

### Manifestação para confirmar

```text
Eu, Nilson Rodrigo, na qualidade de principal responsável pela implementação
e manutenção técnica da FatiaMática V2, confirmo que autorizo o escopo e os
limites desta minuta para manutenção corretiva controlada no CHG-044.

Compreendo que esta confirmação não aprova G1, não altera sua situação pendente,
não representa aprovação coletiva e não autoriza iniciar as Etapas C ou D antes
dos respectivos pré-requisitos humanos descritos acima.

Data da confirmação:
Confirmação explícita recebida: RECUSADA — não autoriza manutenção nem alteração das permissões do Harness.
```

## 15. Fase 1 — comparação com o material original do professor

> A recomendação desta seção foi redigida antes da decisão registrada na seção 16 e está supersedida quanto à manutenção dos gates administrativos.

**Fonte analisada:** PDF anexado `Montando um Harness MVVM Sofisticado (6) (1).pdf`, 56 páginas. A comparação abaixo distingue o modelo acadêmico apresentado no material das políticas adicionais adotadas pelo projeto. O PDF não foi usado como autorização para alterar código, gates ou flags.

### Comparação dos cinco pilares

| Pilar do PDF | Evidência no material | Correspondência no repositório | Parecer |
|---|---|---|---|
| Instruções | `AGENTS.md` curto, imperativo e verificável; organização em oito seções (p. 5–13). `CLAUDE.md` importa `AGENTS.md`. | `AGENTS.md` contém as oito seções e `CLAUDE.md` aponta para ele. `.github/copilot-instructions.md` também encaminha para `AGENTS.md` e para os gates do projeto. | **Alinhado no propósito.** Os detalhes e restrições específicas da FatiaMática são adaptação local, não texto imposto pelo PDF. |
| Conhecimento sob demanda | Documentação de arquitetura, convenções, Expo e Views/Design System, lida conforme a tarefa (p. 14–30). | `docs/harness/` tem esses guias; `docs/design-system/` é o kit oficial e a configuração aponta para ele. | **Alinhado e ampliado.** A organização local inclui documentos adicionais de qualidade, auditoria e governança. |
| Receitas | Quatro receitas demonstrativas: nova tela, nova funcionalidade, sincronizar tema e revisar arquitetura (p. 31–34). | `.claude/skills/` contém essas receitas, além de uma receita para atividade BNCC e uma de sincronização de design. | **Alinhado e ampliado.** A receita BNCC é uma necessidade específica do projeto. |
| Verificação | Checker de arquitetura, erros acionáveis, teste de projeto válido e sabotado, além de revisão do grupo (p. 35–39, 53–55). | `scripts/check-arquitetura.mjs`, `scripts/check_harness.py`, `npm run check` e verificações de hook compõem a verificação. `npm run check` também roda o checker de ScrollView e TypeScript. | **Alinhamento parcial/mais amplo.** Há verificações além do exemplo acadêmico, mas elas não substituem revisão visual, pedagógica ou humana. O `check_harness.py` não valida `appImplementationAllowed` na fase `implementation-partial`; seu PASSOU não autoriza implementação. |
| Ganchos | Hook após edição e hook de encerramento; no encerramento, checker mais TypeScript (p. 40–42). | `.claude/settings.json` chama `check-arquitetura.mjs --hook` após edição e `--stop` ao encerrar; o modo `--stop` roda checker e `npx tsc --noEmit`. | **Alinhado no mecanismo descrito.** Os hooks observados pertencem ao Claude Code; para outros agentes, o projeto orienta executar `npm run check`. |

### Gates e flags: origem e interpretação

O PDF apresenta cinco pilares do Harness, o fluxo didático para montar/testar o projeto e a necessidade de revisão do grupo. **Não especifica** os gates G0–G5, `activeGate`, `gateApproved`, `appImplementationAllowed`, a fase `implementation-partial`, nem uma exceção para manutenção corretiva durante G1. Esses itens são política local do projeto, não requisitos acadêmicos que possam ser removidos ou reinterpretados com base apenas nesse material.

O material também não instrui a desativar revisão humana: a p. 39 diz que o grupo revisa e a p. 55 inclui execução real do app e verificação da sabotagem entre os sinais de que o Harness funcionou. Logo, a ausência de uma nomenclatura formal de gates no PDF **não prova** que a equipe deva retirar seus controles; tampouco transforma aprovação automatizada em aprovação de interface.

Na configuração observada, `activeGate` é `G1`, `gateApproved` é `false` e `appImplementationAllowed` é `false`. O guia de gates declara G1 pendente e bloqueando novas implementações funcionais. O checker documental atual não testa essa flag no caminho `implementation-partial`. Há, portanto, uma diferença entre **política declarada/configuração** e **o que o verificador efetivamente impõe**; a lacuna precisa ser decidida e regularizada pela autoridade humana, não contornada pela IA.

### Proposta para deliberação — sem vigência

1. **Não remover G1 nem a revisão humana da interface** com fundamento no PDF. Wireframes, interação, acessibilidade e decisão de equipe continuam pendentes conforme os documentos locais.
2. **Decidir explicitamente o significado de `appImplementationAllowed=false`:** se bloqueia qualquer edição do app até G1 ou se admite manutenção limitada. A opção de manutenção continua recusada; esta proposta não a reativa.
3. **Separar conformidade técnica de autorização de trabalho:** `npm run check` e os hooks demonstram verificações técnicas, não aprovação humana, gate liberado ou validade pedagógica.
4. **Se a equipe decidir simplificar gates administrativos**, identificar nominalmente quais controles são redundantes, qual autoridade pode removê-los, quais evidências humanas permanecem obrigatórias e como alinhar `AGENTS.md`, `harness.config.json`, documentação e checker. Não alterar flags ou verificadores antes dessa decisão formal.
5. **Preservar os cinco pilares acadêmicos** (instruções, conhecimento, receitas, verificação e hooks), corrigindo qualquer divergência factual com evidência, sem enfraquecer regras arquiteturais ou testes.

### Resultado da Fase 1

- PDF original analisado integralmente conforme o conteúdo anexado: **56 páginas**.
- Comparação entre cinco pilares e artefatos atuais: **CONCLUÍDA**.
- Conclusão: o PDF não exige os gates administrativos atuais, mas também não autoriza sua remoção; a decisão é interna e exige deliberação humana.
- Minuta de manutenção controlada: **RECUSADA anteriormente; não vigente**.
- G1: **PENDENTE**; nenhuma aprovação inferida.
- Código, `harness.config.json`, gates vigentes, verificadores e permissões: **NÃO ALTERADOS**.

## 16. Decisão confirmada — remoção de gates administrativos

**Data:** 01/12/2026. **Autoridade:** responsável técnico que se identificou anteriormente como principal responsável pela implementação e manutenção da FatiaMática V2. A decisão é individual e explícita; não há alegação de aprovação coletiva.

Foi autorizada e aplicada a remoção de G0–G5, dos estados `activeGate`/`gateApproved`, da flag `appImplementationAllowed` e da lógica de fase administrativa. Permanecem as regras de arquitetura e camada, o Design System oficial, verificações automatizadas, testes e revisão humana das alterações pelo grupo. Revisão humana e evidências são práticas de qualidade do Harness, não gates de autorização para iniciar implementação.

Essa decisão não altera os RFs, o escopo BNCC ou a economia, e não autoriza por si só novas funcionalidades, jogos, a V3, APK, publicação, push ou merge. A autorização de manutenção da seção 14 continua **RECUSADA**; G1 deixa de ser um gate ativo e não pode ser descrito como pendente no estado atual. Aprovação pedagógica e validação com estudantes continuam não executadas.

**Sincronização aplicada:** configuração, instruções do agente, documentação do estado do projeto, referência de navegação, guia de publicação, skill BNCC, checklist, registro de mudanças e checker documental. Referências em CHGs anteriores permanecem como histórico do estado na data em que foram registradas.
