# Requisitos funcionais e estado no código

Os requisitos RF01–RF12 têm implementação inicial identificada no código da
FatiaMática V2. RF13–RF14 continuam planejados. A coluna de estado registra
somente a presença técnica observada: não significa que critérios de aceite,
compatibilidade, qualidade pedagógica ou validação manual tenham sido
satisfeitos.

| ID | Requisito | Prioridade | BNCC | Escopo | Estado técnico observado |
|---|---|---|---|---|---|
| RF01 | Exibir trilha com objetivos por habilidade | alta | EF06MA07–10 | MVP | Mapa, catálogo de atividades e Aventura presentes |
| RF02 | Ensinar partes iguais, numerador e denominador com pizza | alta | EF06MA07 | MVP | Representação e atividade de pizza presentes; aceite pedagógico não inferido |
| RF03 | Montar pizza com fração válida e feedback visual | alta | EF06MA07 | MVP | Atividade de pizza presente |
| RF04 | Comparar e ordenar frações com justificativa | alta | EF06MA07 | MVP | Atividade de comparação presente |
| RF05 | Identificar e construir frações equivalentes | alta | EF06MA07 | MVP | Atividade de equivalência presente |
| RF06 | Posicionar frações na reta numérica | alta | EF06MA08 | MVP | Atividade de reta numérica presente |
| RF07 | Relacionar frações e decimais positivos | média | EF06MA08 | MVP | Atividade de decimal presente |
| RF08 | Resolver fração de quantidade em problemas cotidianos | alta | EF06MA09 | MVP | Atividade de quantidade presente |
| RF09 | Resolver adição e subtração de frações positivas | alta | EF06MA10 | MVP | Atividade de operações presente |
| RF10 | Mostrar dicas graduais e explicar respostas | alta | EF06MA07–10 | MVP | Feedback e dicas existem em fluxos específicos; cobertura não presumida em todas as telas |
| RF11 | Guardar progresso por habilidade no dispositivo | alta | apoio | MVP | Perfil/progresso local e persistência presentes |
| RF12 | Revisar respostas erradas e tentar novamente | média | apoio | MVP | Tela/fluxo de revisão presente |
| RF13 | Oferecer diagnóstico inicial curto | futura | apoio | Futuro; fora do MVP | Não identificado no app; planejado |
| RF14 | Selecionar desafios por regras de dificuldade | futura | apoio | Futuro; fora do MVP | Não identificado no app; planejado |

## Requisitos não funcionais

| ID | Requisito verificável |
|---|---|
| RNF01 | Compatibilidade Android com versão Expo/React Native alinhada por ferramenta oficial |
| RNF02 | Nenhum controle interativo fora da área visível; verificar 320dp e escala de fonte ampliada |
| RNF03 | Alvos de toque de pelo menos 48dp; contraste de texto normal >=4,5:1 |
| RNF04 | Fluxo principal utilizável offline, com dados locais |
| RNF05 | Navegação sem rotas quebradas; botões com ação/feedback testados |
| RNF06 | Testes unitários de operações com frações e de integração dos fluxos críticos |
| RNF07 | Separação de camadas MVVM e auditoria automatizada de imports |
| RNF08 | Sem coleta remota de dados pessoais de crianças no MVP |

## Aplicação e evidência

Os critérios verificáveis e os testes planejados estão em
[critérios de aceite](criterios-de-aceite.md), [plano de testes](plano-testes.md)
e [rastreabilidade](rastreabilidade-qualidade.md). A implementação inicial não
comprova execução ou aprovação. A relação com a BNCC é uma referência
curricular documentada, não uma validação pedagógica.
