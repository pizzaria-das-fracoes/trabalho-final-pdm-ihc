# Checklist obrigatório por tarefa

- [x] Escopo e mudanças desta atualização registrados em CHG-045; verificações técnicas e revisão de código preservadas.
- [x] Fonte de verdade lida (`AGENTS.md`, `docs/harness/01..04`, `docs/design-system/`, `docs/engenharia/matriz-bncc.md`, PDF de referência)
- [x] Requisitos e critérios de aceitação identificados (`RF01–RF12` / `UC01–UC09` / `CA01–CA10` preservados)
- [x] Camadas MVVM respeitadas (`app/` fino ↔ `view/` 1:1, `viewmodel/` `[state, actions]`, `usecase/` `implements`, `model/` puro, `infra/` `implements`, `di/container.ts`)
- [x] Todos os botões e rotas têm comportamento definido (16 rotas thin + ações `handle*` na ViewModel, HTTP 200 em web)
- [ ] Responsividade Android/safe areas consideradas (código com `SafeAreaView`/`useWindowDimensions` preservado; validação em aparelho Android físico **NÃO EXECUTADA**)
- [ ] Acessibilidade e feedback pedagógico considerados (`accessibilityLabel`/`accessibilityRole` e feedback preservados; TalkBack em aparelho físico **NÃO EXECUTADO**)
- [x] Testes de matemática, componentes e fluxo previstos/executados (`tsc --noEmit`, `check-arquitetura.mjs`, `--hook`, `--stop`, HTTP/Metro **PASSOU**; runner Jest de todas as 32 suítes **PASSOU**; 177 testes aprovados)
- [x] Comandos executados com resultados registrados em `docs/harness/07-registro-de-mudancas.md` (`CHG-018`, `CHG-019`, `CHG-020`, `CHG-021`, `CHG-022`, `CHG-023`, `CHG-024`, `CHG-025`, `CHG-026`)
- [x] Documentação e registros de governança atualizados (`AGENTS.md`, `CLAUDE.md`, `harness.config.json`, `docs/harness/01..04`, `.claude/skills/`, `07-registro-de-mudancas.md`)
- [x] Artefatos gerados pelo Jest ignorados pelo Git (`coverage/` em `.gitignore`, registrado como `CHG-009`)
- [x] Suíte Jest executada: 32 suítes e 177 testes (**PASSOU**, `CHG-018/019/020/024`)
- [ ] Cobertura mínima de 80% **NÃO ATENDIDA** no estado atual: Statements 61.81%, Branches 51.95%, Functions 62.31%, Lines 64.14% (**FALHOU**, `CHG-024`). Queda causada por módulos novos sem testes (`adventure/*`, `visuals/*`, `useAdventure/Memory/Monster/Lesson/Kitchen/ChefGames ViewModel`) de `b47aea9`; não pelas expectativas de teste.
- [x] FlatList em vez de ScrollView (`CHG-025`): `screen.tsx` sem `ScrollView`; coleções em `FlatList` (home/progress/shop/memory/quantity/adventure); conteúdo fixo em `View`; verificação automática `scripts/check-scrollview.mjs` no `npm run check` (**PASSOU**)
- [x] Regressões funcionais corrigidas (`CHG-026`): edição de nome no Perfil, botão "Limpar fatias", som mantido em Perfil/Aventura com props mortas removidas, Duelo Relâmpago com Modo Treino sem relógio; 181 testes aprovados (**PASSOU**)
- [x] Auditoria de estabilidade/desempenho (`CHG-028`): guardas de montagem em VMs assíncronas; timers/áudio/FlatList/persistência verificados; **PASSOU**
- [x] Validação técnica final (`CHG-029`): `expo install --check`, `expo-doctor` 20/20, export Android/Web OK, `npm ls` íntegro, sem TTS/segredos; **PASSOU**
- [x] Vozes gravadas e expo-speech removidos; sons sintetizados e hápticos mantidos (**PASSOU**, `CHG-012`)
- [x] 11 telas testadas (activities, arcade, compare, decimal, equivalent, number-line, operations, quantity, review, sandbox, pizza) — **concluído (11/11) via `CHG-017`**
- [x] **DEFEITO 1 (áudio não toca no Android): CORRIGIDO** — `expo-audio` nativo + fallback Web Audio API; `setAudioModeAsync`; testes de regressão; assets WAV em `assets/audio/`
- [x] **DEFEITO 2 (seleção de fatias por toque): CORRIGIDO** — `pizza.tsx` usa coordenadas nativas `locationX/Y`, `offsetX/Y`, `changedTouches`; 4/4 testes passam
- [ ] 10 fluxos E2E Maestro executados em dispositivo/emulador (**NÃO EXECUTADO**: Maestro indisponível sem dispositivo Android; fluxos documentados em `.maestro/` para execução posterior)
- [x] Testes Playwright executados em Chromium (**5/13 fluxos aprovados**; documentados em `e2e/fatiamatica.e2e.spec.ts`)
- [x] Evidência de tela real anexada, se houver implementação (inspeção HTTP 200 e bundle Metro 200 em Web executados; captura em aparelho Android físico **NÃO EXECUTADA**)

**Relatório (`CHG-023`, `CHG-024`, `CHG-025`):** DEFEITO 1 e DEFEITO 2 corrigidos e bundling Android/Web validado. `CHG-022`: API pública `createAudioPlayer` aplicada. `CHG-023`: continuidade do áudio corrigida via `playNativePlayer` + `seekTo(0)`. `CHG-024`: expectativas de teste atualizadas para a nova UI e fluxo de integração `pizzaRoundTripFlow` restaurado. `CHG-025`: ScrollView substituído por FlatList em coleções e View/Flexbox em conteúdo fixo, com verificação automatizada. 177 testes aprovados em 32 suítes; `npm run check` (Arquitetura + ScrollView + `tsc --noEmit`) aprovado. Cobertura global **abaixo de 80%** (S: 61.81%, B: 51.95%, F: 62.31%, L: 64.14%) por módulos novos não cobertos de `b47aea9`. Edição de nome e "Zerar fatias" removidos da UI (não transferidos); ações de ViewModel cobertas por testes de hook. Validação física Android: não comprovada por este registro histórico; deve ser anotada quando executada.

## Verificações da atualização de governança (CHG-045)

- `python3 scripts/check_harness.py` — **PASSOU** (verificação documental/estrutural; não valida UI, IHC, matemática, BNCC, TalkBack ou Android).
- `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript com `tsc --noEmit`).
- `npm test -- --coverage --no-cache` — **PASSOU** (88 suítes, 384 testes; statements 91,77%, branches 80,27%, functions 92,82%, lines 93,71%).
- `python3 -m json.tool harness.config.json` — **PASSOU**.
- Validação Python inline de links locais Markdown — **PASSOU** (0 links quebrados).
- Testes negativos temporários: `python3 scripts/check_harness.py`, `node scripts/check-arquitetura.mjs` e `node scripts/check-scrollview.mjs` rejeitaram a fixture inválida como esperado; fixture removida após os testes.
- `git diff --check` — **PASSOU**.
- Validação visual, Android físico e TalkBack — **NÃO EXECUTADOS**; esta atualização não alterou o aplicativo.

## Verificações da continuidade visual do CHG-044 (Perfil e Monte a Pizza)

- `npm run check` — **PASSOU** (arquitetura, verificação de `ScrollView` e TypeScript).
- `python3 scripts/check_harness.py` — **PASSOU** (verificação documental/estrutural; não valida a interface em execução).
- `npm test -- --coverage --no-cache --silent` — **PASSOU** (88 suítes, 387 testes; statements 91,80%, branches 80,40%, functions 92,86%, lines 93,73%).
- `git diff --check` — **PASSOU**.
- Captura Playwright web do Perfil em 390×844, configurações fechadas e abertas — **PASSOU**. A inspeção visual confirma o botão claro e também mostra métricas do perfil comprimidas/cortadas; a correção de responsividade permanece pendente.
- Expo Doctor, validação Android físico e TalkBack — **NÃO EXECUTADOS**.

## Verificações da atualização de fatias roláveis no CHG-044

- `npm run check` — **PASSOU** (arquitetura, verificação de `ScrollView` e TypeScript).
- `npx jest __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/hooks/activityViewModels.test.ts __tests__/integration/pizzaRoundTripFlow.test.tsx __tests__/unit/gameAndGenerator.test.ts --runInBand --no-cache` — **PASSOU** (4 suítes, 17 testes).
- `npm test -- --coverage --no-cache --silent` — primeira execução **FALHOU** por timeout de 5 s em `ticketsAndCoupons.test.tsx` durante execução concorrente; repetição sem processos concorrentes **PASSOU** (88 suítes, 387 testes; statements 91,84%, branches 80,28%, functions 92,96%, lines 93,72%).
- `python3 scripts/check_harness.py` e `git diff --check` — **PASSARAM**.
- Capturas web em 320×568 e 390×844 — **PASSARAM**; confirmam a dica de rolagem, a lista de seleção e a ausência dos controles de corte.
- Android físico e TalkBack — **NÃO EXECUTADOS**.

## Checklist de validação funcional (CHG-039)

- [ ] Rotas e parâmetros de todas as telas (Mapa, Arcade, Aventura, Perfil, lição, jogos).
- [ ] Botões sem ação, navegação de volta/sair e configurações.
- [ ] Personalização integrada no Perfil (aquisição, equipamento, nomes completos).
- [ ] Onboarding (primeiro acesso, nome, tutorial, pular, persistência).
- [ ] Bancada, conquistas, loja e troféus.
- [ ] Minigames: início, vitória, derrota, reinício, temporizadores, limpeza.
- [ ] Persistência/recuperação do progresso e ausência de recompensas duplicadas.
- [ ] Ausência de exceções/nulos; promessas tratadas; sem setState pós-desmontagem.
- [ ] Validação em dispositivo físico e logcat de falhas nativas; registrar resultados com ambiente e escopo.

## Verificações da correção do carregamento da Aventura (CHG-046)

- `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript).
- `npx jest __tests__/components-mocked/adventureViewMocked.test.tsx --runInBand --no-cache` — primeira execução **FALHOU** por consulta de acessibilidade; após tornar o indicador acessível, repetição **PASSOU** (1 suíte, 1 teste; carregamento, progresso pronto e erro).
- `npm test -- --coverage --no-cache --silent` — **PASSOU** (89 suítes, 388 testes; statements 91,84%, branches 80,28%, functions 92,96%, lines 93,72%).
- `python3 scripts/check_harness.py` — **PASSOU** (verificação documental e estrutural; não valida a UI em execução).
- `git diff --check` — **PASSOU**.
- Captura visual, Android físico e TalkBack — **NÃO EXECUTADOS**.

## Verificações da grafia do cabeçalho (CHG-047)

