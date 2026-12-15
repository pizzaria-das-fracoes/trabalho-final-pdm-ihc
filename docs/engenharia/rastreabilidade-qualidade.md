# Rastreabilidade de qualidade

Este documento complementa a [matriz BNCC](matriz-bncc.md). RF01–RF12 têm
implementação inicial identificada; RF13–RF14 e T11 permanecem futuros. Uma
relação de rastreabilidade não comprova aceitação, execução de teste ou
validação pedagógica.

## BNCC → RF → UC → CA → teste

| Habilidade/escopo | RF | Caso de uso | Critério de aceitação | Teste definido no plano |
|---|---|---|---|---|
| EF06MA07 — significados e representação | RF02 | UC01 | CA12 | T01, T12, T13 (relacionados; não cobrem todo o CA) |
| EF06MA07 — montagem e representação | RF03 | UC01 | CA01 | T01, T13 (relacionados; cenário completo pendente) |
| EF06MA07 — comparação/ordenação | RF04 | UC02 | CA02 | T02, T03, T13 |
| EF06MA07 — equivalência | RF05 | UC03 | CA03 | T04, T13 |
| EF06MA07–10 — dicas e explicações | RF10 | UC01–UC08 | CA08, CA13 | T13 (cobertura parcial; não há teste único que comprove todos os fluxos) |
| EF06MA08 — reta numérica | RF06 | UC04 | CA04 | T05 |
| EF06MA08 — fração e decimal | RF07 | UC05 | CA05 | T06, T13 |
| EF06MA09 — fração de quantidade | RF08 | UC06 | CA06 | T07, T13 |
| EF06MA10 — adição/subtração | RF09 | UC07 | CA07 | T08 (não cobre todos os operandos/limites do CA) |
| Apoio — trilha por habilidade | RF01 | UC10 | CA11 | T13 (navegação selecionada; não E2E completo) |
| Apoio — progresso local | RF11 | UC08 | CA09 | T09 (adaptador/Use Case; sem reinício real em aparelho) |
| Apoio — revisão de erros | RF12 | UC08 | CA14 | T10, T13 |
| Futuro — diagnóstico | RF13 | UC09 | Fora do MVP; sem CA de MVP | T11 (futuro) |
| Futuro — adaptação | RF14 | UC09 | Fora do MVP; sem CA de MVP | T11 (futuro) |

## RNF → CA → teste planejado

| Requisito | Critério de aceitação | Teste definido no plano |
|---|---|---|
| RNF01 | CA15 | T15 (pendente) |
| RNF02 | CA10, CA16 | T12 (parcial; sem verificação Android completa) |
| RNF03 | CA17 | Sem teste numerado definido para medições integrais de alvo/contraste |
| RNF04 | CA18 | T09 (não comprova todos os fluxos offline) |
| RNF05 | CA19 | T13 (navegação selecionada; não E2E completo) |
| RNF06 | CA20 | T01–T10, T13 (cobertura parcial; cenários literais pendentes) |
| RNF07 | CA21 | T14 |
| RNF08 | CA22 | Sem teste numerado definido; exige revisão de privacidade e evidência específica |

## Checagem de completude documental

- **Rastreabilidade:** RF01–RF12, RNF01–RNF08, UC01–UC10, CA01–CA22 e T01–T15 mantêm os identificadores já definidos. A implementação inicial não equivale a aceite.
- **Futuro:** RF13/RF14, UC09 e T11 não são contabilizados como requisito coberto ou aceito do MVP.
- **Referências históricas:** T16–T31 aparecem em registros anteriores, sem definição no plano vigente; não são considerados testes ativos. Os registros históricos permanecem inalterados.
- **Validação:** há testes automatizados relacionados a partes do escopo. A cobertura exata de cada critério, validação Android, acessibilidade completa, TalkBack e avaliação pedagógica não é inferida da existência desses testes.
- **Execução:** consulte o checklist e os registros de mudanças para cada comando realmente executado e seu resultado.

## Evidências E2E executadas — 14/12/2026

Os três cenários Maestro foram executados pela responsável pelos testes em
Moto G34 5G físico com Android 15, Maestro 2.13.0, Expo Go 58.0.5, Expo SDK 58
e React Native 0.88.1. Metro foi servido em localhost com ADB reverse na porta
8081; o app sob teste foi aberto no Expo Go (`host.exp.exponent`) com o perfil
`Teste E2E`. O código de produção era o HEAD local `a8a9871`; os YAMLs estavam
não rastreados durante a execução. O onboarding foi preparado manualmente e
não conta como cenário automatizado.

