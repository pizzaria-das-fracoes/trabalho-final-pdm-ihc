# Estado do projeto e verificações

**Estado:** FatiaMática V2 parcialmente implementada. O Harness combina instruções, conhecimento, receitas, verificadores e hooks para orientar e validar o desenvolvimento. As tarefas devem respeitar o escopo solicitado; decisões de alto impacto devem ser registradas e encaminhadas à autoridade responsável.

## Pilares do Harness

O Harness segue o modelo do material do professor:

1. **Instruções:** `AGENTS.md` define regras de arquitetura, camadas e comportamento da IA.
2. **Conhecimento:** `docs/harness/` e `docs/design-system/` fornecem detalhes sob demanda.
3. **Receitas:** `.claude/skills/` descreve fluxos comuns de trabalho.
4. **Verificação:** scripts, testes, TypeScript e revisão humana identificam problemas distintos.
5. **Ganchos:** `.claude/settings.json` executa verificações automáticas após edição e antes de encerrar a tarefa.

## Verificações e limites

- `npm run check` executa os verificadores de arquitetura e ScrollView, além de `tsc --noEmit`.
- `python3 scripts/check_harness.py` verifica documentação, rastreabilidade BNCC, estrutura de camadas, vocabulário e imports.
- Testes automatizados verificam somente os comportamentos cobertos por seus casos.
- Esses comandos não certificam interface, aprendizagem, acessibilidade em execução, TalkBack nem funcionamento em aparelho Android.
- A equipe revisa as alterações e os resultados observáveis. Registre evidências com caminho/identificador, data, ambiente e escopo; se não executada, use `NÃO EXECUTADO`. Não apresente verificações automatizadas como aprovação humana ou validação pedagógica.

`docs/design-system/` continua sendo a referência visual oficial. `docs/design-proposta/` contém propostas para revisão humana e não substitui nem altera os tokens oficiais.