- `npx jest __tests__/components/screenAndStage.test.tsx --runInBand --no-cache` — **PASSOU** (1 suíte, 5 testes; avisos `act(...)` existentes durante alterações de `Dimensions`).
- `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript).
- `python3 scripts/check_harness.py` — **PASSOU** (documentação e estrutura).
- `git diff --check` — **PASSOU**.
- Suíte completa, captura visual, Android físico e TalkBack — **NÃO EXECUTADOS**.

## Verificações da entrega lúdica e resposta da Memória (CHG-048)

- `npx jest src/infra/services/expoScreenOrientationService.test.ts __tests__/hooks/useMemoryViewModel.test.ts --runInBand` — **PASSOU** (2 suítes, 24 testes).
- `npx jest __tests__/components/pizzaDeliveryScene.test.tsx --runInBand` — **PASSOU** (1 suíte, 2 testes).
- `npm test -- --coverage --no-cache --silent` — **PASSOU** (92 suítes, 401 testes; statements 91,70%, branches 80,02%, functions 93,01%, lines 93,50%).
- `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript).
- `python3 scripts/check_harness.py` — **PASSOU** (documentação e estrutura; não valida interface, IHC, matemática, BNCC, TalkBack ou Android).
- `npx expo-doctor` — **PASSOU** (20/20 verificações).
- `git diff --check` — **PASSOU**.
- Inspeção web da Memória em 320×568 — **PASSOU** para enquadramento: as 16 cartas difíceis ficaram visíveis em grade 4×4. Cena da entrega inspecionada em Web; o navegador registrou aviso de fallback de animação nativa para JS.
- Resoluções 360×640, 390×844, 412×915, 768×1024 e 1440×900, validação Android físico, rotação nativa e TalkBack — **NÃO EXECUTADOS**.

## Verificações de compatibilidade da pizza na Web (CHG-049)

- `npx jest __tests__/components/KitchenScreen.test.tsx __tests__/components/pizzaAndCutControl.test.tsx --runInBand` — **PASSOU** (2 suítes, 6 testes).
- `npm test -- --coverage --no-cache --silent` — **PASSOU** (93 suítes, 403 testes; statements 91,68%, branches 80,04%, functions 93,02%, lines 93,47%).
- `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript).
- `python3 scripts/check_harness.py` — **PASSOU** (documentação e estrutura).
- `git diff --check` — **PASSOU**.
- Navegador Web em `/kitchen` — **PASSOU**: toque superior direito alterou a fatia 1 de “Vazia” para “Tomate”; não houve erro ou aviso de SVG/VirtualizedList nesta navegação.
- Dispositivo Android físico e TalkBack — **NÃO EXECUTADOS**.

## Verificações de remoção da entrega em Monte a Pizza (CHG-050)

- `npx jest __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx __tests__/hooks/activityViewModels.test.ts --runInBand` — **PASSOU** (3 suítes, 13 testes).
- `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript).
- `npm test -- --coverage --no-cache --silent` — **PASSOU** (90 suítes, 393 testes; statements 91,84%, branches 80,05%, functions 92,96%, lines 93,66%).
- `python3 scripts/check_harness.py` — **PASSOU** (documentação e estrutura).
- `npx expo-doctor` — **PASSOU** (20/20 verificações).
- `git diff --check` — **PASSOU**.
- Navegador Web em Monte a Pizza — **PASSOU**: após acertar 3/5, mostrou “Pedido Perfeito!” e “Próximo pedido” mantendo “Pedido 1/4”; só avançou mediante ação explícita. Cena de entrega e mudança para paisagem ausentes.
- Dispositivo Android físico e TalkBack — **NÃO EXECUTADOS**.

## Verificações do atributo acessível no Mapa Web (CHG-051)

- `npx jest __tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx --runInBand` — **PASSOU** (1 suíte, 2 testes).
- `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript).
- `python3 scripts/check_harness.py` — **PASSOU** (documentação e estrutura).
- `git diff --check` — **PASSOU**.
- Navegador Web em `/home` com estrelas conquistadas — **PASSOU**: o erro sobre atributo `accessible` não apareceu; permaneceu um aviso distinto de fallback `useNativeDriver`.
- Dispositivo Android físico e TalkBack — **NÃO EXECUTADOS**.

## Verificações da atualização de mídias do README (CHG-052)

- `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript; o app não foi alterado).
- `python3 scripts/check_harness.py` — **PASSOU** (documentação e estrutura).
- `git diff --check` — **PASSOU**.
- Playwright no Expo Web em viewport 390 × 844 — **PASSOU**: resposta correta em `/pizza` exibiu “Pedido Perfeito!”; tabuleiro ativo foi capturado em `/memory`; nenhum erro de console durante essas interações.
- Validação Python inline — **PASSOU**: links locais do README existem, capturas têm 390 × 844 e o GIF contém 9 quadros.
- Android físico, TalkBack e avaliação com estudantes — **NÃO EXECUTADOS**; esta tarefa atualizou apenas documentação e mídias.

## Verificações da preparação da publicação Android (CHG-053)

Data: 01/12/2026.

- [x] Escopo e arquivos alterados registrados em CHG-053.
- [x] Identificador Android e versão 1.0.0 preservados.
- [x] Projeto EAS e credenciais Android configurados.
- [x] Versionamento remoto e incremento automático configurados.
- [x] Perfil de produção configurado para gerar AAB.
- [x] `npx expo install --check` — **PASSOU**.
- [x] `npx expo-doctor` — **PASSOU** (20/20).
- [x] `npm run check` — **PASSOU** (arquitetura, ausência de ScrollView e TypeScript).
- [x] `npx jest --runInBand --coverage` — **PASSOU** (90 suítes, 393 testes, 51,042 segundos).
- [x] Cobertura mínima de 80% — **PASSOU**: statements 91,84%, branches 80,02%, functions 92,96%, lines 93,66%.
- [x] `npm audit fix` — executado; vulnerabilidade crítica eliminada.
- [ ] `npm audit` e `npm audit --omit=dev` — **FALHOU** quanto à ausência de vulnerabilidades: permanecem 20 moderadas.
- [x] `npx expo config --type introspect` — **PASSOU** para configuração das quatro permissões bloqueadas.
- [x] `file` e Python/Pillow — **PASSOU** para dimensões, formato e transparência dos ícones e banner.
- [x] Arquivos temporários vazios removidos.
- [x] `python3 scripts/check_harness.py` — **PASSOU**.
- [x] `git diff --check` — **PASSOU**.
- [ ] Revisão de código — **NÃO EXECUTADA**.
- [ ] Build AAB de produção — **NÃO EXECUTADO**.
- [ ] Inspeção do manifesto e permissões do AAB — **NÃO EXECUTADA**.
- [ ] Validação visual do ícone instalado — **NÃO EXECUTADA**.
- [ ] Android físico da versão candidata, TalkBack e fluxos E2E — **NÃO EXECUTADOS**.
- [ ] Política de privacidade, segurança de dados e público-alvo — pendentes de preparação e revisão.
- [ ] Testes internos e fechados pela Play Store — **NÃO EXECUTADOS**.
- [ ] Publicação oficial — **NÃO EXECUTADA**.

**Estado atual da cobertura:** a meta global de 80% foi atingida nas quatro métricas. Os resultados inferiores registrados nos CHGs anteriores são históricos e não representam a cobertura atual.

**Dívidas técnicas:** vulnerabilidades moderadas transitivas, avisos de act() nos testes e aviso de script de instalação de @parcel/watcher. Não forçar atualizações incompatíveis nem ocultar avisos.

## Verificações da Política de Privacidade (CHG-054)

- [x] Política HTML em português, sem JavaScript obrigatório, recursos externos, analytics ou rastreadores; fonte compartilhada com a tela offline.
- [x] Acesso nas Configurações do Perfil; rota/View/ViewModel conforme MVVM; sem nova aba inferior.
- [x] Política organiza as 14 seções exigidas; identifica contato confirmado e data; não declara conformidade jurídica.
- [x] Backup automático Android desativado na configuração; introspecção confirma `allowBackup: false`, pacote e versão preservados.
- [x] Falha ao remover dados locais agora é reportada como erro, sem confirmar reset como sucesso.
- [x] `npm run check` — **PASSOU** (arquitetura, ausência de ScrollView e TypeScript).
- [x] `npm test -- --coverage --no-cache` — **PASSOU** (93 suítes, 400 testes; statements 91,87%, branches 80,02%, functions 93,02%, lines 93,68%).
- [x] `npx jest __tests__/infra/asyncStorageProgressDataSource.test.ts __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/components-mocked/privacyPolicyViewMocked.test.tsx __tests__/hooks/usePrivacyPolicyViewModel.test.ts __tests__/unit/privacyPolicyContent.test.ts --runInBand --no-cache` — **PASSOU** (5 suítes, 19 testes).
- [x] `node scripts/generate-privacy-policy.mjs --check` — **PASSOU** (HTML sincronizado à fonte compartilhada).
- [x] `npx expo config --type introspect --json` — **PASSOU** (allowBackup false; pacote `br.edu.ifpi.fatiamatica`; versão `1.0.0`).
- [x] `npx expo install --check` — **PASSOU**; `npx expo-doctor` — **PASSOU** (20/20).
- [x] `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**.
- [x] Expo Web em 320 × 568: link de Configurações abriu a política, contato foi alcançável e botão de retorno voltou ao Perfil — **PASSOU**. Aviso `useNativeDriver` existente observado; fallback para JS.
- [x] Conferência manual relatada pelo responsável: abriu a FatiaMática pelo Expo Go no celular e confirmou que a Política de Privacidade aparece corretamente. Escopo confirmado: exibição da tela no Expo Go. Modelo do aparelho, sistema, resolução e captura não informados; não equivale à validação do AAB, teste completo de acessibilidade ou TalkBack.
- [ ] GitHub Pages — **NÃO EXECUTADO**: configuração remota não alterada; URL esperada consultada por `curl` retornou HTTP 404. Ativar após integração e confirmar URL antes de declarar a política pública.
- [ ] Build AAB, inspeção do manifesto/backup, captura de tráfego, revisão jurídica, declarações Google Play, teste completo de acessibilidade, TalkBack e validação com estudantes — **NÃO EXECUTADOS**.

O nome de exibição é opcional e local; a auditoria de código não identificou envio do perfil por API. Isso não substitui a revisão das dependências e do AAB final para as declarações Segurança de Dados e Families da Play Console.

## CHG-055 — Portal oficial do GitHub Pages

- [x] Criada a página inicial responsiva em `docs/index.html` e CSS local em `docs/portal.css`, usando identidade e mídia existentes, sem biblioteca externa, script ou tracker.
- [x] Criados índices navegáveis para o projeto, Engenharia, Harness, Design System, componentes e qualidade; rotas de documentação verificadas contra os arquivos de origem.
- [x] Conteúdo sobre Mapa, Arcade, Aventura, Perfil, objetivos, público-alvo e contexto acadêmico revisado; capturas identificadas como Expo Web; GIF disponível por ação, sem reprodução automática.
- [x] Requisitos e rastreabilidade distinguem implementação inicial de aceite/validação. Referências T16–T31 foram preservadas no histórico e não são tratadas como testes ativos sem definição no plano.
- [x] Design System harmonizado em 1.2.2 segundo o changelog; propostas não aprovadas preservadas.
- [x] Nomes individuais omitidos do portal até confirmação da composição oficial da equipe.
- [x] URL pública da Política de Privacidade preservada. `curl` — HTTP 200; o responsável relatou confirmação manual de acesso sem login. O HTTP 404 anterior permanece em CHG-054. O HTML da política não foi alterado.
- [x] `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript).
- [x] `python3 scripts/check_harness.py` — **PASSOU**.
- [x] `node scripts/generate-privacy-policy.mjs --check` — **PASSOU**.
- [x] `git diff --check` — **PASSOU** após remover espaço final sinalizado na primeira execução.
- [x] HTML, CSS, links, âncoras, imagens e arquivos de índice — **PASSOU** na verificação local; todos os seis elementos de imagem carregaram no navegador. Nenhum script ou tracker foi encontrado no portal.
- [x] Preview local em 320 × 568, 390 × 844, 768 × 1024 e 1440 × 900 — **PASSOU** sem overflow horizontal. Navegação por teclado, foco visível, `prefers-reduced-motion` e pares de contraste medidos — **PASSOU** (mínimo 6,48:1 nos pares avaliados; não equivale a auditoria WCAG completa).
- [ ] Publicação dos novos caminhos no domínio GitHub Pages — **NÃO EXECUTADO**: sem push, os arquivos desta branch não estão publicados; não houve alteração da configuração remota.
- [ ] AAB de produção, validação Android, TalkBack, avaliação pedagógica, revisão jurídica e confirmação da equipe — **NÃO EXECUTADOS**.