| Teste | Relação rastreável | Resultado e evidência | Limites |
|---|---|---|---|
| T32 — navegação principal | RF01/CA11 e RNF05/CA19, como navegação selecionada; BNCC não aplicável ao ato de trocar abas | `e2e/maestro-expo-go/01-navegacao-principal.yaml`; 9/9 comandos aprovados em cada uma de três execuções do mesmo cenário; um cenário distinto. Vídeo externo `Teste 1 - Navegacao.mp4` | Confirma as telas e o retorno à Aventura, não todos os destinos ou rotas. As duas gravações iniciais ADB congelaram; a evidência em vídeo foi contornada com gravador nativo Motorola. Causa não determinada |
| T33 — respostas matemáticas | RF10/CA08 e CA13; RF12/CA14, cobertura do comportamento observado, sem ampliar a associação curricular | `e2e/maestro-expo-go/02-respostas-pedidos-romanos.yaml`; 18/18 comandos aprovados. Erro 16, dica, acerto 14, explicação e permanência em 1/4. Vídeo externo `Teste 2 - Respostas matematicas.mp4` | Apenas uma questão. Não conclui a fase nem verifica diretamente se “Próximo desafio” está habilitado/desabilitado. Pode registrar tentativas no perfil de teste. Não comprova recompensas, conclusão ou persistência |
| T34 — confirmação de saída | RNF05/CA19 apenas quanto à navegação de retorno; o critério existente não é evidência de avaliação integral do diálogo de saída | `e2e/maestro-expo-go/03-confirmacao-saida-fase.yaml`; 18/18 comandos aprovados. “Continuar” mantém 1/4; “Sair” retorna à Aventura. Vídeo externo `Teste 3 - Confirmacao de saida.mp4` | Não respondeu à questão e não avalia outros fluxos de saída |

Resultado consolidado: **3/3 cenários distintos e 45/45 comandos aprovados**.
O T32 foi repetido três vezes, mas é contado uma única vez. As sintaxes dos
três YAMLs foram aprovadas pelo Maestro (código 0 por arquivo). Os vídeos não
estão versionados; não há URL, hash ou caminho interno informado. As gravações
sem efeitos sonoros não invalidam o T32, pois áudio não era objeto de teste.

## Qualidade do produto — evidências relacionadas à ISO/IEC 25010

O README identifica “ISO/IEC 25010”, mas não informa ano/edição. A
documentação existente já usa os termos **Adequação funcional, Confiabilidade,
Usabilidade, Manutenibilidade e Compatibilidade**. Esta atualização preserva
essa terminologia, não escolhe silenciosamente uma edição normativa e não
declara conformidade ou certificação. As evidências abaixo sustentam somente
aspectos delimitados dessas características.

### Adequação funcional

1. **Justificativa:** a correção das operações e validações matemáticas é
   central ao propósito do aplicativo.
2. **Funcionalidade relacionada:** normalização, equivalência e comparação de
   frações; soma com denominadores diferentes; quantidade fracionária; entrada
   inválida e limites de inteiros seguros. O fluxo de respostas também verifica
   uma questão aplicada de numerais romanos.
3. **Abordagem de avaliação:** testes unitários determinísticos do domínio,
   complementados por uma execução E2E física do feedback incorreto/correto.
4. **Arquivos e cenários:** `__tests__/unit/fractionDomain.test.ts` cobre
   normalização, equivalência, comparação, decimais exatos, fração de
   quantidade, soma com denominadores diferentes, resultados negativos,
   rejeição de denominadores não positivos, valores não inteiros, Infinity,
   inteiros fora do intervalo seguro e resultado fora desse intervalo.
   `e2e/maestro-expo-go/02-respostas-pedidos-romanos.yaml` cobre a questão
   sobre XIV pizzas, resposta 16, dica, resposta 14, explicação e permanência
   em 1/4.
5. **Resultado:** na terceira revalidação da CHG-153, integrada até `27e12e8`,
   `npm test -- --coverage` passou: 96/96 suítes, 444/444 testes, zero
   snapshots e código 0. A cobertura configurada do Jest foi Statements
   90,54%, Branches 80,20%, Functions 90,70% e Lines 93,04%; todos os quatro
   indicadores ultrapassaram 80% nesse escopo. O T33 foi aprovado com 18/18
   comandos no código local correspondente a `a8a9871`.
6. **Limitações:** os percentuais não representam necessariamente todos os
   arquivos do projeto e não são atribuídos exclusivamente à CHG-153.
   Branches ficou somente 0,20 ponto percentual acima do mínimo. O T33 não
   cobre todo o domínio matemático, não conclui a fase e não verifica
   recompensas ou persistência. A avaliação não é certificação de adequação
   funcional nem validação pedagógica com estudantes.

### Usabilidade

