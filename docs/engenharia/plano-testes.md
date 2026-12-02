# Plano de testes e evidências

RF01–RF12 têm implementação inicial no código. Este plano distingue cenários
especificados de testes relacionados que já existem; a existência de uma suíte
não comprova que cada cenário abaixo foi executado ou aprovado.

| Teste | Tipo | Cenário esperado | Código de teste relacionado | Limite da evidência |
|---|---|---|---|---|
| T01 | unitário | Criar e normalizar 3/4 | `__tests__/unit/fractionDomain.test.ts` | Testes relacionados existem; cenário literal 3/4 não está especificado na suíte atual |
| T02 | unitário | Comparar 1/2 e 2/4 como iguais | `__tests__/unit/fractionDomain.test.ts` | Cobertura relacionada de comparação/equivalência; os operandos deste cenário não são os mesmos |
| T03 | unitário | Comparar 3/4 e 2/3 | `__tests__/unit/fractionDomain.test.ts` | Cobertura de comparação existe, sem confirmar este par específico |
| T04 | unitário | Verificar equivalência de 2/3 e 4/6 | `__tests__/unit/fractionDomain.test.ts` | Cobertura de equivalência existe, sem confirmar este par específico |
| T05 | UI | Posicionar 3/2 na reta e receber feedback | `__tests__/components/NumberLineScreen.test.tsx` | Testes cobrem 3/2 e layout compacto; não são teste Android nem validação visual em aparelho |
| T06 | unitário | Converter 1/4 em 0,25 | `__tests__/unit/fractionDomain.test.ts` | Cobertura relacionada para decimais finitos e periódicos; não confirma 1/4 especificamente |
| T07 | unitário | Calcular 3/4 de 20 | `__tests__/unit/fractionDomain.test.ts` | Cobertura relacionada de fração de quantidade, não do par exato deste cenário |
| T08 | unitário | Somar 1/2 + 1/3 e obter 5/6 | `__tests__/unit/fractionDomain.test.ts` | A suíte cobre soma com outros operandos; não confirma este cenário específico |
| T09 | integração | Salvar progresso e recuperá-lo após reinício | `__tests__/infra/asyncStorageProgressDataSource.test.ts`, `__tests__/unit/progressUseCases.test.ts` | Cobertura de adaptador e Use Case; não comprova reinício real do app em aparelho |
| T10 | UI | Reabrir uma resposta errada na revisão | `__tests__/components/ReviewScreen.test.tsx` | Testes de tela existem; não comprovam todos os estados de persistência |
| T11 | futuro | Diagnóstico e adaptação | Nenhum: fora do MVP | Não implementar nem contabilizar na aceitação atual |
| T12 | responsividade | Verificar 320 dp, fonte ampliada, gesto, teclado e insets | Testes de componente, incluindo casos compactos | Cobertura parcial; não há evidência de verificação integral em Android |
| T13 | integração | Acionar controles e navegar pelos fluxos | Testes de telas, ViewModels e integrações selecionadas | Não é uma execução E2E de todos os botões e rotas |
| T14 | arquitetura | Conferir dependências entre camadas e tipos | `npm run check` | Resultado válido somente com comando executado e registrado |
| T15 | compatibilidade/build | Conferir SDK e build Android de teste | Configuração e documentação Expo | AAB/build não comprovado por este plano; esta tarefa não gera AAB |

O domínio `Fraction` aceita numerador inteiro com sinal e exige denominador
positivo. Os testes atuais não cobrem resultado negativo. Essa capacidade
técnica não define o conteúdo pedagógico.

T16–T31 aparecem em registros históricos, mas não têm definição neste plano.
Permanecem referências históricas e não são casos de teste ativos. Para usar um
novo identificador, definir primeiro cenário, resultado esperado e evidência
necessária neste documento, preservando o histórico.