## CHG-057 — Portal GitHub Pages para teste fechado

- [x] `docs/index.html` e `docs/portal.css` atualizados com foco mobile-first, destaque para o jogo, mascote Fatinho, 6 capturas oficiais (carrossel horizontal com `scroll-snap` no mobile), botão principal "Quero testar o jogo" e seção "Seja um testador" com as 3 etapas na ordem correta.
- [x] Regras de gratuidade, uso da mesma conta Google nas 3 etapas, permanência mínima de 14 dias, contato `fatiamaticaoficial@gmail.com` e aviso explícito de que a vinculação do grupo está em processo de revisão documentados sem afirmar liberação confirmada.
- [x] `docs/README.md` atualizado para apontar para `#seja-testador`; política de privacidade, `src/`, arquitetura MVVM e documentação acadêmica preservadas sem alteração; zero `<script>`, rastreadores ou anúncios.
- [x] `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript).
- [x] `python3 scripts/check_harness.py` — **PASSOU**.
- [x] `node scripts/generate-privacy-policy.mjs --check` — **PASSOU**.
- [x] `git diff --check` — **PASSOU**.
- [x] Inspeção em Chromium headless via Playwright (`320×568`, `390×844`, `768×1024`, `1440×900`) — **PASSOU**: zero overflow horizontal, 9/9 imagens carregadas, zero erros de console/requisição, landmarks/`alt`/ordem de títulos/foco por teclado/`prefers-reduced-motion` verificados, alvos >= 44 px (botões >= 48 px) e contraste medido >= 7,78:1 nos elementos amostrados.
- [ ] Verificação remota dos links externos (Google Groups, Google Play Testing, Google Play Details e publicação remota no GitHub Pages) — **NÃO EXECUTADO** (sem acesso de rede externa no sandbox e sem push nesta etapa; links conferidos no DOM e documentados com status de revisão em aberto).
- [ ] Validação em aparelho Android físico, TalkBack e avaliação pedagógica — **NÃO EXECUTADOS**.

## CHG-058 — Tela independente de Configurações

- [x] Engrenagem abre a nova rota. Perfil e Configurações têm conteúdo separado.
- [x] Política de Privacidade usa o mesmo componente e a mesma variante das outras opções principais e oferece retorno para Configurações.
- [x] `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript).
- [x] `python scripts/check_harness.py` — **FALHOU** no Windows com codificação `cp1252`; `$env:PYTHONUTF8='1'; python scripts/check_harness.py` — **PASSOU**.
- [x] `git diff --check` — **PASSOU**.
- [x] `npm test -- --runInBand` — **PASSOU** (93 suítes, 407 testes).
- [ ] Validação visual em aparelho Android — **NÃO EXECUTADA**.

## CHG-059 — Cabeçalho do Perfil e retorno das Configurações

- [x] A ação acessível “Personalizar avatar” no cabeçalho do Perfil navega para `/shop`; o layout de métricas existente foi preservado.
- [x] Configurações exibe o título e a ação “Voltar ao Perfil” no cabeçalho, sem duplicação no conteúdo.
- [x] `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript).
- [x] `npm test -- --runInBand __tests__/components-mocked/shopAndProgressViewMocked.test.tsx` — **PASSOU** (1 suíte, 7 testes).
- [x] `npm test -- --runInBand` — **PASSOU** (93 suítes, 407 testes).
- [x] `$env:PYTHONUTF8='1'; python scripts/check_harness.py` — **PASSOU**.
- [x] `git diff --check` — **PASSOU**.
- [ ] Validação visual em aparelho Android e TalkBack — **NÃO EXECUTADAS**.

## CHG-060 — Mascote e classificação no topo do Perfil

- [x] Mascote à esquerda, nome e título ao lado, classificação e barra de XP abaixo.
- [x] `npm run check` — **FALHOU** por bloqueio de `npm.ps1`; `npm.cmd run check` — **PASSOU**.
- [x] `npm.cmd test -- --runInBand` — **PASSOU** (93 suítes, 407 testes).
- [x] `git diff --check` — **PASSOU**.
- [ ] Validação em dispositivo físico — **NÃO EXECUTADO**.

## CHG-061 — Classificação colorida no Perfil

- A classificação usa o fundo da tela e um divisor. Acertos têm selo verde com marca de confirmação, estrelas têm selo dourado, e a barra de XP usa uma fatia e uma bandeira para marcar os níveis. Foram reutilizados tokens do tema e SVGs inline.
- **PASSOU** — `npm.cmd run check`.
- **PASSOU** — `npm.cmd test -- --runInBand __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/integration/chefProfileAndResetFlow.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (11 testes).
- **PASSOU** — `git diff --check`.
- **NÃO EXECUTADO** — conferência visual em dispositivo físico.

## CHG-062 — Cabeçalho de partida, saldo de queijos e confirmação de saída

- **PASSOU** — `npm.cmd run check` (arquitetura, ScrollView e TypeScript).
- **PASSOU** — `npm.cmd test -- --runInBand __tests__/components/exitConfirmation.test.tsx` (3 testes). Simulação do retorno do Android, foco, prevenção de confirmação duplicada e respostas dos diálogos da partida e da raiz.
- **PASSOU** — `$env:EXPO_OFFLINE='1'` e `npm.cmd run dev` e verificações em Chromium headless via Playwright. As sete partidas renderizaram título, seta e progresso em 320 × 650. “Continuar” manteve a rodada e “Sair” voltou ao Mapa em cada partida. O saldo de teste (12345 queijos) coube em 320 e 360 px no Mapa e em Memória das Fatias, com contraste de 7,69:1 e 9,72:1, respectivamente. As verificações incluíram o rótulo acessível e a ausência de fundo e borda próprios no indicador.
- **PASSOU** — `$env:PYTHONUTF8='1'` e `python scripts/check_harness.py` e `git diff --check`.
- **NÃO EXECUTADO** — gesto físico e TalkBack. `adb devices -l` e `emulator.exe -list-avds` executados e sem aparelho conectado ou AVD listado.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 410 testes).

## CHG-063 — Cabeçalho de partida do Monstrinho Faminto

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `$env:EXPO_OFFLINE='1'` e `npm.cmd run dev`, com verificação em Chromium headless via Playwright no viewport de 320 × 650. Título e saldo de 12345 queijos couberam no cabeçalho. “Continuar” preservou o progresso e “Sair” voltou ao Mapa.
- **NÃO EXECUTADO** — conferência do gesto físico do Android e TalkBack nesta etapa.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 410 testes).

## CHG-064 — Confirmação de saída no Chefão da Fornalha e no Chef de Memória

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `$env:PYTHONUTF8='1'` e `python scripts/check_harness.py`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/exitConfirmation.test.tsx` (5 testes). Inclui as duas opções de saída e o retorno do Android simulado nos dois jogos.
- **NÃO EXECUTADO** — gesto físico do Android e TalkBack nesta etapa.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 412 testes).

## CHG-065 — Seleção visual de fatias em Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/buttonsAndTabs.test.tsx __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (3 suítes, 10 testes).
- **PASSOU** — `$env:EXPO_OFFLINE='1'` e `npm.cmd run dev`, com verificação em Chromium headless via Playwright a 320 × 650 px. Título, barra de progresso, ordem dos desenhos, estado de seleção e largura da página conferidos.
- **NÃO EXECUTADO** — validação em dispositivo físico e TalkBack.

## CHG-066 — Tábua de madeira em Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/buttonsAndTabs.test.tsx __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (3 suítes, 10 testes).
- **PASSOU** — `$env:EXPO_OFFLINE='1'` e `npm.cmd run dev`, com Chromium headless via Playwright em 320 × 650 px. Imagem carregada, tábua e cabo dentro da largura, todas as opções acionáveis, seleção sincronizada por toque na pizza e nas miniaturas, botão de entrega localizado.
- **NÃO EXECUTADO** — validação em dispositivo físico e TalkBack.

## CHG-067 — Remoção do resumo de seleção em Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (6 testes).
- **NÃO EXECUTADO** — conferência em dispositivo físico.

## CHG-068 — Faixa da cozinha e comanda ilustrada em Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (2 suítes, 6 testes).
- **PASSOU** — `$env:EXPO_OFFLINE='1'` e `npm.cmd run dev`, com Chromium headless via Playwright a 320 × 650 px. A faixa carregou na proporção 3:1, a entrega coube na tela e o avanço atualizou número, fração e barra de progresso.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-069 — Título em moldura e alturas de Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx __tests__/components/screenAndStage.test.tsx` (3 suítes, 11 testes).
- **PASSOU** — `$env:EXPO_OFFLINE='1'` e `npm.cmd run dev`, com Chromium headless via Playwright em 320 × 568 e 412 × 800 px. Confirmados título centralizado com moldura, ausência do retrato, separação entre tábua, fatias e botão após seleção, acesso à última fatia e avanço do pedido.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-070 — Comparação de Monte a Pizza com a referência visual

- **FALHOU** — `npm run check` no PowerShell devido à política de execução de `npm.ps1`.
- **PASSOU** — `npm.cmd run check` (arquitetura, ScrollView e TypeScript).
- **NÃO EXECUTADO** — comparação com nova captura renderizada e validação em dispositivo físico.

## CHG-071 — Faixa da cozinha no topo de Monte a Pizza

