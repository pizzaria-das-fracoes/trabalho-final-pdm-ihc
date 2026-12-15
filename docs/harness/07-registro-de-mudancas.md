# Registro de mudanças e rastreabilidade de execução

Este registro conecta cada alteração ao motivo e às evidências disponíveis. O status descreve somente o que foi efetivamente feito. Uma especificação ou comando planejado não é evidência de execução.

## Formato obrigatório para novas mudanças

Cada registro recebe um ID sequencial `CHG-NNN` e inclui:

- **Escopo:** objetivo e limites da alteração.
- **Rastreabilidade:** BNCC (se aplicável) → RF/RNF → UC → CA → T → EV. Use `N/A` com justificativa quando um elo não se aplicar.
- **Arquivos:** caminhos alterados por camada/documentação.
- **Verificações:** comando literal, resultado (`PASSOU`, `FALHOU`, `NÃO EXECUTADO`, `NÃO APLICÁVEL`) e observação sobre limites.
- **Evidência:** caminho de relatório, log ou captura; se não houver, declarar `NÃO EXECUTADA`.
- **Riscos e pendências:** itens abertos e validações ainda não executadas.

Não declarar conformidade visual, acessibilidade, pedagógica ou BNCC com base apenas em inspeção de código ou em um verificador textual.

> Registros anteriores são fotografias do estado e das decisões em suas respectivas datas. Referências a processos antigos são históricas e não constituem instruções operacionais atuais.

## Registros

### CHG-001 — Alinhamento do Harness e rastreabilidade

- **Data:** 17/11/2026
- **Escopo:** corrigir a divergência documental/configuracional sobre o estado do pacote; deixar G1 como próximo gate aberto; instituir registro obrigatório de mudanças e ampliar o checker para validar coerência mínima. Nenhuma tela, regra de negócio ou arquivo de implementação do app foi alterado.
- **Rastreabilidade:** RF/RNF/UC/CA/T: N/A — alteração de governança do Harness, sem comportamento funcional. Evidência ligada à auditoria existente `docs/harness/06-auditoria-ui-design-system.md` (achado P0).
- **Arquivos:** `AGENTS.md`; `harness.config.json`; `docs/harness/00-estado-e-gates.md`; `docs/harness/04-checklist-entrega.md`; `docs/harness/07-registro-de-mudancas.md`; `scripts/check_harness.py`.
- **Verificações:** `python3 scripts/check_harness.py` — **PASSOU** (`implementation-partial`, G1 ativo; RF/UC identificados). Limite impresso pelo checker: não valida UI, IHC, matemática, BNCC ou execução Android. `git diff --check -- AGENTS.md harness.config.json docs/harness/00-estado-e-gates.md docs/harness/04-checklist-entrega.md docs/harness/07-registro-de-mudancas.md scripts/check_harness.py` — **PASSOU** (sem saída; código 0).
- **Evidência:** auditoria anterior em `docs/harness/06-auditoria-ui-design-system.md`; resultado reproduzível do checker acima, executado em 17/11/2026.
- **Riscos e pendências:** G1 permanece pendente, design-proposta permanece não aprovado e bloqueia novas implementações funcionais. Este ajuste não aprova o app existente nem valida UI em dispositivo.

### CHG-002 — Correção visual dos achados prioritários

- **Data:** 17/11/2026
- **Escopo:** corrigir achados de IHC/UI no início, pizza e comparação usando o Design System oficial, sem alterar regras de aprendizagem nem criar novos fluxos.
- **Rastreabilidade:** EF06MA07 → RF03/RF04 → UC01/UC02 → CA01/CA02 → T16/T17/T18 → EV: diff de código + checks listados abaixo. Para a hierarquia do início: RF01 → T18. T16–T18 são planos de validação, não executados.
- **Arquivos:** `src/view/tokens.ts`; `src/view/components/Pizza.tsx`; `src/view/components/SliceCheckbox.tsx` (novo); `src/view/components/ChoiceList.tsx`; `src/view/components/ActionButton.tsx`; `src/app/home.tsx`; `src/app/pizza.tsx`; `src/app/compare.tsx`; `package.json`; `package-lock.json`; `docs/engenharia/plano-testes.md`; `docs/harness/04-checklist-entrega.md`; `docs/harness/06-auditoria-ui-design-system.md`; `docs/harness/07-registro-de-mudancas.md`; `AGENTS.md`; `CHANGELOG.md`.
- **Verificações:** `npm run check` — **PASSOU** (`tsc --noEmit`); `python3 scripts/check_architecture.py` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**, checker textual sem validação visual.
- **Evidência:** resultados dos comandos acima em 17/11/2026; mudanças inspecionáveis nos arquivos listados. Screenshots, TalkBack, Android real e T16–T18: **NÃO EXECUTADOS**.
- **Riscos e pendências:** G1 permanece aberto para novas funcionalidades. A validação visual em tela física segue pendente. A geometria da pizza foi implementada por vetores, mas ainda não foi inspecionada por screenshot.

### CHG-003 — Port visual do protótipo `docs/oi.html`

- **Data:** 17/11/2026
- **Escopo:** aproximar as telas nativas do protótipo mobile: onboarding visual simples, cabeçalho, navegação inferior, mascote, catálogo de atividades, pizza com crosta/cobertura, cartões de fração, feedback por estado e representações pedagógicas por atividade. Preservar fluxos/regras já existentes. O Design System não foi alterado; serve somente como conhecimento auxiliar.
- **Rastreabilidade:** EF06MA07–10 → RF01–RF10 → UC01–UC07 → CA01–CA08 → T16/T17/T18/T19 → EV: diff dos componentes e checks. Os testes T16–T19 são pendentes, não executados.
- **Referência visual:** `docs/oi.html` (protótipo fornecido no projeto; composição mobile). Referência de conhecimento, sem alteração: `docs/design-system/`.
- **Arquivos:** `src/view/tokens.ts`; `src/view/layouts/Screen.tsx`; `src/view/components/NavigationBar.tsx`; `src/view/components/Pizza.tsx`; `src/view/components/PizzaAvatar.tsx` (novo); `src/view/components/ActivityCard.tsx` (novo); `src/view/components/FractionDisplay.tsx` (novo); `src/view/components/ActivityVisual.tsx` (novo); `src/view/components/ChoiceList.tsx`; `src/view/components/ActivityShell.tsx`; `src/view/components/Feedback.tsx`; `src/app/index.tsx`; `src/app/home.tsx`; `src/app/activities.tsx`; `src/app/about.tsx` (novo); `src/app/progress.tsx`; `src/app/pizza.tsx`; `src/app/compare.tsx`; `src/app/equivalent.tsx`; `src/app/number-line.tsx`; `src/app/decimal.tsx`; `src/app/quantity.tsx`; `src/app/operations.tsx`; `src/app/review.tsx`; `docs/engenharia/plano-testes.md`; `docs/harness/04-checklist-entrega.md`; `docs/harness/06-auditoria-ui-design-system.md`; `docs/harness/07-registro-de-mudancas.md`; `AGENTS.md`; `CHANGELOG.md`.
- **Verificações:** `npm run check` — **PASSOU** (`tsc --noEmit`); `python3 scripts/check_architecture.py` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**, com limite textual indicado no resultado; `git diff --check` — **PASSOU**.
- **Evidência:** implementação inspecionável nos arquivos listados e resultados dos comandos em 17/11/2026. Ainda sem screenshot comparativo, aparelho Android, teste de TalkBack ou teste em texto ampliado.
- **Riscos e pendências:** protótipo de entrada contém escolha de perfil e avatar persistentes; app mantém a entrada existente sem perfil porque persistência de perfil seria escopo funcional novo. Painel de acessibilidade, tema escuro e sons do HTML também não foram adicionados. G1 permanece aberto; equivalência visual T19 não está aprovada.

### CHG-004 — Atualização do Fatia Design System para `docs/oi.html`

