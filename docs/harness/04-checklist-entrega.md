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