- **PASSOU** — `npm.cmd run check` (arquitetura, ScrollView e TypeScript) e `git diff --check`.
- **FALHOU** — primeira execução do teste de integração ainda esperava o contador removido.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx __tests__/components/exitConfirmation.test.tsx` (3 suítes, 11 testes).
- **NÃO EXECUTADO** — conferência visual renderizada ou em dispositivo físico.

## CHG-072 — Faixa responsiva de Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx __tests__/components/screenAndStage.test.tsx` (3 suítes, 11 testes).
- **PASSOU** — `npm.cmd run dev` em modo offline e script Playwright com o Chromium local. A faixa começa em x=0, ocupa 320, 412 e 1280 px, conserva 3:1 e contém a seta e o título. A seta abriu a confirmação de saída.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-073 — Cabeçalho responsivo completo em Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (2 suítes, 6 testes).
- **PASSOU** — Playwright com Chromium local, em 320, 412 e 1280 px. Faixa de ponta a ponta, título e comanda centralizados e redimensionados, seta sobre a faixa e confirmação de saída funcional.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-074 — Painel sobreposto e entrega fixa em Monte a Pizza

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx __tests__/components/exitConfirmation.test.tsx` (3 suítes, 11 testes).
- **PASSOU** — Playwright com Chromium local em 320 × 568, 412 × 800 e 1280 × 800 px. Confirmados cantos arredondados e sobreposição do painel, centralização com duas ou três fatias e posição estável do botão com seleção e feedback, inclusive em pedidos com quatro ou mais fatias.
- **PASSOU** — Playwright em 320 × 480 px. O conteúdo rolou até o feedback sem alterar a posição do botão.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-075 — Fundo quadriculado no painel de Monte a Pizza

- **FALHOU** — a primeira tentativa no navegador encaminhou um atributo inválido ao SVG. Uma tentativa intermediária com valor textual falhou no TypeScript. Corrigido com `aria-hidden` booleano.
- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 10 testes).
- **PASSOU** — Playwright com Chromium local a 412 × 800 px. Confirmados aplicação da estampa na largura do painel, recorte arredondado e botão de entrega acionável.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-076 — Ação Limpar acima das fatias

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (2 suítes, 6 testes).
- **PASSOU** — Playwright com Chromium local em 320, 412 e 1280 px. Limpar fica acima das miniaturas com 2 px de separação e alvo de toque de pelo menos 48 × 48 px. A posição horizontal das miniaturas e a altura do botão de entrega permanecem estáveis. Limpar desmarca a seleção.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-077 — Centralização das miniaturas de fatias

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (2 suítes, 6 testes).
- **PASSOU** — Playwright com quatro fatias centralizadas em 520 e 1280 px. Em 320 px, a primeira e a última de oito fatias estavam acessíveis pela lista horizontal.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-078 — Miniaturas ampliadas nos botões de fatia

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/components/pizzaAndCutControl.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (3 suítes, 10 testes).
- **PASSOU** — Playwright com Chromium local em 412 × 800 px, para sessões de quatro e oito fatias. O contorno e a cobertura selecionada couberam no enquadramento SVG. Os botões mantiveram 62 × 58 px.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-079 — Quadriculado padronizado nos fundos de jogo

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 412 testes).
- **PASSOU** — Playwright com Chromium local a 412 × 800 px em 14 rotas. Foram verificados o fundo compartilhado, os painéis renderizados e as referências SVG distintas por painel. Na Cozinha, foi verificada a estampa do canvas ao redor da bancada.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-080 — Quadriculado no fundo geral do Mapa

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx __tests__/integration/chefProfileAndResetFlow.test.tsx` (3 suítes, 10 testes).
- **PASSOU** — Playwright com Chromium local em 412 × 800 e 1280 × 800 px. O padrão ocupa a área da tela, incluindo o fundo do cabeçalho. Os cartões não têm estampa própria e a estação Monte a Pizza mantém a navegação.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-084 — Cabeçalho ilustrado e medalhão no Duelo de Pizzas

- **PASSOU** — `npm.cmd run check` e `git diff --check`. Uma checagem intermediária detectou uma API de estilo indisponível, corrigida antes da execução final.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/CompareScreen.test.tsx __tests__/components/screenAndStage.test.tsx __tests__/components/exitConfirmation.test.tsx` (3 suítes, 25 testes).
- **PASSOU** — Playwright com Chromium local em 320 × 568, 412 × 800 e 1280 × 800 px. Confirmados imagem de ponta a ponta, título sem corte, medalhão no lugar de VS, progresso, confirmação de saída e ação de conferir. O título foi ajustado após a primeira verificação a 320 px.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-085 — Painel sobreposto à ilustração do Duelo de Pizzas

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/CompareScreen.test.tsx __tests__/components/screenAndStage.test.tsx __tests__/components/exitConfirmation.test.tsx` (3 suítes, 25 testes).
- **PASSOU** — Playwright com Chromium local em 320 × 568, 412 × 800 e 1280 × 800 px. Confirmados título livre, bancada parcialmente visível, sobreposição de 12 px, canto de 24 px e funcionamento de voltar e conferir. A primeira tentativa ocorreu com o servidor parado, que foi reiniciado.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-086 — Restauração do layout anterior do Duelo de Pizzas

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/CompareScreen.test.tsx __tests__/components/screenAndStage.test.tsx __tests__/components/exitConfirmation.test.tsx` (3 suítes, 25 testes).
- **PASSOU** — Playwright com Chromium local em 320, 412 e 1280 px. Confirmados 12 px de sobreposição, cantos de 24 px e funcionamento de voltar e conferir.

## CHG-087 — Alinhamento do painel do Duelo ao título

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/CompareScreen.test.tsx` (15 testes).
- **PASSOU** — Chromium com Playwright em 320, 412 e 1280 px. Confirmados alinhamento do topo do painel com a base da área do título e preservação das dimensões da imagem e da faixa visível.

## CHG-088 — Cabeçalho marrom sem moldura clara no Duelo

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/CompareScreen.test.tsx __tests__/components/screenAndStage.test.tsx __tests__/components/exitConfirmation.test.tsx` (3 suítes, 25 testes).
- **PASSOU** — Playwright com Chromium local em 320, 412 e 1280 px. Cabeçalho sem borda, com a mesma largura do painel e alinhado à base da área do título.

## CHG-089 — Junção reta entre cabeçalho e painel do Duelo

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/CompareScreen.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 20 testes).
- **PASSOU** — Playwright a 320 e 1280 px confirmou cantos superiores de 24 px no cabeçalho, cantos inferiores de 24 px no painel e junção reta sem espaço.

## CHG-090 — Fundo, espaçamento e botão Empate no Duelo

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/CompareScreen.test.tsx __tests__/components/screenAndStage.test.tsx __tests__/components/exitConfirmation.test.tsx` (3 suítes, 25 testes).
- **PASSOU** — Chromium com Playwright em 320, 412 e 1280 px. Confirmados fundo marrom, 8 px entre a área do título e a faixa marrom, símbolo à esquerda e seleção de Empate com Conferir duelo.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-091 — Faixa ilustrada da Fornada Equivalente

- **FALHOU** — primeira execução de `npm.cmd run check` encontrou `src/jj.md` fora das camadas permitidas.
- **PASSOU** — `npm.cmd run check` após mover `jj.md` para a raiz.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/EquivalentScreen.test.tsx __tests__/components/DecimalScreen.test.tsx __tests__/components/OperationsScreen.test.tsx __tests__/components/exitConfirmation.test.tsx __tests__/components/CompareScreen.test.tsx` (5 suítes, 52 testes).
- **NÃO EXECUTADO** — inspeção visual em navegador ou dispositivo físico.

## CHG-092 — Paleta e seleção de frações na Fornada Equivalente

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **FALHOU** — primeira execução das suítes listadas abaixo ainda esperava o texto da instrução anterior.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/EquivalentScreen.test.tsx __tests__/components/DecimalScreen.test.tsx __tests__/components/OperationsScreen.test.tsx __tests__/components/exitConfirmation.test.tsx __tests__/components/CompareScreen.test.tsx` (5 suítes, 52 testes).
- **PASSOU** — teste local com Playwright e Chrome em 320, 412 e 1280 px. Conferiu o posicionamento perto da base do forno, o título roxo sobre branco, as três opções na mesma linha e o avanço após selecionar e conferir a fração equivalente.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-093 — Fundo lilás e ação fixa na Fornada Equivalente

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/EquivalentScreen.test.tsx __tests__/components/DecimalScreen.test.tsx __tests__/components/OperationsScreen.test.tsx` (3 suítes, 32 testes).
- **PASSOU** — Playwright e Chrome em 320, 412 e 1280 px, com 500 px de altura. Confirmou o fundo `#9966CC` e a posição do botão antes e depois da rolagem do card.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-094 — Rodapé fixo integrado ao card

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/EquivalentScreen.test.tsx __tests__/components/DecimalScreen.test.tsx __tests__/components/OperationsScreen.test.tsx` (3 suítes, 32 testes).
- **PASSOU** — Playwright e Chrome em 320 × 500, 412 × 800 e 1280 × 1000 px. Confirmou a mesma largura, o encaixe entre o painel e o rodapé e a posição fixa do botão.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-095 — Arte e paleta quente da Fornada Equivalente

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/EquivalentScreen.test.tsx __tests__/components/DecimalScreen.test.tsx __tests__/components/OperationsScreen.test.tsx __tests__/components/CompareScreen.test.tsx` (4 suítes, 47 testes).
- **PASSOU** — `Get-FileHash` confirmou que a imagem usada na tela corresponde ao anexo.
- **FALHOU** — a tentativa com Playwright em `localhost:3000` não chegou à validação da tela. A consulta ao servidor atingiu o limite de tempo.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-096 — Cabeçalho marrom na Fornada Equivalente

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/EquivalentScreen.test.tsx __tests__/components/CompareScreen.test.tsx` (2 suítes, 25 testes).
- **NÃO EXECUTADO** — conferência visual em navegador ou dispositivo físico.

## CHG-097 — Integração dos cenários da V3 CHG-071

- **FALHOU** — as chamadas iniciais a `npm run check` e `npm test -- --silent` foram bloqueadas pela política de execução de `npm.ps1` no PowerShell.
- **PASSOU** — `npm.cmd run check` validou arquitetura, uso de rolagem e TypeScript.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 412 testes). Na primeira execução, o Jest avisou sobre arquivos duplicados na pasta importada. A segunda execução passou sem esses avisos após o ajuste da configuração.
- **PASSOU** — `git diff --check` e `Get-FileHash` da arte original e da cópia incorporada.
- **NÃO EXECUTADO** — conferência visual em navegador ou dispositivo físico.

## CHG-098 — Remoção da cópia duplicada da V3

- **PASSOU** — `Get-FileHash` confirmou a arte integrada antes da remoção. `Test-Path` confirmou a remoção da pasta duplicada e a presença da arte usada pelo app.
- **PASSOU** — `npm.cmd run check` após retirar as exclusões temporárias.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 412 testes) e `git diff --check`.
- **NÃO APLICÁVEL** — inspeção visual. A limpeza não alterou a interface.

## CHG-099 — Perfil ilustrado e galeria da V3 CHG-070

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 412 testes).
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/shopAndProgressViewMocked.test.tsx` (7 testes), incluindo os estados das conquistas e a continuidade das métricas e do acesso a Configurações.
- **PASSOU** — `Get-FileHash` confirmou os 28 PNGs incorporados.
- **NÃO EXECUTADO** — inspeção visual em navegador ou aparelho físico.

## CHG-100 — Ícones ilustrados na barra inferior

