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
