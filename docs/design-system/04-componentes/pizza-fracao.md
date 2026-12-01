# Pizza de fração (PizzaFracao)

Origem no sistema base: Não existe componente equivalente no Google Material Design 3. Situação: **Novo**. Motivo: representar e manipular frações com partes iguais de uma pizza. Material 3 continua sendo a base de tipografia, controles, interação e acessibilidade; a geometria pedagógica é própria do FatiaMática.

Use os tokens de [02-tokens.md](../02-tokens.md) e as regras de [03-fundamentos.md](../03-fundamentos.md).

## Quando usar

- Use para relacionar numerador, denominador e partes iguais de um mesmo inteiro.
- Use a representação gráfica para denominadores de **2 a 8 partes iguais** nesta versão.
- Em atividades de montagem da fração, a `PizzaFracao` pode ser interativa; nesse caso, ative a seleção por controles textuais equivalentes acessíveis com alvo mínimo de 48 dp.
- Em Monte a Pizza, apresente a divisão indicada no pedido desde o início; não ofereça controles para alterar o número de cortes.
- Em “Compare as pizzas”, use duas representações visuais estáticas com o mesmo `pizza.size`; selecione a resposta exclusivamente por Radio Buttons Material 3, não pelas fatias.

## Quando não usar

- Não use para denominador menor que 2 ou maior que 8 na versão 1.0.0.
- Não use partes desiguais para representar um mesmo inteiro.
- Não transforme cunhas pequenas em único meio de interação.
- Não use a imagem como única fonte da informação.

## Anatomia

1. Inteiro circular: diâmetro `pizza.size`.
2. Partes iguais: divisões radiais de ângulos iguais, delimitadas por `pizza.separator` com `pizza.separator-width`.
3. Parte selecionada: `pizza.selected`; parte não selecionada: `pizza.unselected`.
4. Resumo numérico/textual: `pizza.summary-font`, `color.on-surface` e `pizza.gap`; derive o numerador da quantidade selecionada.
5. Interação alternativa: caixas de seleção Material 3, uma por parte, com alvo mínimo de 48 dp e rótulo “Fatia N de D”.
6. Estado selecionado nunca depende somente da cor: mantenha o resumo e o estado checked dos controles equivalentes sincronizados.

Em atividades de montagem da fração, os controles equivalentes permitem selecionar e deselecionar partes. Em “Compare as pizzas”, as duas pizzas são representações visuais estáticas, e a resposta é selecionada exclusivamente por Radio Buttons Material 3; as fatias não são opções de resposta.

## Variantes

| Variante | Uso | Tokens |
| --- | --- | --- |
| Representação visual | Exibir uma fração sem permitir mudanças | `pizza.size`, `pizza.selected`, `pizza.unselected`, `pizza.separator`, `pizza.separator-width`, `pizza.summary-font`, `pizza.gap` |
| Interativa com controles equivalentes | Selecionar/deselecionar partes sem exigir precisão motora nas cunhas | Tokens da variante visual + controles Material 3 herdados |

## Estados

| Estado | Aparência | Comportamento | Acessibilidade |
| --- | --- | --- | --- |
| Padrão | Partes não selecionadas em `pizza.unselected`; separadores em `pizza.separator` | Exiba denominador e seleção recebidos. | Anuncie inteiro, denominador e numerador. |
| Hover | Não altera a pizza estática | Em controles textuais, herde hover M3 quando houver ponteiro. | Não revele informação apenas no hover. |
| Pressionado | Não altera a pizza estática | Na variante interativa, a ativação ocorre no controle textual equivalente. | Mantenha alvo mínimo de 48 dp. |
| Foco | A pizza estática não recebe foco acionável | Foco fica nos controles equivalentes e herda o tratamento M3. | Use uma parada por parte em ordem previsível. |
| Desabilitado | Mantenha a representação legível | Impeça mudanças nos controles equivalentes. | Anuncie indisponibilidade nos controles. |
| Selecionado | Parte usa `pizza.selected` e resumo é atualizado | Sincronize desenho, fração e controle checked. | Anuncie a mudança sem reler toda a tela. |
| Correto | Preserve a representação confirmada | Associe `FeedbackAprendizagem`. | Explique por texto; não dependa de cor. |
| Incorreto | Preserve a tentativa | Permita correção conforme a atividade. | Oriente sem retirar foco inesperadamente. |