- **PASSOU** — `npm.cmd run check`, `git diff --check` e conferência dos quatro PNGs com `Get-FileHash`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/screenAndStage.test.tsx __tests__/components-mocked/shopAndProgressViewMocked.test.tsx` (2 suítes, 12 testes).
- **NÃO EXECUTADO** — conferência visual da barra renderizada em navegador ou aparelho físico.

## CHG-101 — Limpeza da cópia de referência CHG-070

- **PASSOU** — `Get-FileHash` confirmou as 33 imagens integradas antes da remoção. `Test-Path` confirmou a remoção da pasta duplicada.
- **PASSOU** — `npm.cmd run check` e `git diff --check` após a limpeza.

## CHG-102 — Chef Fatia padronizado e cabeçalho ilustrado do Mapa

- **PASSOU** — `npm.cmd run check` após corrigir a tipagem da variante ilustrada.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 412 testes). O teste do Mapa também verifica o saldo e a ausência do botão de marca.
- **PASSOU** — `Get-FileHash` confirmou que a imagem do Mapa coincide com o arquivo fornecido. `git diff --check` passou.
- **PASSOU** — `npm.cmd run web` e inspeção em Chromium via Playwright a 390 e 1280 px. Foram conferidos o fundo, o contador de queijos e o avatar. O executável padrão do Playwright estava ausente e a conferência usou o Chromium disponível.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-103 — Quatro rodelas no Chef Fatia

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/screenAndStage.test.tsx __tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx` (2 suítes, 7 testes), após incluir o recorte SVG no mock.
- **PASSOU** — `npm.cmd run web` e inspeção do avatar no Chromium via Playwright a 390 px. Foram conferidos os quatro círculos com o mesmo raio e os dois recortes visíveis.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-104 — Cena de boas-vindas no Mapa

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 7 testes).
- **PASSOU** — `npm.cmd run web` e conferência em Chromium via Playwright a 320, 390 e 1280 px. Verificados o mascote e a fala sobre a imagem, os dois cantos superiores e a sobreposição do painel, o saldo de queijos e a ausência da marca.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-105 — Foto até o topo e contorno no Mapa

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 7 testes).
- **PASSOU** — `npm.cmd run web` e conferência em Chromium via Playwright a 320, 390 e 1280 px. Verificados a imagem no topo, o saldo sobreposto, as dimensões do balão e os cantos contornados.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-106 — Posição do Chef Fatia no Mapa

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 7 testes).
- **PASSOU** — `npm.cmd run web` e conferência em Chromium via Playwright a 320, 390 e 1280 px. O centro da rodela inferior ficou a cerca de 1 px da divisão nas três larguras.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-108 — Foto e estado das medalhas do Perfil

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 12 testes), incluindo a retirada do filtro ao desbloquear uma conquista.
- **PASSOU** — `npm.cmd run web` e conferência em Chromium via Playwright a 320, 390 e 1280 px. Verificados o topo preenchido, a engrenagem sobre a imagem, a navegação para Configurações e a arte bloqueada em cinza.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-109 — Cabeçalho compacto e painel do Perfil

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 12 testes).
- **PASSOU** — `npm.cmd run web` e conferência em Chromium via Playwright a 320, 390 e 1280 px. Verificados o alinhamento do mascote e do nome, a engrenagem e seu destino, o contorno sobre a foto e a ausência dos contadores e do botão de conquistas.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-110 — Brilho do Chef Fatia e da engrenagem no Perfil

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 12 testes).
- **PASSOU** — `npm.cmd run web` e conferência em Chromium via Playwright a 390 e 1280 px. Verificados o brilho dourado do mascote, o brilho branco da engrenagem sobre fundo transparente e a navegação para Configurações.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-111 — Títulos por nível e cartões de personalização

- **FALHOU** — primeira execução de `npm.cmd test -- --silent`. Dois testes de integração ainda procuravam os contadores retirados do Perfil na CHG-109.
- **PASSOU** — `npm.cmd test -- --silent` após atualizar as verificações de XP, estrelas e tentativas (94 suítes, 413 testes).
- **PASSOU** — `npm.cmd run check`, `git diff --check` e a reexecução das 7 suítes afetadas após normalizar os títulos nas demais atualizações de perfil (28 testes).
- **PASSOU** — `npm.cmd run web` e conferência em Chromium via Playwright a 320, 390 e 1280 px. Os cartões medidos nas três abas tinham 132 × 160 px na escala de texto padrão. A aba Títulos exibia o nível exigido e os cartões eram informativos.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-112 — Cabeçalho ilustrado da Aventura

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent --runInBand __tests__/components-mocked/adventureViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx` (2 suítes, 6 testes).
- **PASSOU** — `Get-FileHash` confirmou o mesmo SHA-256 para o PNG fornecido e a cópia incluída no app.
- **NÃO EXECUTADO** — conferência visual em execução e validação em dispositivo físico.

## CHG-113 — Foto de ponta a ponta e progresso da Aventura

- **FALHOU** — primeira execução de `npm.cmd run check` por incompatibilidade de tipo de `StyleSheet.absoluteFillObject`.
- **PASSOU** — `npm.cmd run check` com `StyleSheet.absoluteFill` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/adventureViewMocked.test.tsx __tests__/components/adventure __tests__/components/screenAndStage.test.tsx` (12 suítes, 16 testes).
- **FALHOU** — primeira tentativa de Playwright por ausência do executável Chromium esperado. A execução seguinte pelo Chrome passou após corrigir a busca pela saudação no script.
- **PASSOU** — `npm.cmd run web` e conferência via Playwright com Chrome a 320, 390 e 1280 px. Verificados o banner no topo e nas duas bordas, a sobreposição do saldo, a posição da saudação, a ausência da marca e os números inicial e total de fases.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-114 — Junção da foto e apresentação das fases da Aventura

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/adventureViewMocked.test.tsx __tests__/components/adventure __tests__/components/screenAndStage.test.tsx` (12 suítes, 16 testes).
- **FALHOU** — primeira conferência no Chrome detectou que a imagem assumia a altura do arquivo original no layout web.
- **PASSOU** — conferência via Playwright com Chrome a 320, 390 e 1280 px após ajustar a proporção no contêiner da imagem. Verificados a proporção e o alinhamento da foto, a posição do contorno superior do painel, o resumo e as duas linhas do botão.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-115 — Chef sobre a foto e ícones de progresso da Aventura

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/adventureViewMocked.test.tsx __tests__/components/adventure __tests__/components/screenAndStage.test.tsx` (12 suítes, 16 testes).
- **PASSOU** — conferência via Playwright com Chrome a 320, 390 e 1280 px. Verificados o Chef centralizado sobre a foto, a frase e um ícone junto a cada número.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-116 — Balão à direita do Chef na Aventura

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/adventureViewMocked.test.tsx __tests__/components/adventure/heroCard.test.tsx` (2 suítes, 2 testes).
- **PASSOU** — conferência via Playwright com Chrome a 320, 390 e 1280 px. Verificados o balão à direita do Chef, a nova frase e a retirada dos textos anteriores.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-117 — Chef e balão centralizados na foto

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/adventureViewMocked.test.tsx __tests__/components/adventure/heroCard.test.tsx` (2 suítes, 2 testes).
- **PASSOU** — conferência via Playwright com Chrome a 320, 390 e 1280 px. Verificados o centro horizontal e vertical do conjunto e a quebra de linha entre a saudação e a pergunta.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-118 — Balão ajustado à largura da fala

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure/heroCard.test.tsx` (1 suíte, 1 teste).
- **PASSOU** — conferência via Playwright com Chrome a 320, 390 e 1280 px. A fala ocupou duas linhas e a largura externa do balão excedeu a linha mais longa em 10 px, incluindo as bordas.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-119 — Chef e balão próximos à borda do painel

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure/heroCard.test.tsx` (1 suíte, 1 teste).
- **PASSOU** — conferência via Playwright com Chrome a 320, 390 e 1280 px. A base da imagem do Chef ficou entre 4 e 5 px acima da borda do painel nas medições. O balão ficou à direita e acima da borda.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-120 — Controles fixos e saída das fases de Aventura

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 414 testes).
- **PASSOU** — `npm.cmd run dev` e conferência via Playwright com Chrome a 320, 390 e 1280 px. Verificados os controles sobre as fotos, a posição durante a rolagem, o quadriculado, o acesso às configurações, as cores do destaque do Chef e a confirmação de saída na fase de romanos, na Pista do Entregador e na Receita Secreta.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-121 — Foto e controles fixos como uma única cena

- **FALHOU** — primeira execução de `npm.cmd run check`. O TypeScript rejeitou o uso de `ReactNode` como condição em um estilo. A condição foi convertida para booleano.
- **PASSOU** — nova execução de `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure __tests__/components/screenAndStage.test.tsx __tests__/components-mocked` (16 suítes, 33 testes).
- **PASSOU** — Playwright com Chrome a 320×568, 390×740, 844×390 e 1280×800. Depois de gestos de toque emulados e rolagem com mouse, as listas rolaram e as coordenadas das fotos e controles permaneceram iguais nas três telas. Verificados também o quadriculado e a abertura das Configurações.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-122 — Cartões rolam sobre a foto fixa

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure __tests__/components/screenAndStage.test.tsx __tests__/components-mocked` (16 suítes, 33 testes).
- **FALHOU** — a primeira conferência no Chrome mediu a largura do saldo antes de a fonte terminar de carregar. A repetição aguardou as fontes e conferiu a posição da borda direita do controle.
- **PASSOU** — Playwright com Chrome a 320×568, 390×740, 844×390 e 1280×800. A rolagem por toque emulado e por mouse moveu os cartões sobre a foto nas três telas. Foto e controles continuaram ancorados durante a rolagem. Verificados também o quadriculado e a abertura das Configurações.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-134 — Brilho no contorno do Chef na Aventura

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure/heroCard.test.tsx __tests__/components-mocked/adventureViewMocked.test.tsx` (2 suítes, 3 testes).
- **PASSOU** — Playwright com Chrome a 390×740. Verificados o filtro dourado na imagem do Chef e o contêiner sem borda.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-124 — Restauração da rolagem original

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure __tests__/components/screenAndStage.test.tsx __tests__/components/exitConfirmation.test.tsx __tests__/components-mocked` (17 suítes, 37 testes).
- **PASSOU** — Playwright com Chrome a 390×740. As fotos rolaram junto com as listas nas três telas e o filtro de brilho permaneceu na imagem do Chef da Aventura.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-125 — Controles acompanham a foto na rolagem

- **FALHOU** — primeira execução de `npm.cmd run check`, por falta da declaração da propriedade `renderWithHeader`. A declaração foi adicionada.
- **PASSOU** — nova execução de `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure __tests__/components/screenAndStage.test.tsx __tests__/components-mocked` (16 suítes, 32 testes).
- **PASSOU** — Playwright com Chrome a 320, 390 e 1280 px. O deslocamento vertical dos controles acompanhou a foto nas três telas. Verificados o retorno da engrenagem ao subir a lista, a abertura das Configurações, o brilho e o quadriculado.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-122 — Validação da rejogabilidade (candidata)

- [x] Escopo, causa e alterações registrados na CHG-122.
- [x] `node scripts/check-arquitetura.mjs` e `node scripts/check-scrollview.mjs` (via `npm run check`) — **PASSOU**.
- [x] `python3 scripts/check_harness.py` — **PASSOU**.
- [x] `git diff ca6c2bc --check` — **PASSOU**.
- [ ] `npm ci --offline --no-audit --no-fund` — **FALHOU** (ENOTCACHED).
- [ ] `npm run check` — **FALHOU** na etapa TypeScript (dependências ausentes).
- [ ] `npm test -- --coverage` — **FALHOU** ao iniciar (Jest ausente); cobertura **NÃO EXECUTADA**.
- [ ] Expo/Android/Web, acessibilidade em dispositivo e revisão humana — **NÃO EXECUTADOS**.
- [ ] Homologar replay do Mapa e Aventura, inclusive após conclusão total, XP/moedas, estrelas preservadas e fases futuras bloqueadas.

## CHG-126 — Fundo quadriculado no Mapa e no Perfil

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **FALHOU** — primeira execução dos testes selecionados, por timeout em um teste da Oficina. Na repetição, passaram as 6 suítes e os 22 testes de `npm.cmd test -- --silent __tests__/components/screenAndStage.test.tsx __tests__/components-mocked`.
- **PASSOU** — após o servidor iniciado com `npm.cmd run dev` ficar disponível, o Playwright conferiu capturas do Chrome a 390 e 1280 px. A amostragem de pixels confirmou a alternância do quadriculado na região dos dois títulos.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-127 — Painéis opacos sobre as fotos do Mapa e do Perfil

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/screenAndStage.test.tsx __tests__/components-mocked` (6 suítes, 22 testes).
- **PASSOU** — Playwright com Chrome a 390×800. Verificadas a sobreposição das fotos, a mesma cor opaca e o mesmo raio da Aventura e a presença do quadriculado nos painéis e nas listas.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-128 — Validação da pontuação por novas marcas