1. **Justificativa:** navegação compreensível, feedback legível e prevenção de
   saídas acidentais são aspectos observáveis da interação.
2. **Funcionalidade relacionada:** navegação entre Aventura, Arcade e Perfil;
   feedback de erro/acerto; diálogo de saída que permite continuar ou sair.
3. **Abordagem de avaliação:** testes de componentes/screen em Jest, com
   dependências simuladas em parte das telas, e os três cenários E2E executados
   em dispositivo físico.
4. **Arquivos e cenários:** `__tests__/components/screenAndStage.test.tsx`
   verifica rótulos das abas e estados/navegação do componente Screen;
   `__tests__/components/ArcadeScreen.test.tsx` verifica título, botão de
   início e conteúdos do Arcade; `__tests__/components-mocked/shopAndProgressViewMocked.test.tsx`
   verifica a seção Personalização com ViewModels mockados;
   `__tests__/components/feedbackAndChoices.test.tsx` verifica feedback
   genérico de acerto/erro, dica e alternativa desabilitada;
   `__tests__/components/adventure/shell.test.tsx` verifica o diálogo “Sair da
   fase?”, a permanência no progresso após “Continuar” e a chamada de saída
   após “Sair”. Em execução física, T32, T33 e T34 exercitam os textos e
   transições descritos acima.
5. **Resultado:** as suítes Jest fizeram parte da execução aprovada de 96
   suítes/444 testes; T32 foi aprovado (9/9 comandos por execução, três
   execuções do mesmo cenário), T33 (18/18) e T34 (18/18). Os três cenários
   distintos somam 45/45 comandos aprovados.
6. **Limitações:** testes de componentes não substituem validação visual,
   e alguns ViewModels/dependências são simulados. A amostra E2E cobre somente
   as transições especificadas. Não houve estudo com usuários, avaliação
   pedagógica, validação de TalkBack ou de fontes ampliadas. As primeiras duas
   gravações ADB do T32 congelaram visualmente; a causa não foi determinada.
   A ausência de áudio nos vídeos não foi avaliada como defeito, pois som não
   era objeto desses testes. Não se declara usabilidade integralmente validada.

### Confiabilidade

1. **Justificativa:** a recuperação consistente de perfil/tentativas e o
   tratamento de falhas de persistência sustentam o progresso local.
2. **Funcionalidade relacionada:** salvar e recuperar perfil e tentativas,
   tolerar JSON inválido, manter fallback de leitura/gravação, notificar
   listeners e reportar falha de reset.
3. **Abordagem de avaliação:** testes do adaptador `AsyncStorageProgressDataSource`,
   integração View→ViewModel→Use Case→DataSource e testes de Use Case com
   DataSource em memória. Os escopos e dependências são distintos.
4. **Arquivos e cenários:** `__tests__/infra/asyncStorageProgressDataSource.test.ts`
   verifica leitura/gravação, JSON inválido, falha de leitura, fallback e
   remoção de listener; `__tests__/integration/chefProfileAndResetFlow.test.tsx`
   verifica nome entre desmontagem/remontagem, edição pelas Configurações,
   XP/estrelas e reset pela UI; `__tests__/unit/progressUseCases.test.ts`
   instancia explicitamente `MemoryProgressDataSource` e `MemorySoundService`
   para testar tentativas, sequência de notificações, falhas e consistência
   do snapshot; `__tests__/unit/infraAndContainer.test.ts` verifica conversão
   de erros e seleção das implementações pelo container.
5. **Resultado:** os testes citados foram incluídos na suíte integral
   aprovada (96/96 suítes e 444/444 testes). `npm run check` e
   `python -X utf8 scripts/check_harness.py` também passaram na revalidação
   documentada. E2E não mediu persistência.
6. **Limitações:** `jest.setup.ts` substitui
   `@react-native-async-storage/async-storage` por
   `@react-native-async-storage/async-storage/jest/async-storage-mock`.
   Portanto, os testes do adaptador e a integração pelo container exercitam o
   código do adaptador com uma dependência de storage simulada; não validam o
   AsyncStorage nativo do Android. `progressUseCases.test.ts` usa implementações
   em memória e não demonstra persistência. Não houve teste de perda de energia,
   reinício do processo nativo ou versão publicada. Estas evidências não
   certificam confiabilidade integral.

Na validação estrutural, `npm run check` passou (código 0). A execução inicial
de `python scripts/check_harness.py` falhou no Windows por `UnicodeDecodeError`
associado a CP1252; `python -X utf8 scripts/check_harness.py` passou (código 0),
sem alteração do checker. Permanecem registrados avisos de `act()`,
`Dimensions` e depreciação de `ImageBackground`; esta atualização não os
corrigiu nem os declara corrigidos.