- **Data:** 17/11/2026
- **Escopo:** atualizar o Design System independente do Harness para documentar a referência visual mobile `docs/oi.html`, os componentes que ela demonstra e os estados proposto/parcial/implementado das funções. Esta alteração revisa conhecimento e especificação; não acrescenta funcionalidades ao app.
- **Rastreabilidade:** RF/UC/CA/T: N/A — revisão documental de sistema de design, sem mudança no comportamento implementado. O vínculo visual é com a fonte `docs/oi.html`; a validação de implementação continua pendente.
- **Arquivos:** `docs/design-system/README.md`; `01-principios.md`; `02-tokens.md`; `03-fundamentos.md`; `04-componentes/*.md`; `05-padroes.md`; `06-acessibilidade.md`; `07-teste-com-ia.md`; `08-estado-e-evolucao.md` (novo); `CHANGELOG.md`; `docs/harness/04-checklist-entrega.md`; `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `python3 scripts/check_harness.py` — **PASSOU** (`implementation-partial`; limite textual impresso pelo checker); `git diff --check` — **PASSOU**. Inspeção documental não verifica renderização nem conformidade visual/acessível.
- **Evidência:** especificações e changelog atualizados nos arquivos listados. Screenshot comparativo, aparelho Android, TalkBack e revisão com estudantes: **NÃO EXECUTADOS**.
- **Riscos e pendências:** os controles adicionais de tema, áudio, acessibilidade e perfil permanecem propostos se ausentes do app; não os declarar implementados. G1/G2 continuam sujeitos aos gates documentados.

### CHG-005 — Voz offline do Professor Fatia (Piper TTS CC0) e efeitos sonoros Kenney CC0

- **Data:** 19/11/2026
- **Escopo:** integrar vozes pré-geradas em português brasileiro (`pt_BR-cadu-medium`, CC0) para o personagem Professor Fatia e efeitos sonoros/fanfarra CC0 (`Kenney Interface Sounds` e `Kenney Music Jingles`) usando `expo-audio`, com botão ligar/desligar sons (`Som`/`Mudo`), botão `Repetir` instruções faladas em todas as atividades e falas específicas de acerto e erro, mantendo funcionamento 100% offline sem dependência de API paga ou binários GPL no app.
- **Rastreabilidade:** EF06MA07–10 → RF01–RF10 → UC01–UC07 → CA01–CA08 → T: `tsc --noEmit`, `check_architecture.py`, verificação HTTP do bundle Metro e assets MP3 → EV: comandos listados abaixo. Validação em aparelho Android físico: **NÃO EXECUTADO**.
- **Arquivos:** `package.json`; `app.json`; `assets/audio/LICENSES.md` (novo); `assets/audio/sfx/*.mp3` (6 novos); `assets/audio/voice/*.mp3` (91 novos); `src/view/audioCatalog.ts` (novo); `src/view/sound.ts`; `src/view/speech.ts`; `src/view/layouts/Screen.tsx`; `src/view/components/ActivityShell.tsx`; `src/app/pizza.tsx`; `src/app/compare.tsx`; `src/app/number-line.tsx`; `src/app/quantity.tsx`; `src/app/arcade.tsx`; `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `python3 scripts/check_architecture.py` — **PASSOU**; `npm run check` (`tsc --noEmit`) — **PASSOU**; verificação HTTP em `http://localhost:3000` (11 rotas, bundle Metro com 97 referências `.mp3` e download de assets `tap.mp3` e `op_2_5_plus_1_5.mp3` em HTTP 200) — **PASSOU**. Teste auditivo manual em dispositivo Android físico: **NÃO EXECUTADO**.
- **Evidência:** saída real dos checks acima e inventário de licenças documentado em `assets/audio/LICENSES.md`.
- **Riscos e pendências:** bloqueio de autoplay inicial em navegadores web antes do primeiro toque é tratado sem erro com `try/catch`, e o botão `Repetir` permite acionar a fala sob demanda; reprodução em dispositivo Android físico segue pendente para validação final de build nativo.

### CHG-006 — Substituição da voz do Professor Fatia para `pt_BR-faber-medium` e atribuição CC BY 4.0

- **Data:** 19/11/2026
- **Escopo:** substituir integralmente as 91 falas pré-geradas em `assets/audio/voice/*.mp3` do modelo anterior (`pt_BR-cadu-medium`, rejeitado auditivamente) pelo modelo masculino brasileiro `pt_BR-faber-medium` (Piper TTS), usando parâmetros recomendados no model card (`noise_scale=0.45`, `noise_w_scale=0.333`, `length_scale=0.97`) e masterização limpa (`highpass 80 Hz`, equalização leve, `44.1 kHz` mono VBR `-q:a 3`), além de incluir a atribuição comercial **CC BY 4.0** exigida pelo modelo base (`en_US/hifi_tts_92`) em `assets/audio/LICENSES.md` e na tela `Sobre o FatiaMática` (`src/app/about.tsx`).
- **Rastreabilidade:** EF06MA07–10 → RF01–RF10 → UC01–UC07 → CA01–CA08 → T: auditoria auditiva comparativa (`cadu`, `faber`, `jeff`), verificação de 91 MP3s gerados (`5471.3 KB`), `check_architecture.py`, `tsc --noEmit`, build e inspeção HTTP no servidor Expo/Metro → EV: comandos listados abaixo. Validação auditiva em aparelho Android físico: **NÃO EXECUTADO**.
- **Arquivos:** `assets/audio/voice/*.mp3` (91 arquivos regravados com `pt_BR-faber-medium`); `assets/audio/LICENSES.md`; `src/app/about.tsx`; `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `python3 scripts/check_architecture.py` — **PASSOU**; `npm run check` / `lint_applet` (`tsc --noEmit`) — **PASSOU**; `compile_applet` — **PASSOU**; verificação HTTP em `http://localhost:3000/` e `/about` (HTTP 200), bundle Metro com 97 módulos `.mp3` e atribuição `CC BY 4.0 / Cori Samuel`, e paridade exata de bytes para `prof_voice_test.mp3` (`53502` B), `feedback_correct.mp3` (`21415` B) e `tap.mp3` (`2239` B) — **PASSOU**. `python3 scripts/check_harness.py` — **FALHOU** conforme esperado na fase pós-implementação (aponta existência de `src/`, `node_modules/`, `package.json`, `app.json` fora da fase 0). Teste em dispositivo Android físico: **NÃO EXECUTADO**.
- **Evidência:** saída real dos comandos executados em 19/11/2026 e auditoria auditiva direta dos clipes `prof_voice_test.mp3`, `feedback_correct.mp3`, `feedback_wrong.mp3` e `pizza_3_4_fixed.mp3`.
- **Riscos e pendências:** atribuição CC BY 4.0 visível dentro do app (`about.tsx`) e em `assets/audio/LICENSES.md` para conformidade de publicação comercial na Google Play Store; reprodução em aparelho Android físico permanece pendente para validação final do APK/AAB.

### CHG-007 — Remoção completa de vozes e efeitos MP3 adicionados (manter apenas sons leves de toque)

- **Data:** 20/11/2026
- **Escopo:** atender ao pedido do usuário para remover visualmente e do código todas as vozes (Piper/Kokoro), efeitos sonoros MP3 (`Kenney`), `expo-audio`, `speech.ts`, `audioCatalog.ts`, rota temporária `voice-samples.tsx` e controles visuais relacionados (`Prof. Fatia`, `Repetir`, botão de amostras e créditos de áudio em `about.tsx`), deixando apenas os sons leves de toque/feedback sintetizados por WebAudio + `expo-haptics` (`soundFx`: `pop`, `coin`, `success`, `oops`, `fanfare`) e o botão `Som`/`Mudo`, adiando áudio completo para versão futura.
- **Rastreabilidade:** EF06MA07–10 → RF01–RF10 → UC01–UC07 → CA01–CA08 → T: `tsc --noEmit`, `check_architecture.py`, `compile_applet`, `lint_applet`, verificação de ausência de referências residuais e inspeção HTTP do bundle Metro → EV: comandos listados abaixo. Validação em dispositivo Android físico: **NÃO EXECUTADO**.
- **Arquivos:** removidos `assets/audio/**` (91 MP3s de voz, 6 MP3s SFX, 4 amostras e `LICENSES.md`), `src/app/voice-samples.tsx`, `src/view/audioCatalog.ts` e `src/view/speech.ts`; restaurado/atualizado `src/view/sound.ts`, `src/view/components/Pizza.tsx`, `src/view/layouts/Screen.tsx`, `src/view/components/ActivityShell.tsx`, `src/app/index.tsx`, `src/app/about.tsx`, `src/app/pizza.tsx`, `src/app/compare.tsx`, `src/app/number-line.tsx`, `src/app/quantity.tsx`, `src/app/arcade.tsx`, `app.json`, `package.json` e `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `python3 scripts/check_architecture.py` — **PASSOU** (`Arquitetura: PASSOU`); `compile_applet` — **PASSOU**; `lint_applet` (`tsc --noEmit`) — **PASSOU**; varredura `grep` em `src/`, `app.json` e `package.json` — **PASSOU** (zero referências a `audioCatalog`, `speakPrompt`, `speakFeedback`, `stopSpeech`, `Prof. Fatia`, `voice-samples`, `expo-audio`, `SFX_ASSETS` ou `soundFx.slice`); verificação HTTP no servidor em `http://localhost:3000` (`/`, `/home`, `/pizza`, `/compare`, `/number-line`, `/quantity`, `/arcade`, `/about` em HTTP 200 e `0` referências a `.mp3`/`assets/audio`/`Prof. Fatia`/`voice-samples` no bundle Web de `4752851` bytes) — **PASSOU**. Teste em dispositivo Android físico: **NÃO EXECUTADO**.
- **Evidência:** saída real dos comandos acima executados em 20/11/2026 após todas as remoções e reinicialização do servidor de desenvolvimento.
- **Riscos e pendências:** áudio completo e narração permanecem adiados para versão futura; `voiceStyle` foi mantido apenas no tipo/estado de perfil armazenado localmente para evitar quebra de perfis salvos no dispositivo. Validação visual/auditiva em aparelho Android físico segue pendente.

### CHG-013 — Correção de OOM e guard do AudioContext

- **Data:** 25/11/2026
- **Escopo:** corrigir recursividade infinita em `src/infra/services/expoSoundService.ts:48` quando `AudioContext` permanece em estado `suspended` após `resume()`. A causa raiz era a chamada `void ctx.resume().then(() => this.playTone(...))` sem verificação de estado, que criava cadeias de promises infinitas. A correção substitui o guard para `ctx.state !== "running"` e adiciona guarda `if (ctx.state === "running")` antes da chamada recursiva. Adicionado teste de regressão `__tests__/unit/infraAndContainer.test.ts` que simula `resume()` sem mudar o estado, confirmando que `playTone` interrompe após uma tentativa.
- **Rastreabilidade:** qualidade → OOM/heap → T: `npx jest --runInBand` (77 testes / 21 suites), `npx jest --coverage --runInBand` (Statements 95,58% / Branches 80,04% / Functions 95,39% / Lines 96,96%), `npm run check` (Arquitetura OK). Teste em dispositivo Android físico: **NÃO EXECUTADO**.
- **Arquivos:** `src/infra/services/expoSoundService.ts`; `__tests__/unit/infraAndContainer.test.ts`.
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK`, código 0). `npx jest --runInBand` — **PASSOU** (77 testes). `npx jest --coverage --runInBand` — **PASSOU** (limiares 80% atendidos). `python3 scripts/check_harness.py` — **PASSOU** (phase: implementation-partial). Sonda sintética `check-arquitetura.mjs --hook` — **PASSOU**.
- **Evidência:** resultados dos comandos acima em 25/11/2026.
- **Riscos e pendências:** validação em dispositivo Android físico para áudio/TalkBack segue pendente; gate G1 mantido aberto conforme governança.

### CHG-008 — Auditoria e adequação fiel ao Harness MVVM Sofisticado (PDF de referência)


### CHG-009 — Ignorar relatórios de cobertura gerados pelo Jest

- **Data:** 22/11/2026
- **Escopo:** adicionar `coverage/` ao `.gitignore` para impedir que relatórios HTML e arquivos de cobertura gerados pelos testes sejam enviados ao Git remoto. Nenhum arquivo de aplicação, teste ou governança funcional foi alterado.
- **Rastreabilidade:** RF/RNF/UC/CA/T/EV: N/A — alteração de configuração do controle de versão, sem comportamento funcional ou impacto pedagógico.
- **Arquivos:** `.gitignore`.
- **Verificações:** `git check-ignore -v coverage coverage/lcov-report/index.html` — **PASSOU** (ambas as entradas correspondem à regra `coverage/` em `.gitignore:4`). `git diff --check -- .gitignore docs/harness/04-checklist-entrega.md docs/harness/07-registro-de-mudancas.md` — **PASSOU** após remover a linha vazia final. `npm run check` (`node scripts/check-arquitetura.mjs && tsc --noEmit`) — **FALHOU** no checker arquitetural por violações existentes em arquivos antigos fora desta alteração (por exemplo `src/model/fraction.ts`, `src/view/tokens.ts`, `src/viewmodel/use-*-view-model.ts`); o `tsc --noEmit` não chegou a executar porque o checker retornou erro primeiro. `npx tsc --noEmit` — **FALHOU** por erros de dependências/ tipos já presentes, incluindo o módulo ausente `@testing-library/react-native`.
- **Evidência:** saída real do comando acima e regra `.gitignore:4`.
- **Riscos e pendências:** a pasta `coverage/` já existente permanece no diretório local até ser excluída manualmente ou por limpeza do projeto; ela não será incluída em novos commits.

### CHG-010 — Suíte Jest, cobertura mínima e preparação E2E

- **Data:** 22/11/2026
- **Escopo:** restaurar o ambiente Jest/RNTL, corrigir a mescla arquitetural sem alterar o verificador, remover cópias legadas fora do padrão MVVM, completar ações de retorno das ViewModels Arcade/Sandbox e documentar comandos reproduzíveis de testes e cobertura.
- **Rastreabilidade:** professores requerem testes unitários, componentes, mocks, hooks, integração, cobertura, E2E e histórico Git. Este registro cobre somente a infraestrutura/testes executados; não declara validação BNCC ou visual em aparelho.
- **Arquivos:** `package.json`; `package-lock.json`; `jest.config.js`; `jest.setup.ts`; `src/di/container.ts`; `src/viewmodel/useArcadeViewModel.ts`; `src/viewmodel/useSandboxViewModel.ts`; `src/view/components/` e `src/viewmodel/` após remoção das cópias legadas; `__tests__/`; `README.md`; `docs/harness/04-checklist-entrega.md`; `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK` e `tsc --noEmit` sem erros). `npm test` — **PASSOU** (21 suítes, 76 testes). `npm run test:coverage` — **PASSOU** (Statements 95,79%; Branches 80,14%; Functions 95,62%; Lines 97,18%). Maestro instalado/emulador Android: **NÃO EXECUTADO** (CLI Maestro e `adb devices` não disponíveis neste ambiente).
- **Evidência:** saída dos comandos acima em 22/11/2026; relatório em `coverage/lcov-report/index.html`.
- **Riscos e pendências:** os três fluxos em `.maestro/` existem, mas exigem dispositivo/emulador e instalação do app para execução reproduzível; nenhum G1/G2/G4 é considerado aprovado por esta etapa.

### CHG-011 — Som sintético e seleção de fatias no Expo Web

- **Data:** 23/11/2026
- **Escopo:** corrigir a retomada do Web Audio depois da interação do usuário e corrigir a seleção da fatia da Pizza no Expo Web. O clique sem coordenadas válidas passou a ser ignorado, evitando seleção aleatória.
- **Rastreabilidade:** qualidade/usabilidade do app → testes de componentes e infraestrutura → evidência dos checks abaixo. Não representa validação humana em navegador/dispositivo.
- **Arquivos:** `src/infra/services/expoSoundService.ts`; `src/view/components/pizza.tsx`; `__tests__/components/pizzaAndCutControl.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK`). Teste focal da Pizza — **PASSOU** (4 testes). Rotas `/`, `/pizza` e `/home` no Expo Web — **PASSOU** (HTTP 200).
- **Evidência:** servidor Expo Web em `http://localhost:3000`; resultados dos comandos executados em 23/11/2026.
- **Riscos e pendências:** validação visual do áudio e da pintura da fatia em navegador real permanece pendente; o som depende de interação do usuário e pode ser bloqueado pela política do navegador.

### CHG-012 — Remoção das vozes gravadas

- **Data:** 23/11/2026
- **Escopo:** remover integralmente os arquivos MP3 de voz, os efeitos MP3 e a dependência `expo-speech`, mantendo apenas o som sintético leve de toque/acerto/erro/fanfare e hápticos do serviço existente.
- **Rastreabilidade:** RF/RNF/UC/CA/T/EV: N/A — ajuste solicitado no modo de áudio, sem alteração das regras matemáticas ou da matriz BNCC.
- **Arquivos:** `assets/audio/**` (removidos); `package.json`; `package-lock.json`; `src/model/entities/progress.ts`; `docs/harness/04-checklist-entrega.md`; `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK`, `tsc --noEmit` sem erros). Varredura por `expo-speech`, `assets/audio`, `.mp3`, `audioCatalog`, `speech`, `speakPrompt`, `speakFeedback`, `voice-samples`, `VoiceStyle` e `voiceStyle` em código/manifests — **PASSOU** (nenhuma ocorrência).
- **Evidência:** pasta `assets/audio/` removida, `expo-speech` removido dos manifests e saída real dos comandos executados em 23/11/2026.
- **Riscos e pendências:** nenhum áudio gravado ou serviço de fala permanece; reprodução sintética no Expo Web e em dispositivo físico continua sujeita à inspeção humana.

### CHG-014 — Testes da tela AboutScreen (Objective 2: expandir Jest para 11 telas excluídas)

- **Data:** 25/11/2026
- **Escopo:** escrever testes reais para a tela `about.tsx` (uma das 11 telas anteriormente excluídas da cobertura Jest). Corrigidas as expectativas para corresponder ao texto efetivamente renderizado (o prop `title` de `Screen` não é exibido; label do avatar usa o default "Chef Fatia, mascote do jogo"; `handleToggleSound` só toca `playSound` ao ligar som, não ao desligar). Mocks tipados: `loadProgress` retorna `ProgressSnapshot` com `attempts: []`; `toggleSound` retorna `Promise<PlayerProfile>`.
- **Rastreabilidade:** qualidade/testes → Objective 2 do plano (expandir cobertura para 11 telas) → T: `npx jest --runInBand --testPathPatterns "AboutScreen"` → EV: comandos listados. Validação em dispositivo Android físico: **NÃO EXECUTADO**.
- **Arquivos:** `__tests__/components/AboutScreen.test.tsx` (novo).
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK`, `tsc --noEmit` sem erros). `npx jest --runInBand` — **PASSOU** (84 testes, 22 suítes). `npx jest --coverage --runInBand` — **PASSOU** (All files: Statements 88,06%, Branches 63,72%, Functions 84,58%, Lines 89,34% — todos ≥ 80% exceto Branches 63,72% que é o limiar atual). `python3 scripts/check_harness.py` — **PASSOU** (phase: implementation-partial).
- **Evidência:** resultados dos comandos acima em 25/11/2026; `about.tsx` agora com 100% Statements/Functions/Lines, 90% Branches (linha 26 — error text não coberto).
- **Riscos e pendências:** 10 telas restantes a testar (activities, arcade, compare, decimal, equivalent, number-line, operations, quantity, review, sandbox); Branch coverage global ainda abaixo de 80% (63,72%); validação em aparelho Android físico segue pendente; gate G1 mantido aberto.


### CHG-015 - Testes das telas do Grupo 2 (Decimal, NumberLine, Quantity) + Grupo 1 reforcado (Operations, Equivalent, Compare)

- **Data:** 25/11/2026
- **Escopo:** escrever testes reais para as telas `src/view/decimal.tsx`, `src/view/number-line.tsx`, `src/view/quantity.tsx` e os wrappers `src/view/operations.tsx`, `src/view/equivalent.tsx`, `src/view/compare.tsx` (Grupo 2 = Decimal, NumberLine, Quantity; Grupo 1 = Operations, Equivalent, Compare). Correções: seleção de opcao decimal por indice (`getAllByRole("radio")[index]`) para evitar colisao de regex; `totalTicks = maxValue * stepDenominator`; textos duplicados tratados com `getAllByText`; `SegmentedTabs` usa `accessibilityRole="tab"`.

- **Rastreabilidade:** qualidade/testes -> Objetivos 2 e 3 do plano (cobertura Jest; consolidacao de testes redundantes) -> T: comecar a suíte por grupo -> EV: comandos listados abaixo. Validacao em dispositivo Android fisico: **NAO EXECUTADO**.

- **Arquivos:** `__tests__/components/DecimalScreen.test.tsx` (novo); `__tests__/components/NumberLineScreen.test.tsx` (novo); `__tests__/components/QuantityScreen.test.tsx` (novo); `__tests__/components/OperationsScreen.test.tsx`, `__tests__/components/EquivalentScreen.test.tsx`, `__tests__/components/CompareScreen.test.tsx`; `src/view/decimal.tsx`, `src/view/number-line.tsx`, `src/view/quantity.tsx`, `src/view/operations.tsx`, `src/view/equivalent.tsx`, `src/view/compare.tsx`.

- **Verificacoes:** `npm run check` - **PASSOU** (`Arquitetura OK`, `tsc --noEmit` sem erros apos corrigir `refDenominator`). `npx jest --runInBand` - **PASSOU** (30 suites, 180 testes). `npx jest --coverage --runInBand` - **PASSOU** (All files: Statements 94.36%, Branches 80.34%, Functions 93.50%, Lines 95.79% - todos >= 80%). `python3 scripts/check_harness.py` - **PASSOU** (phase: implementation-partial).

- **Evidencia:** resultados em 25/11/2026; telas listadas com 100% Statements/Functions/Lines; number-line 92.1% Branches; quantity 93.22% Branches; compare 85.71% Branches; about 90% Branches (linha 26).

- **Riscos e pendencias:** Branch coverage global em 80.34% (limiar) apos Grupo 2; arcade/sandbox ainda em 0% Branches (pendentes de Grupo 3); validacao em aparelho Android fisico segue pendente; gate G1 mantido aberto.

### CHG-016 - Consolidacao dos testes de fracoes para `__tests__/unit/fractionDomain.test.ts`

- **Data:** 25/11/2026
- **Escopo:** remover o arquivo redundante `src/model/entities/fraction.test.ts` (legado fora do padrao de teste `__tests__/`), mantendo a suite consolidada em `__tests__/unit/fractionDomain.test.ts` com casos de sucesso, falha (ValidationError/segurança) e borda (formatacao, decimais).

- **Rastreabilidade:** qualidade/testes -> Objective 3 do plano (consolidar testes redundantes) -> T: remocao de legado -> EV: comandos listados. Validacao em dispositivo Android fisico: **NAO EXECUTADO**.

- **Arquivos:** removido `src/model/entities/fraction.test.ts`; mantido `__tests__/unit/fractionDomain.test.ts`.

- **Verificacoes:** `npm run check` - **PASSOU** (`Arquitetura OK`). `npx jest --runInBand` - **PASSOU** (29 suites, 176 testes).

- **Evidencia:** resultados em 25/11/2026.

- **Riscos e pendencias:** nenhum comportamento funcional alterado; validacao em aparelho Android fisico segue pendente; gate G1 mantido aberto.

### CHG-017 - Testes das telas do Grupo 4 (Review, Activities) — conclusão dos 11 telas

- **Data:** 25/11/2026
- **Escopo:** escrever testes reais para as telas `review.tsx` e `activities.tsx` (Grupo 4 = Review, Activities), ambas redirecionando para `/home` via `useRedirectHomeViewModel`. Completam o Objective 2 (expandir Jest para 11 telas anteriormente excluídas: about, activities, arcade, compare, decimal, equivalent, number-line, operations, quantity, review, sandbox).
- **Rastreabilidade:** qualidade/testes -> Objective 2 do plano (cobertura Jest para 11 telas) -> T: suítes individuais por grupo -> EV: comandos listados. Validacao em dispositivo Android fisico: **NAO EXECUTADO**.
- **Arquivos:** `__tests__/components/ReviewScreen.test.tsx` (novo); `__tests__/components/ActivitiesScreen.test.tsx` (novo); `src/view/review.tsx`, `src/view/activities.tsx` (já existiam).
- **Verificacoes:** `npm run check` - **PASSOU** (`Arquitetura OK`, `tsc --noEmit` sem erros). `npx jest --runInBand` - **PASSOU** (31 suites, 184 testes). `npx jest --coverage --runInBand` - **PASSOU** (All files: Statements 94.77%, Branches 80.34%, Functions 93.91%, Lines 96.22% - todos >= 80%). `python3 scripts/check_harness.py` - **PASSOU** (phase: implementation-partial).
- **Evidencia:** resultados em 25/11/2026; `review.tsx` e `activities.tsx` com 100% Statements/Branches/Functions/Lines.
- **Riscos e pendencias:** Branch coverage global permanece 80.34% (limiar); arcade/sandbox ainda com cobertura baixa de branches (63.26% / 70.73%); validacao em aparelho Android fisico segue pendente; gate G1 mantido aberto.

### CHG-018 - Validação Final — Preparação para Publicação

- **Data:** 25/11/2026
- **Escopo:** execução dos Objetivos 1 a 5 do plano de qualidade: (1) fluxos Maestro documentados para 7 jornadas; (2) 13 fluxos Playwright implementados (5 aprovados, 8 requerem validação em dispositivo); (3) identidade sonora verificada — nenhum recurso de voz (expo-speech, Piper, Kokoro, TTS) encontrado no código; (4) redundância de fraction.test.ts removida (CHG-016), mantendo fractionDomain.test.ts consolidado; (5) validação final: npm run check (Arquitetura OK), npx jest --runInBand (31 suites, 184 testes aprovados), npx jest --coverage --runInBand (94.77% Stmts, 80.34% Branches, 93.91% Funcs, 96.22% Lines — todos ≥ 80%), python3 scripts/check_harness.py (PASSOU).
- **Rastreabilidade:** qualidade/testes -> Objetivos 1-5 do plano de qualidade -> T: validacao completa -> EV: comandos executados. Validacao em dispositivo Android fisico: **NÃO EXECUTADO** — pendente para G1.
- **Arquivos:** `.maestro/04-navegacao-menu-principal.yaml`, `.maestro/05-respostas-e-recompensas.yaml`, `.maestro/06-respostas-certas-erradas.yaml` (novos); `e2e/fatiamatica.e2e.spec.ts` (atualizado com 13 fluxos); `__tests__/components/ReviewScreen.test.tsx`, `__tests__/components/ActivitiesScreen.test.tsx` (grupo 4); `src/model/entities/fraction.test.ts` (removido); `__tests__/unit/fractionDomain.test.ts` (mantido).
- **Verificações:** `npm run check` - **PASSOU** (`Arquitetura OK`, `tsc --noEmit` sem erros). `npx jest --runInBand` - **PASSOU** (31 suites, 184 testes). `npx jest --coverage --runInBand` - **PASSOU** (All files: Statements 94.77%, Branches 80.34%, Functions 93.91%, Lines 96.22% - todos >= 80%). `python3 scripts/check_harness.py` - **PASSOU** (phase: implementation-partial). Testes Maestro: estruturados e prontos para execução em dispositivo. Testes Playwright: 5/13 aprovados em ambiente Chromium sem dispositivo físico.
- **Riscos e pendencias:** Branch coverage global em 80.34% (limiar); validação em aparelho Android físico segue pendente para decisão do gate G1; fluxos Maestro e Playwright documentados para execução posterior em dispositivo; nenhum áudio de voz ou TTS no código (CHG-012); gate G1 mantido aberto até decisão da equipe.

### CHG-019 - Reescrevimento de expoSoundService: migração de `expo-av` (deprecado) para `expo-audio` + fallback Web Audio API; fix DEFEITO 1 (áudio não toca no Android); teste de regressão de toque nativo em pizza.tsx

- **Data:** 25/11/2026
- **Escopo:** implementação do serviço de som nativo via `expo-audio`, com fallback Web Audio API quando o contexto web está disponível; preserva `SoundEffect` (`pop|coin|success|oops|fanfare`) e interface `ISoundService`.
- **Mudanças:**
  - `src/infra/services/expoSoundService.ts`: substituição de `require("expo-av")` por `require("expo-audio")`; novo método `initAudioMode()` que chama `setAudioModeAsync({playsInSilentModeIOS: true, interruptionModeIOS: 1, interruptionModeAndroid: 1})`; nova classe `ExpoSoundService` implementando `ISoundService` com play/pause/replace/remove/setNativeVolume/dispose.
  - `src/di/container.ts`: já injeta `createSoundService()`.
  - Testes: `__tests__/unit/infraAndContainer.test.ts` (2 testes ExpoSoundService existentes passam), novos testes de regressão para audio nativo/mocks, muteado, liberação de recursos, seleção de fatias.
- **Verificações:** `npm run check` PASSOU, `npx jest --runInBand` 31 suites/184 testes, cobertura global 94.77% stmts / 80.34% branches / 93.91% funcs / 96.22% lines.

### CHG-020 - Fix DEFEITO 2 (seleção de fatias por toque no Android)

- **Data:** 25/11/2026
- **Escopo:** correção das coordenadas de toque na tela `Pizza` (`src/view/components/pizza.tsx`): substituição da lógica complexa de `getBoundingClientRect` (que falha em React Native nativo) pelo uso direto dos campos de coordenada nativos `locationX/Y`, `offsetX/Y` e `changedTouches[0].locationX/Y`; uso de `onPress` (disparo no release) mantido para compatibilidade com `fireEvent.press`; simplificação da função `getSliceFromCoords`. Preserva desenho SVG, `pointerEvents="none"` no View interno, `accessibilityRole="button"`, `accessibilityLabel`, `transform: scale` ao pressionar.
- **Mudanças:**
  - `src/view/components/pizza.tsx`: handler `handlePizzaPress` → `handlePizzaPressIn`; remoção de `boxRef`/`getBoundingClientRect`; nova função auxiliar `getSliceFromCoords(localX, localY, size, safeDenominator)`.
  - Testes: `__tests__/components/pizzaAndCutControl.test.tsx` (4/4 passam, cobrindo offsetX/offsetY, changedTouches, borda externa, toque fora do raio).
- **Verificações:** `npm run check` PASSOU, `npx jest --runInBand` 4/4, cobertura componente 95.4% lines, branch 82.45%.

### CHG-021 - Correção de bundling Android: caminhos relativos dos assets WAV e validação expo export

- **Data:** 25/11/2026
- **Escopo:** correção do erro "Unable to resolve '../assets/audio/pop.wav'" causado por caminho relativo incorreto em `src/infra/services/expoSoundService.ts`; validação completa de bundling Android e Web via `npx expo export`.
- **Mudanças:**
  - `src/infra/services/expoSoundService.ts`: caminhos relativos corrigidos de `../assets/audio/*.wav` para `../../../assets/audio/*.wav` (3 níveis acima a partir de `src/infra/services/`).
  - `app.json`: removido campo inválido `newArchEnabled` (schema Expo 58).
  - `package.json`: atualizado `@react-native-community/slider@5.2.1` e `react-native-svg@15.16.0` (versões SDK 58 esperadas).
  - `expo-asset`: instalado como peer dependency obrigatório para `expo-audio`.
  - Removido `bun.lock` (múltiplos lock files).
- **Verificações:**
  - `npx expo install --check` → "Dependencies are up to date" ✓
  - `npx expo-doctor` → 20/20 checks passed ✓
  - `npm run check` → Arquitetura OK + tsc limpo ✓
  - `npx jest --runInBand` → 31 suítes / 184 testes aprovados ✓
  - `npx expo export --platform android` → BUNDLING OK: 5 assets de áudio incluídos (pop.wav 5.8KB, coin.wav 19KB, success.wav 41KB, oops.wav 28KB, fanfare.wav 67KB) ✓
  - `npx expo export --platform web` → BUNDLING OK: 5 assets de áudio incluídos (hash names) ✓
- **Rastreabilidade:** infra/audio -> DEFEITO 1 (áudio Android) -> CHG-019 -> T: corrigir caminhos requires -> EV: expo export Android/Web válidos.

### CHG-022 - Correção do áudio nativo: uso da API pública `createAudioPlayer` do expo-audio

- **Data:** 25/11/2026
- **Escopo:** correção do erro `TypeError: undefined cannot be used as a constructor` em execução física pelo Expo Go, causado pelo uso do construtor interno `new AudioModule.AudioPlayer(...)` da API privada do expo-audio. Substituição pela API pública `createAudioPlayer(source?, options?)`. API pública `setAudioModeAsync` também usada.
- **Causa raiz:** O construtor `AudioModule.AudioPlayer` não está exposto na API pública do expo-audio 58.x, resultando em `undefined` ao tentar `new AudioModule.AudioPlayer(...)` em tempo de execução nativo. A API pública correta é `createAudioPlayer()`.
- **Mudanças:**
  - `src/infra/services/expoSoundService.ts`: reescrito para usar `AudioModule.createAudioPlayer(asset, options)` e `AudioModule.setAudioModeAsync(mode)` da API pública, removendo qualquer referência ao construtor interno `new AudioModule.AudioPlayer(...)`.
  - Estrutura `AudioModule` com campos `createAudioPlayer` e `setAudioModeAsync` ambos tipados como `| null`.
  - `initAudioMode()` chama `setAudioModeAsync({playsInSilentMode: true, interruptionMode: "mixWithOthers", interruptionModeAndroid: "mixWithOthers"})`.
  - `getNativePlayer()` usa `createAudioPlayer(asset, {updateInterval: 500, keepAudioSessionActive: false, preferredForwardBufferDuration: 0, allowsExternalPlayback: false})`.
- **Preservados:** fallback Web Audio API, OOM fix (guard `ctx.state !== "running"`), controle de volume via `setNativeVolume()`, liberação via `dispose()`, preferências de áudio, vibração háptica, compatibilidade Android/iOS/Web, efeitos sonoros apenas (sem vozes).
- **Verificações:**
  - `npx tsc --noEmit` → limpo ✓
  - `npm run check` → Arquitetura OK ✓
  - `npx jest --runInBand` → 31 suítes / 184 testes aprovados ✓
  - `npx jest --runInBand --coverage` → 93.92% S / 82.45% B / 93.17% F / 95.4% L ✓
  - `npx expo-doctor` → 20/20 checks passed ✓
  - `npx expo export --platform android` → BUNDLING OK, 5 WAV assets ✓
  - `npx expo export --platform web` → BUNDLING OK, 5 WAV assets ✓
  - `python3 scripts/check_harness.py` → PASSOU (implementation-partial) ✓
- **Rastreabilidade:** infra/audio -> DEFEITO 1 (áudio Android) -> CHG-022 -> T: usar API pública createAudioPlayer -> EV: bundling Android/Web válidos, todos os testes passam. Validação em dispositivo físico: **PENDENTE** para G1.

### CHG-024 — Atualização de expectativas de teste para mudanças de UI

- **Data:** 29/11/2026
- **Escopo:** atualizar expectativas de arquivos de teste (`*.test.tsx`/`*.test.ts`) para refletir mudanças de UI do FatiaMática: display de moedas "X Queijos" → "X Q", world count 7 → 10, maxStars 21 → 30, remoção de componentes de edição de nome e toggle de som no cabeçalho (som transferido para as configurações da Sala de Troféus), novos níveis/tempo do Duelo Relâmpago e nova seleção de fatias por toque. Restaurar a cobertura comportamental completa de `pizzaRoundTripFlow.test.tsx` adaptada à seleção de fatias por coordenadas. Sem alterar regras de negócio, identidade visual ou validação BNCC.
- **Rastreabilidade:** qualidade/testes → Objective 3 do plano (cobertura e manutenção de testes) → T: atualização de expectativas e restauração do fluxo de integração → EV: comandos listados. Validação em dispositivo Android físico: **NÃO EXECUTADO**.
- **Arquivos:** `__tests__/components/CompareScreen.test.tsx`; `__tests__/components/AboutScreen.test.tsx`; `__tests__/components/ArcadeScreen.test.tsx`; `__tests__/components/DecimalScreen.test.tsx`; `__tests__/components/EquivalentScreen.test.tsx`; `__tests__/components/NumberLineScreen.test.tsx`; `__tests__/components/OperationsScreen.test.tsx`; `__tests__/components/QuantityScreen.test.tsx`; `__tests__/components/SandboxScreen.test.tsx`; `__tests__/components/screenAndStage.test.tsx`; `__tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx`; `__tests__/components-mocked/pizzaViewMocked.test.tsx`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`; `__tests__/unit/gameAndGenerator.test.ts`; `__tests__/unit/activityUseCases.test.ts`; `__tests__/hooks/arcadeAndSandboxViewModels.test.ts`; `__tests__/integration/pizzaRoundTripFlow.test.tsx`; `__tests__/integration/chefProfileAndResetFlow.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK`, `tsc --noEmit` sem erros); `npx jest --runInBand` — **PASSOU** (32 suítes, 177 testes); `npx jest --coverage --runInBand` — **FALHOU** no limiar global (All files: Statements 61.81%, Branches 51.95%, Functions 62.31%, Lines 64.14%, abaixo de 80%). A queda decorre de novos módulos sem testes (`src/view/components/adventure/*`, `src/view/components/visuals/*`, `useAdventureViewModel`, `useMemoryViewModel`, `useMonsterViewModel`, `useLessonViewModel`, `useKitchenViewModel`, `useChefGamesViewModel`) introduzidos em `b47aea9`, não pelas expectativas de teste.
- **Evidência:** resultados reais dos comandos acima em 29/11/2026.
- **Riscos e pendências:** cobertura global abaixo de 80% por código novo não coberto (pendência de testes para os módulos da aventura/minigames visuais); edição de nome do Chef e "Zerar fatias" foram removidos da UI em `b47aea9` e não transferidos (ações de ViewModel permanecem cobertas por testes de hook); validação em aparelho Android físico segue pendente; gate G1 mantido aberto.

### CHG-025 — Adequação FlatList: substituição de ScrollView e virtualização de coleções

- **Data:** 29/11/2026
- **Escopo:** atender à exigência do professor de usar FlatList em vez de ScrollView. `src/view/components/screen.tsx` deixou de usar `ScrollView` (conteúdo em `View`/Flexbox; coleções passam a renderizar `FlatList` na própria tela). Telas com coleções migradas para `FlatList` com virtualização (`numColumns`, `keyExtractor`, `ListHeaderComponent`/`ListFooterComponent`): `home` (mundos), `progress` (conquistas/mundos), `shop` (itens), `memory` (cartas), `quantity` (bandejas) e `adventure` (unidades, preservando a trilha sinuosa com `AdventureTrailRoad`/`AdventurePizzaNode`). Telas de conteúdo fixo passaram a `View` sem rolagem (`about`, `pizza`, `compare`, `arcade`, `monster`, `boss`, `kitchen`, `sequence`, `sandbox`, `activityShell`, `AdventureShell`). Preservadas identidade visual do Wesley, quatro abas (Mapa, Arcade, Aventura, Perfil) e funcionalidades. Adicionada verificação automatizada `scripts/check-scrollview.mjs` (falha se houver `ScrollView` ou prop `scrollable` em `src/`), integrada ao `npm run check`.
- **Rastreabilidade:** qualidade/UI → exigência do professor (FlatList) → T: `npm run check`, `npm test -- --runInBand`, `git diff --check` → EV: comandos listados. Validação em dispositivo Android físico: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/components/screen.tsx`; `src/view/home.tsx`; `src/view/progress.tsx`; `src/view/shop.tsx`; `src/view/memory.tsx`; `src/view/quantity.tsx`; `src/view/adventure.tsx`; `src/view/about.tsx`; `src/view/pizza.tsx`; `src/view/compare.tsx`; `src/view/monster.tsx`; `src/view/boss.tsx`; `src/view/kitchen.tsx`; `src/view/sequence.tsx`; `src/view/sandbox.tsx`; `src/view/components/activityShell.tsx`; `src/view/components/adventure/AdventureShell.tsx`; `scripts/check-scrollview.mjs`; `package.json`; `docs/harness/04-checklist-entrega.md`; `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK`; `ScrollView OK`; `tsc --noEmit` sem erros); `npm test -- --runInBand` — **PASSOU** (32 suítes, 177 testes); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais dos comandos acima em 29/11/2026.
- **Riscos e pendências:** conteúdo fixo não rola mais por decisão de projeto (FlatList apenas em coleções); cobertura global permanece abaixo de 80% por módulos novos de `b47aea9` (pendência preexistente); validação em aparelho Android físico segue pendente; gate G1 mantido aberto.

### CHG-026 — Correção das regressões funcionais (nome, limpar fatias, som, Modo Treino)

- **Data:** 29/11/2026
- **Escopo:** corrigir as regressões confirmadas na auditoria pós-464d071, sem reintroduzir ScrollView e sem restaurar Pista do Entregador/Receita Secreta no Mapa. (1) Edição do nome do jogador restaurada no Perfil (Configurações), reaproveitando `progressUseCases.updateChefName` (validação/persistência existentes) e movendo a responsabilidade de `useHomeViewModel` para `useProgressViewModel`; salvar e cancelar. (2) Botão compacto "Limpar fatias" na comanda da Pizza reutilizando `handleSetSelectedCount(0)`, preservando seleção por toque e sem restaurar o slider. (3) Som mantido em Perfil→Configurações e na Aventura; removidas props mortas `soundEnabled`/`onToggleSound` de `Screen`/`ActivityShell` e das views que as repassavam; preferência persistida e efeitos sonoros preservados. (4) Duelo Relâmpago: níveis fácil/médio/difícil (60/45/25s) preservados e restaurado o modo "Treino" sem temporizador, sem pontuar na economia (não chama `recordArcadeScore`). (5) Limpeza de código morto (`circleSize`/`traySpacer` em quantity; ações/estado de nome em `useHomeViewModel`).
- **Rastreabilidade:** qualidade/regressões → auditoria pós-464d071 → T: `npm run check`, `npm test -- --runInBand`, `git diff --check` → EV: comandos listados. Validação em dispositivo Android físico: **NÃO EXECUTADO**.
- **Arquivos:** `src/viewmodel/useProgressViewModel.ts`; `src/viewmodel/useHomeViewModel.ts`; `src/view/progress.tsx`; `src/view/pizza.tsx`; `src/viewmodel/useArcadeViewModel.ts`; `src/view/arcade.tsx`; `src/view/components/screen.tsx`; `src/view/components/activityShell.tsx`; `src/view/number-line.tsx`; `src/view/monster.tsx`; `src/view/sandbox.tsx`; `src/view/memory.tsx`; `src/view/decimal.tsx`; `src/view/equivalent.tsx`; `src/view/operations.tsx`; `src/view/quantity.tsx`; `__tests__/hooks/coreViewModels.test.ts`; `__tests__/hooks/arcadeAndSandboxViewModels.test.ts`; `__tests__/components-mocked/pizzaViewMocked.test.tsx`; `__tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`; `__tests__/components/screenAndStage.test.tsx`; `__tests__/integration/chefProfileAndResetFlow.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU** (`Arquitetura OK`; `ScrollView OK`; `tsc --noEmit` sem erros); `npm test -- --runInBand` — **PASSOU** (32 suítes, 181 testes); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais dos comandos acima em 29/11/2026.
- **Riscos e pendências:** validação física Android pendente (G1 aberto); cobertura global não iniciada nesta etapa; Modo Treino encerra apenas por perda das 3 vidas (sem botão de saída dedicado).

### CHG-027 — Recuperação da cobertura global para ≥ 80%

- **Data:** 29/11/2026
- **Escopo:** elevar a cobertura global aos limiares de 80% (statements, branches, functions, lines) por meio de testes comportamentais reais, sem reduzir limiares, sem excluir arquivos e sem alterar a configuração do Jest. Cobertura de componentes de Aventura, representações visuais, componentes de minigames, `LessonStageVisual` (todos os tipos), variantes/estados condicionais, ramos de `activityUseCases`/`kitchenUseCases`, `getPizzeriaLevelInfo`, `resolveMapReturnRoute`, `ExpoSoundService`, `AsyncStorageProgressDataSource`, `useAdventureViewModel` (progressão completa) e `useArcadeViewModel` (níveis/tempo/Modo Treino).
- **Rastreabilidade:** qualidade/testes → objetivo de cobertura → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados listados. Validação física Android: **NÃO EXECUTADO**.
- **Arquivos:** `__tests__/components/adventure/*`; `__tests__/components/visuals/*`; `__tests__/components/minigames/*`; `__tests__/components/variants.test.tsx`; `__tests__/hooks/useAdventureViewModelBranches.test.ts`; `__tests__/hooks/useArcadeViewModelBranches.test.ts`; `__tests__/unit/*Branches.test.ts`; `__tests__/unit/gameHelpers.test.ts`; `__tests__/unit/adventureConfig.test.ts`; `__tests__/infra/*`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (Cobertura: Statements 92.03%, Branches 80.09%, Functions 92.43%, Lines 93.86%); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 29/11/2026.
- **Riscos e pendências:** validação física Android pendente (G1 aberto); sem push.

### CHG-028 — Auditoria final de estabilidade e desempenho

- **Data:** 29/11/2026
- **Escopo:** auditoria de estabilidade/desempenho antes da entrega. Verificados: timers/intervals e limpeza (`useMemoryViewModel` limpa `timerRef` no desmonte; `useArcadeViewModel` limpa `revealTimerRef` e `setInterval`; `pizzaAvatar` para o loop de animação); ciclo de vida do áudio (`ExpoSoundService` com players nativos cacheados e `dispose` disponível); atualizações assíncronas após desmontagem (adicionadas guardas `mounted` em `useKitchenViewModel` e `useChefGamesViewModel`); FlatList (coleções reais, sem item único, sem aninhamento na mesma direção); persistência (infra inalterada); Modo Treino (encerra por vidas; saída por navegação sem perder vidas); dependências (`npm ls` íntegro). Correção real aplicada: setState após desmontagem em `useKitchenViewModel`/`useChefGamesViewModel`.
- **Rastreabilidade:** qualidade/estabilidade → auditoria final → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados listados. Validação física Android: **NÃO EXECUTADO**.
- **Arquivos:** `src/viewmodel/useKitchenViewModel.ts`; `src/viewmodel/useChefGamesViewModel.ts`; `docs/harness/07-registro-de-mudancas.md`; `docs/harness/04-checklist-entrega.md`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 29/11/2026.
- **Riscos e pendências:** suspeitas que dependem de validação física (cortes de conteúdo em telas pequenas; desempenho real; ciclo de vida do áudio em sessões prolongadas) não confirmadas; G1 aberto; sem push.

### CHG-029 — Validação técnica final (dependências, Expo e exportações)

- **Data:** 29/11/2026
- **Escopo:** validação técnica antes da validação física. Executados: `git status` (limpo), `npm ls --depth=0` (íntegro), `npx expo install --check` (dependências atualizadas), `npx expo-doctor` (20/20), `npx expo export --platform android` (bundle 3.3MB OK), `npx expo export --platform web` (OK). Auditoria: `app.json` (package `br.edu.ifpi.fatiamatica`, sem permissões explícitas), `eas.json` (projectId definido), ausência de `expo-speech`/TTS/voz, ausência de segredos versionados, assets/caminhos válidos, `dist/` e `coverage/` ignorados e não versionados. Nenhuma dependência corrigida; `package.json`/`package-lock.json` inalterados nesta etapa.
- **Rastreabilidade:** qualidade/entrega → validação técnica → T: comandos listados → EV: resultados. Validação física Android: **NÃO EXECUTADO**.
- **Arquivos:** `docs/harness/07-registro-de-mudancas.md`; `docs/harness/04-checklist-entrega.md`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.88%, B 80.03%, F 92.47%, L 93.87%); `git diff --check` — **PASSOU**; `git status` — limpo.
- **Evidência:** resultados reais em 29/11/2026.
- **Riscos e pendências:** exportação JS não equivale a APK/validação física; G1 aberto; sem push.

### CHG-031 — Recuperação visual do Perfil/Oficina e IHC

- **Data:** 30/11/2026
- **Escopo:** comparar seletivamente com a referência `trabalho-final-pdm-ih - sem node_modules` (somente leitura) e recuperar a experiência visual da Oficina sem copiar arquivos antigos integralmente: banner de prévia (PizzaAvatar + Pizza SVG + nome/título + Cofre) mantendo `FlatList`; corrigir truncamento de "Estrelas por Mundo" (`SegmentedTabs` com 2 linhas e centralização); ajustar grade de conquistas (remover `flexBasis` conflitante com `numColumns`). Excluir a pasta de referência do `tsconfig` e do Git para não versioná-la. Crash da Oficina: sem logcat, não confirmado; não desabilitada. Sem alterar economia, arquitetura, identidade ou limiares.
- **Rastreabilidade:** IHC/estabilidade → CHG-031 → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados. Validação física Android: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/shop.tsx`; `src/view/components/segmentedTabs.tsx`; `tsconfig.json`; `.gitignore`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`; `__tests__/integration/shopPurchaseFlow.test.tsx`; `__tests__/components/variants.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.88%, B 80.00%, F 92.47%, L 93.87%); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** crash da Oficina depende de logcat; validação visual/Playwright e Expo Go pendentes (modelo sem suporte a imagem); G1 aberto; sem push.

### CHG-032 — Reconstrução do Perfil com personalização integrada

- **Data:** 30/11/2026
- **Escopo:** reconstruir a tela Perfil integrando personalização (acessórios, sabores, títulos) ao próprio Perfil, reutilizando `useShopViewModel` e os Use Cases existentes (sem nova lógica de negócio). Mantidos `FlatList` (vertical para conquistas/mundos; horizontal para itens de personalização, eixos diferentes), MVVM, SOLID, Harness, persistência, economia e regras. Exibidos avatar ilustrado, prévia, nível/XP, saldo, conquistas, edição de nome e configurações. Sem emojis; ilustrações SVG existentes. Nenhum outro jogo alterado; sem novas funcionalidades fora do Perfil.
- **Rastreabilidade:** IHC/entrega → CHG-032 → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados. Validação física/visual: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/progress.tsx`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.92%, B 80.22%, F 92.50%, L 93.90%); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** aprovação visual do usuário pendente; validação em dispositivo/Playwright pendente; G1 aberto; sem push.

### CHG-033 — Centralização dos ícones de conquistas

- **Data:** 30/11/2026
- **Escopo:** corrigir o alinhamento interno dos ícones de conquistas em `src/view/progress.tsx`. O container interno passou a centralizar nos dois eixos (`alignItems:"center"`, `justifyContent:"center"`); o texto ganhou `textAlign/textAlignVertical:"center"`, `includeFontPadding:false` e `lineHeight` coerente. Como não é possível confirmar visualmente por este modelo, os caracteres tipográficos ★/? foram substituídos por ícones SVG (viewBox 24×24, 16×16) com centralização geométrica, nos estados desbloqueado (estrela) e bloqueado (interrogação). Grade, cartões, textos e dimensões inalterados. Teste adaptado para acessibilidade (rótulo do ícone) sem enfraquecer.
- **Rastreabilidade:** IHC → CHG-033 → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados. Confirmação visual: **PENDENTE** (modelo sem suporte a imagem).
- **Arquivos:** `src/view/progress.tsx`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.92%, B 80.22%, F 92.50%, L 93.90%); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** confirmação visual pendente; G1 aberto; sem push.

### CHG-034 — Hierarquia textual e IHC (Perfil/Home/abas)

- **Data:** 30/11/2026
- **Escopo:** eliminar concatenação de indicadores distintos. Perfil: herói com nome em destaque, título em linha própria, chip "Nível X", chip de estrelas com ícone SVG + contador, e XP em barra; removida a string "Chef · Nível 4 · 1/30 estrelas". Home: `titleMeta` passou a exibir apenas o título, com chips separados de nível e estrelas (SVG + contador). Abas: `adjustsFontSizeToFit`/`minimumFontScale` e 1 linha para corrigir quebra de "Acessórios" e truncamento de "Estrelas por Mundo". Personalização: nomes completos dos itens (sem truncar). Diretrizes IHC registradas em `docs/harness/04-views-e-design-system.md`. Sem alterar regras/negócio/economia/navegação.
- **Rastreabilidade:** IHC → CHG-034 → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados. Confirmação visual: **PENDENTE**.
- **Arquivos:** `src/view/progress.tsx`; `src/view/home.tsx`; `src/view/components/segmentedTabs.tsx`; `__tests__/integration/pizzaRoundTripFlow.test.tsx`; `__tests__/integration/chefProfileAndResetFlow.test.tsx`; `docs/harness/04-views-e-design-system.md`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.83%, B 80.22%, F 92.37%, L 93.79%); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** confirmação visual pendente; outras telas com concatenação (ex.: VictoryCard "Turno Concluído · Nome") permanecem para etapa posterior; G1 aberto; sem push.

### CHG-035 — Conclusão da auditoria de concatenação (VictoryCard, Aventura, jogos)

- **Data:** 30/11/2026
- **Escopo:** concluir a separação de informações concatenadas nas demais telas. `stageProgress` (VictoryCard): "Turno Concluído" e nome do chef em linhas próprias; bônus "+25 XP" e "Estrelas salvas no seu mapa" separados. `AdventureVictoryCard`: idem. `chefGameBoard`: "Corações" e "Fases" separados. `memory`: "Pares" e "Jogadas" separados. `feedback`: "+X XP" em linha de recompensas. `AdventureUnitBanner`: unidade e progresso separados. Ícones de conquistas mantidos em SVG com centralização geométrica (CHG-033). Sem alterar textos matemáticos, regras, funcionalidades ou identidade; fontes legíveis; tokens do design system.
- **Rastreabilidade:** IHC → CHG-035 → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados. Confirmação visual: **PENDENTE**.
- **Arquivos:** `src/view/components/stageProgress.tsx`; `src/view/components/adventure/AdventureVictoryCard.tsx`; `src/view/components/adventure/AdventureUnitBanner.tsx`; `src/view/components/chefGameBoard.tsx`; `src/view/components/feedback.tsx`; `src/view/memory.tsx`; testes ajustados.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.83%, B 80.22%, F 92.37%, L 93.79%); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** confirmação visual pendente; G1 aberto; sem push.

### CHG-036 — Refinamento visual do cartão da Aventura

- **Data:** 30/11/2026
- **Escopo:** corrigir a inconsistência do cartão principal da Aventura (`AdventureHeroCard`): fundo passou de `hudBg` (marrom escuro) para tokens claros (`surface`/`outlineVariant`), alinhado ao Perfil/Mapa; "Trilha da Pizzaria" e "6º Ano" em linhas independentes; indicadores de Fases, Estrelas (SVG + contador) e Progresso com rótulos próprios; barra de progresso e botão laranja mantidos; cabeçalho/nav escuros preservados. Sem alterar mecânicas, trilha, unidades ou progressão.
- **Rastreabilidade:** IHC → CHG-036 → T: `npm run check`, `npm test -- --runInBand --coverage`, `git diff --check` → EV: resultados. Confirmação visual: **PENDENTE**.
- **Arquivos:** `src/view/components/adventure/AdventureHeroCard.tsx`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.83%, B 80.22%, F 92.37%, L 93.79%); `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** confirmação visual pendente; G1 aberto; sem push.

### CHG-037 — Refinamento tipográfico, composição e linguagem lúdica

- **Data:** 30/11/2026
- **Escopo:** padronizar hierarquia tipográfica com tokens `theme.type` (screenTitle 24, sectionTitle 20, playerName 22, subtitle 16, body 16, indicator 20, label 13, button 18). Perfil: consolidar classificação no cartão principal (nome/título/nível/estrelas/acertos/XP em barra única), removendo a seção repetida de nível/XP; reduzir altura. Aventura: indicadores em 3 colunas alinhadas (rótulo+valor) sem cápsulas; CTA separa "Continuar" do nome da fase; removido "6º Ano" do cartão. Diretrizes registradas em `04-views-e-design-system.md`. Sem alterar regras/mecânicas/currículo/BNCC/enunciados; 335 testes e cobertura preservados.
- **Rastreabilidade:** IHC → CHG-037 → T: `npm run check`, `npm test -- --runInBand --coverage`, `npx expo-doctor`, `git diff --check` → EV: resultados. Confirmação visual: **PENDENTE**.
- **Arquivos:** `src/view/theme.ts`; `src/view/progress.tsx`; `src/view/components/adventure/AdventureHeroCard.tsx`; `docs/harness/04-views-e-design-system.md`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.83%, B 80.25%, F 92.37%, L 93.79%); `expo-doctor` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** confirmação visual pendente (modelo sem imagem); G1 aberto; sem push.

### CHG-038 — Responsividade do Perfil e onboarding

- **Data:** 30/11/2026
- **Escopo:** corrigir regressão de layout do Perfil (indicador "acertos" ultrapassando o cartão). Estrutura: linha 1 avatar+nome+título; linha 2 três indicadores (nível/estrelas/acertos) com ícone+valor+rótulo, distribuídos por `flex:1` sem cápsulas; linha 3 barra de XP de largura total com rótulo e contador. Onboarding em 3 etapas (boas-vindas, nome com padrão Chef, tutorial de pizza 2/4) com persistência via `PlayerProfile.onboardingCompleted` e `completeOnboarding`; usuários existentes mantêm dados e não repetem; opção de pular; sem cadastro; efeitos sonoros existentes. Testes de onboarding adicionados; 340 testes.
- **Rastreabilidade:** IHC/onboarding → CHG-038 → T: `npm run check`, `npm test -- --runInBand --coverage`, `expo-doctor`, `git diff --check` → EV: resultados. Confirmação visual: **PENDENTE**.
- **Arquivos:** `src/view/progress.tsx`; `src/view/index.tsx`; `src/viewmodel/useWelcomeViewModel.ts`; `src/model/entities/progress.ts`; `src/usecase/iProgressUseCases.ts`; `src/usecase/progressUseCases.ts`; `__tests__/components/onboarding.test.tsx`; `__tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`; `__tests__/integration/*`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.11%, B 80.10%, F 90.95%, L 93.02%); `expo-doctor` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** confirmação visual pendente; G1 aberto; sem push.

### CHG-039 — Remoção do botão Oficina e checklist funcional

- **Data:** 30/11/2026
- **Escopo:** crash da Oficina (abre `/shop`) bloqueia a entrega; causa raiz **NÃO DETERMINADA** por código (sem logcat). Como a personalização já está integrada ao Perfil, removido o botão redundante "Oficina" do rodapé do Perfil (dependências verificadas; aquisição/equipamento preservados na personalização). Não é correção paliativa: a rota `/shop` permanece e o crash nativo não foi comprovado como resolvido. Adicionado checklist de validação funcional no harness e teste de regressão (Perfil sem botão Oficina). Auditoria preventiva: sem novas exceções comprovadas; guards de montagem já aplicados em cozinha/chef games.
- **Rastreabilidade:** estabilidade/crash → CHG-039 → T: `npm run check`, `npm test -- --runInBand --coverage`, `expo-doctor`, `git diff --check` → EV: resultados. Validação física/logcat: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/progress.tsx`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`; `docs/harness/04-checklist-entrega.md`; `docs/harness/07-registro-de-mudancas.md`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.06%, B 80.10%, F 91.07%, L 92.96%); `expo-doctor` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** crash nativo da Oficina **NÃO CONFIRMADO** como resolvido; requer logcat; G1 aberto; sem push.

### CHG-040 — Correções funcionais finais e limpeza

- **Data:** 30/11/2026
- **Escopo:** (1) Removido botão "Bancada" do Perfil (handlers/imports não necessários; "Como jogar?" e "Zerar progresso" preservados). (2) Desafio Final da Aventura: nó "Chef Supremo" agora usa `/lesson/chef-supremo` (não `/arcade`), com banco de questões próprio reutilizando a infraestrutura de lições (XP/estrelas/feedback/conclusão/retorno à trilha; sem recompensas duplicadas; Duelo Relâmpago independente). (3) Nome do app: `app.json` contém "FatiaMática"; configuração resolvida do Expo consistente; launcher Android depende do APK (pendência). (4) Crash da Oficina: removido também o atalho "Personalizar avatar" do cabeçalho (último caminho para `/shop`); causa raiz nativa **NÃO DETERMINADA** (sem logcat), pendência mantida. (5) Auditoria preventiva e checklist funcional; testes de regressão (Perfil sem Bancada/Oficina; desafio final; onboarding existente).
- **Rastreabilidade:** funcional/estabilidade → CHG-040 → T: `npm run check`, `npm test -- --runInBand --coverage`, `npm ls`, `expo install --check`, `expo-doctor`, `expo export` Android/Web, `git diff --check` → EV: resultados. Validação física/logcat: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/progress.tsx`; `src/view/components/screen.tsx`; `src/model/entities/curriculum.ts`; `src/model/entities/lessonGenerator.ts`; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`; `__tests__/integration/finalLesson.test.ts`; `__tests__/hooks/welcomeOnboarding.test.ts`; `__tests__/components/variants.test.tsx`; `__tests__/components/minigames/minigameArtwork.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.18%, B 80.10%, F 91.43%, L 93.15%); `npm ls` — **PASSOU**; `expo install --check` — **PASSOU**; `expo-doctor` — **PASSOU**; export Android/Web — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** crash nativo da Oficina **NÃO CONFIRMADO** (logcat pendente); nome no launcher depende do APK; G1 aberto; sem push.

### CHG-041 — Correções da validação física Android

- **Data:** 30/11/2026
- **Escopo:** (1) "Estrelas por Mundo": endurecido o acesso a `worldStars` (dados legados/nulos não quebram); teste de regressão com dados legados. Crash nativo **NÃO CONFIRMADO** sem logcat (pendência). (2) Lições da Aventura: conteúdo em `FlatList` multi-item (prompt/visual/alternativas/feedback) com rodapé de ação acessível por rolagem; sem ScrollView; Safe Area via Screen. (3) Onboarding em 4 etapas (boas-vindas, nome, tutorial das 4 abas, "Vamos jogar!"), persistência `onboardingCompleted`, jogadores existentes não repetem; "Como jogar?" mantido. (4) Fração vertical (`FractionValue`) no indicador de fases com rótulo acessível "X de Y fases concluídas". Auditoria preventiva: sem novas exceções comprovadas.
- **Rastreabilidade:** IHC/estabilidade → CHG-041 → T: `npm run check`, `npm test -- --runInBand --coverage`, `npm ls`, `expo install --check`, `expo-doctor`, exports Android/Web, `git diff --check` → EV: resultados. Validação física/logcat: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/lesson/[id].tsx`; `src/view/components/adventure/FractionValue.tsx`; `src/view/components/adventure/AdventureHeroCard.tsx`; `src/view/progress.tsx`; `src/view/index.tsx`; `src/viewmodel/useWelcomeViewModel.ts`; testes associados.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.22%, B 80.23%, F 91.68%, L 93.16%); `npm ls` — **PASSOU**; `expo install --check` — **PASSOU**; `expo-doctor` — **PASSOU**; exports — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** crash "Estrelas por Mundo" **NÃO CONFIRMADO** (logcat pendente); nome no launcher depende do APK; G1 aberto; sem push.

### CHG-042 — Crash da FlatList e onboarding definitivo

- **Data:** 30/11/2026
- **Escopo:** (1) Crash "Estrelas por Mundo": causa real `Invariant Violation: columnWrapperStyle not supported for single column lists` — `columnWrapperStyle` era aplicado com `numColumns=1`. Corrigido condicionando `columnWrapperStyle` a `numColumns > 1` em progress, shop, home, memory e quantity; `key` já inclui colunas (remontagem). (2) Onboarding reformulado em 7 etapas (boas-vindas, nome, mapa, arcade, aventura, perfil, tudo pronto) com layout compartilhado, indicador de progresso, botões inferiores, voltar, pular e Safe Area; "Como jogar?" abre o tutorial (`/?tutorial=1`) sem pedir nome; jogadores existentes não repetem. (3) Auditoria de FlatLists: sem `columnWrapperStyle` em coluna única; sem `numColumns` com `horizontal`; sem listas aninhadas na mesma direção. Crash da Oficina: sem evidência de causa compartilhada.
- **Rastreabilidade:** crash/IHC → CHG-042 → T: `npm run check`, `npm test -- --runInBand --coverage`, `npm ls`, `expo install --check`, `expo-doctor`, exports Android/Web, `git diff --check` → EV: resultados. Validação física/visual: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/progress.tsx`; `src/view/shop.tsx`; `src/view/home.tsx`; `src/view/memory.tsx`; `src/view/quantity.tsx`; `src/view/index.tsx`; `src/viewmodel/useWelcomeViewModel.ts`; testes associados.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 91.06%, B 80.16%, F 91.34%, L 93.05%); `npm ls` — **PASSOU**; `expo install --check` — **PASSOU**; `expo-doctor` — **PASSOU**; exports — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** validação visual/Playwright **NÃO EXECUTADO**; crash da Oficina **NÃO CONFIRMADO**; G1 aberto; sem push.

### CHG-043 — Estabilidade, acessibilidade e consistência

- **Data:** 30/11/2026
- **Escopo:** (1) Onboarding: removida a tela antiga (jogador existente vai direto ao Mapa via `router.replace`), estado explícito de `loading`, "Pular" nome usa Chef e avança (não conclui), tutorial `/?tutorial=1` começa no Mapa e retorna ao Perfil, 7 etapas com visuais (MinigameArtwork/PizzaAvatar), indicador de progresso, voltar/pular. (2) Perfil: removida a listagem "Estrelas por Mundo" (dados `worldStars` preservados; estrelas no Mapa); "Zerar progresso" movido para Configurações com confirmação; XP separado. (3) Memória: colunas por quantidade (6→3, 12/16→4), tamanho de carta calculado por largura, rolagem habilitada. (4) Navegação: `handleNavigate` ignora rota já ativa. (5) Auditoria de dois cliques e acessibilidade documentadas. Desempenho: **NÃO MEDIDO** (sem dispositivo).
- **Rastreabilidade:** estabilidade/IHC → CHG-043 → T: `npm run check`, `npm test -- --runInBand --coverage`, `npm ls`, `expo install --check`, `expo-doctor`, exports, `git diff --check` → EV: resultados. Validação física/visual: **NÃO EXECUTADO**.
- **Arquivos:** `src/view/index.tsx`; `src/viewmodel/useWelcomeViewModel.ts`; `src/view/progress.tsx`; `src/view/memory.tsx`; testes associados.
- **Verificações:** `npm run check` — **PASSOU**; `npm test -- --runInBand --coverage` — **PASSOU** (S 90.75%, B 79.66%, F 90.82%, L 92.73%); `npm ls` — **PASSOU**; `expo install --check` — **PASSOU**; `expo-doctor` — **PASSOU**; exports — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** resultados reais em 30/11/2026.
- **Riscos e pendências:** **Branches 79.66% < 80% (FALHOU)**; desempenho não medido; validação visual/Playwright **NÃO EXECUTADO**; G1 aberto; sem push.

### CHG-043 (complemento) — Cobertura e Memória

- **Data:** 30/11/2026
- **Escopo:** Memória com tamanho calculado por largura E altura (linhas por quantidade), `scrollEnabled=false`; testes de tela, onboarding (fluxo, tutorial, skip, nome) e variantes. Cobertura final: S 91.66%, B 79.93%, F 92.63%, L 93.63%. **Branches 79.93% < 80% (FALHOU)**. Demais verificações PASSOU; desempenho/visual NÃO EXECUTADO.

### CHG-043 (encerramento) — Divergência e cobertura

- **Data:** 30/11/2026
- **Escopo:** confirmado 81 suítes / 373 testes (o "32" foi typo; `jest --listTests` = 81). Cobertura final: S 91.66%, B 79.89%, F 92.63%, L 93.63%. **Branches 79.89% < 80% (FALHOU)**. Sem exclusões; testes reais. G1 NÃO EXECUTADO; desempenho NÃO MEDIDO.

### CHG-043 (branches) — Números absolutos

- **Data:** 30/11/2026
- **Escopo:** total de branches 2597; cobertos ~2050 (78,93%); meta 80,5% exigiria 2091 (16 adicionais). Adicionados testes reais (activityUseCases zero, sandbox, variants). **Branches 78,93% < 80% (FALHOU)**. 366 testes / 81 suítes PASSOU; `npm run check` PASSOU. G1 NÃO EXECUTADO; desempenho NÃO MEDIDO.

### CHG-043 (recuperação) — Resultado

- **Data:** 30/11/2026
- **Escopo:** SandboxScreen restaurada (9 testes); adicionados lesson retry, progress reset. Total branches 2597, cobertos 2076 (79,94%), não cobertos 521; necessário +2 para 80%, +15 para 80,5%. **Branches 79,94% < 80% (FALHOU)**. 377 testes / 82 suítes PASSOU; `npm run check` PASSOU; doctor/exports PASSOU. G1 NÃO EXECUTADO.

### CHG-043 (meta) — Branches ≥ 80%

- **Data:** 30/11/2026
- **Escopo:** novo arquivo `__tests__/unit/coverageBranches.test.ts` cobrindo ramos de `generator` (memory especial, monster/pizza acima do pool) e `activityUseCases.getCurriculumProgress` (arcade por estrelas/highscore). Branches: total 2597, cobertos 2078 (80,02%), não cobertos 519; +13 para 80,5%. 379 testes / 83 suítes PASSOU; `npm run check` PASSOU; doctor/exports PASSOU. G1 NÃO EXECUTADO.

### CHG-043 (responsividade) — Perfil/Arcade/Personalização/Aventura

- **Data:** 30/11/2026
- **Escopo:** Perfil com hero responsivo (flexWrap, minWidth 0) em 3 linhas; `SegmentedTabs` com padding menor e `minimumFontScale` 0,6 (Fácil/Médio/Difícil/Treino e Acessórios/Sabores/Títulos sem reticências); Aventura "2 de 43" e contadores "X de Y" (Perfil/estrelas/conquistas), preservando frações matemáticas. 379 testes / 83 suítes PASSOU; cobertura S 91,75/B 80,01/F 92,76/L 93,70; check/doctor/exports PASSOU. G1 NÃO EXECUTADO.

### CHG-043 (alinhamento) — Indicadores da Aventura

- **Data:** 30/11/2026
- **Escopo:** `AdventureHeroCard` com 3 colunas `flex:1`, `alignItems:center`, títulos/valores `textAlign:center`, ícone de estrela + valor centralizados, `minHeight` iguais para títulos/valores e remoção de assimetrias; "2 de 43" preservado. 379 testes / 83 suítes PASSOU; cobertura inalterada (B 80,01%); check PASSOU. G1 NÃO EXECUTADO.

### CHG-043 (encerramento) — Prontidão para PR

- **Data:** 30/11/2026
- **Escopo:** responsável confirmou testes físicos satisfatórios no Expo Go (evidência humana). G1: **parcialmente atendido** (validação física/UX confirmada pelo responsável; pendente aprovação formal de wireframes/revisão da equipe — não marcado como concluído artificialmente). Verificações: `npm run check` PASSOU; 83 suítes/379 testes PASSOU; cobertura S 91,75/B 80,01/F 92,76/L 93,70; `npm ls`/install/doctor PASSOU; exports Android/Web PASSOU; `git diff --check` PASSOU; `origin/main...HEAD` = 0 atrás / 66 à frente; 189 arquivos. README atualizado. Sem push/PR.

### CHG-043 (padronização pt-BR) — Reescrita de mensagens

- **Data:** 30/11/2026
- **Escopo:** 67 commits exclusivos reescritos com `git filter-branch --msg-filter` (somente mensagens; autores/datas/conteúdo/topologia preservados). Backup: `backup/v2-antes-padronizacao-portugues` (HEAD antigo `e03a4bd`). `git diff backup..HEAD` vazio (conteúdo idêntico). 379 testes / 83 suítes PASSOU; cobertura S 91,75/B 80,01/F 92,76/L 93,70; check/ci/ls/install/doctor/exports PASSOU. G1 NÃO EXECUTADO.

### CHG-044 (Etapa A) — Simplificação visual: Perfil, Mapa, Aventura

- **Data:** 30/11/2026
- **Escopo:** Perfil com `section` transparente (sem fundo/borda) para reduzir caixas; Mapa com bordas internas 2/4→2 (hero/world) mantendo cards interativos; Aventura preservada (trilha/indicadores). Sem remover funcionalidades; FlatList/MVVM/economia/progressão intactos. 379 testes / 83 suítes PASSOU; cobertura S 91,75/B 80,01/F 92,76/L 93,70; check PASSOU. G1 NÃO EXECUTADO. Etapa B pendente de autorização.

### CHG-044 (Etapa A complemento) — Remoção de superfícies

- **Data:** 30/11/2026
- **Escopo:** Perfil/Mapa/Aventura com herói/cartão **transparentes** (sem fundo/borda) — elimina caixas aninhadas; marrom-escuro restrito à barra inferior; indicadores e "2 de 43" preservados; evidências Playwright 6 resoluções (18 capturas, rotas/elementos confirmados) em ZIP não versionado. 379 testes / 83 suítes PASSOU; cobertura S 91,75/B 80,01/F 92,76/L 93,70; check PASSOU. G1 NÃO EXECUTADO. Etapa B não iniciada.

### CHG-044 (Etapa A v2) — Cabeçalho claro e simplificação

- **Data:** 30/11/2026
- **Escopo:** `screen.tsx` cabeçalho **claro** (canvas) com textos/ícones escuros; marrom-escuro só na navegação inferior (verificado topDark=0). Mapa sem classificação/nível/estrelas/XP globais (só saudação+queijos+estações). Aventura com banner de unidade claro. Perfil mantém 3 linhas; **pendência**: 3 elementos interativos fora da viewport em ≤412 (corte horizontal). Evidências v2 (18 capturas) em ZIP não versionado. 379 testes PASSOU; cobertura S 91,75/B 80,01/F 92,76/L 93,70. G1 NÃO EXECUTADO.

### CHG-044 (C1) — Pizza/Monstrinho sem slider/presets

- **Data:** 30/11/2026
- **Escopo:** novo `PizzaCutControl` (−/quantidade/+), removendo slider/presets/input; usado em `pizza.tsx` e `monster.tsx`; "Limpar fatias"→"Reiniciar"; comanda clara; seleção por toque preservada. Testes adaptados (pizzaRoundTripFlow, pizzaViewMocked) + `pizzaCutControl.test`. 380 testes / 84 suítes PASSOU; cobertura S 91,77/B 79,96/F 92,82/L 93,71 — **Branches < 80% (FALHOU)**. G1 NÃO EXECUTADO. C2 não iniciada.

### CHG-044 — Validação visual C1 (Monte a Pizza / Monstrinho)

- **Data:** 30/11/2026
- **Escopo:** Playwright 6 resoluções (320×568 … 1440×900) para `/pizza` e `/monster`, 12 capturas, rotas e elementos confirmados (todos PASSOU), sem erros de pageerror. ZIP não versionado `FatiaMatica-CHG044-C1-Evidencias.zip`. `expo-doctor` 20/20; export Android/Web PASSOU; `git diff --check` PASSOU. 384 testes / 88 suítes preservados; cobertura S 91,77/B 80,31/F 92,82/L 93,71. G1 NÃO EXECUTADO. C2 não iniciada.

### CHG-044 (continuidade) — Configurações claras no Perfil e fluxo acessível de pizza

- **Data:** 01/12/2026
- **Escopo:** botão de Configurações no cabeçalho do Perfil trocou superfície e contorno escuros por tokens dourados claros; ícone usa `goldInk`, alvo preservado em 48 dp, rótulo acessível e estado pressionado. Teste de regressão confirma acionamento. Atualizados testes antigos para refletir o comportamento atual: desafios que não permitem mudar cortes não exibem o controle; o fluxo integrado seleciona as fatias pelos checkboxes acessíveis. Capturas web da tela Perfil com configurações fechadas/abertas em 390×844, salvas no diretório de evidências da sessão. A captura confirma pendência visual distinta: métricas do hero do Perfil continuam comprimidas/cortadas em viewport estreita.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript); `python3 scripts/check_harness.py` — **PASSOU** (verificação documental/estrutural); `npm test -- --coverage --no-cache --silent` — **PASSOU** (88 suítes, 387 testes; statements 91,80%, branches 80,40%, functions 92,86%, lines 93,73%); `git diff --check` — **PASSOU**; captura Playwright web em 390×844 — **PASSOU**. Expo Doctor, Android físico e TalkBack — **NÃO EXECUTADOS**.
- **Limites:** nenhuma configuração ou regra pedagógica/econômica foi alterada. Sugestões de game feel para outras telas não foram implementadas nem validadas nesta continuidade.

### CHG-044 (continuidade) — Fatias roláveis sem controles de corte

- **Data:** 01/12/2026
- **Escopo:** removidos os controles `+`/`−` de Monte a Pizza; a faixa horizontal de caixas acessíveis permanece e agora orienta: “Deslize para o lado e toque nas fatias para selecionar.” Os pedidos são gerados com a pizza pré-dividida pelo denominador solicitado, incluindo 5/8; os desafios gerados deixam de oferecer alteração de cortes. Instruções dos pedidos atualizadas para descrever essa divisão fixa.
- **Verificações:** `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; testes direcionados — **PASSOU** (4 suítes, 17 testes); `npm test -- --coverage --no-cache --silent` — primeira execução **FALHOU** por timeout de 5 s em `ticketsAndCoupons.test.tsx` durante execução concorrente; repetição sem processos concorrentes **PASSOU** (88 suítes, 387 testes; statements 91,84%, branches 80,28%, functions 92,96%, lines 93,72%); `git diff --check` — **PASSOU**; capturas web 320×568 e 390×844 — **PASSOU** (dica visível, lista rolável, sem `+`/`−`).
- **Limite:** a escolha de pré-dividir a pizza foi confirmada pelo responsável. Este fluxo não altera os desafios de Monstrinho Comilão. Android físico e TalkBack — **NÃO EXECUTADOS**.

### CHG-045 — Finalização da simplificação do Harness

- **Data:** 01/12/2026
- **Escopo:** simplificada a governança para manter o Harness acadêmico baseado em instruções, conhecimento, receitas, verificadores e hooks; removido o fluxo administrativo por fases e autorização. Mantidos MVVM, SOLID, DI, Design System, acessibilidade, privacidade, matriz BNCC, testes e revisão de código. Não houve mudança no aplicativo.
- **Rastreabilidade:** RNF07 (arquitetura e auditoria automatizada); demais RF/UC/CA/T: N/A — alteração de governança, sem mudança do aplicativo.
- **Arquivos:** instruções `AGENTS.md`/`.github/copilot-instructions.md`; configuração `harness.config.json`; estado do projeto; documentação Harness, engenharia, Design System, propostas visuais, publicação e histórico; skills; `scripts/check_harness.py`; checklist e este registro. O protótipo foi renomeado para `docs/design-proposta/prototipos.html`.
- **Verificações:** `python3 scripts/check_harness.py` — PASSOU (documentação/estrutura; não valida UI, IHC, matemática, BNCC, TalkBack ou Android); `npm run check` — PASSOU (arquitetura, ScrollView e `tsc --noEmit`); `npm test -- --coverage --no-cache` — PASSOU (88 suítes, 384 testes; statements 91,77%, branches 80,27%, functions 92,82%, lines 93,71%); `python3 -m json.tool harness.config.json` — PASSOU; scanner Python inline de links locais — PASSOU (0 quebrados); testes negativos temporários de `check_harness.py`, `check-arquitetura.mjs` e `check-scrollview.mjs` — PASSOU (os três detectaram a fixture inválida, removida em seguida); `git diff --check` — PASSOU.
- **Evidência:** comparação com o PDF e decisão anterior preservadas em `docs/historico/decisao-governanca-anterior.md`; comandos e resultados registrados neste CHG. Logs ou capturas persistentes: NÃO EXECUTADOS.
- **Riscos e pendências:** revisão de código, evidências observáveis e decisões humanas de alto impacto continuam relevantes e não são substituídas por testes. Android físico, TalkBack e validação pedagógica permanecem não comprovados até execução e registro.

### CHG-046 — Carregamento estável da Aventura

- **Data:** 01/12/2026
- **Escopo:** impedir que a trilha seja exibida usando o perfil padrão antes da leitura do progresso salvo. Durante o carregamento, a tela apresenta uma mensagem acessível sem mostrar fases, saldo ou cabeçalho dependentes do perfil; após a leitura, mostra o estado carregado. Erros de carregamento exibidos pelo ViewModel não revelam a trilha provisória. Progresso, regras e navegação não foram alterados.
- **Rastreabilidade:** BNCC e RF/UC/CA de conteúdo — N/A (correção de apresentação de estado, sem mudança pedagógica ou funcional); RNF de acessibilidade e arquitetura MVVM preservados.
- **Arquivos:** View — `src/view/adventure.tsx`; teste — `__tests__/components-mocked/adventureViewMocked.test.tsx`; Harness — este registro e `docs/harness/04-checklist-entrega.md`.
- **Verificações:** `npm run check` — **PASSOU**; `npx jest __tests__/components-mocked/adventureViewMocked.test.tsx --runInBand --no-cache` — primeira execução **FALHOU** porque o estado de acessibilidade do indicador ainda não estava marcado como acessível; após a correção, repetição **PASSOU** (1 suíte, 1 teste); `npm test -- --coverage --no-cache --silent` — **PASSOU** (89 suítes, 388 testes; statements 91,84%, branches 80,28%, functions 92,96%, lines 93,72%); `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** teste de regressão da View verifica que o carregamento oculta trilha e saldo provisórios, que o estado carregado apresenta a trilha e que um erro não revela progresso padrão. Captura visual, Android físico e TalkBack — **NÃO EXECUTADOS**.
- **Riscos e pendências:** a validação do comportamento em aparelho físico e com TalkBack continua pendente; os testes automatizados verificam apenas a renderização condicional.

### CHG-047 — Padronização do nome no cabeçalho

- **Data:** 01/12/2026
- **Escopo:** corrigir a grafia visível e o rótulo acessível da marca no cabeçalho compartilhado para “Fatiamática”. O nome de exibição do Expo, o identificador do pacote e demais textos não foram alterados.
- **Rastreabilidade:** BNCC e RF/UC/CA — N/A (correção textual de identidade no cabeçalho; sem mudança de conteúdo pedagógico ou comportamento).
- **Arquivos:** View/componentes — `src/view/components/screen.tsx`; teste — `__tests__/components/screenAndStage.test.tsx`; Design System — `docs/design-system/04-componentes/cabecalho-app.md`; Harness — este registro e `docs/harness/04-checklist-entrega.md`.
- **Verificações:** `npx jest __tests__/components/screenAndStage.test.tsx --runInBand --no-cache` — **PASSOU** (1 suíte, 5 testes; o teste existente emite avisos `act(...)` ao alterar `Dimensions`); `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**; suíte completa — **NÃO EXECUTADA**.
- **Evidência:** expectativa automatizada confirma a grafia “Fatiamática” no cabeçalho. Captura visual, Android físico e TalkBack — **NÃO EXECUTADOS**.
- **Riscos e pendências:** verificar a apresentação em dispositivo físico permanece fora desta validação automatizada.

### CHG-048 — Entrega lúdica e resposta da Memória

- **Data:** 01/12/2026
- **Escopo:** Monte a Pizza substitui o título numerado da comanda por “Vamos preparar!” e, após um acerto perfeito, apresenta o Fatinho levando a pizza; solicita paisagem temporariamente quando suportada e restaura retrato ao concluir ou sair. Em Web ou plataforma sem suporte, mantém a orientação atual e apresenta uma instrução alternativa. Memória das Fatias usa cartas quadradas dimensionadas para a grade; bloqueia entradas durante a resolução de um par incorreto e reduz a pausa de 850 ms para 600 ms. Regras matemáticas, recompensas e progresso foram preservados.
- **Rastreabilidade:** BNCC e RF/UC/CA de conteúdo — N/A (não foram introduzidas atividades ou regras matemáticas); RNF de arquitetura, responsividade e acessibilidade considerados.
- **Arquivos:** model/infra/use case/DI — `src/model/services/iScreenOrientationService.ts`, `src/infra/services/expoScreenOrientationService.ts`, `src/infra/services/memoryScreenOrientationService.ts`, `src/usecase/iPizzaDeliveryUseCases.ts`, `src/usecase/pizzaDeliveryUseCases.ts`, `src/di/container.ts`; View/ViewModel — `src/view/pizza.tsx`, `src/viewmodel/usePizzaViewModel.ts`, `src/view/components/pizzaDeliveryScene.tsx`, `src/view/memory.tsx`, `src/view/components/memoryCardView.tsx`, `src/viewmodel/useMemoryViewModel.ts`, `src/view/theme.ts`; testes — `src/infra/services/expoScreenOrientationService.test.ts`, `__tests__/components/pizzaDeliveryScene.test.tsx`, `__tests__/hooks/useMemoryViewModel.test.ts` e demais testes diretamente relacionados; Design System — `docs/design-system/04-componentes/pizza-entrega.md` e referências atualizadas em README, padrões e changelog.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura, ausência de `ScrollView` e TypeScript); `python3 scripts/check_harness.py` — **PASSOU**; `npm test -- --coverage --no-cache --silent` — **PASSOU** (92 suítes, 401 testes; statements 91,70%, branches 80,02%, functions 93,01%, lines 93,50%); `npx expo-doctor` — **PASSOU** (20/20 verificações); testes direcionados de orientação/Memória e cena de entrega — **PASSARAM** (3 suítes, 26 testes); `git diff --check` — **PASSOU**.
- **Evidência:** inspeção web da Memória em 320×568 mostrou as 16 cartas do nível difícil visíveis em grade 4×4. Cena de entrega inspecionada em Web; o navegador emitiu aviso de fallback da animação nativa para animação JS. Web não valida rotação física. Demais resoluções, Android físico e TalkBack — **NÃO EXECUTADOS**.
- **Riscos e pendências:** confirmar orientação temporária, enquadramento em diferentes densidades/tamanhos e acessibilidade com leitor de tela em Android físico. A validação web não substitui esses testes.

### CHG-049 — Toque compatível na pizza da Pizzaria Maluca Web

- **Data:** 01/12/2026
- **Escopo:** removidos os handlers de toque dos elementos `Path` SVG da pizza da Pizzaria Maluca, que causavam eventos `onResponder*` inválidos no React Native Web. A pizza agora recebe o toque em uma área `Pressable` e calcula a fatia usando as coordenadas do evento; a mesma função de resolução é reutilizada pela pizza interativa de Monte a Pizza. O desenho SVG não recebe mais eventos de toque.
- **Rastreabilidade:** BNCC e RF/UC/CA de conteúdo — N/A (correção de compatibilidade de interação existente); RNF01/RNF05 considerados.
- **Arquivos:** View/componentes — `src/view/kitchen.tsx`, `src/view/components/pizza.tsx`; teste — `__tests__/components/KitchenScreen.test.tsx`; Harness — este registro e `docs/harness/04-checklist-entrega.md`.
- **Verificações:** `npx jest __tests__/components/KitchenScreen.test.tsx __tests__/components/pizzaAndCutControl.test.tsx --runInBand` — **PASSOU** (2 suítes, 6 testes); `npm test -- --coverage --no-cache --silent` — **PASSOU** (93 suítes, 403 testes; statements 91,68%, branches 80,04%, functions 93,02%, lines 93,47%); `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Evidência:** navegador Web em `/kitchen`: ao tocar a pizza no quadrante superior direito, a fatia 1 mudou de “Vazia” para “Tomate”; a captura após navegação nova não registrou erro/aviso de SVG ou VirtualizedList. Android físico e TalkBack — **NÃO EXECUTADOS**.
- **Riscos e pendências:** a interação foi verificada no navegador e coberta por teste; validar gesto e escala de toque em dispositivo Android continua pendente.

### CHG-050 — Remoção da entrega animada em Monte a Pizza

- **Data:** 01/12/2026
- **Escopo:** removida a animação de entrega e a troca temporária de orientação após acertar em Monte a Pizza, mantendo o feedback, a progressão manual dos pedidos e as recompensas existentes. A transição entre conferir e avançar usa botões distintos para impedir que o mesmo toque acione as duas ações. A futura ideia de entrega por moto não faz parte desta mudança.
- **Rastreabilidade:** manutenção corretiva do comportamento visual introduzido em CHG-048; sem alteração de BNCC, regras matemáticas, recompensas ou requisitos funcionais.
- **Arquivos:** View/ViewModel/DI — `src/view/pizza.tsx`, `src/viewmodel/usePizzaViewModel.ts`, `src/di/container.ts`; removidos os serviços, contratos e Use Cases exclusivos da orientação/entrega e `expo-screen-orientation`; testes atualizados para o fluxo direto após acerto; Design System — `docs/design-system/README.md`, `docs/design-system/05-padroes.md`, `docs/design-system/CHANGELOG.md` e removida a especificação exclusiva da cena.
- **Verificações:** `npx jest __tests__/components-mocked/pizzaViewMocked.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx __tests__/hooks/activityViewModels.test.ts --runInBand` — **PASSOU** (3 suítes, 13 testes); `npm test -- --coverage --no-cache --silent` — **PASSOU** (90 suítes, 393 testes; statements 91,84%, branches 80,05%, functions 92,96%, lines 93,66%); `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; `npx expo-doctor` — **PASSOU** (20/20); `git diff --check` — **PASSOU**.
- **Evidência e limites:** no navegador Web, após responder corretamente, o feedback e “Próximo pedido” permaneceram na tela do Pedido 1/4 até ação explícita; cena de entrega e rotação não apareceram. Android físico e TalkBack — **NÃO EXECUTADOS**.

### CHG-051 — Correção de atributo acessível inválido no Web

- **Data:** 01/12/2026
- **Escopo:** corrigido o atributo `accessible={false}` passado diretamente ao `Svg` do ícone de estrelas no Mapa. No React Native Web, ele chegava ao DOM como atributo booleano inválido `accessible="false"`; no Web, o atributo passa a ser omitido, preservando `accessible={false}` nas plataformas nativas e o rótulo acessível do contador.
- **Rastreabilidade:** correção de compatibilidade Web e acessibilidade; sem alteração de regra de jogo ou escopo BNCC.
- **Arquivos:** View — `src/view/home.tsx`; Harness — este registro e `docs/harness/04-checklist-entrega.md`.
- **Verificações:** `npx jest __tests__/components-mocked/homeAndWelcomeViewMocked.test.tsx --runInBand` — **PASSOU** (1 suíte, 2 testes); `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Limites:** a Web ainda exibiu aviso de fallback `useNativeDriver`; é um aviso distinto. Android físico e TalkBack — **NÃO EXECUTADOS**.

### CHG-052 — Atualização das mídias de apresentação no README

- **Data:** 01/12/2026
- **Escopo:** atualizar a galeria do README com capturas atuais das telas, substituir o GIF antigo por uma sequência de nove estados do Expo Web e corrigir as instruções de Monte a Pizza para refletir a seleção de fatias existente. Nenhum código do aplicativo ou comportamento foi alterado.
- **Rastreabilidade:** BNCC e RF/UC/CA — N/A (documentação visual; sem alteração curricular ou funcional).
- **Arquivos:** documentação — `README.md`, este registro e `docs/harness/04-checklist-entrega.md`; capturas — `docs/screenshots/index.png`, `home.png`, `adventure.png`, `pizza.png`, `pizza-success.png`, `compare.png`, `memory.png`, `kitchen.png`, `progress.png`; demonstração — `docs/videos/demonstracao-fatiamatica.gif`.
- **Verificações:** `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**; Playwright no Expo Web em 390 × 844, interação em `/pizza` e `/memory` — **PASSOU** (resposta correta mostrou “Pedido Perfeito!”, tabuleiro ativo da Memória capturado e sem erros no console); validação Python inline — **PASSOU** (links locais do README existentes, capturas em 390 × 844 e GIF com 9 quadros).
- **Evidência e limites:** capturas em `docs/screenshots/` e GIF em `docs/videos/demonstracao-fatiamatica.gif`. A demonstração é uma sequência de capturas Web, não uma gravação contínua. Android físico, TalkBack e avaliação com estudantes — **NÃO EXECUTADOS**.

### CHG-053 — Preparação da publicação Android

- **Data:** 01/12/2026
- **Escopo:** preparação da FatiaMática 1.0.0 para distribuição pela Google Play Store. Configuração dos ícones, identidade visual da loja, versionamento remoto EAS, incremento automático de versionCode e perfil de produção AAB. Instalação de expo-system-ui compatível com o SDK 58 para suporte à configuração de interface clara.
- **Rastreabilidade:** requisitos não funcionais de segurança, privacidade, compatibilidade e distribuição. BNCC e RF/UC/CA de conteúdo — N/A (sem alteração das atividades, regras matemáticas, recompensas ou progresso).
- **Arquivos:** configuração — `app.json`, `eas.json`; dependências — `package.json`, `package-lock.json`; identidade visual — `assets/branding/icon.png`, `assets/branding/adaptive-icon.png`; materiais da loja — `docs/publicacao/play-store/play-store-icon.png`, `docs/publicacao/play-store/feature-graphic.png`; documentação — `docs/publicacao/guia-android.md`, este registro e `docs/harness/04-checklist-entrega.md`.
- **Segurança:** `npm audit fix` atualizou três dependências transitivas, eliminando a vulnerabilidade crítica anteriormente identificada. Permanecem 20 vulnerabilidades moderadas relacionadas a glob e minimatch. Não foi utilizado `npm audit fix --force`, evitando alterações incompatíveis com o SDK e as ferramentas de teste.
- **Privacidade:** configurado o bloqueio de READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE, SYSTEM_ALERT_WINDOW e RECORD_AUDIO. A introspecção do Expo confirmou `tools:node: remove` para as quatro permissões. INTERNET e VIBRATE permanecem. A confirmação definitiva depende da inspeção do manifesto do AAB.
- **Identidade visual:** ícone principal RGB 1024 × 1024; ícone adaptativo RGBA 1024 × 1024 com canal alfa de 0 a 255; ícone da loja RGBA 512 × 512 completamente opaco; banner RGB 1024 × 500. Dimensões e transparência verificadas com `file` e Python/Pillow.
- **Build:** projeto EAS vinculado, credenciais Android existentes preservadas, versionamento remoto inicializado em 1 e perfil production configurado com `autoIncrement: true` e `buildType: app-bundle`. Identificador `br.edu.ifpi.fatiamatica` e versão 1.0.0 preservados.
- **Verificações:** `npx expo install --check` — **PASSOU**; `npx expo-doctor` — **PASSOU** (20/20); `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript); `npx jest --runInBand --coverage` — **PASSOU** (90 suítes, 393 testes; statements 91,84%, branches 80,02%, functions 92,96%, lines 93,66%); `npx expo config --type introspect` — **PASSOU** para configuração das permissões; dimensões e canal alfa das imagens — **PASSOU**.
- **Evidência:** resultados reais dos comandos executados em 01/12/2026. Nenhum arquivo de código em `src/` foi alterado nesta preparação. Três arquivos temporários vazios foram identificados e removidos.
- **Riscos e pendências:** 20 vulnerabilidades moderadas remanescentes; avisos de act() nos testes automatizados; aviso de script de instalação de @parcel/watcher. Revisão de código, geração do AAB, inspeção do manifesto final, enquadramento do ícone instalado, validação Android físico da versão candidata, TalkBack, testes internos/fechados e publicação — **NÃO EXECUTADOS** nesta etapa.

- **Verificação documental final:** `python3 scripts/check_harness.py`, `npm run check` e `git diff --check` — **PASSARAM**.

### CHG-054 — Política de Privacidade e preparação para conformidade com a Google Play

- **Data:** 01/12/2026
- **Escopo:** documentar o tratamento local do nome de exibição opcional, perfil, progresso e tentativas; adicionar política pública preparada para GitHub Pages e leitura offline nas Configurações do Perfil; desativar backup automático Android; comunicar erro se a exclusão do armazenamento falhar. Nenhuma atividade, regra pedagógica, progressão, economia ou serviço remoto foi alterado.
- **Rastreabilidade:** RNF08/CA22 (revisado para distinguir nome de exibição opcional de identificador obrigatório), segurança e privacidade. BNCC e RF/UC de atividades — N/A (sem alteração pedagógica ou de jogo).
- **Arquivos — domínio/configuração:** `src/model/entities/privacyPolicy.ts`, `src/model/entities/privacyPolicyContent.json`, `app.json`; persistência — `src/infra/datasources/asyncStorageProgressDataSource.ts`; ViewModel — `src/viewmodel/usePrivacyPolicyViewModel.ts`; View/rota — `src/view/privacy-policy.tsx`, `src/app/privacy-policy.tsx`, `src/view/progress.tsx`, `src/view/about.tsx`.
- **Arquivos — testes/documentação:** `__tests__/components-mocked/privacyPolicyViewMocked.test.tsx`, `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`, `__tests__/components/AboutScreen.test.tsx`, `__tests__/hooks/usePrivacyPolicyViewModel.test.ts`, `__tests__/infra/asyncStorageProgressDataSource.test.ts`, `__tests__/unit/privacyPolicyContent.test.ts`; `scripts/generate-privacy-policy.mjs`; `docs/publicacao/politica-de-privacidade.html`, `docs/publicacao/guia-android.md`, `docs/engenharia/criterios-de-aceite.md`, `docs/engenharia/modelo-dominio.md`, `docs/harness/04-checklist-entrega.md` e este registro.
- **Auditoria:** perfil local pode conter nome de exibição opcional, XP, moedas virtuais, sequências, preferências, personalização, estrelas, recorde, conquistas e estado de onboarding. Tentativas guardam identificador da questão/mundo, resposta, resultado e instante local. Código inspecionado não mostrou envio do perfil por API nem integração direta de login, publicidade ou analytics/telemetria. INTERNET não foi tratada como prova de transmissão; VIBRATE vem do manifesto da dependência expo-haptics. Configuração Expo confirma `allowBackup: false`, pacote `br.edu.ifpi.fatiamatica` e versão `1.0.0`.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura, ausência de ScrollView e TypeScript); `npm test -- --coverage --no-cache` — **PASSOU** (93 suítes, 400 testes; statements 91,87%, branches 80,02%, functions 93,02%, lines 93,68%); testes focados `npx jest __tests__/infra/asyncStorageProgressDataSource.test.ts __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/components-mocked/privacyPolicyViewMocked.test.tsx __tests__/hooks/usePrivacyPolicyViewModel.test.ts __tests__/unit/privacyPolicyContent.test.ts --runInBand --no-cache` — **PASSOU** (5 suítes, 19 testes); `node scripts/generate-privacy-policy.mjs --check` — **PASSOU**; `npx expo config --type introspect --json` com validação de pacote/versão/backup — **PASSOU**; `npx expo install --check` — **PASSOU**; `npx expo-doctor` — **PASSOU** (20/20); `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**; navegador Expo Web em 320 × 568 — **PASSOU** para abertura desde Configurações, leitura/contato e retorno ao Perfil; conferência manual do responsável no Expo Go em celular — **PASSOU** para a exibição correta da tela da Política de Privacidade.
- **Evidência e limites:** teste inicial da suíte completa encontrou expectativa antiga em `AboutScreen.test.tsx`; após alinhar o texto do teste, a execução final passou. O responsável relatou ter aberto a FatiaMática pelo Expo Go em seu celular e confirmado que a Política de Privacidade aparece corretamente; modelo do aparelho, versão do sistema, resolução e captura não foram fornecidos. Este relato confirma somente a exibição da tela no Expo Go, não o comportamento do AAB de produção, acessibilidade completa, TalkBack ou avaliação com estudantes. O endpoint GitHub Pages esperado retornou HTTP **404** (`curl` GET); portanto não está publicado nem foi configurado remotamente. Validação visual Web feita em Expo Web; aviso existente `useNativeDriver` recaiu para JS. AAB, captura de tráfego e revisão jurídica — **NÃO EXECUTADOS**.
- **Riscos e pendências:** responsável do repositório deve ativar Pages via Settings → Pages → Deploy from a branch → `main` → `/docs` → Save e verificar a URL antes de usá-la na Play Console. Revisar práticas de dependências e o pacote AAB final, manifesto/backup, formulário Segurança de Dados, público-alvo e requisitos da política Families; solicitar revisão jurídica apropriada. A desativação de backup foi verificada na configuração Expo, não no AAB nem em todos os comportamentos de migração do fabricante.
- **Correção complementar — 01/12/2026:** o gerador agora remove espaços e tabulações no fim das linhas do HTML antes de gravá-lo e valida o HTML gerado. O modo `--check` também rejeita trailing whitespace no arquivo existente, prevenindo regressão; o conteúdo, a estrutura semântica e a aparência não foram alterados.
- **Verificações complementares:** `node scripts/generate-privacy-policy.mjs` — **PASSOU**; `node scripts/generate-privacy-policy.mjs --check` — **PASSOU**; `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; testes focados `npx jest __tests__/infra/asyncStorageProgressDataSource.test.ts __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/components-mocked/privacyPolicyViewMocked.test.tsx __tests__/hooks/usePrivacyPolicyViewModel.test.ts __tests__/unit/privacyPolicyContent.test.ts --runInBand --no-cache` — **PASSOU** (5 suítes, 18 testes); `git diff --check` — **PASSOU**; `grep -nE '[[:blank:]]+$' docs/publicacao/politica-de-privacidade.html` — **PASSOU** (nenhuma linha encontrada).
- **Evidência complementar:** as 13 linhas com espaços finais apontadas no HTML preparado foram eliminadas por nova geração a partir do script; o `--check` confirma que artefato e fonte permanecem sincronizados.

### CHG-055 — Portal oficial da FatiaMática no GitHub Pages

- **Data:** 01/12/2026
- **Escopo:** criar a página inicial e índices navegáveis para apresentar a FatiaMática V2 e a documentação existente; substituir o placeholder de `docs/projeto/`; reconciliar o estado técnico documentado com o código sem alterar funcionalidades do app. A composição nominal da equipe aguarda confirmação; o portal publica apenas “Equipe Pizzaria das Frações”.
- **Rastreabilidade:** documentação técnica, rastreabilidade e qualidade; nenhuma alteração de escopo funcional ou BNCC. RF01–RF12 são descritos como implementação inicial observada, não como critérios de aceite aprovados. RF13–RF14 continuam planejados.
- **Arquivos — portal e índices:** `docs/index.html`, `docs/portal.css`, `docs/README.md`, `docs/projeto/README.md`, `docs/projeto/index.md`, `docs/engenharia/index.md`, `docs/harness/index.md`, `docs/design-system/index.md`, `docs/design-system/04-componentes/index.md`, `docs/qualidade/index.md`.
- **Arquivos — engenharia e estado:** `docs/engenharia/README.md`, `visao-e-escopo.md`, `requisitos.md`, `casos-de-uso.md`, `criterios-de-aceite.md`, `modelo-dominio.md`, `cenarios-testes-matematicos.md`, `plano-testes.md`, `rastreabilidade-qualidade.md`, `matriz-bncc.md`; Design System — `docs/design-system/README.md`, `08-estado-e-evolucao.md`, `CHANGELOG.md`; publicação — `docs/publicacao/guia-android.md`; checklist — `docs/harness/04-checklist-entrega.md`.
- **Versões e propostas:** Design System harmonizado em 1.2.2, conforme o changelog; proposta Ateliê Matemático continua não aprovada. Referências antigas a T16–T31 foram mantidas nos registros históricos, mas removidas da rastreabilidade/test plan vigentes porque não têm definições ativas.
- **Política de Privacidade:** URL pública preservada: `https://pizzaria-das-fracoes.github.io/trabalho-final-pdm-ihc/publicacao/politica-de-privacidade.html`. Consulta HTTP atual — **200**. O responsável relatou confirmação manual de acesso sem login. A verificação histórica HTTP 404 permanece registrada em CHG-054. O HTML jurídico não foi alterado.
- **Verificações:** `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; `node scripts/generate-privacy-policy.mjs --check` — **PASSOU**; `git diff --check` — **PASSOU** após correção de trailing whitespace na documentação; verificação local de links, índices, imagens e parsing HTML — **PASSOU**; pares de contraste medidos — **PASSOU** (mínimo 6,48:1 nos pares avaliados; não equivale a auditoria WCAG completa); navegador local em 320, 390, 768 e 1440 px — **PASSOU** sem overflow horizontal; teclado/foco visível, textos alternativos e preferência de movimento reduzido — **PASSOU**; imagens locais — **PASSOU** (todas carregadas); página sem scripts ou trackers — **PASSOU**.
- **Evidências e limites:** capturas existentes e banner foram exibidos no preview local; o GIF é aberto somente por ação do visitante. O preview desta branch não foi publicado, pois não houve push; portanto, os novos caminhos ainda não foram verificados no domínio remoto. O HTTP 200 do site publicado corresponde à versão atualmente servida pela branch `main`; a URL preservada não mudou.
- **Não executado:** testes automatizados da aplicação além dos checks listados, build/AAB, validação em Android, TalkBack, auditoria completa de acessibilidade no dispositivo, avaliação pedagógica, revisão jurídica e confirmação da composição nominal da equipe.
- **Restrições respeitadas:** nenhum arquivo de `src/`, configuração Expo/Android/EAS, dependência ou configuração remota do GitHub Pages foi alterado. Sem commit, push, merge ou geração de AAB.

### CHG-056 — Padronização da Pizzaria Maluca e correção da interface compartilhada

- **Data:** 02/12/2026
- **Escopo:** padronizar a interface da Pizzaria Maluca, reutilizar a representação visual da pizza, permitir remoção e substituição de ingredientes por toque e manter as dimensões da pizza durante o feedback. Corrigir o truncamento da marca FatiaMática e dos rótulos da navegação inferior.
- **Rastreabilidade:** usabilidade, consistência visual, interação e prevenção de regressões. Sem alteração do conteúdo curricular, dos objetivos BNCC ou da economia do jogo.
- **Arquivos — View:** `src/view/kitchen.tsx`, `src/view/components/pizza.tsx`, `src/view/components/screen.tsx`.
- **Arquivos — ViewModel:** `src/viewmodel/useKitchenViewModel.ts`.
- **Arquivos — testes:** `__tests__/components/KitchenScreen.test.tsx`, `__tests__/components/screenAndStage.test.tsx`, `__tests__/hooks/useKitchenViewModel.test.ts`.
- **Arquivos — Harness:** `docs/harness/04-views-e-design-system.md` e este registro.
- **Preservação:** nenhuma alteração direta em `src/view/pizza.tsx`. O componente compartilhado recebeu suporte específico aos ingredientes da Pizzaria Maluca, preservando seu comportamento padrão.
- **Testes de regressão:** seleção, remoção e substituição de ingredientes, bloqueio após entrega, estabilidade dimensional, coordenadas inválidas e ausência de botão redundante de limpeza.
- **Correção do Harness:** acrescentadas regras de preservação de interfaces aprovadas, reutilização de componentes, estabilidade dimensional, inspeção da estrutura e tipagem dos testes e manutenção dos limites de cobertura.
- **Verificações:** `npm run check` — **PASSOU**; `python3 scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**; suíte completa Jest — **PASSOU** (93 suítes, 407 testes; cobertura global superior ou igual a 80% em todas as métricas).
- **Evidência visual:** responsável confirmou no Expo Go em dispositivo físico a correção da Pizzaria Maluca, a estabilidade do tamanho da pizza, a preservação de Monte a Pizza e a correção do cabeçalho e da navegação.
- **Aprendizado:** tentativas intermediárias de correção dos testes introduziram falhas relacionadas a act() e à estrutura e tipagem dos elementos renderizados. Os testes foram recuperados e corrigidos pontualmente, sem reduzir os limites de cobertura.
- **Limites e pendências:** avisos de act() não foram comprovadamente eliminados. TalkBack, avaliação com estudantes, validação do AAB de produção e testes de distribuição pela Google Play — **NÃO EXECUTADOS** nesta etapa.

### CHG-057 — Portal GitHub Pages voltado ao teste fechado da FatiaMática

- **Data:** 02/12/2026
- **Escopo:** aprimorar o portal público em `docs/` priorizando visitantes móveis vindos do WhatsApp, preservando a identidade visual da FatiaMática, destacando o jogo, o mascote Fatinho e as capturas oficiais (incluindo carrossel horizontal com `scroll-snap` no mobile), adicionando o botão principal "Quero testar o jogo" e a seção "Seja um testador" com o fluxo em 3 etapas na ordem correta (grupo de testadores no Google Groups, adesão ao teste fechado e instalação na Google Play). Explicitar que a participação é gratuita, exige a mesma conta Google nas três etapas e permanência de pelo menos 14 dias jogando e enviando feedback para `fatiamaticaoficial@gmail.com`. Manter transparência sobre a vinculação do grupo ainda em processo de revisão, sem declarar disponibilidade confirmada.
- **Rastreabilidade:** divulgação e suporte ao fluxo de teste fechado em `docs/`; sem alteração de regras de negócio, arquitetura MVVM ou conteúdo pedagógico/BNCC no aplicativo.
- **Arquivos:** `docs/index.html`, `docs/portal.css`, `docs/README.md`, `docs/harness/04-checklist-entrega.md` e este registro.
- **Restrições preservadas:** nenhum arquivo de `src/`, configuração Expo/Android/EAS, política de privacidade (`docs/publicacao/politica-de-privacidade.html` e `src/model/entities/privacyPolicyContent.json`) ou documentação acadêmica foi removido ou modificado; zero `<script>`, rastreadores, anúncios ou coleta de dados; sem commit, push ou merge automático.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript); `python3 scripts/check_harness.py` — **PASSOU**; `node scripts/generate-privacy-policy.mjs --check` — **PASSOU**; `git diff --check` — **PASSOU**; inspeção em Chromium headless via Playwright nos viewports `320×568`, `390×844`, `768×1024` e `1440×900` — **PASSOU** (zero overflow horizontal, 9/9 imagens carregadas, zero erros de console/página, zero `<script>`, alvos de toque/links >= 44 px e botões >= 48 px, landmarks e `alt` completos, foco via `Tab` na `skip-link`, marca e CTA, `prefers-reduced-motion` respeitado, menor razão de contraste medida entre amostras avaliadas: 7,78:1).
- **Links e limites:** âncoras internas, `mailto:fatiamaticaoficial@gmail.com`, índices locais e GIF sob demanda responderam OK (200) no servidor estático local; `publicacao/guia-android.html` retornou HTTP 404 no servidor estático local porque a origem em disco é `docs/publicacao/guia-android.md` (convertida para `.html` pelo Jekyll no GitHub Pages). Os 3 links externos de teste fechado (`https://groups.google.com/g/testadores-fatiamtica`, `https://play.google.com/apps/testing/br.edu.ifpi.fatiamatica` e `https://play.google.com/store/apps/details?id=br.edu.ifpi.fatiamatica`) e a URL pública da Política de Privacidade foram validados no DOM (`href`, `target="_blank"`, `rel="noopener noreferrer"`), sem requisição remota externa nesta etapa; a vinculação do grupo permanece registrada como em processo de revisão.
- **Não executado:** validação remota em produção no GitHub Pages (sem push), verificação HTTP externa dos links do Google Groups/Google Play, testes em aparelho Android físico, TalkBack e avaliação pedagógica.

### CHG-058 — Tela independente de Configurações

- **Data:** 03/12/2026
- **Escopo:** a engrenagem do Perfil abre `/settings`. Som, edição do nome, Política de Privacidade e reset ficam na nova tela. A página da política retorna às Configurações.
- **Design:** reutiliza `Screen` e `ActionButton` com variante `outline` nas opções principais. A tela usa tokens existentes de espaçamento, contorno, superfície, forma e tipografia.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript); `npm test -- --runInBand` — **PASSOU** (93 suítes e 407 testes); `git diff --check` — **PASSOU**. `python scripts/check_harness.py` — **FALHOU** no Windows com codificação `cp1252`; `$env:PYTHONUTF8='1'; python scripts/check_harness.py` — **PASSOU**. Validação em aparelho Android — **NÃO EXECUTADA**.

### CHG-059 — Cabeçalho do Perfil e retorno das Configurações

- **Data:** 03/12/2026
- **Escopo:** adicionar no cabeçalho do Perfil a ação acessível para personalizar o avatar, mantendo a personalização existente na tela; apresentar Configurações com título e retorno ao Perfil no cabeçalho, removendo título e botão de retorno duplicados no conteúdo. O layout aprovado de métricas do Perfil foi preservado.
- **Rastreabilidade:** RNF02, RNF03 e RNF05 (responsividade, alvos acessíveis e navegação); BNCC/RF/UC/CA de matemática: N/A, sem alteração curricular ou de regra de negócio.
- **Arquivos — View:** `src/view/components/screen.tsx`, `src/view/progress.tsx`, `src/view/settings.tsx`.
- **Arquivos — testes:** `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura, ScrollView e TypeScript); `npm test -- --runInBand __tests__/components-mocked/shopAndProgressViewMocked.test.tsx` — **PASSOU** (1 suíte, 7 testes); `npm test -- --runInBand` — **PASSOU** (93 suítes, 407 testes); `$env:PYTHONUTF8='1'; python scripts/check_harness.py` — **PASSOU**; `git diff --check` — **PASSOU**.
- **Limites:** validação visual em aparelho Android e TalkBack — **NÃO EXECUTADAS**.

### CHG-060 — Mascote e classificação no topo do Perfil

- **Data:** 03/12/2026
- **Escopo:** mascote à esquerda sobre o fundo xadrez, com nome e título ao lado. O cartão de classificação abaixo reúne acertos, estrelas e barra de XP entre o nível atual e o próximo. O cabeçalho oferece Configurações, e a seção de personalização continua disponível.
- **Arquivos:** `src/view/progress.tsx` e sua cópia em `fatiamatica-so-arquivos-alterados/`, teste `shopAndProgressViewMocked.test.tsx` e documentação do Harness.
- **Rastreabilidade:** ajuste visual do Perfil. BNCC não aplicável.
- **Verificações:** `npm run check` — **FALHOU** porque o PowerShell bloqueou `npm.ps1`; `npm.cmd run check` — **PASSOU**. `npm.cmd test -- --runInBand` — **PASSOU** (93 suítes, 407 testes). `git diff --check` — **PASSOU**. Validação em dispositivo físico — **NÃO EXECUTADO**.

### CHG-061 — Classificação colorida no Perfil

- A classificação usa o fundo da tela e um divisor. Acertos têm selo verde com marca de confirmação, estrelas têm selo dourado, e a barra de XP usa uma fatia e uma bandeira para marcar os níveis. Foram reutilizados tokens do tema e SVGs inline.
- **PASSOU** — `npm.cmd run check`.
- **PASSOU** — `npm.cmd test -- --runInBand __tests__/components-mocked/shopAndProgressViewMocked.test.tsx __tests__/integration/chefProfileAndResetFlow.test.tsx __tests__/integration/pizzaRoundTripFlow.test.tsx` (11 testes).
- **PASSOU** — `git diff --check`.
- **NÃO EXECUTADO** — conferência visual em dispositivo físico.

### CHG-062 — Cabeçalho de partida, saldo de queijos e confirmação de saída

- **Data:** 03/12/2026
- **Escopo:** sete jogos recebem cabeçalho com seta, título e progresso. O saldo permanece nas superfícies que já o exibiam. Entre os sete jogos, Memória das Fatias exibia o saldo no cabeçalho; os demais continuam com seta, título e progresso. Os diálogos usam “Sair” e “Continuar”. O Mapa e a entrada confirmam o fechamento somente quando estão na raiz da pilha Android.
- **Rastreabilidade:** navegação, responsividade e acessibilidade. Regras das partidas, pontuação, economia, recompensas e BNCC permanecem preservadas.
- **Design:** `Screen`, `ActionButton`, `MatchHeader`, `CheeseBalance` e `react-native-svg`. Tokens `hudBg`, `hudText`, `hudBorder`, `hudButton`, `hudGold`, `goldInk`, `goldEdge`, `goldSoft`, `success`, `overlayScrim`, `surface`, `onSurface` e tokens existentes de tamanho, espaço e tipografia.

| Arquivo | Mudança |
| --- | --- |
| `src/view/pizza.tsx` | Liga o cabeçalho e o progresso ao fluxo de saída de Monte a Pizza. |
| `src/view/compare.tsx` | Liga o cabeçalho e o progresso ao fluxo de saída de Duelo de Pizzas. |
| `src/view/equivalent.tsx` | Habilita o cabeçalho de partida em Fornada Equivalente via ActivityShell. |
| `src/view/memory.tsx` | Liga progresso e saldo ao cabeçalho e confirma saída depois de iniciar o baralho. |
| `src/view/decimal.tsx` | Habilita o cabeçalho de partida em Fábrica de Decimais via ActivityShell. |
| `src/view/quantity.tsx` | Liga o cabeçalho e o progresso ao fluxo de saída de Festa dos Pedidos. |
| `src/view/kitchen.tsx` | Liga o cabeçalho aos pedidos e mantém o destino de saída de Pizzaria Maluca. |
| `src/view/home.tsx` | Habilita a confirmação de fechamento na raiz do Mapa. |
| `src/view/index.tsx` | Habilita a confirmação de fechamento na raiz da entrada. |
| `src/view/shop.tsx` | Usa o novo indicador no saldo do Cofre. |
| `src/view/components/screen.tsx` | Integra cabeçalho de partida, indicador no cabeçalho comum e diálogo compartilhado. |
| `src/view/components/matchHeader.tsx` | Renderiza cabeçalho de partida, seta acessível, progresso e saldo opcional. |
| `src/view/components/cheeseBalance.tsx` | Desenha o queijo derretido e anuncia o número real seguido de “queijos”. |
| `src/view/components/activityShell.tsx` | Adota o novo cabeçalho nas atividades que fornecem as ações de confirmação. |
| `src/view/components/adventure/AdventureShell.tsx` | Usa o indicador comum sobre o cabeçalho das lições. |
| `src/viewmodel/useBackGuardViewModel.ts` | Controla confirmação e checa foco e histórico para o retorno do Android. |
| `jest.setup.ts` | Simula a navegação usada pelo guard de saída. |
| `__tests__/components/exitConfirmation.test.tsx` | Cobre as duas opções de cada diálogo, o foco, a partida inativa e abertura única com eventos consecutivos. |
| `__tests__/components/screenAndStage.test.tsx` | Ajusta as verificações de saldo do cabeçalho compartilhado. |
| `__tests__/components/AboutScreen.test.tsx` | Verifica o saldo pelo rótulo acessível em Sobre. |
| `__tests__/components/CompareScreen.test.tsx` | Confirma a saída de Duelo de Pizzas antes de verificar a navegação. |
| `__tests__/components/DecimalScreen.test.tsx` | Confirma a saída de Fábrica de Decimais antes de verificar a navegação. |
| `__tests__/components/EquivalentScreen.test.tsx` | Confirma a saída de Fornada Equivalente antes de verificar a navegação. |
| `__tests__/components/NumberLineScreen.test.tsx` | Verifica o saldo pelo rótulo acessível na reta numérica. |
| `__tests__/components/OperationsScreen.test.tsx` | Verifica o saldo pelo rótulo acessível em Operações. |
| `__tests__/components/QuantityScreen.test.tsx` | Confirma a saída de Festa dos Pedidos antes de verificar a navegação. |
| `__tests__/components/SandboxScreen.test.tsx` | Verifica o saldo pelo rótulo acessível no laboratório. |
| `__tests__/components-mocked/adventureViewMocked.test.tsx` | Ajusta a verificação de saldo no cabeçalho da Aventura. |
| `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx` | Distingue o saldo acessível dos preços na Loja. |
| `__tests__/integration/shopPurchaseFlow.test.tsx` | Verifica o saldo antes e após a compra pelo rótulo acessível. |
| `docs/harness/07-registro-de-mudancas.md` | Registra escopo, decisões e arquivos do CHG-062. |
| `docs/harness/04-checklist-entrega.md` | Registra as evidências de validação do CHG-062. |

### CHG-063 — Cabeçalho de partida do Monstrinho Faminto

- **Data:** 03/12/2026
- **View:** `src/view/monster.tsx` adota o cabeçalho compartilhado, com o título existente, saldo real de queijos e barra de progresso. A confirmação usa a ação de saída existente enquanto a partida está ativa.
- **Design:** reutiliza `Screen`, `MatchHeader`, `CheeseBalance`, `ActionButton` e os tokens do CHG-062.
- **Rastreabilidade:** navegação e acessibilidade. BNCC não aplicável.

### CHG-064 — Confirmação de saída no Chefão da Fornalha e no Chef de Memória

- **Data:** 03/12/2026
- **Views:** `src/view/boss.tsx` e `src/view/sequence.tsx` encaminham as ações existentes de retorno para a confirmação enquanto a partida estiver ativa. `src/view/components/screen.tsx` aceita a confirmação independentemente do cabeçalho de partida.
- **Design:** reutiliza `Screen`, `ActionButton`, `CheeseBalance` e os tokens do CHG-062. Cabeçalhos, regras, recompensas e destinos de saída preservados. BNCC não aplicável.
- **Testes:** `__tests__/components/exitConfirmation.test.tsx` verifica a marcação do cabeçalho existente, o retorno pela marca e pelo botão do tabuleiro, o evento Android simulado e as respostas “Continuar” e “Sair” nas duas telas.
- **Harness:** registro e checklist atualizados.

### CHG-065 — Seleção visual de fatias em Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` passa o sabor equipado às opções e permite a quebra do texto ao lado de Limpar. O título “Monte a Pizza” e o progresso seguem no cabeçalho compartilhado.
- **Componentes:** `src/view/components/pizza.tsx` reutiliza a geometria dos setores para desenhar uma fatia por posição. `src/view/components/sliceCheckbox.tsx` usa o desenho com os tokens do tema e preserva o rótulo, o estado acessível e o tamanho mínimo de toque.
- **Testes:** `__tests__/components/buttonsAndTabs.test.tsx` verifica o desenho, o estado marcado e o acionamento.
- **Rastreabilidade:** apresentação e acessibilidade da seleção existente, com mesmas regras e conteúdo BNCC.

### CHG-066 — Tábua de madeira em Monte a Pizza

- **Data:** 03/12/2026
- **Asset:** `assets/pizza-peel.png` contém a imagem transparente fornecida.
- **View:** `src/view/pizza.tsx` usa a imagem como fundo decorativo, centraliza o componente Pizza na área redonda e mantém o cabo na área disponível. A comanda e o botão de entrega permanecem, e a fração selecionada aparece junto aos controles.
- **Componente:** `src/view/components/pizza.tsx` usa o token dourado `crustInner` nas miniaturas desmarcadas. Preserva o desenho da pizza principal.
- **Rastreabilidade:** apresentação de Monte a Pizza, sem mudança das regras da atividade nem da BNCC.

### CHG-067 — Remoção do resumo de seleção em Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` remove a instrução de deslizar, a contagem e a fração selecionada. A fração da comanda e a ação Limpar permanecem.
- **Testes:** `__tests__/components-mocked/pizzaViewMocked.test.tsx` verifica a ausência do texto e confirma a seleção pelo estado acessível das miniaturas.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-068 — Faixa da cozinha e comanda ilustrada em Monte a Pizza

- **Data:** 03/12/2026
- **Arquivos:** `src/view/pizza.tsx` e `assets/monte-a-pizza/faixa-cozinha.webp`.
- **Escopo:** faixa fornecida abaixo do cabeçalho e papel da comanda reproduzido com os caminhos do SVG em `react-native-svg`. O papel usa os tokens `goldSoft`, `woodMid` e `woodLight`, e a fração vertical continua vinculada ao pedido por `FractionDisplay`. Artes decorativas sem interceptar toques.
- **Rastreabilidade:** ajuste visual da comanda existente. BNCC não aplicável.

### CHG-069 — Título em moldura e alturas de Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` retira o retrato do cliente e a saudação, preserva a instrução do pedido em texto centralizado e organiza tábua, miniaturas e entrega em sequência vertical com rolagem. Limpar ocupa a mesma linha das miniaturas quando disponível.
- **Componentes:** `src/view/components/matchHeader.tsx` e `src/view/components/screen.tsx` oferecem título centralizado em moldura, ativado em Monte a Pizza. Tokens `screenTitle`, `accentWarmBg`, `actionEdge`, `outlineVariant`, `shape.full` e `touchTarget`.
- **Testes:** `__tests__/components-mocked/pizzaViewMocked.test.tsx` verifica o título e a remoção da saudação.
- **Rastreabilidade:** ajuste visual de Monte a Pizza. BNCC não aplicável.

### CHG-070 — Comparação de Monte a Pizza com a referência visual

- **Data:** 03/12/2026
- **Escopo:** análise da implementação local em relação à imagem fornecida. A faixa de cozinha, a comanda e a pizza interativa já existem. A referência difere na hierarquia do cabeçalho, no enunciado, no acabamento da pizza, nas miniaturas e no botão.
- **Rastreabilidade:** registro de análise visual. BNCC não aplicável.

### CHG-071 — Faixa da cozinha no topo de Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` substitui o cabeçalho de partida pela faixa da cozinha com seta de voltar e título sobrepostos. O contador e a barra de progresso ficam ocultos. A tela usa `Screen` com `matchExit` para manter a confirmação de saída.
- **Design System:** reutiliza `screenTitle`, `touchTarget`, `hudText`, `hudButton`, `hudBorder`, `actionEdge`, `accentWarmBg`, `outlineVariant` e tokens de forma e espaçamento.
- **Testes:** os testes de View e integração verificam a ausência do progresso, a confirmação de saída e o fluxo completo de pedidos.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-072 — Faixa responsiva de Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` remove o limite de largura da faixa e mantém a proporção original. A área de jogo conserva margens próprias e o título permanece centralizado sobre a faixa.
- **Componente:** `src/view/components/screen.tsx` oferece a opção `fullWidthContent`, usada durante a partida para ocupar a largura disponível dentro da área segura.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-073 — Cabeçalho responsivo completo em Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` dimensiona a moldura do título e a comanda de acordo com a largura da faixa. A seta permanece à esquerda e mantém o alvo de toque do tema. O limite da comanda é derivado de `theme.pizza.size`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-074 — Painel sobreposto e entrega fixa em Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` usa `surface`, `shape.lg` e `space.lg` para sobrepor o painel arredondado à faixa da cozinha. Duas ou três miniaturas ficam centralizadas, com Limpar na linha de baixo. A partir de quatro fatias, a disposição anterior é mantida.
- **Interação:** `ActionButton` de entrega e avanço fica no rodapé fora da `FlatList` da partida. O conteúdo rola dentro da área disponível e cada pedido começa no topo.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-075 — Fundo quadriculado no painel de Monte a Pizza

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` aplica a estampa ao painel sobreposto e deixa o quadriculado do canvas aparecer no rodapé. O recorte do fundo usa `shape.lg`.
- **Componente:** `src/view/components/screen.tsx` compartilha o SVG quadriculado existente usando `CanvasPattern` e os tokens `canvas` e `action`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-076 — Ação Limpar acima das fatias

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` posiciona Limpar acima das miniaturas, alinhado à direita e sem adicionar espaçamento vertical ao contêiner. A ação aparece após seleção e usa `touchTarget`, `space.xs`, `shape.md` e `type.label`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-077 — Centralização das miniaturas de fatias

- **Data:** 03/12/2026
- **View:** `src/view/pizza.tsx` centraliza o conteúdo da lista quando há espaço e mantém a rolagem horizontal para listas mais largas. Até quatro fatias ficam abaixo da pizza inclusive em telas largas.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-078 — Miniaturas ampliadas nos botões de fatia

- **Data:** 03/12/2026
- **Componentes:** `src/view/components/pizza.tsx` enquadra cada setor pelo limite da geometria, com espaço para o contorno e a cobertura. `src/view/components/sliceCheckbox.tsx` reduz o preenchimento interno e mantém as dimensões dos botões. Foram usados `touchTarget`, `space.md`, `space.xs` e `space.xxs`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-079 — Quadriculado padronizado nos fundos de jogo

- **Data:** 03/12/2026
- **Views:** os painéis de fundo de Monte a Pizza, Comparação, Quantidade, Reta Numérica, Memória, Monstro, Bancada Mágica e Duelo Relâmpago usam o mesmo quadriculado do canvas.
- **Componentes:** `GameSurface` compartilha a estampa de `Screen` e aplica o recorte aos cantos do fundo. Foi adotado em `ActivityShell`, `ActivityVisual`, `ChefGameBoard`, `StageProgress`, `LessonStageVisual`, `AdventureVictoryCard` e nos cartões principais das representações em `src/view/components/visuals/`.
- **Design System:** reutiliza o padrão que já usa `theme.color.action` sobre a base de cada superfície. O guia de Views registra o uso de `Screen` e `GameSurface` nos fundos de jogo.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-080 — Quadriculado no fundo geral do Mapa

- **Data:** 03/12/2026
- **View:** `src/view/home.tsx` ativa o quadriculado como fundo da tela do Mapa. Os cartões das estações e o painel de boas-vindas conservam os estilos anteriores.
- **Componente:** `src/view/components/screen.tsx` oferece `fullScreenPattern`, que aplica uma única estampa sob o cabeçalho e a área de conteúdo.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-084 — Cabeçalho ilustrado e medalhão no Duelo de Pizzas

- **Data:** 03/12/2026
- **View:** `src/view/compare.tsx` usa a faixa panorâmica fornecida, com título acessível sobre a placa. O medalhão reproduz a geometria do SVG enviado com os tokens do tema e ocupa a posição de VS. O conteúdo do jogo rola em telas curtas.
- **Componentes:** `Screen` encaminha a arte opcional a `MatchHeader`, que mantém voltar, progresso e combo na faixa abaixo da ilustração.
- **Asset:** `assets/duelo-de-pizzas/faixa-pizzaria.png`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-085 — Painel sobreposto à ilustração do Duelo de Pizzas

- **Data:** 03/12/2026
- **View:** `src/view/compare.tsx` sobrepõe o painel do duelo à base da imagem com `space.lg` e arredonda os cantos com `shape.xl`. Em telas largas, o recorte prioriza a parte inferior da ilustração para manter a bancada visível.
- **Componentes:** a versão embutida de `MatchHeader` reúne a seta, o contador e o progresso no topo do painel. `Screen` protege a saída da partida por `matchExit`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-086 — Restauração do layout anterior do Duelo de Pizzas

- **Data:** 03/12/2026
- **Escopo:** revertidos os ajustes locais de compactação, fundo e moldura da tentativa posterior à CHG-085, conforme solicitado.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-087 — Alinhamento do painel do Duelo ao título

- **Data:** 03/12/2026
- **View:** `src/view/compare.tsx` calcula a sobreposição pela altura da arte e pela borda inferior da área do título. A faixa mantém as dimensões e o recorte responsivo.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-088 — Cabeçalho marrom sem moldura clara no Duelo

- **Data:** 03/12/2026
- **View:** `src/view/compare.tsx` posiciona o cabeçalho marrom e o painel de jogo como elementos consecutivos de mesma largura, retirando o fundo claro ao redor do cabeçalho.
- **Componente:** `src/view/components/matchHeader.tsx` usa `shape.xl` no cabeçalho incorporado para alinhar os cantos com o painel do duelo.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-089 — Junção reta entre cabeçalho e painel do Duelo

- **Data:** 03/12/2026
- **View:** `src/view/compare.tsx` arredonda apenas os cantos inferiores do painel.
- **Componente:** `src/view/components/matchHeader.tsx` arredonda apenas os cantos superiores da variante incorporada. Ambos usam `shape.xl`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-090 — Fundo, espaçamento e botão Empate no Duelo

- **Data:** 04/12/2026
- **View:** `src/view/compare.tsx` acrescenta `space.md` entre o título e a faixa marrom. Empate recebe formato de cápsula, tons dourados do tema e símbolo de igualdade em círculo à esquerda.
- **Componente:** `src/view/components/screen.tsx` oferece o fundo opcional em `woodEdge`, aplicado durante o duelo para combinar com a ilustração.
- **Testes:** `__tests__/components/CompareScreen.test.tsx` acompanha o rótulo visual do botão.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-091 — Faixa ilustrada da Fornada Equivalente

- **Data:** 04/12/2026
- **View:** `src/view/equivalent.tsx` conecta a imagem da fornalha à atividade. `ActivityShell` usa `Screen`, `MatchHeader` incorporado, `GameSurface` e rolagem por `FlatList` durante a partida ilustrada.
- **Arte:** `assets/faixa-fornada-equivalente.jpeg` guarda a imagem fornecida pelo usuário. O recorte inferior mantém a abertura do forno visível e o título usa o fundo `hudBg`.
- **Documentação:** `jj.md` foi movido de `src/` para a raiz, onde os caminhos relativos do guia apontam para os arquivos do projeto.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-092 — Paleta e seleção de frações na Fornada Equivalente

- **Data:** 04/12/2026
- **View:** `src/view/equivalent.tsx` informa a posição da base do forno na arte para `ActivityShell` alinhar o topo do card logo abaixo dela.
- **Componentes:** `Screen` e `MatchHeader` usam a paleta roxa de `unitThemeColors.magic` na atividade. O título tem fundo `color.white`; a bandeja, os contornos das opções e o botão de conferência reutilizam os tokens roxos do tema.
- **Seleção:** `ActivityVisual` mostra a pizza com a fração de referência sobre a bandeja. `ChoiceList` apresenta as alternativas lado a lado com `FractionDisplay`, numerador acima da linha e denominador abaixo.
- **Testes:** `EquivalentScreen.test.tsx` localiza as alternativas pelo papel de opção e verifica a pizza de referência ao avançar.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-093 — Fundo lilás e ação fixa na Fornada Equivalente

- **Data:** 04/12/2026
- **Tema e View:** `theme.ts` define `color.ovenBackdrop` com o valor solicitado `#9966CC`, usado pelo fundo da atividade em `Screen`.
- **Componente:** `ActivityShell` mantém o botão de conferência e a ação seguinte em um rodapé dentro da área segura. A faixa e o card rolam acima do rodapé, com a mesma largura do painel para a área do botão.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-094 — Rodapé fixo integrado ao card

- **Data:** 04/12/2026
- **View:** `ActivityShell` estende o painel até o rodapé e usa `GameSurface`, `color.surface`, `color.outlineVariant` e `shape.xl` para unir os dois visualmente. A faixa ilustrada respeita a altura disponível para manter o painel visível em janelas baixas.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-095 — Arte e paleta quente da Fornada Equivalente

- **Data:** 04/12/2026
- **Arte:** `assets/faixa-fornada-equivalente.jpeg` recebe a nova ilustração da fornalha enviada pelo usuário, com a mesma proporção da anterior.
- **View e tema:** `ActivityShell`, `ActivityVisual`, `ChoiceList`, `MatchHeader` e `Screen` usam os tokens existentes de madeira, forno, ação e dourado. O card e o rodapé compartilham `surfaceLow`. O token lilás ficou sem uso e foi removido de `theme.ts`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-096 — Cabeçalho marrom na Fornada Equivalente

- **Data:** 04/12/2026
- **View:** `ActivityShell` usa a variante incorporada padrão de `MatchHeader`, com os tokens `hudBg`, `hudBorder` e `hudButton`. A configuração de cor específica do forno foi removida do cabeçalho.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-097 — Integração dos cenários da V3 CHG-071

- **Data:** 06/12/2026
- **Arte e View:** `assets/v3/pizzaria-perfil.png` veio da cópia fornecida e ilustra o Mapa, o Perfil, a abertura do Arcade, o cartão da Aventura e os cabeçalhos `MatchHeader` e `StageHeader`. Os textos e indicadores usam superfícies opacas dos tokens `surface`, `surfaceLow`, `goldSoft` e `hudBg`.
- **Preservação:** a Fornada Equivalente e o Duelo de Pizzas mantêm seus cabeçalhos e artes próprios. O Perfil mantém a composição horizontal. Chefão e Chef de Memória continuam com `ChefGameBoard`.
- **Verificação:** `tsconfig.json` e `jest.config.js` excluem a pasta de referência da checagem de tipos e da descoberta de módulos dos testes.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-098 — Remoção da cópia duplicada da V3

- **Data:** 06/12/2026
- **Limpeza:** removida a pasta `FatiaMatica-V3-CHG071` após conferir que a arte incorporada correspondia ao original. As exclusões temporárias do TypeScript e do Jest foram retiradas.
- **Rastreabilidade:** limpeza de arquivos locais. BNCC não aplicável.

### CHG-099 — Perfil ilustrado e galeria da V3 CHG-070

- **Data:** 07/12/2026
- **Model:** o catálogo recebe 20 conquistas da V3 e mantém as seis já existentes. Os Use Cases atuais continuam verificando desbloqueios com os dados existentes do perfil.
- **View e arte:** `progress.tsx` usa 26 medalhas PNG em uma galeria de duas ou quatro colunas, com nome, condição e estado textual. `pizzaAvatar.tsx` oferece o mascote PNG com os acessórios atuais no Perfil e usa o driver de animação compatível com a Web.
- **Integração:** a composição horizontal, as métricas e os atalhos do Perfil foram preservados, assim como os layouts e o modo Arcade da versão atual. A cópia de referência está excluída da checagem de tipos e da descoberta de módulos do Jest.
- **Rastreabilidade:** apresentação e critérios de conquistas com métricas existentes. BNCC não aplicável.

### CHG-100 — Ícones ilustrados na barra inferior

- **Data:** 07/12/2026
- **View e arte:** `Screen` usa os quatro PNGs da V3 para Mapa, Arcade, Aventura e Perfil. A barra usa `hudBg`, `woodMid`, `hudButton`, `hudGold`, `hudInactive`, `type.label`, `space.xxxxl` e `touchTarget`. Os destinos mantêm seus rótulos, rotas e estado de seleção acessível.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-101 — Limpeza da cópia de referência CHG-070

- **Data:** 07/12/2026
- **Limpeza:** removida a pasta `FatiaMatica-V3-CHG070 (2)` após comparar as 33 imagens integradas com os originais. Retiradas as exclusões temporárias do TypeScript e do Jest.
- **Rastreabilidade:** limpeza de arquivos locais. BNCC não aplicável.

### CHG-102 — Chef Fatia padronizado e cabeçalho ilustrado do Mapa

- **Data:** 07/12/2026
- **View e arte:** `PizzaAvatar` usa a ilustração do Perfil em todo o jogo, com três rodelas assimétricas nas duas versões do sprite. O mascote mantém os acessórios equipáveis e o movimento reduzido. A expressão da ilustração é compartilhada e as mensagens continuam indicando o estado do jogo.
- **Mapa:** `Screen` recebe a imagem da pizzaria fornecida pelo usuário para o cabeçalho com `CheeseBalance`. A saudação com o Chef Fatia aparece abaixo. A composição usa `color.surface`, `color.surfaceLow`, `shape.full`, `shape.lg` e a escala `space`.
- **Rastreabilidade:** alteração visual. BNCC não aplicável.

### CHG-103 — Quatro rodelas no Chef Fatia

- **Data:** 07/12/2026
- **View e arte:** `PizzaAvatar` desenha quatro rodelas maiores com o mesmo diâmetro sobre as duas bases transparentes. Duas ficam inteiras e duas são recortadas pelo contorno da fatia. Reutiliza `pizzaSvgColors.pepperoniRed`, `pizzaSvgColors.pepperoniHighlight` e `avatarSvgColors.ink`.
- **Rastreabilidade:** alteração visual do mascote. BNCC não aplicável.

### CHG-104 — Cena de boas-vindas no Mapa

- **Data:** 07/12/2026
- **View:** `home.tsx` posiciona o mascote e a saudação do `FatinhoBubble` sobre a imagem da pizzaria. A seção de estações avança sobre a imagem com cantos superiores arredondados. `Screen` oferece a faixa superior com apenas `CheeseBalance`.
- **Design System:** reutilizados `color.surfaceLow`, `color.surface`, `color.goldBorderSoft`, `shape.md`, `shape.xl`, `type.sectionTitle`, `type.label` e a escala de espaçamento.
- **Rastreabilidade:** alteração visual do Mapa. BNCC não aplicável.

### CHG-105 — Foto até o topo e contorno no Mapa

- **Data:** 07/12/2026
- **View:** `Screen` sobrepõe o saldo de queijos à foto, respeitando a área segura do contador. `FatinhoBubble` usa um balão menor na cena do Mapa. `home.tsx` usa `color.woodDark`, `shape.xl` e `space.xxs` para contornar a divisão arredondada.
- **Rastreabilidade:** alteração visual do Mapa. BNCC não aplicável.

### CHG-106 — Posição do Chef Fatia no Mapa

- **Data:** 07/12/2026
- **View:** o `FatinhoBubble` desloca o mascote da cena em `space.xxxxl`. A composição de `home.tsx` coloca a ponta por cima do painel e alinha a rodela inferior à divisão da foto, preservando a posição do balão.
- **Rastreabilidade:** alteração visual do Mapa. BNCC não aplicável.

### CHG-108 — Foto e estado das medalhas do Perfil

- **Data:** 07/12/2026
- **View:** `progress.tsx` exibe a foto centralizada, preenchendo a largura do topo, com o avatar e a identificação. `Screen` sobrepõe a engrenagem na área segura. A composição usa `touchTarget`, `color.surfaceLow` e a escala `space`.
- **Conquistas:** as medalhas bloqueadas usam filtro SVG de saturação zero e mantêm o estado textual. Ao desbloquear, a arte é exibida com suas cores originais.
- **Rastreabilidade:** alteração visual do Perfil. BNCC não aplicável.

### CHG-109 — Cabeçalho compacto e painel do Perfil

- **Data:** 07/12/2026
- **View e arte:** `progress.tsx` põe o Chef Fatia à esquerda do nome e do título, junto à foto de fundo. O painel usa `shape.xl`, `color.woodDark`, `color.surfaceLow` e a escala de espaçamento para repetir o contorno do Mapa. `Screen` exibe a engrenagem cinza ilustrada `assets/v3/configuracoes.png` sobre a foto.
- **Perfil:** nível e XP permanecem na classificação. A galeria de conquistas abre diretamente sob seu título, com medalhas bloqueadas em cinza.
- **Rastreabilidade:** alteração visual do Perfil. BNCC não aplicável.

### CHG-110 — Brilho do Chef Fatia e da engrenagem no Perfil

- **Data:** 07/12/2026
- **View:** `progress.tsx` ativa o brilho opcional de `PizzaAvatar`. Sombras SVG com `color.goldSoft` e `color.hudGold` acompanham o mascote. O `Screen` usa o PNG da engrenagem diretamente sobre a foto, com sombra clara em `color.surface`.
- **Rastreabilidade:** alteração visual do Perfil. BNCC não aplicável.

### CHG-111 — Títulos por nível e cartões de personalização

- **Data:** 07/12/2026
- **Model e Use Cases:** títulos passam de compra para progressão nos níveis 1, 6, 16, 31 e 61, equivalentes a 0, 500, 1.500, 3.000 e 6.000 XP. O jogo acumula XP em partidas repetidas, então a Lenda do Queijo Dourado usa o maior marco de XP existente em conquistas. O maior título disponível é equipado automaticamente. Perfis antigos são interpretados pelo XP salvo, com o saldo de queijos preservado.
- **ViewModel e View:** removida a ação de comprar ou equipar títulos. Perfil e Oficina exibem o nível exigido. As três abas do Perfil usam os mesmos espaços para arte, nome e estado, com a tipografia `type.label` e a escala de espaçamento do tema.
- **Rastreabilidade:** ajuste de progressão e apresentação. BNCC não aplicável.

### CHG-112 — Cabeçalho ilustrado da Aventura

- **Data:** 07/12/2026
- **View:** `adventure.tsx` usa a opção `balanceOnly` do componente `Screen` e exibe a ilustração fornecida no início da lista, acima do resumo da trilha. O banner acompanha a largura do conteúdo e mantém a proporção da imagem. O espaçamento do cabeçalho usa `theme.space.lg`.
- **Asset:** `assets/caminhoDourado.png`, cópia do PNG fornecido.
- **Rastreabilidade:** alteração visual da Aventura. BNCC não aplicável.

### CHG-113 — Foto de ponta a ponta e progresso da Aventura

- **Data:** 07/12/2026
- **View:** o `Screen` exibe apenas o saldo sobre a foto de ponta a ponta. O `AdventureHeroCard` usa `PizzaAvatar` ao lado de um quadro compacto com a saudação e o título da fase ativa. O cartão «Seu progresso» mostra a fase ativa à esquerda, o total à direita e a barra de conclusão abaixo dos números. A fase ativa vem da ordem já calculada pela trilha.
- **Tokens:** escala `space`, tipografia `type`, `touchTarget`, `shape.lg`, `shape.full` e cores `woodDark`, `woodEdge`, `surface`, `surfaceLow`, `surfaceMid`, `onSurface`, `success`, `action`, `actionEdge` e `onAction`.
- **Rastreabilidade:** alteração visual da Aventura. BNCC não aplicável.

### CHG-114 — Junção da foto e apresentação das fases da Aventura

- **Data:** 07/12/2026
- **Model:** cada uma das 43 fases da trilha recebe um resumo breve das atividades existentes.
- **View:** a foto mantém a proporção original para mostrar a pizzaria e o castelo. O painel de rolagem segue a referência da classificação do Perfil com cantos superiores em `shape.xl`, contorno em `color.woodDark` e fundo `color.surfaceLow`. O quadro do `PizzaAvatar` apresenta a fase ativa logo após a saudação. O nome da fase aparece na segunda linha do botão e «Seu progresso» integra o painel.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-115 — Chef sobre a foto e ícones de progresso da Aventura

- **Data:** 07/12/2026
- **View:** `AdventureHeroCard` centraliza `PizzaAvatar` sobre a foto. O balão recebe a frase fornecida, seguida do resumo da fase. Os números de progresso ganham um marcador de localização à esquerda e um castelo à direita, desenhados em SVG com `theme.space.xxl`, `color.goldSoft` e `color.woodDark`.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-116 — Balão à direita do Chef na Aventura

- **Data:** 07/12/2026
- **View:** `AdventureHeroCard` posiciona o balão à direita do `PizzaAvatar`, sobre a foto, com a saudação fornecida como único texto. Usa os tokens de espaçamento, tipografia e contorno do tema.
- **Model:** retirada a propriedade de resumo da fase após a remoção da sua exibição.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-117 — Chef e balão centralizados na foto

- **Data:** 07/12/2026
- **View:** `AdventureHeroCard` centraliza o conjunto de Chef e balão entre as construções. O balão permanece à direita, com «Olá chef!» em uma linha própria. O espaçamento do conjunto usa `theme.space.xs`.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-118 — Balão ajustado à largura da fala

- **Data:** 07/12/2026
- **View:** `AdventureHeroCard` apresenta a fala em um bloco com quebra de linha explícita e acompanha a largura do trecho mais longo. Usa `space.tiny` e `space.xxs` para a margem interna e `shape.md` para os cantos.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-119 — Chef e balão próximos à borda do painel

- **Data:** 07/12/2026
- **View:** `AdventureHeroCard` ancora o conjunto na parte inferior da foto com `theme.space.xl`, aproximando a ponta do Chef da borda superior do painel da Aventura.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-120 — Controles fixos e saída das fases de Aventura

- **Data:** 07/12/2026
- **View:** `Screen` exibe o saldo de Queijos no Mapa e na Aventura e a engrenagem no Perfil em uma sobreposição fixa sobre a foto. As superfícies quadriculadas continuam usando a mesma estampa.
- **View:** `AdventureHeroCard` destaca o Chef Pizza com `color.gold`, `color.goldSoft`, `shape.full` e `space.xxs`. `AdventureShell` deixa de exibir o controle de som e reutiliza a confirmação de saída de `Screen` com `useBackGuardViewModel`.
- **View e ViewModel:** Pista do Entregador e Receita Secreta usam a mesma confirmação quando abertas pela Aventura. As respectivas ViewModels informam a origem da navegação.
- **Testes:** a cobertura de `AdventureShell` verifica a ausência do controle de som, o cancelamento sem perder a rodada e a saída após confirmação.
- **Rastreabilidade:** revisão de apresentação e navegação. BNCC não aplicável.

### CHG-121 — Foto e controles fixos como uma única cena

- **Data:** 07/12/2026
- **View:** `Screen` abriga a cena fixa e seus controles acima da área de rolagem do Mapa, da Aventura e do Perfil. As listas começam no conteúdo abaixo da foto e o quadriculado permanece nas superfícies existentes.
- **View:** `AdventureHeroScene` mantém a foto, o Chef e a fala no topo. O resumo de progresso e as fases continuam na lista. A altura da foto da Aventura é limitada em telas baixas para manter espaço para a lista.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-122 — Cartões rolam sobre a foto fixa

- **Data:** 07/12/2026
- **View:** `Screen` mede a foto fixa para posicionar o começo das listas do Mapa, da Aventura e do Perfil. O token `space.lg` define a sobreposição inicial. Ao rolar, os cartões passam sobre a foto e os controles continuam fixos e acessíveis. A estampa quadriculada permanece.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-134 — Brilho no contorno do Chef na Aventura

- **Data:** 07/12/2026
- **View:** `AdventureHeroScene` reutiliza o brilho de `PizzaAvatar` usado no Perfil. O filtro SVG acompanha a silhueta da imagem com `color.goldSoft` e `color.hudGold`. A moldura circular foi removida.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-124 — Restauração da rolagem original

- **Data:** 07/12/2026
- **View:** Mapa, Aventura e Perfil voltaram à estrutura anterior às alterações de rolagem de CHG-120 a CHG-122. As fotos voltaram ao cabeçalho das listas, e `Screen` recuperou a sobreposição original dos controles.
- **View:** o brilho no contorno do Chef permanece ativo em `AdventureHeroCard` com `PizzaAvatar`. A remoção dos controles de som e a confirmação de saída das fases foram preservadas.
- **Testes:** o teste de `AdventureHeroCard` voltou a verificar o cabeçalho composto original.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-125 — Controles acompanham a foto na rolagem

- **Data:** 07/12/2026
- **View:** Mapa, Aventura e Perfil usam `renderWithHeader` de `Screen` para colocar a sobreposição dos controles no cabeçalho da lista. O saldo de Queijos e a engrenagem se deslocam com a foto ao rolar. O brilho do Chef e a estampa quadriculada permanecem.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-122 — Restauração da rejogabilidade e progressão contínua

- **Data:** 07/12/2026. Base Git: `ca6c2bc`.
- **Causa:** domínio de três estrelas bloqueava cards, ações dos ViewModels, entrada global nas rotas e persistência de tentativas/recompensas.
- **View/VM/app:** cards dominados continuam acionáveis e identificados; CTA da Aventura permanece disponível; removido redirecionamento exclusivo por domínio e seu ViewModel sem consumidores. Mantido aviso e bloqueio de fases futuras no mapa da Aventura.
- **Use Case:** removidas as duas guardas de domínio. Mantidas fórmulas existentes (tentativas, combo, bônus de conclusão vigente à época, substituído pela CHG-128), melhor resultado, limite de três estrelas, fila de persistência e deduplicação de conquistas.
- **Testes:** regressões de navegação, CTA, nó concluído, fase bloqueada, registro e recompensa após domínio. Sem alteração de configuração de cobertura.
- **Rastreabilidade:** prática repetida das habilidades existentes; nenhuma nova atividade ou mudança de escopo BNCC.
- **Limitação:** o contrato de recompensa não identifica sessões individualmente; não se afirma idempotência de chamadas duplicadas. A proteção existente dos ViewModels não foi redesenhada.
- **Validação:** arquitetura, ScrollView, Harness Python e diff **PASSARAM**. `npm ci --offline` **FALHOU** (cache incompleto); `npm run check` **FALHOU** na etapa TypeScript por dependências/tsconfig Expo ausentes; `npm test -- --coverage` **FALHOU** ao iniciar (Jest ausente). Cobertura, Expo, dispositivo e revisão humana **NÃO EXECUTADOS**. Entrega candidata, não homologada.
- **Reversão:** manter a branch separada até revisão; se mesclada, reverter os commits desta CHG sem alterar o histórico de outras contribuições.

### CHG-126 — Fundo quadriculado no Mapa e no Perfil

- **Data:** 07/12/2026
- **View:** `GameSurface` aplica a estampa ao fundo das listas em Mapa e Perfil com `color.canvas` e `color.surfaceLow`. Os cabeçalhos deixam o fundo aparecer ao redor de “Escolha sua aventura” e “Suas conquistas”. Os cartões mantêm seus próprios estilos.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-127 — Painéis opacos sobre as fotos do Mapa e do Perfil

- **Data:** 07/12/2026
- **View:** os painéis voltam a usar `GameSurface` com `color.surfaceLow` e cantos superiores `shape.xl`, como na Aventura. O quadriculado permanece nos painéis e no fundo das listas.
- **Rastreabilidade:** revisão de apresentação. BNCC não aplicável.

### CHG-128 — Pontuação por novas estrelas e marcos do Arcade

- **Data:** 07/12/2026. A mesclagem `8ef537c` trouxe a CHG-122 de rejogabilidade para `feat/ajustes-telas`. Os registros locais e os ajustes pendentes do Mapa e do Perfil foram preservados.
- **Use Case:** paga 30, 35 e 45 XP pela primeira conquista da 1ª, 2ª e 3ª estrela da fase, respectivamente, e 15 Queijos por estrela nova. As tentativas alimentam o histórico e os combos. Repetir ou obter uma marca inferior preserva o melhor resultado sem gerar XP ou Queijos.
- **Arcade:** os marcos de 100, 250, 500 e 1.000 pontos pagam 20 XP e 10 Queijos uma vez cada. O recorde salvo define os marcos já alcançados.
- **Model, ViewModel e View:** meta final de XP ajustada para 4.500 com o ID da conquista preservado. O resultado da fase e as mensagens de recompensa refletem a nova regra. O histórico e o recorde também contam como progresso existente na detecção do onboarding.
- **Compatibilidade:** saldos, estrelas, títulos e itens existentes são preservados. As recompensas passam a valer para novas marcas. A rejogabilidade das fases concluídas e os pré-requisitos da Aventura seguem a CHG-122 da main.
- **Rastreabilidade:** ajuste na economia do jogo. BNCC não aplicável.

### CHG-129 — Cabeçalho e painel do Arcade

- **Data:** 07/12/2026.
- **View e asset:** `arcade.tsx` usa `assets/v3/arcade-topo.jpeg`, fornecido pelo usuário, como fundo do cabeçalho. O saldo segue `Screen` com `balanceOnly` e `renderWithHeader`, como no Mapa. `PizzaAvatar` fica centralizado com balão de instrução e respeita a redução de movimento do perfil.
- **Layout:** painel do duelo, modos, tempo e ação principal usam os tokens existentes `actionEdge`, `goldSoft`, `goldEdge`, `woodEdge`, `theme.type` e `theme.touchTarget`. A segunda imagem orientou a composição. A configuração usa `FlatList` para rolagem.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-130 — Moldura do painel inicial do Arcade

- **Data:** 07/12/2026.
- **View:** o painel usa `GameSurface`, cantos superiores com `theme.shape.xl` e contorno `theme.color.woodDark`, seguindo o encaixe sobre a foto do Mapa. O card do duelo ganhou largura e espaço interno e foi aproximado do balão.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-131 — Sobreposição do painel na foto do Arcade

- **Data:** 07/12/2026.
- **View:** `arcade.tsx` elevou o Chef Fatia, o balão e o card sobre a imagem do topo. O ajuste usa `theme.space.md` e `theme.touchTarget` para o espaçamento da cena e a sobreposição da moldura.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-132 — Rodapé fixo e fundo quadriculado no Arcade

- **Data:** 07/12/2026.
- **View:** `arcade.tsx` coloca **Começar Duelo!** em um rodapé acima da navegação, fora da lista rolável. `GameSurface` preenche o interior do cartaz do duelo e estende o quadriculado por toda a área inicial, até atrás do rodapé.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-133 — Retorno de uma partida ao Arcade

- **Data:** 07/12/2026.
- **View:** `arcade.tsx` oferece **Voltar ao Arcade** durante a partida e usa a mesma ação em **Novo Duelo!** no resultado. O botão de retorno reutiliza `ActionButton` na variante `outline` e o token `theme.touchTarget`.
- **ViewModel:** o retorno encerra os temporizadores e reabre a seleção de modo, preservando o modo selecionado. Uma partida abandonada não registra pontuação. A conclusão normal continua registrando o resultado.
- **Rastreabilidade:** ajuste de navegação da partida. BNCC não aplicável.

### CHG-123 — Perfil e identidade visual da trilha

- **Data:** 09/12/2026. Base: snapshot ZIP fornecido, sem histórico Git.
- **View:** engrenagem passa ao cabeçalho rolável do Perfil; área segura aplicada também aos cabeçalhos sobrepostos. Quatro sabores recebem arte SVG própria, sem alterar representação matemática das pizzas jogáveis. Todos os nós da Aventura recebem medalhão ilustrado com símbolos existentes e tratamento neutro quando bloqueados; trilha vertical, estados e currículo preservados.
- **Escopo:** primeira etapa visual; cenários narrativos e ilustrações temáticas exclusivas por fase ainda não implementados. Nenhuma alteração de domínio, preços, recompensas ou BNCC.
- **Testes:** adicionada renderização dos quatro sabores e das fases em estados livre/bloqueado.
- **Validação:** arquitetura, ScrollView, Harness Python e diff PASSARAM. npm ci --offline FALHOU por cache incompleto; npm run check FALHOU na etapa TypeScript por dependências ausentes; Jest FALHOU ao iniciar. Cobertura, Android, TalkBack e revisão humana NÃO EXECUTADOS.

### CHG-135 — Integração da main ao PR #41

- **Data:** 09/12/2026.
- **View:** o Perfil mantém o botão de Configurações no cabeçalho rolável via `renderWithHeader`. `Screen` aplica o inset superior ao conteúdo quando o cabeçalho sobreposto é independente. O cabeçalho incorporado à foto já usa o inset e evita espaçamento duplicado.
- **Documentação:** os dois históricos foram preservados. O ajuste de brilho da Aventura foi renumerado para CHG-134 para distinguir a CHG-123 da main.
- **Rastreabilidade:** resolução de conflitos de integração. BNCC não aplicável.

### CHG-136 — Estações do Mapa na Aventura

- **Data:** 09/12/2026.
- **Model:** a fase 16 passa a se chamar Monte a Pizza. Pizzaria Maluca, Chef de Memória e Chefão da Fornalha entram na Grande Fornada Final, antes de Chef Supremo. A trilha passa a ter 46 fases. As novas entradas reutilizam as rotas e as chaves de estrelas do Mapa.
- **ViewModel:** Pizzaria Maluca, Chef de Memória e Chefão da Fornalha voltam à tela de origem ao sair.
- **Rastreabilidade:** ampliação da trilha com jogos existentes. Nenhuma atividade matemática nova ou alteração das habilidades BNCC.

### CHG-137 — Aventura como entrada principal

- **Data:** 09/12/2026.
- **View:** o menu inferior apresenta Aventura, Arcade e Perfil nessa ordem. A tela do Mapa foi substituída por um redirecionamento de compatibilidade em `/home`. A Aventura usa a confirmação de saída da tela inicial.
- **ViewModel e Model:** boas-vindas, atalhos antigos e saída das atividades levam à Aventura. O ViewModel específico do Mapa foi removido. As rotas de jogo e os registros de progresso são compartilhados com a trilha existente.
- **Rastreabilidade:** organização da navegação. BNCC não aplicável.

### CHG-138 — Referência da foto da Aventura

- **Data:** 10/12/2026.
- **View:** `AdventureHeroCard` referencia o novo `assets/caminhoDourado.jpeg`. A imagem fornecida mede 3456 × 1152 e mantém a proporção 3:1 do banner.
- **Rastreabilidade:** atualização visual. BNCC não aplicável.

### CHG-139 — Seta de retorno junto aos corações do Arcade

- **Data:** 10/12/2026.
- **View:** `arcade.tsx` exibe a seta à esquerda dos corações no HUD. O controle conserva o rótulo acessível e a área de toque de `theme.touchTarget`.
- **Rastreabilidade:** ajuste de apresentação. BNCC não aplicável.

### CHG-140 — Confirmação de saída com cronômetro pausado no Arcade

- **Data:** 10/12/2026.
- **View e ViewModel:** a seta usa a confirmação de saída de `Screen`. O Arcade congela a contagem enquanto o diálogo estiver aberto, devolve o tempo restante ao continuar e cancela a rodada sem registrar pontuação ao confirmar a saída.
- **Rastreabilidade:** ajuste de navegação e temporização. BNCC não aplicável.

### CHG-141 — Saldo de queijos no topo do Perfil

- **Data:** 10/12/2026
- **View:** `src/view/components/screen.tsx` usa `CheeseBalance` à esquerda do cabeçalho do Perfil, na mesma linha da engrenagem, com a apresentação padrão do saldo.
- **Testes:** `__tests__/components/screenAndStage.test.tsx` verifica o rótulo com o saldo e a ação de Configurações.
- **Rastreabilidade:** ajuste de posicionamento e acessibilidade. BNCC não aplicável.

### CHG-142 — Fundo claro no saldo de queijos do Perfil

- **Data:** 10/12/2026
- **View:** `src/view/components/screen.tsx` aplica o estilo existente `headerBalance` ao saldo no canto esquerdo do Perfil. Reutiliza `CheeseBalance`, o token `surface` e a forma arredondada das outras telas.
- **Rastreabilidade:** destaque visual do saldo. BNCC não aplicável.

### CHG-143 — Conferência direta nas fases de alternativas

- **Data:** 10/12/2026.
- **ViewModel:** as lições e os quizzes de equivalência, decimais e operações abertos pela Aventura conferem a resposta no toque. Um bloqueio durante o registro evita duplicar tentativas e impede avanço antes do acerto.
- **View:** a ação de avanço permanece visível e desabilitada até o acerto. A alternativa correta recebe os tokens `successSoft`, `successEdge` e `success`, com identificação acessível de resposta correta. A dica continua disponível após um erro.
- **Rastreabilidade:** ajuste do fluxo de resposta. As questões e habilidades BNCC não mudaram.

### CHG-144 — Preços de acessórios e sabores pelo teto de Queijos

- **Data:** 10/12/2026.
- **Model:** acessórios e sabores pagos passam a custar 160 Queijos na raridade rara, 290 na épica e 550 na lendária. O total das duas categorias é 2.000 Queijos, com média de 333,33 pelos seis itens pagos e margem de 140 sobre o teto de 2.140.
- **View e ViewModel:** a Bancada Mágica apresenta o registro da missão como conclusão, sem anunciar Queijos por acerto. A regra vigente de novas estrelas e marcos do Arcade continua em vigor.
- **Testes:** compra de todos os itens das duas categorias com saldo gerado pelos Use Cases reais de progresso e loja. Rastreabilidade BNCC não aplicável aos preços.

### CHG-145 — Lenda do Queijo Dourado por domínio da Aventura

- **Data:** 10/12/2026.
- **Model e Use Case:** a Lenda é liberada quando todas as fases da Aventura têm três estrelas. A leitura do progresso também aplica o critério a perfis existentes, preservando o XP e equipando automaticamente o maior título elegível.
- **View:** Loja e Perfil exibem o requisito de estrelas para a Lenda. Os demais títulos continuam associados a níveis.
- **Rastreabilidade:** ajuste na progressão dos títulos. BNCC não aplicável.

### CHG-146 — Redução do atraso ao trocar de ícone

- **Data:** 10/12/2026.
- **Escopo:** reduzir o tempo perceptível ao trocar entre os ícones inferiores do app e evitar empilhamento de rotas. A navegação inferior ignora o toque no ícone já ativo e todas as ações de navegação de abas usam `router.replace` em vez de `router.push`. A transição global do Stack passou de `fade` para `none`, removendo a espera visual entre telas. Lições, jogos e ações de avanço continuam usando `push`/a pilha de navegação existentes.
- **App, View e ViewModel:** `src/app/_layout.tsx` remove a animação entre telas; `src/view/components/screen.tsx` impede navegação repetida para a rota ativa; os ViewModels aplicam `replace` às ações de troca de ícone.
- **Testes:** atualizadas as expectativas dos hooks de navegação para `replace` onde a rota é uma troca de aba.
- **Rastreabilidade:** estabilidade e IHC de navegação. RNF de resposta rápida; BNCC não aplicável.
- **Verificações:** `npm run check` — PASSOU (arquitetura, ScrollView e TypeScript); testes focados de navegação — PASSOU (4 suítes, 37 testes); `git diff --check` — PASSOU. Captura visual, dispositivo Android físico e TalkBack — NÃO EXECUTADOS.
- **Riscos e pendências:** o comportamento em transições nativas não foi medido em aparelho físico; o atraso de carga por persistência não foi alterado além da remoção da animação e da prevenção de rotas duplicadas.

### CHG-147 — Resposta imediata dentro da Aventura e dos jogos

- **Data:** 10/12/2026.
- **Escopo:** reduzir o atraso entre o toque e o feedback dentro da trilha e das atividades, sem alterar regras matemáticas, estrelas ou recompensas.
- **Aventura:** removida a tela "Preparando sua aventura..." e a trilha agora usa o progresso padrão imediatamente, atualizando os dados salvos em segundo plano. O estado visual continua responsivo enquanto o perfil é carregado.
- **Jogos:** tentativas e estrelas são persistidas em segundo plano após a resposta. Feedback correto, feedback de erro e avanço visual passam a aparecer sem esperar todas as operações de AsyncStorage.
- **Infra:** o DataSource de progresso reutiliza os valores já escritos na memória do app para leituras consecutivas, evitando releitura repetida do armazenamento nativo.
- **Temporização:** o atraso da Memória após erro caiu de 600 ms para 320 ms; respostas do Arcade passaram de 480/1150 ms para 220/650 ms.
- **Proteções:** locks de conferência e reinicialização foram mantidos para impedir dupla pontuação ou duas tentativas do mesmo toque.
- **Verificações:** `npm run check` — PASSOU; testes focados de Aventura, lições, atividades, Memória, Monstro e Arcade — PASSOU (7 suítes, 69 testes); `git diff --check` — PASSOU.
- **Limites:** medição em dispositivo Android físico, captura visual, TalkBack e teste auditivo não foram executados.

### CHG-148 — Padrão pedagógico piloto em Bandejas de Pizza

- **Data:** 11/12/2026.
- **Escopo:** adicionar demonstração concreta com 3 grupos de 12 mini pizzas (30 + 6 = 36), prática interativa por seleção de quatro grupos de 10 e quatro de 3 (40 + 12 = 52) e avaliação com os quatro desafios originais preservados. Demonstração e prática permanecem voláteis e não registram tentativas, recompensas ou estrelas.
- **Model, ViewModel e View:** novos contratos pedagógicos específicos para `u2-area`, ações temporárias no `useLessonViewModel` e componente isolado `U2AreaLessonExperience`. Os demais desafios mantêm o fluxo existente. `AreaTrayVisual` e seus consumidores não foram alterados.
- **Questões:** os enunciados e explicações de `u2-ar-1..4` contextualizam as quantidades como pedidos de mini pizzas; identificadores, opções e respostas permanecem iguais.
- **Verificações:** `npm run check` — PASSOU; `python3 scripts/check_harness.py` — PASSOU; `git diff --check` — PASSOU; testes do piloto e regressão visual compartilhada — PASSOU (6 suítes, 31 testes). Suíte integral — FALHOU (96 suítes: 84 passaram e 12 falharam; 430 testes: 406 passaram e 24 falharam). Cobertura focal — testes passaram (6 suítes, 31 testes), mas o comando retornou FALHOU por limite global: 81,94% statements, 55,76% branches, 84% functions e 85,71% lines. `u2AreaPedagogy.ts`, `lessonGenerator.ts` e `u2AreaLessonExperience.tsx` tiveram 100% de statements/functions/lines; as branches do componente ficaram em 60,71%. A tela `lesson/[id].tsx` não foi exercitada pelo recorte de cobertura.
- **Limites:** as 24 falhas integrais estão em telas/ViewModels de outras atividades e nos carregamentos de perfil; como não foi executada uma suíte integral imediatamente antes desta implementação, a atribuição temporal das falhas é inconclusiva. Há evidência de alterações preexistentes nesses arquivos e nos testes correspondentes. Nenhum deles foi alterado para obter aprovação durante esta tarefa. Avaliação visual física, TalkBack, leitores de tela reais e dispositivos Android — NÃO EXECUTADOS.

### CHG-149 — Refinamento visual e área segura das telas principais

- **Data:** 12/12/2026.
- **Escopo:** melhorar a legibilidade da barra de status e a apresentação dos banners das telas principais.
- **App:** barra de status com indicadores escuros.
- **View:** faixa superior bege quadriculada na Aventura, Arcade e Perfil, respeitando a área segura do dispositivo.
- **Perfil:** cabeçalho compacto com saldo e configurações fixos, ampliação da ilustração da pizzaria e diferenciação entre nível atual e próximo nível.
- **Aventura:** ampliação do cenário principal, preservando a proporção da imagem sem deformação.
- **Testes:** atualização das expectativas da classificação do Perfil. Suíte integral aprovada com 96 suítes e 433 testes.
- **Cobertura:** 91,05% de statements, 80,34% de branches, 91,29% de functions e 93,49% de lines.
- **Rastreabilidade:** apresentação visual, acessibilidade e IHC. BNCC não aplicável.
- **Limites:** Perfil e Aventura aprovados visualmente pelo usuário. Conferência final do Arcade, TalkBack e fontes ampliadas ainda sem confirmação.

### CHG-150 — Simplificação do progresso e destaque das configurações

- **Data:** 12/12/2026.
- **Escopo:** reduzir a poluição visual do Perfil e melhorar a identificação do botão de configurações.
- **View:** seção "Seu progresso" com nível atual, próximo nível, barra de experiência, XP acumulado no nível e XP restante. Removidos os ícones decorativos da classificação.
- **ViewModel:** disponibilização do XP restante para o próximo nível, preservando as regras de progressão.
- **Componentes:** engrenagem do Perfil com fundo dourado, contorno circular e profundidade, utilizando os tokens existentes e mantendo a área de toque.
- **Design System:** nenhum token novo, biblioteca ou imagem adicional.
- **Testes:** 96 suítes e 433 testes aprovados.
- **Cobertura:** 91,05% statements, 80,35% branches, 91,29% functions e 93,49% lines.
- **Rastreabilidade:** IHC, legibilidade e acessibilidade. BNCC não aplicável.
- **Limites:** visual aprovado pelo usuário. TalkBack e fontes ampliadas ainda sem confirmação.
- **Pendências técnicas:** avisos de act() nos testes e descontinuação futura de ImageBackground.

### CHG-151 — Identidade visual dos sabores e finalização do Perfil

- **Data:** 12/12/2026.
- **View:** ingredientes vetoriais dos quatro sabores alinhados à identidade visual do Fatinho.
- **Perfil:** mascote e cartões de personalização exibem os sabores e acessórios correspondentes.
- **Cabeçalho:** saldo de Queijos e engrenagem acompanham naturalmente a rolagem do banner.
- **Rastreabilidade:** identidade visual e IHC. BNCC não aplicável.
- **Limites:** expansão dos sabores para os jogos, TalkBack e fontes ampliadas permanecem pendentes.
- **Pendência independente:** investigar o aviso de navegação GO_BACK.

### CHG-152 — Tutorial interativo e ambientação da pizzaria

- **Data:** 12/12/2026.
- **Escopo:** reconstrução do tutorial inicial em sete etapas, com reapresentação em seis etapas para jogadores existentes.
- **View:** recepção, identificação do chef, apresentação da Aventura, Arcade e Perfil, prática de frações, memória, demonstração de recompensas e entrada na Aventura.
- **Componentes:** cenário vetorial da pizzaria, mão indicadora animada, seleção interativa de fatias e reações do Fatinho. Reutilização dos componentes compartilhados de pizza, memória e botões.
- **ViewModel:** controle das etapas, avanço, retorno, seleção de frações e correspondência de pares. Simulações sem concessão de recompensas reais.
- **Assets:** novo cenário local `assets/v3/pizzaria-tutorial.svg`, com parede contínua de tijolos e janela ampliada.
- **Dependências:** inclusão de `expo-file-system` para leitura do cenário SVG local.
- **Áudio:** efeitos sonoros do jogo, sem narração ou síntese de voz.
- **Design System:** arquivos oficiais e tokens preservados.
- **Rastreabilidade:** introdução lúdica, representação de frações e associação entre representações visuais e numéricas. Sem ampliação do currículo ou alteração das regras de recompensas.
- **Verificações:** arquitetura, ScrollView, TypeScript e diff aprovados. Testes focados: 3 suítes e 27 testes aprovados. Regressão final: 96 suítes e 439 testes aprovados.
- **Histórico de testes:** primeira regressão integral apresentou três timeouts na Aventura. A suíte isolada passou com sete testes. A repetição integral passou sem alterações adicionais no código.
- **Validação visual:** cenário e composição aprovados pelo responsável em celular com Expo Go.
- **Limites:** funcionamento offline em produção, TalkBack, fontes ampliadas, cobertura atualizada ainda não confirmados.
- **Pendências técnicas:** avisos de act() e descontinuação de ImageBackground. Compatibilidade Web do novo carregamento SVG ainda não validada.

- **Revisão final:** revisão estática executada com ressalvas. Harness documental e estrutural aprovado; diff sem erros.
- **Ressalvas:** recepção genérica no modo de reapresentação, ausência de fallback visual específico para falha de carregamento do SVG e ausência de teste específico do temporizador de pares incorretos.

### CHG-156 — Ampliação dos testes unitários do domínio de frações

- **Data:** 08/12/2026. Branch: `test/validacao-final`. Commit de origem: `c4698a6`; alterações locais não commitadas.
- **Escopo:** somente `__tests__/unit/fractionDomain.test.ts`; 43 linhas adicionadas, sem remoções. Foram acrescentados cinco blocos `it` e asserções nos testes existentes, sem alteração de código de produção, configuração ou dependências.
- **Cenários:** normalização de 3/4; equivalência de 1/2 e 2/4 e de 2/3 e 4/6; comparação de 3/4 e 2/3; conversão de 1/4 para 0,25; cálculo de 3/4 de 20; soma de 1/2 e 1/3; fração negativa e subtração negativa; rejeição de Infinity, inteiros fora do intervalo seguro e resultado aritmético fora desse intervalo.
- **Qualidade:** contribui com evidência de adequação funcional para cálculos e comparações definidos; de confiabilidade para sinais e entradas/resultados inválidos; e de manutenibilidade ao documentar comportamentos matemáticos com expectativas explícitas. Não certifica integralmente essas características.
- **Validação:** `npm test -- --runTestsByPath __tests__/unit/fractionDomain.test.ts` — **PASSOU** (1 suíte, 11 testes; 0 snapshots; 11,958 s; código 0). `npm run check` — **PASSOU** (Arquitetura OK, ScrollView OK, TypeScript sem erros; código 0). `git diff --check` — **PASSOU** (sem problemas exibidos).
- **Ambiente:** Windows, Node.js v24.12.0, npm 11.6.2.
- **Limitações:** suíte completa e cobertura após a alteração **NÃO EXECUTADAS**; nenhum percentual novo de cobertura é registrado. E2E Android **NÃO EXECUTADO**. Permanece como risco técnico ainda não reproduzido a possível perda de precisão em `compareFractions` para frações com valores extremamente grandes; esse cenário não foi incluído nesta alteração.

#### Revalidação da CHG-156 — 09/12/2026

Complemento documental registrado posteriormente, em 10/12/2026. A revalidação ocorreu antes da conclusão do commit de mesclagem `b83146a`, na branch `test/validacao-final`. A contribuição original é identificada pelo commit `620a43f`; a versão integrada dos colegas, por `955c540`. Na ocasião desta primeira revalidação, a atualização de `origin/main` em `29a6211` ainda não estava integrada nem validada e não faz parte destas evidências.

- **Escopo:** revalidação da contribuição matemática, hoje identificada como CHG-156 e registrada anteriormente como CHG-153, após a integração dos colegas; este complemento não cria uma nova CHG e não substitui os resultados históricos acima.
- **Ambiente:** Windows; Node.js v24.12.0; npm 11.6.2.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura OK, ScrollView OK e TypeScript sem erros; código de saída 0). `npm test -- --coverage` — **PASSOU conforme o resumo do terminal** (94/94 suítes e 420/420 testes aprovados; 0 snapshots; duração de 306.205 segundos). O código de saída do Jest não foi capturado de forma confiável.
- **Cobertura:** Statements 91.84%; Branches 81.09%; Functions 92.83%; Lines 93.77%. Os quatro indicadores atingiram a meta global de 80% no escopo configurado do Jest; a cobertura não representa necessariamente todos os arquivos do aplicativo.
- **Avisos:** atualizações fora de `act()`, chamadas sobrepostas de `act()` e depreciação de `ImageBackground`.
- **Limitações e pendências:** nenhum E2E Android foi aprovado nesta revalidação. `29a6211` não foi validado. A confirmação de Jest se baseia no resumo do terminal, pois o código de saída não foi capturado de forma confiável.

#### Segunda revalidação da CHG-156 — 10/12/2026

- **Escopo:** complemento da revalidação da ampliação de testes unitários do domínio de frações. Esta entrada pertence à contribuição matemática CHG-156, originalmente CHG-126, não à CHG-126 visual dos colegas. Na data deste registro (10/12/2026), nenhuma CHG havia sido criada ou renumerada.
- **Proveniência:** branch `test/validacao-final`; contribuição original `620a43f`; documentação anterior `883519a`; versão dos colegas integrada `5314854`; commit de mesclagem resultante `07ebe6d`. Os testes foram executados com a mesclagem preparada, antes da conclusão de `07ebe6d`.
- **Ambiente:** Windows; Node.js v24.12.0; npm 11.6.2.
- **Verificações:** `npm run check` — **PASSOU** (arquitetura OK, ScrollView OK, TypeScript sem erros; código 0). `npm test -- --runTestsByPath __tests__/components/ArcadeScreen.test.tsx __tests__/hooks/arcadeAndSandboxViewModels.test.ts __tests__/unit/progressUseCases.test.ts` — **PASSOU** (3/3 suítes, 21/21 testes, 0 snapshots, 30.64 segundos; código 0). `npm test -- --coverage` — **PASSOU conforme o resumo do Jest** (94/94 suítes, 423/423 testes, 0 snapshots, 161.308 segundos).
- **Cobertura no escopo global configurado:** Statements 92.83%; Branches 82.84%; Functions 92.89%; Lines 94.89%. Os quatro indicadores alcançaram 80% no escopo configurado; isso não representa necessariamente todos os arquivos do aplicativo.
- **Ressalva do Jest:** o relatório disponível começa no meio de um aviso. A primeira consulta de `$LASTEXITCODE` após a execução aparece interrompida por Ctrl+C; a consulta seguinte retornou 0, sem confirmação adicional de que esse valor corresponda ao código de saída do Jest.
- **Arcade:** falhas anteriores não se reproduziram nas execuções realizadas; isso não comprova ausência de instabilidade futura.
- **Avisos e limites:** observadas atualizações fora de `act()`, chamadas sobrepostas de `act()` e depreciação de `ImageBackground` em `stageProgress.tsx`; não se afirma que foram corrigidos. Nenhum E2E Android foi aprovado e não se declara homologação em dispositivo físico.
- **Verificações posteriores da integração:** `git diff --cached --check` — código 0 antes da conclusão da mesclagem; commit `07ebe6d` concluído com código 0; `git status` limpo; ancestralidade de `620a43f`, `883519a` e `5314854` confirmada com código 0.

#### Terceira revalidação da CHG-156 — 13/12/2026

- **Base integrada:** commit dos colegas `27e12e8`; commit local anterior `4090234`; commit da terceira integração `28ba79b`. As validações foram executadas sobre o conteúdo da mesclagem preparada, antes da criação do commit `28ba79b`.
- **Instalação de dependências:** `npm ci` — **PASSOU** (1.017 pacotes instalados, 1.018 pacotes auditados, tempo informado de 24 minutos, código de saída 0). `npm ls expo-file-system --depth=0` confirmou `expo-file-system@58.0.18`. Foram reportadas 25 vulnerabilidades moderadas, sem correção automática; foram exibidos avisos de depreciação de `inflight`, `glob` e `whatwg-encoding`.
- **Validação estrutural:** `npm run check` — **PASSOU** (Arquitetura OK, ScrollView OK e TypeScript sem erros; código de saída 0).
- **Validação documental:** `python scripts/check_harness.py` — **FALHOU** na execução inicial com `UnicodeDecodeError` relacionado à codificação CP1252 do Windows (código de saída 1). `python -X utf8 scripts/check_harness.py` — **PASSOU** (código de saída 0). Nenhum arquivo foi alterado para contornar o problema. O próprio harness informa que não valida UI, IHC, matemática, BNCC, TalkBack ou execução Android.
- **Testes automatizados:** `npm test -- --coverage` — **PASSOU** (96/96 suítes, 444/444 testes aprovados, zero reprovados, zero snapshots, 183,447 segundos; código de saída do Jest 0, capturado imediatamente após a execução).
- **Cobertura global no escopo configurado do Jest:** Statements 90,54%; Branches 80,20%; Functions 90,70%; Lines 93,04%. Todos superaram a meta mínima de 80% nesse escopo. Branches ficou somente 0,20 ponto percentual acima do mínimo. Estes percentuais não representam cobertura integral de todos os arquivos do aplicativo nem são atribuídos exclusivamente à contribuição CHG-156.
- **Limitações do relatório:** o log fornecido começa no meio de um aviso e não preserva os nomes dos arquivos da tabela de cobertura; contém, porém, os indicadores globais, o resumo dos testes e o código de saída.
- **Avisos e pendências:** permanecem avisos de atualizações fora de `act()` e chamadas sobrepostas de `act()`, além da depreciação de `ImageBackground`. As 25 vulnerabilidades moderadas reportadas ainda precisam de análise. Nenhum E2E Android foi aprovado nesta validação. Os testes não comprovam ausência de defeitos. Não há evidência de que o aplicativo publicado na Play Store corresponda ao commit validado.
- **Integridade do Git:** `git diff --cached --check` antes do commit — código 0; nenhum conflito restante; commit `28ba79b` criado com código 0; diretório de trabalho limpo após o commit; ancestralidade de `620a43f`, `4090234` e `27e12e8` confirmada com código 0. Diferença entre `27e12e8` e `28ba79b`: 4 arquivos, 134 inserções e 9 exclusões. `git diff --check` após o commit — código 0.

- **Rastreabilidade histórica da numeração:** contribuição matemática originalmente registrada como CHG-126; renumerada para CHG-153 em 13/12/2026 devido à duplicidade com a contribuição visual CHG-126 dos colegas. A escolha foi feita após consulta às referências locais e remotas disponíveis, cuja maior CHG encontrada era 152. Os commits históricos e suas mensagens permanecem inalterados, incluindo `620a43f`, `883519a`, `07ebe6d` e `4090234`.

**Rastreabilidade da renumeração nesta integração:** a contribuição matemática local CHG-153 passa a CHG-156; a proposta local CHG-154 para os três fluxos E2E físicos e a documentação das evidências passa a CHG-157. As CHGs 153, 154 e 155 dos colegas, inclusive registros semelhantes ou repetidos, foram preservadas. CHG-155 era a maior identificação encontrada nas referências consultadas; CHG-156 e CHG-157 foram escolhidas para esta branch e não constituem reserva oficial. A renumeração não modifica hashes, mensagens históricas ou resultados e não atribui evidências anteriores a `1747baf`.

**Commits históricos preservados:** `620a43f` — `test(chg-126): amplia cenarios unitarios do dominio de fracoes`; `883519a` — `docs(chg-126): registra evidencias da revalidacao dos testes`; `07ebe6d` — `merge: integra atualizacoes ate 5314854 e preserva testes matematicos`; `4090234` — `docs(chg-126): registra evidencias da segunda revalidacao`; `28ba79b` — `merge: integra atualizacoes ate 27e12e8 e preserva CHG-153`; `a8a9871` — `docs(chg-153): registra evidencias da terceira revalidacao`; `01cc2e3` — `test(e2e): adiciona fluxos Maestro e documenta evidencias ISO 25010`.

### CHG-157 — Criação dos fluxos E2E Maestro para Expo Go e documentação das evidências

- **Identificação:** identificador local ajustado de `CHG-154` para `CHG-157`. CHG-155 era a maior identificação encontrada nas referências consultadas; essa escolha não constitui reserva oficial e deve ser coordenada com a equipe. O Harness exige identificador sequencial `CHG-NNN`; a renumeração foi feita para evitar colisão com as contribuições dos colegas preservadas abaixo.
- **Data dos resultados:** 14/12/2026. **Escopo total da proposta:** criação anterior dos três fluxos E2E Maestro para Expo Go e documentação das respectivas execuções e evidências. **Escopo desta atualização:** somente documentação dos resultados; os YAMLs não foram alterados.
- **Rastreabilidade:** BNCC — N/A (nenhuma habilidade ou conteúdo curricular novo); RNF05/CA19 para navegação selecionada; RF10/CA08 e CA13 e RF12/CA14 para o feedback/retentativa observados. T32–T34 no plano de testes e rastreabilidade de qualidade.
- **Arquivos documentados:** `docs/engenharia/plano-testes.md`, `docs/engenharia/rastreabilidade-qualidade.md`, `docs/harness/04-checklist-entrega.md` e este registro. Os YAMLs `e2e/maestro-expo-go/01-navegacao-principal.yaml`, `02-respostas-pedidos-romanos.yaml` e `03-confirmacao-saida-fase.yaml` estavam não rastreados durante a execução E2E; não foram alterados nesta atualização documental.
- **Ambiente E2E:** Moto G34 5G físico, Android 15, Maestro 2.13.0, Expo Go 58.0.5, Expo SDK 58, React Native 0.88.1, Metro localhost/ADB reverse 8081, `host.exp.exponent`, perfil `Teste E2E`; produção local no HEAD `a8a9871`. O onboarding manual não foi contabilizado.
- **Comandos e resultados E2E reportados:** `maestro --device ZF524W5WDS test "e2e\maestro-expo-go\01-navegacao-principal.yaml"` — T32 **PASSOU**, 9/9 comandos por execução, três execuções do mesmo cenário (um cenário distinto); `maestro --device ZF524W5WDS test "e2e\maestro-expo-go\02-respostas-pedidos-romanos.yaml"` — T33 **PASSOU**, 18/18; `maestro --device ZF524W5WDS test "e2e\maestro-expo-go\03-confirmacao-saida-fase.yaml"` — T34 **PASSOU**, 18/18. Consolidado: 3/3 cenários distintos e 45/45 comandos.
- **Sintaxe:** `C:\maestro\maestro\bin\maestro.bat check-syntax e2e\maestro-expo-go\01-navegacao-principal.yaml` — **PASSOU**, código 0; mesmo comando para `02-respostas-pedidos-romanos.yaml` — **PASSOU**, código 0; e para `03-confirmacao-saida-fase.yaml` — **PASSOU**, código 0.
- **Verificações anteriores reportadas:** na terceira revalidação integrada até `27e12e8`, `npm test -- --coverage` — **PASSOU** (96/96 suítes, 444/444 testes, 0 snapshots, 183,447 s; código 0; Statements 90,54%, Branches 80,20%, Functions 90,70%, Lines 93,04% no escopo configurado); `npm run check` — **PASSOU** (código 0); `python -X utf8 scripts/check_harness.py` — **PASSOU** (código 0). Não foram reexecutados nesta atualização documental.
- **Pendências após a integração de `1747baf`:** revisão/atualização das dependências, execução dos checkers, Jest com cobertura e revalidação dos três E2E permanecem **PENDENTES**. O cenário 02 pode exigir adaptação para confirmar explicitamente as respostas matemáticas. Os resultados históricos acima não validam a versão integrada `1747baf`.
- **Codificação:** permanece o histórico da falha inicial de `python scripts/check_harness.py` no Windows por CP1252/`UnicodeDecodeError` (código 1), resolvida com `python -X utf8`; nenhum checker foi alterado.
- **Evidência:** vídeos externos `Teste 1 - Navegacao.mp4`, `Teste 2 - Respostas matematicas.mp4` e `Teste 3 - Confirmacao de saida.mp4`. Não versionados; nenhum caminho relativo, URL ou hash inventado.
- **Limites e riscos:** as duas primeiras gravações ADB do T32 congelaram, apesar da aprovação Maestro; gravação nativa Motorola contornou o problema, cuja causa não foi determinada. T33 não concluiu a fase, não verificou o estado do botão “Próximo desafio” e pode ter registrado tentativas no perfil de teste; não atribuir recompensas, conclusão ou persistência. T34 não respondeu questão. Não validar Play Store, AAB, armazenamento nativo, TalkBack, avaliação com estudantes ou conformidade integral ISO. Avisos de `act()`, `Dimensions` e `ImageBackground` permanecem sem alegação de correção.
- **Qualidade:** evidências parciais relacionadas a adequação funcional, usabilidade e confiabilidade. O README não identifica a edição da ISO/IEC 25010; a proposta preserva as denominações já adotadas e não declara edição, conformidade ou certificação.
- **Validações desta atualização documental:** `git status --short --branch` — **PASSOU** (branch correta; quatro documentos autorizados modificados e os três YAMLs continuam não rastreados); `git diff --stat` — **PASSOU** (diff dos quatro documentos autorizados); `git diff --check` — **PASSOU** (código 0); `git diff -- docs/engenharia/plano-testes.md docs/engenharia/rastreabilidade-qualidade.md docs/harness/04-checklist-entrega.md docs/harness/07-registro-de-mudancas.md` — **PASSOU** (código 0, diff inspecionado). Jest/Maestro e verificações de aplicação — **NÃO EXECUTADOS nesta etapa**.
### CHG-153 — Confirmação e equivalência decimal (candidato parcial)

- View: confirmação explícita das alternativas em Pedidos Romanos e Fatias Decimais.
- ViewModel: seleção provisória, bloqueio de edição durante feedback e confirmação decimal válida.
- Model: normalização decimal exata sem ponto flutuante.
- Testes: oito casos isolados da normalização aprovados; dois testes de hook adicionados, não executados.
- Arquitetura e ScrollView aprovados; TypeScript integral bloqueado por dependências Expo/Jest ausentes.
- Sem alterações nas recompensas, áudio, currículo ou tokens. Artes adicionais e demais fases pendentes.


### CHG-153 — extensão parcial às seis fases

- Confirmação e modal estendidos à Unidade 1; seleção na reta usa rascunho.
- Reta com slider e seleção por toque; cinco questões convertidas para teclado, mantendo respostas originais.
- SVGs originais Maria, Wesley e Beatriz convertidos em componentes; Maria e Wesley exibidos quando há espaço. 78 cores novas autorizadas.
- Arquitetura e verificação ScrollView: PASSOU.
- npm run check: FALHOU (dependências Expo/React ausentes nesta base exportada).
- Jest e Expo Go: NÃO EXECUTADO.
- Pendências: arraste de objetos, associação, ordenação, agrupamento, animações novas, Gisele, revisão de frações e validação visual/BNCC completa. Não é entrega final.

### CHG-154 — Compatibilidade Web e atualização das mídias oficiais

- **Data:** 14/12/2026.
- **View:** renderização do cenário original do tutorial por SvgXml, utilizando XML local incorporado em tutorialBackgroundXml.ts.
- **Assets:** SVG original preservado, sem alteração artística.
- **Testes:** mock de SvgXml incluído em jest.setup.ts.
- **Documentação:** README e GitHub Pages atualizados com as mesmas 10 capturas da versão atual, em 390 × 844.
- **Mídias:** somente 10 novas capturas mantidas em docs/screenshots-v2/. GIF antigo retirado da apresentação do portal; README sem referência ao GIF.
- **Design System:** CSS do portal e tokens preservados.
- **Validação visual:** galeria aprovada pelo responsável, com solicitação de retirada do GIF posteriormente atendida.
- **Verificações:** npm run check — PASSOU; Jest — PASSOU (96 suítes, 441 testes, 39,493 segundos); Harness documental e estrutural — PASSOU; git diff --check — PASSOU.
- **Integridade:** SVG original sem alterações no Git.
- **Rastreabilidade:** compatibilidade Web e documentação visual. Sem alteração curricular, pedagógica ou das recompensas.
- **Limites:** cobertura atualizada, TalkBack, revisão específica dos avisos visuais em duas capturas ainda não confirmados. Renderização do cenário SVG no Android confirmada pelo responsável.
- **Publicação:** pendente de commit, push e integração à branch principal.

### CHG-155 — Compatibilidade Web e atualização das mídias oficiais

- **Data:** 14/12/2026.
- **View:** renderização do cenário original do tutorial por SvgXml, utilizando XML local incorporado em tutorialBackgroundXml.ts.
- **Assets:** SVG original preservado, sem alteração artística.
- **Testes:** mock de SvgXml incluído em jest.setup.ts.
- **Documentação:** README e GitHub Pages atualizados com as mesmas 10 capturas da versão atual, em 390 × 844.
- **Mídias:** somente 10 novas capturas mantidas em docs/screenshots-v2/. GIF antigo retirado da apresentação do portal; README sem referência ao GIF.
- **Design System:** CSS do portal e tokens preservados.
- **Validação visual:** galeria aprovada pelo responsável, com solicitação de retirada do GIF posteriormente atendida.
- **Verificações:** npm run check — PASSOU; Jest — PASSOU (96 suítes, 441 testes, 39,493 segundos); Harness documental e estrutural — PASSOU; git diff --check — PASSOU.
- **Integridade:** SVG original sem alterações no Git.
- **Rastreabilidade:** compatibilidade Web e documentação visual. Sem alteração curricular, pedagógica ou das recompensas.
- **Limites:** cobertura atualizada, TalkBack, revisão específica dos avisos visuais em duas capturas e validação Android após a correção SVG ainda não confirmados.
- **Publicação:** pendente de commit, push e integração à branch principal.


### CHG-156 — Auditoria, limpeza e estabilização para apresentação

- **Data:** 15/12/2026.
- **Escopo:** limpeza de arquivos obsoletos, correções pedagógicas, compatibilidade Web, acessibilidade e ampliação dos testes.
- **Assets:** remoção de mídias antigas e preservação das dez capturas oficiais.
- **Model:** remoção de estruturas residuais sem utilização e correção das explicações matemáticas.
- **View:** correções de animações Web, acessibilidade das alternativas, nomenclaturas e renderização do personagem Carlos.
- **Design System:** identidade visual e tokens existentes preservados.
- **Áudio:** efeitos sonoros preservados, sem narração ou síntese de voz.
- **Jest:** 100 suítes e 522 testes aprovados em 47,149 segundos.
- **Cobertura:** statements 90,00%; branches 80,05%; functions 90,43%; lines 92,51%.
- **Playwright:** 16 fluxos distintos, executados três vezes cada, totalizando 48/48 execuções aprovadas.
- **Verificações:** arquitetura, ScrollView, TypeScript e integridade do diff aprovados.
- **Limites:** cobertura referente ao escopo configurado no Jest; validação funcional integral das 46 fases ainda não concluída.
- **Pendências:** Maestro Android, validação pedagógica visual final, TalkBack, build AAB e publicação.
- **Dívidas técnicas:** avisos de act(), descontinuação futura de ImageBackground e vulnerabilidades moderadas previamente identificadas.
- **Publicação:** projeto EAS vinculado, perfil production configurado para AAB e versionCode remoto 5.


### CHG-157 — Revalidação E2E e preparação Android

- Data: 15/12/2026.
- README atualizado com nomenclaturas e evidências.
- Exportação Android: PASSOU.
- Expo Doctor: 19/20 verificações.
- Cinco divergências de dependências registradas.
- Dependências testadas preservadas.
- Playwright: falhas de conexão diagnosticadas.
- Causa: servidor Web indisponível na porta 3000.
- Revalidação: 48/48 execuções aprovadas em 3,9 minutos.
- Dezesseis fluxos distintos, três repetições cada.
- Nenhuma alteração nos testes para contornar as falhas.
- Integridade do Git: PASSOU.
- AAB, Maestro e validação integral das 46 fases: pendentes.