- **PASSOU** — `git fetch origin main` e `git merge-base --is-ancestor origin/main HEAD`. A branch atual contém a atualização de rejogabilidade.
- **FALHOU** — primeira execução de `npm.cmd test -- --silent` após alterar a pontuação. Foram identificadas expectativas da economia anterior e uma dependência do XP na identificação de jogadores existentes.
- **PASSOU** — nova execução de `npm.cmd test -- --silent` após as correções (94 suítes, 415 testes).
- **PASSOU** — `npm.cmd test -- --silent arcade` após atualizar a mensagem de recompensa do Arcade (3 suítes, 15 testes).
- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-129 — Validação do layout do Arcade

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent ArcadeScreen arcadeAndSandboxViewModels` (2 suítes, 13 testes).
- **FALHOU** — `npm.cmd run dev` na porta 3000, já ocupada. A primeira tentativa de Playwright também falhou por ausência da versão esperada do Chromium local.
- **PASSOU** — `npm.cmd run dev -- --port 3220` e validação via Playwright com Chrome instalado a 320, 390 e 1280 px. Conferidos recorte da foto, centralização do Chef, balão, ausência de rolagem horizontal, troca de modo e início do duelo.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-130 — Validação da moldura do Arcade

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent ArcadeScreen` (1 suíte, 8 testes).
- **PASSOU** — `npm.cmd run dev -- --port 3221` e comparação via Playwright com Chrome em 320, 390 e 1280 px. O card ganhou área e ficou 20 px mais perto do balão nas três larguras, sem rolagem horizontal. Início do duelo conferido em 390 px.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-131 — Validação da sobreposição no Arcade

- **PASSOU** — `npm.cmd run check`, `git diff --check` e `npm.cmd test -- --silent ArcadeScreen` (8 testes).
- **PASSOU** — `npm.cmd run dev -- --port 3223` e comparação via Playwright com Chrome a 320, 390 e 1280 px. Chef, balão e card subiram 36 px em relação à CHG-130, mantendo o espaço entre balão e card e sem rolagem horizontal.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-132 — Validação do rodapé e do quadriculado no Arcade

- **PASSOU** — `npm.cmd run check`, `git diff --check` e `npm.cmd test -- --silent ArcadeScreen` (8 testes).
- **PASSOU** — `npm.cmd run dev -- --port 3225` e conferência via Playwright com Chrome a 320, 390 e 1280 px. Verificados o fundo do painel e do cartaz, a posição do botão durante a rolagem e o início da partida.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-133 — Validação do retorno ao Arcade

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent ArcadeScreen arcadeAndSandboxViewModels` (2 suítes, 15 testes). Conferidos o cancelamento da partida, a ausência de pontuação ao sair e o retorno à seleção após o resultado.
- **PASSOU** — `npm.cmd run dev -- --port 3226` e conferência via Playwright com Chrome a 320 e 390 px. Verificados o botão de volta visível, o alvo de 48 px e o retorno após **Novo Duelo!**.
- **NÃO EXECUTADO** — validação em dispositivo físico.

## CHG-123 — Entrega candidata

- [x] Arquitetura e ScrollView — PASSOU.
- [x] `python3 scripts/check_harness.py` — PASSOU.
- [x] `git diff --check` — PASSOU.
- [ ] `npm ci --offline` — FALHOU (cache incompleto).
- [ ] `npm run check` — FALHOU (TypeScript sem dependências).
- [ ] `npm test -- --coverage` — FALHOU ao iniciar (Jest indisponível).
- [ ] Android, fontes ampliadas, TalkBack, cobertura e revisão humana — NÃO EXECUTADOS.

## CHG-135 — Integração da main ao PR #41

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 417 testes).
- **PASSOU** — `npm.cmd test -- --silent __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/components/screenAndStage.test.tsx __tests__/components/ArcadeScreen.test.tsx` (3 suítes, 22 testes).
- **NÃO EXECUTADO** — validação visual em dispositivo físico.

## CHG-136 — Estações do Mapa na Aventura

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **FALHOU** — a primeira execução com os novos testes de retorno usou `act` síncrono enquanto os hooks ainda carregavam o perfil. A espera foi corrigida.
- **PASSOU** — `npm.cmd test -- --silent __tests__/integration/finalLesson.test.ts __tests__/hooks/useKitchenViewModel.test.ts __tests__/hooks/useChefGamesViewModel.test.ts __tests__/hooks/useAdventureViewModelBranches.test.ts __tests__/components-mocked/adventureViewMocked.test.tsx` (5 suítes, 41 testes).
- **NÃO EXECUTADO** — validação visual em dispositivo físico.

## CHG-137 — Aventura como entrada principal

- **FALHOU** — as primeiras execuções detectaram a ausência da tupla na tela de redirecionamento e expectativas de textos e rótulos de navegação desatualizadas. A tela e os testes foram ajustados.
- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd run web` e Playwright no Chrome em 390 × 850 px com `--grep "Fluxo [12]:" --workers=1` (2 testes). Conferidos onboarding, ordem das abas, navegação Arcade e Perfil, persistência de nome e som e redirecionamento de `/home`.
- **PASSOU** — conferência via Playwright no Chrome em 320 e 1280 px da ordem do menu, abertura de Pedidos Romanos e retorno à trilha.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/ArcadeScreen.test.tsx __tests__/components/SandboxScreen.test.tsx __tests__/components/exitConfirmation.test.tsx __tests__/components/AboutScreen.test.tsx __tests__/components/ActivitiesScreen.test.tsx __tests__/components/screenAndStage.test.tsx` (6 suítes, 40 testes).
- **FALHOU** — a última execução completa de `npm.cmd test -- --silent` foi interrompida após mais de quatro minutos, depois de reportar falhas em dois testes do Arcade. A suíte do Arcade passou na execução focada acima.
- **NÃO EXECUTADO** — validação visual em dispositivo físico.

## CHG-138 — Referência da foto da Aventura

- **PASSOU** — leitura do arquivo por `System.Drawing.Image.FromFile`, com formato JPEG e dimensões de 3456 × 1152.
- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/adventure/heroCard.test.tsx __tests__/components-mocked/adventureViewMocked.test.tsx` (2 suítes, 2 testes).
- **NÃO EXECUTADO** — conferência visual no app.

## CHG-139 — Validação da seta de retorno no Arcade

- **PASSOU** — `npm.cmd run check`, `git diff --check` e `npm.cmd test -- --silent ArcadeScreen` (10 testes).
- **NÃO EXECUTADO** — revisão visual em navegador ou dispositivo físico.

## CHG-140 — Validação da pausa ao confirmar saída no Arcade

- **PASSOU** — `npm.cmd run check`, `git diff --check` e `npm.cmd test -- --silent ArcadeScreen arcadeAndSandboxViewModels` (15 testes). O teste simula 60 segundos no diálogo, confere a retomada e verifica a saída sem pontuação.
- **NÃO EXECUTADO** — revisão manual em navegador ou dispositivo físico.

## CHG-141 — Saldo de queijos no topo do Perfil

- **PASSOU** — `npm.cmd run check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/screenAndStage.test.tsx __tests__/components-mocked/shopAndProgressViewMocked.test.tsx` (2 suítes, 12 testes).
- **PASSOU** — `git diff --check` nos arquivos desta alteração.
- **NÃO EXECUTADO** — conferência visual em aparelho físico.

## CHG-142 — Fundo claro no saldo de queijos do Perfil

- **PASSOU** — `npm.cmd run check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/components/screenAndStage.test.tsx` (5 testes).
- **PASSOU** — `git diff --check` nos arquivos desta alteração.
- **NÃO EXECUTADO** — conferência visual em aparelho físico.