## Acessibilidade

- Na variante visual, anuncie resumo como “Pizza dividida em quatro partes iguais, três selecionadas, fração três quartos” e oculte detalhes gráficos redundantes do leitor de tela.
- Na variante interativa, ofereça controles como “Fatia 1 de 4”, com papel de caixa de seleção e estado checked.
- Garanta pelo menos 48 dp por controle textual. As cunhas da pizza não são o único alvo acionável.
- Para escolher entre duas frações, use radio buttons Material 3 com seleção única; não use as fatias como opções.
- Preserve texto ampliado e mantenha resumo, representação e controles sincronizados.
- `pizza.selected` e `pizza.separator` devem ser validados como contraste não textual na implementação; a seleção continua compreensível pelo resumo e pelos controles mesmo sem cor.

## Faça e evite

- **Faça:** Mantenha partes geometricamente iguais e represente a mesma fração também em texto.
- **Evite:** Não use pizzas de tamanhos diferentes numa comparação nem exija toque preciso em cunhas pequenas.

**Decisões da v1.0.0 preservadas:** diâmetro padrão de 176 dp, separador de 2 dp e denominadores de 2 a 8.

## Aparência na referência móvel — v1.1.0

- Renderize o viewBox 200 × 200 com anel externo de crosta `pizza.crust`, disco interno `color.surface` e setores radiais iguais.
- Use `pizza.separator` nos raios e no contorno do disco; aplique `pizza.separator-width` de forma consistente.
- Preencha fatias escolhidas com `pizza.selected`. Use coberturas `pizza.topper-pepperoni`/`pizza.topper-leaf` apenas nas fatias escolhidas; as coberturas são decorativas e nunca carregam informação necessária.
- Para cards, use mini pizzas com tamanho derivado `card.activity-pizza`; em comparações, mantenha as duas representações iguais e identifique-as como A e B.
- Na montagem, o protótipo permite tocar fatias e também oferece checkboxes “Fatia N de D”. Ambos devem atualizar o mesmo estado. No app Android, controles textuais de 48 dp continuam obrigatórios; toque na cunha é um atalho adicional, não substituto.
- No fluxo V2 de Monte a Pizza, as checkboxes ficam numa lista horizontal para preservar o alvo mínimo sem ocupar várias linhas em telas estreitas. Quando essa alternativa é apresentada, o toque direto continua disponível visualmente, mas não cria uma parada duplicada no leitor de tela.
- Em Monte a Pizza, a divisão inicial corresponde ao denominador do pedido. A lista horizontal de caixas por fatia tem rolagem e recebe uma instrução curta para deslizar e selecionar; não há controles `+`/`−`.
- A representação é apresentada sobre uma bancada de madeira sem cartão externo; a comanda usa o retrato já existente do cliente e a fração pedida permanece vertical.
- O resumo da fração deve ficar associado à figura. Quando outra representação numérica já aparece ao lado, não repita o mesmo `N/D` sem função.
- Não anime continuamente as fatias. Redução de movimento deve remover animações do mascote e transições decorativas, preservando seleção e feedback.

Esta composição atualiza a aparência documentada; não altera a matemática nem os limites de denominador. Os pares cromáticos de runtime foram calculados para os elementos introduzidos nesta etapa; TalkBack, texto ampliado e áreas de toque ainda precisam ser verificados em dispositivo.

## Código

Trecho ilustrativo de contrato TSX, sem implementação, imports ou biblioteca escolhida. `t` representa os tokens existentes já resolvidos para o tema.

```tsx
<PizzaFracao
  totalSlices={4}
  selectedSlices={[1, 2, 3]}
  interactive
  onToggleSlice={alternarParte}
  accessibleSummary="Pizza dividida em quatro partes iguais, três selecionadas, fração três quartos."
  interactionMode="textual-controls"
  appearance={{
    size: t["pizza.size"],
    selected: t["pizza.selected"],
    unselected: t["pizza.unselected"],
    separator: t["pizza.separator"],
    separatorWidth: t["pizza.separator-width"],
    summaryTypography: t["pizza.summary-font"],
    gap: t["pizza.gap"],
  }}
/>
```
