# Plano de testes e evidências

RF01–RF12 têm implementação inicial no código. Este plano distingue cenários
especificados de testes relacionados que já existem; a existência de uma suíte
não comprova que cada cenário abaixo foi executado ou aprovado.

| Teste | Tipo | Cenário esperado | Código de teste relacionado | Limite da evidência |
|---|---|---|---|---|
| T01 | unitário | Criar e normalizar 3/4 | `__tests__/unit/fractionDomain.test.ts` (`fraction`) | Cenário literal coberto; execução da suíte específica **PASSOU** em CHG-156 |
| T02 | unitário | Verificar equivalência de 1/2 e 2/4 | `__tests__/unit/fractionDomain.test.ts` (`equivalent`) | Par literal coberto com representações distintas; execução da suíte específica **PASSOU** em CHG-156 |
| T03 | unitário | Comparar 3/4 e 2/3 | `__tests__/unit/fractionDomain.test.ts` (`compareFractions`) | Par literal coberto; resultado esperado 3/4 > 2/3; execução da suíte específica **PASSOU** em CHG-156 |
| T04 | unitário | Verificar equivalência de 2/3 e 4/6 | `__tests__/unit/fractionDomain.test.ts` (`equivalent`) | Par literal coberto com representações distintas; execução da suíte específica **PASSOU** em CHG-156 |
| T05 | UI | Posicionar 3/2 na reta e receber feedback | `__tests__/components/NumberLineScreen.test.tsx` | Testes cobrem 3/2 e layout compacto; não são teste Android nem validação visual em aparelho |
| T06 | unitário | Converter 1/4 em 0,25 | `__tests__/unit/fractionDomain.test.ts` (`toFiniteDecimal`) | Cenário literal coberto; execução da suíte específica **PASSOU** em CHG-156 |
| T07 | unitário | Calcular 3/4 de 20 | `__tests__/unit/fractionDomain.test.ts` (`fractionOfQuantity`) | Cenário literal coberto; resultado esperado 15; execução da suíte específica **PASSOU** em CHG-156 |
| T08 | unitário | Somar 1/2 + 1/3 e obter 5/6 | `__tests__/unit/fractionDomain.test.ts` (`addFractions`) | Soma com denominadores diferentes coberta; execução da suíte específica **PASSOU** em CHG-156 |
| T09 | integração | Salvar progresso e recuperá-lo após reinício | `__tests__/infra/asyncStorageProgressDataSource.test.ts`, `__tests__/unit/progressUseCases.test.ts` | Cobertura de adaptador e Use Case; não comprova reinício real do app em aparelho |
| T10 | UI | Reabrir uma resposta errada na revisão | `__tests__/components/ReviewScreen.test.tsx` | Testes de tela existem; não comprovam todos os estados de persistência |
| T11 | futuro | Diagnóstico e adaptação | Nenhum: fora do MVP | Não implementar nem contabilizar na aceitação atual |
| T12 | responsividade | Verificar 320 dp, fonte ampliada, gesto, teclado e insets | Testes de componente, incluindo casos compactos | Cobertura parcial; não há evidência de verificação integral em Android |
| T13 | integração | Acionar controles e navegar pelos fluxos | Testes de telas, ViewModels e integrações selecionadas | Não é uma execução E2E de todos os botões e rotas |
| T14 | arquitetura | Conferir dependências entre camadas e tipos | `npm run check` | Resultado válido somente com comando executado e registrado |
| T15 | compatibilidade/build | Conferir SDK e build Android de teste | Configuração e documentação Expo | AAB/build não comprovado por este plano; esta tarefa não gera AAB |
| T32 | E2E Maestro | Navegar entre Aventura, Arcade e Perfil e retornar à Aventura | `e2e/maestro-expo-go/01-navegacao-principal.yaml` | Execução aprovada em aparelho físico; ver evidência datada abaixo. Três execuções do mesmo fluxo contam como um cenário distinto |
| T33 | E2E Maestro | Responder incorretamente e depois corretamente à questão de XIV pizzas, conferir feedback e sair sem avançar | `e2e/maestro-expo-go/02-respostas-pedidos-romanos.yaml` | Execução aprovada em aparelho físico; limitada à questão 1/4 e ao feedback observado |
| T34 | E2E Maestro | Continuar após solicitar saída, confirmar permanência em 1/4 e então sair | `e2e/maestro-expo-go/03-confirmacao-saida-fase.yaml` | Execução aprovada em aparelho físico; nenhuma resposta matemática selecionada |

O domínio `Fraction` aceita numerador inteiro com sinal e exige denominador
positivo. `fractionDomain.test.ts` cobre a construção de uma fração negativa e
uma subtração com resultado negativo. Essa capacidade técnica não define o
conteúdo pedagógico. A possível perda de precisão de `compareFractions` para
valores extremamente grandes permanece como risco técnico não reproduzido; não
há cenário correspondente nesta suíte.

T16–T31 aparecem em registros históricos, mas não têm definição neste plano e
permanecem referências históricas, não casos ativos. T32–T34 são os novos
cenários E2E definidos abaixo. Identificadores históricos não foram renumerados.

## Evidências E2E executadas — 14/12/2026

Os resultados abaixo foram fornecidos pela responsável pelos testes e não foram
reexecutados durante esta atualização documental. O onboarding foi preparado
manualmente e não é contabilizado como teste automatizado. Ambiente: Moto G34
5G físico, Android 15, Maestro 2.13.0, Expo Go 58.0.5, Expo SDK 58, React Native
0.88.1, Metro em localhost com ADB reverse na porta 8081, package
`host.exp.exponent` e perfil exclusivo `Teste E2E`. O código de produção
corresponde ao HEAD local `a8a9871`; os três YAMLs estavam não rastreados durante
as execuções.

| Cenário | Resultado reportado | Evidência disponível | Limites |
|---|---|---|---|
| T32 — Navegação principal | **APROVADO:** 9/9 comandos; o mesmo cenário foi executado com sucesso três vezes. Contabiliza um cenário distinto | Vídeo externo `Teste 1 - Navegacao.mp4`; sintaxe Maestro aprovada, código 0 | As duas primeiras gravações ADB congelaram visualmente apesar da aprovação Maestro; a evidência final usou o gravador nativo Motorola. Causa não determinada. Áudio não era objeto do teste |
| T33 — Respostas matemáticas | **APROVADO:** 18/18 comandos; feedback de erro para 16, dica, acerto com 14, explicação e permanência em 1/4 | Vídeo externo `Teste 2 - Respostas matematicas.mp4`; sintaxe Maestro aprovada, código 0 | Não concluiu a fase, não verificou diretamente o estado habilitado/desabilitado de “Próximo desafio” e pode ter registrado tentativas no perfil de teste. Não comprova recompensas, conclusão ou persistência |
| T34 — Confirmação de saída | **APROVADO:** 18/18 comandos; “Continuar” manteve a questão 1/4, e “Sair” retornou à Aventura sem responder à questão | Vídeo externo `Teste 3 - Confirmacao de saida.mp4`; sintaxe Maestro aprovada, código 0 | Não respondeu questões e não valida outros fluxos de saída |

Consolidado: **3/3 cenários distintos aprovados e 45/45 comandos aprovados**
(9 + 18 + 18). Os três vídeos estão organizados fora do repositório; nenhum
caminho relativo, URL ou hash é declarado. A execução via Expo Go não valida a
versão publicada na Play Store nem uma build AAB. As evidências não equivalem a
avaliação com estudantes, validação pedagógica formal, validação de TalkBack ou
aprovação integral de usabilidade.