## CHG-143 — Conferência direta nas fases de alternativas

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent __tests__/hooks/useLessonViewModel.test.ts __tests__/hooks/activityViewModels.test.ts __tests__/components/adventure __tests__/integration/finalLesson.test.ts __tests__/components/EquivalentScreen.test.tsx __tests__/components/DecimalScreen.test.tsx __tests__/components/OperationsScreen.test.tsx` (16 suítes, 69 testes).
- **NÃO EXECUTADO** — conferência visual no app e validação em aparelho físico.

## CHG-144 — Validação dos preços de acessórios e sabores

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **FALHOU** — primeira execução de `npm.cmd test -- --silent`, por uma simulação do Arcade sem `useNavigation`. A simulação foi atualizada.
- **PASSOU** — nova execução de `npm.cmd test -- --silent` (94 suítes, 420 testes). O teste de compra percorreu as fases da trilha com três estrelas, atingiu o último marco do Arcade, comprou todos os acessórios e sabores e confirmou a sobra de 140 Queijos.
- **NÃO EXECUTADO** — validação manual em dispositivo físico.

## CHG-145 — Validação do título Lenda do Queijo Dourado

- **PASSOU** — `npm.cmd run check` e `git diff --check`.
- **PASSOU** — `npm.cmd test -- --silent` (94 suítes, 421 testes). Validado que XP alto e recorde no Arcade não substituem a última estrela da Aventura e que obtê-la libera a Lenda.
- **NÃO EXECUTADO** — revisão visual manual ou teste em dispositivo físico.

## CHG-146 — Redução do atraso ao trocar de ícone

- **PASSOU** — `npm run check` (arquitetura, ausência de `ScrollView` e TypeScript).
- **PASSOU** — testes focados de navegação em 4 suítes, 37 testes.
- **PASSOU** — `git diff --check`.
- **NÃO EXECUTADO** — medição da velocidade em dispositivo Android físico e validação visual/TalkBack.

## CHG-147 — Resposta imediata dentro da Aventura e dos jogos

- **PASSOU** — `npm run check` (arquitetura, ausência de `ScrollView` e TypeScript).
- **PASSOU** — 7 suítes focadas de Aventura, lições, atividades, Memória, Monstro e Arcade, com 69 testes.
- **PASSOU** — `git diff --check`.
- **NÃO EXECUTADO** — medição real em Android físico, captura visual e TalkBack após as otimizações.

## CHG-148 — Padrão pedagógico piloto em Bandejas de Pizza

- **PASSOU** — `npm run check` (arquitetura, ausência de `ScrollView` e TypeScript).
- **PASSOU** — `python3 scripts/check_harness.py`.
- **PASSOU** — `git diff --check`.
- **PASSOU** — testes do piloto, progressão e consumidores visuais compartilhados (6 suítes, 31 testes).
- **FALHOU** — suíte integral (96 suítes, 430 testes: 84 suítes/406 testes passaram; 12 suítes/24 testes falharam). As falhas são detalhadas no relatório da tarefa; não foi executada suíte integral prévia para comparação.
- **FALHOU** — execução focal de cobertura (6 suítes/31 testes passaram; o Jest retornou código 1 pelo limite global de cobertura, com 55,76% de branches no conjunto instrumentado).
- **NÃO EXECUTADO** — cobertura integral, validação visual manual, aparelho Android físico e TalkBack.

## CHG-149 — Refinamento visual e área segura das telas principais

- **PASSOU** — suíte integral com 96 suítes e 433 testes.
- **PASSOU** — cobertura integral: 91,05% statements, 80,34% branches, 91,29% functions e 93,49% lines.
- **PASSOU** — avaliação visual do Perfil e da Aventura pelo usuário.
- **PENDENTE DE CONFIRMAÇÃO** — avaliação visual final do Arcade, TalkBack e fontes ampliadas.
- **PASSOU** — git diff --check.
- **PASSOU** — npm run check (arquitetura, ScrollView e TypeScript).
- **PASSOU** — python3 scripts/check_harness.py.

## CHG-150 — Simplificação do progresso e destaque das configurações

- **PASSOU** — git diff --check.
- **PASSOU** — npm run check (arquitetura, ScrollView e TypeScript).
- **PASSOU** — python3 scripts/check_harness.py.
- **PASSOU** — suíte integral com 96 suítes e 433 testes.
- **PASSOU** — cobertura integral: 91,05% statements, 80,35% branches, 91,29% functions e 93,49% lines.
- **PASSOU** — aprovação visual do Perfil pelo usuário.
- **PENDENTE DE CONFIRMAÇÃO** — TalkBack e fontes ampliadas.

## CHG-151 — Identidade visual dos sabores e finalização do Perfil

- **PASSOU** — git diff --check.
- **PASSOU** — npm run check.
- **PASSOU** — python3 scripts/check_harness.py.
- **PASSOU** — suíte integral de testes.
- **PASSOU** — aprovação visual do Perfil pelo usuário.
- **PENDENTE DE CONFIRMAÇÃO** — TalkBack e fontes ampliadas.

## CHG-152 — Tutorial interativo e ambientação da pizzaria

- [x] **PASSOU** — npm run check (arquitetura, ScrollView e TypeScript).
- [x] **PASSOU** — git diff --check antes da atualização documental.
- [x] **PASSOU** — testes focados do tutorial com Jest --runInBand --runTestsByPath (3 suítes, 27 testes).
- [x] **FALHOU** — primeira regressão com npx jest --runInBand (95/96 suítes e 436/439 testes; três timeouts na Aventura).
- [x] **PASSOU** — npx jest --runInBand --runTestsByPath __tests__/hooks/useAdventureViewModel.test.ts (1 suíte, 7 testes).
- [x] **PASSOU** — repetição de npx jest --runInBand (96 suítes, 439 testes).
- [x] **PASSOU** — conferência visual do tutorial pelo responsável no Expo Go.
- [ ] **NÃO EXECUTADO** — cobertura integral atualizada.
- [ ] **NÃO EXECUTADO** — validação offline do aplicativo de produção.
- [ ] **NÃO EXECUTADO** — validação Web do novo cenário SVG.
- [ ] **NÃO EXECUTADO** — TalkBack e fontes ampliadas.
- [x] **EXECUTADO COM RESSALVAS** — revisão estática do diff e dos novos componentes.
- [x] **PASSOU** — python3 scripts/check_harness.py e git diff --check após o registro CHG-152.

A aprovação visual no Expo Go não equivale à validação de um AAB de produção nem à auditoria completa de acessibilidade.

## CHG-156 — Ampliação dos testes unitários do domínio de frações

- **Ambiente:** Windows; Node.js v24.12.0; npm 11.6.2; branch `test/validacao-final`; commit de origem `c4698a6`.
- [x] `npm test -- --runTestsByPath __tests__/unit/fractionDomain.test.ts` — **PASSOU** (1 suíte, 11 testes; 0 snapshots; 11,958 s; código 0).
- [x] `npm run check` — **PASSOU** (Arquitetura OK, ScrollView OK e TypeScript sem erros; código 0).
- [x] `git diff --check` — **PASSOU** (sem problemas exibidos).
- [ ] Suíte Jest completa e cobertura após a alteração — **NÃO EXECUTADAS**; nenhum percentual novo registrado.
- [ ] E2E Android — **NÃO EXECUTADO**.
- **Qualidade:** os testes contribuem para adequação funcional, confiabilidade e manutenibilidade; não representam certificação integral dessas características.
- **Risco:** possível perda de precisão na comparação de frações extremamente grandes permanece não reproduzida e fora do escopo desta alteração.
- **Rastreabilidade da numeração:** contribuição matemática originalmente registrada como CHG-126; renumerada para CHG-153 em 13/12/2026 devido à duplicidade com a contribuição visual CHG-126 dos colegas. A escolha foi feita após consulta às referências locais e remotas disponíveis, cuja maior CHG encontrada era 152; permanece sujeita à confirmação durante a integração definitiva. Os commits históricos e suas mensagens permanecem inalterados, incluindo `620a43f`, `883519a`, `07ebe6d` e `4090234`.

## CHG-157 — Evidências finais de qualidade — 14/12/2026

Registro documental complementar; resultados Jest, verificações estruturais e
execuções E2E são evidências fornecidas da rodada anterior e **não foram
reexecutados nesta atualização**.

- **PASSOU** — terceira revalidação integrada até `27e12e8`: `npm test -- --coverage` (96/96 suítes, 444/444 testes, 0 snapshots, 183,447 s; código 0). Statements 90,54%; Branches 80,20%; Functions 90,70%; Lines 93,04%, no escopo configurado do Jest. Não representa cobertura integral do aplicativo; branches ficou 0,20 ponto percentual acima de 80%.
- **PASSOU** — `npm run check` (código 0).
- **PASSOU** — `python -X utf8 scripts/check_harness.py` (código 0). A tentativa inicial sem `-X utf8` falhou no Windows por CP1252/`UnicodeDecodeError` (código 1); a opção UTF-8 solucionou sem editar o checker.
- **PASSOU** — `maestro check-syntax` para cada um dos três YAMLs em `e2e/maestro-expo-go/` (código 0 por arquivo).
- **PASSOU** — execução E2E de 14/12/2026 em Moto G34 5G / Android 15 / Expo Go 58.0.5: T32, 9/9 comandos por execução e três execuções do mesmo cenário; T33, 18/18; T34, 18/18. Resultado consolidado: 3/3 cenários distintos e 45/45 comandos. O código de produção corresponde ao HEAD `a8a9871`; os YAMLs estavam não rastreados durante a execução.
- **Evidências externas** — `Teste 1 - Navegacao.mp4`, `Teste 2 - Respostas matematicas.mp4` e `Teste 3 - Confirmacao de saida.mp4`; não estão versionadas. Não há URL/hash/caminho no repositório. As duas primeiras gravações ADB do T32 congelaram; a evidência final utilizou o gravador nativo Motorola, sem causa técnica determinada.
- **Limitações** — onboarding foi preparado manualmente e não conta como E2E. T33 não concluiu fase, não verificou estado habilitado/desabilitado de “Próximo desafio” e pode ter registrado tentativas no perfil de teste. Nenhum cenário comprova recompensas, persistência, build AAB ou versão publicada. Não houve estudo com usuários, TalkBack ou validação pedagógica formal.
- **Avisos preservados** — notificações de `act()`, `Dimensions` e depreciação de `ImageBackground` não são declaradas corrigidas nesta tarefa.
- **ISO/IEC 25010** — o README não especifica edição; foram preservadas as denominações existentes. As evidências de adequação funcional, usabilidade e confiabilidade são parciais, sem certificação.
- **PASSOU** — verificações Git locais: `git status --short --branch` confirmou `test/validacao-final`, quatro documentos autorizados modificados e os YAMLs ainda não rastreados; `git diff --stat` (diff dos quatro documentos autorizados); `git diff --check` (código 0); `git diff -- docs/engenharia/plano-testes.md docs/engenharia/rastreabilidade-qualidade.md docs/harness/04-checklist-entrega.md docs/harness/07-registro-de-mudancas.md` (código 0; diff inspecionado).
- **NÃO EXECUTADO nesta etapa documental** — Jest, Maestro, `npm run check` e `python -X utf8 scripts/check_harness.py`; seus resultados acima são da validação anterior e não foram repetidos.
- **Rastreabilidade da renumeração nesta integração:** contribuição matemática local CHG-153 → CHG-156; proposta local CHG-154 → CHG-157. As CHGs 153, 154 e 155 dos colegas, inclusive entradas semelhantes, foram preservadas. CHG-155 era a maior identificação encontrada nas referências consultadas; os novos números não constituem reserva oficial.
- **PENDENTE após a integração de `1747baf`** — revisar/atualizar dependências, executar `npm run check`, `python -X utf8 scripts/check_harness.py` e Jest com cobertura, além de revalidar os três E2E. O cenário 02 pode exigir adaptação para confirmar explicitamente as respostas matemáticas. Os resultados históricos acima não validam `1747baf`.

### Revalidação da CHG-156 — execução em 09/12/2026

Registro documental posterior, em 10/12/2026. A revalidação foi realizada antes da conclusão do commit de mesclagem `b83146a`, na branch `test/validacao-final`. Referências de proveniência: contribuição original `620a43f` e versão integrada dos colegas `955c540`. Na ocasião desta primeira revalidação, a atualização de `origin/main` `29a6211` ainda não estava integrada nem validada e não faz parte destas evidências.

- **Ambiente:** Windows; Node.js v24.12.0; npm 11.6.2.
- [x] `npm run check` — **PASSOU** (arquitetura OK, ScrollView OK e TypeScript sem erros; código de saída 0).
- [x] `npm test -- --coverage` — **PASSOU pelo resumo do terminal** (94/94 suítes e 420/420 testes aprovados; 0 snapshots; duração de 306.205 segundos). O código de saída do Jest não foi capturado de forma confiável.
- **Cobertura no escopo configurado do Jest:** Statements 91.84%; Branches 81.09%; Functions 92.83%; Lines 93.77%. Os quatro indicadores atingiram a meta global de 80% nesse escopo; os percentuais não representam necessariamente todos os arquivos do aplicativo.
- **Avisos observados:** atualizações fora de `act()`, chamadas sobrepostas de `act()` e depreciação de `ImageBackground`.
- [ ] E2E Android — **NÃO APROVADO NESTA REVALIDAÇÃO**; não há resultado E2E Android aprovado.
- **Limitações e pendências:** a aprovação do Jest foi confirmada pelo resumo do terminal, não por código de saída confiável. `29a6211` não foi validado.
- **Checagem documental posterior (10/12/2026):** `git diff --check` — **PASSOU** (sem problemas exibidos; código de saída 0).

### Segunda revalidação da CHG-156 — execução em 10/12/2026

Registro complementar da contribuição matemática CHG-156, originalmente CHG-126; não se refere à CHG-126 visual dos colegas. Na data deste registro (10/12/2026), nenhuma CHG havia sido criada ou renumerada.

- **Proveniência:** branch `test/validacao-final`; contribuição original `620a43f`; documentação anterior `883519a`; versão dos colegas integrada `5314854`; commit de mesclagem resultante `07ebe6d`. Os testes foram executados com a mesclagem preparada, antes da conclusão de `07ebe6d`.
- **Ambiente:** Windows; Node.js v24.12.0; npm 11.6.2.
- [x] `npm run check` — **PASSOU** (Arquitetura OK, ScrollView OK e TypeScript sem erros; código de saída 0).
- [x] `npm test -- --runTestsByPath __tests__/components/ArcadeScreen.test.tsx __tests__/hooks/arcadeAndSandboxViewModels.test.ts __tests__/unit/progressUseCases.test.ts` — **PASSOU** (3/3 suítes, 21/21 testes, 0 snapshots, 30.64 segundos; código de saída 0).
- [x] `npm test -- --coverage` — **PASSOU conforme o resumo do Jest** (94/94 suítes, 423/423 testes, 0 snapshots, 161.308 segundos). O relatório disponível começa no meio de um aviso. A primeira consulta de `$LASTEXITCODE` após a execução aparece interrompida por Ctrl+C; a consulta seguinte retornou 0, sem confirmação adicional de que esse valor corresponda ao código de saída do Jest.
- **Cobertura no escopo global configurado:** Statements 92.83%; Branches 82.84%; Functions 92.89%; Lines 94.89%. Todos os indicadores atingiram 80% no escopo configurado; isso não afirma cobertura de todos os arquivos do aplicativo.
- **Arcade:** falhas anteriores não se reproduziram nas execuções realizadas; isso não comprova ausência de instabilidade futura.
- **Avisos observados:** atualizações fora de `act()`, chamadas sobrepostas de `act()` e depreciação de `ImageBackground` em `stageProgress.tsx`; não há registro de que tenham sido corrigidos.
- **Limitações:** nenhum E2E Android foi aprovado nesta revalidação; não se declara homologação em dispositivo físico.
- **Verificações posteriores da integração:** `git diff --cached --check` — código 0 antes da conclusão da mesclagem; commit `07ebe6d` concluído com código 0; `git status` limpo; ancestralidade de `620a43f`, `883519a` e `5314854` confirmada com código 0.

### Terceira revalidação da CHG-156 — execução em 13/12/2026

As validações foram executadas sobre o conteúdo da mesclagem preparada, antes da criação do commit `28ba79b`. Base integrada: commit dos colegas `27e12e8` e commit local anterior `4090234`; o commit da terceira integração foi `28ba79b`.

- **Instalação:** `npm ci` — **PASSOU** (1.017 pacotes instalados, 1.018 auditados, tempo informado de 24 minutos, código de saída 0). `npm ls expo-file-system --depth=0` confirmou `expo-file-system@58.0.18`. Foram reportadas 25 vulnerabilidades moderadas, sem correção automática; também foram exibidos avisos de depreciação de `inflight`, `glob` e `whatwg-encoding`.
- **Validação estrutural:** `npm run check` — **PASSOU** (Arquitetura OK, ScrollView OK e TypeScript sem erros; código de saída 0).
- **Validação documental:** `python scripts/check_harness.py` — **FALHOU** inicialmente com `UnicodeDecodeError` relacionado à codificação CP1252 do Windows (código 1). `python -X utf8 scripts/check_harness.py` — **PASSOU** (código 0). Nenhum arquivo foi alterado para contornar o problema. O harness não valida UI, IHC, matemática, BNCC, TalkBack ou execução Android.
- **Testes automatizados:** `npm test -- --coverage` — **PASSOU** (96/96 suítes, 444/444 testes, 0 reprovados, 0 snapshots, 183,447 segundos; código de saída do Jest 0, capturado imediatamente após a execução).
- **Cobertura global no escopo configurado do Jest:** Statements 90,54%; Branches 80,20%; Functions 90,70%; Lines 93,04%. Todos os indicadores superaram a meta mínima de 80% nesse escopo; isso não afirma cobertura integral de todos os arquivos nem atribui a cobertura global exclusivamente à CHG-156.
- **Integridade do Git:** `git diff --cached --check` antes do commit — código 0; nenhum conflito restante; commit da terceira integração criado com código 0; diretório de trabalho limpo após o commit; ancestralidade de `620a43f`, `4090234` e `27e12e8` confirmada com código 0. A diferença entre `27e12e8` e `28ba79b` foi de 4 arquivos, 134 inserções e 9 exclusões. `git diff --check` após o commit — código 0.
- **Limitações e pendências:** branches ficou somente 0,20 ponto percentual acima do mínimo. Permanecem avisos de atualizações fora de `act()`, chamadas sobrepostas de `act()` e depreciação de `ImageBackground`; as 25 vulnerabilidades moderadas ainda precisam de análise. O log fornecido começa no meio de um aviso e não preserva os nomes dos arquivos da tabela de cobertura, mas contém os indicadores globais, o resumo dos testes e o código de saída. Nenhum E2E Android foi aprovado. Os testes não comprovam ausência de defeitos, e não há evidência de que o aplicativo publicado na Play Store corresponda ao commit validado.
## CHG-153 — Candidato parcial

- **PASSOU** — arquitetura e check-scrollview.
- **PASSOU** — compilação isolada de lesson.ts e oito asserções decimais.
- **FALHOU** — npm run check: dependências e configuração base Expo ausentes.
- **NÃO EXECUTADO** — Jest, Expo Go, TalkBack, revisão independente e regressão integral.


### CHG-153 — extensão parcial às seis fases

- Confirmação e modal estendidos à Unidade 1; seleção na reta usa rascunho.
- Reta com slider e seleção por toque; cinco questões convertidas para teclado, mantendo respostas originais.
- SVGs originais Maria, Wesley e Beatriz convertidos em componentes; Maria e Wesley exibidos quando há espaço. 78 cores novas autorizadas.
- Arquitetura e verificação ScrollView: PASSOU.
- npm run check: FALHOU (dependências Expo/React ausentes nesta base exportada).
- Jest e Expo Go: NÃO EXECUTADO.
- Pendências: arraste de objetos, associação, ordenação, agrupamento, animações novas, Gisele, revisão de frações e validação visual/BNCC completa. Não é entrega final.

## CHG-154 — Compatibilidade Web e mídias oficiais

- [x] Correção da renderização SVG no navegador.
- [x] SVG original preservado.
- [x] README atualizado com 10 capturas.
- [x] GitHub Pages atualizado com as mesmas 10 capturas.
- [x] GIF retirado da apresentação.
- [x] Somente 10 novas imagens na pasta screenshots-v2.
- [x] CSS e identidade visual preservados.
- [x] Arquitetura, ScrollView e TypeScript — **PASSOU**.
- [x] Jest — **PASSOU** (96 suítes, 441 testes).
- [x] Harness documental e estrutural — **PASSOU**.
- [x] Git diff --check — **PASSOU**.
- [ ] Cobertura atualizada — **NÃO EXECUTADO**.
- [ ] Revisão específica dos avisos nas capturas — pendente.
- [x] Renderização do cenário SVG no Android — **PASSOU**, conforme confirmação do responsável.
- [ ] TalkBack — não confirmado.
- [ ] Publicação remota — pendente.

## CHG-155 — Compatibilidade Web e mídias oficiais

- [x] Correção da renderização SVG no navegador.
- [x] SVG original preservado.
- [x] README atualizado com 10 capturas.
- [x] GitHub Pages atualizado com as mesmas 10 capturas.
- [x] GIF retirado da apresentação.
- [x] Somente 10 novas imagens na pasta screenshots-v2.
- [x] CSS e identidade visual preservados.
- [x] Arquitetura, ScrollView e TypeScript — **PASSOU**.
- [x] Jest — **PASSOU** (96 suítes, 441 testes).
- [x] Harness documental e estrutural — **PASSOU**.
- [x] Git diff --check — **PASSOU**.
- [ ] Cobertura atualizada — **NÃO EXECUTADO**.
- [ ] Revisão específica dos avisos nas capturas — pendente.
- [ ] Android após correção SVG e TalkBack — não confirmados.
- [ ] Publicação remota — pendente.


## CHG-156 — Estabilização para apresentação

- [x] Backup e inventário do projeto.
- [x] Limpeza de arquivos e mídias obsoletos.
- [x] Preservação das dez capturas oficiais.
- [x] Correções de compatibilidade Web.
- [x] Correções de nomenclatura e explicações matemáticas.
- [x] Arquitetura, ScrollView e TypeScript — **PASSOU**.
- [x] Jest — **PASSOU**: 100 suítes, 522 testes.
- [x] Statements — **PASSOU**: 90,00%.
- [x] Branches — **PASSOU**: 80,05%.
- [x] Functions — **PASSOU**: 90,43%.
- [x] Lines — **PASSOU**: 92,51%.
- [x] Playwright — **PASSOU**: 48/48 execuções de 16 fluxos.
- [x] Auditoria da configuração EAS.
- [ ] Maestro Android — responsabilidade de Ana Rosa.
- [ ] Validação pedagógica visual final.
- [ ] Validação funcional integral das 46 fases.
- [ ] TalkBack e fontes ampliadas.
- [ ] Build AAB de produção.
- [ ] Publicação e validação na Play Store.

Os resultados anteriores permanecem como histórico.


## CHG-157 — Revalidação final

- [x] README atualizado.
- [x] Exportação Android — PASSOU.
- [x] Diagnóstico das falhas de conexão Web.
- [x] Playwright — PASSOU: 48/48.
- [x] Integridade do Git — PASSOU.
- [ ] Maestro Android.
- [ ] Validação pedagógica visual.
- [ ] Validação funcional integral das 46 fases.
- [ ] Build AAB e publicação.
