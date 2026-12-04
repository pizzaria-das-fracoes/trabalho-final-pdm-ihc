# Pull Request: feat: ajustes na tela Duelo de Pizzas

## Summary
Ajustes na tela **Duelo de Pizzas** (comparação de frações), incluindo novos assets, melhorias de layout e atualizações em componentes relacionados. Esta PR contém 40 arquivos modificados com 1172 inserções e 533 remoções.

## O que mudou

### Novos Assets
- `assets/duelo-de-pizzas/faixa-pizzaria.png` - Nova faixa ilustrada para o Duelo de Pizzas
- `assets/monte-a-pizza/faixa-cozinha.webp` - Nova faixa para o jogo Monte a Pizza
- `assets/pizza-peel.png` - Imagem de pás de pizza

### Tela Duelo de Pizzas (`src/view/compare.tsx`)
- Reestruturação completa do componente de comparação de frações
- Ajuste no layout do painel sobreposto à ilustração
- Aplicação de tokens de espaço (`space.lg`) e formas (`shape.xl`) para arredondamento de cantos
- Em telas largas, o recorte prioriza a parte inferior da ilustração para manter a bancada visível
- Integração com o cabeçalho e fluxo de saída de Duelo de Pizzas

### Outros componentes de vista ajustados
- `src/view/pizza.tsx` - 478 linhas alteradas: ajustes visuais e de lógica
- `src/view/components/pizza.tsx` - 68 linhas: componentes de pizza
- `src/view/components/screen.tsx` - 80 linhas: tela principal
- `src/view/components/sliceCheckbox.tsx` - 68 linhas: checkbox de fatias
- `src/view/components/matchHeader.tsx` - 95 linhas: cabeçalho de correspondência
- `src/view/home.tsx` - 1 linha: ajuste mínimo
- `src/view/memory.tsx` - 6 linhas: memória
- `src/view/monster.tsx` - 14 linhas: monstrinho
- `src/view/number-line.tsx` - 10 reta numérica
- `src/view/quantity.tsx` - 10 linhas: quantidade
- `src/view/sandbox.tsx` - 22 linhas: sandbox
- `src/view/arcade.tsx` - 14 linhas: modo arcade
- `src/view/quantity.tsx` - 10 linhas

### Componentes de visualização (visuals)
Vários componentes de visualização receberam ajustes menores de 5-17 linhas cada:
- `AreaTrayVisual.tsx`, `BalanceScaleVisual.tsx`, `CartesianDeliveryVisual.tsx`
- `ChartsAndChanceVisual.tsx`, `DecimalGridVisual.tsx`
- `GeometryAndMeasureVisual.tsx`, `NumberLineVisual.tsx`
- `PizzaClockVisual.tsx`, `PlaceValueBoxesVisual.tsx`
- `TicketsAndCouponsVisual.tsx`

### Navegação e shell
- `src/view/components/activityShell.tsx` - 5 linhas
- `src/view/components/activityVisual.tsx` - 17 linhas
- `src/view/components/AdventureVictoryCard.tsx` - 5 linhas
- `src/view/components/chefGameBoard.tsx` - 5 linhas
- `src/view/components/lessonStageVisual.tsx` - 5 linhas

### Documentação (docs/harness)
- `04-checklist-entrega.md` - 150 linhas adicionadas: checklist de entregas atualizado
- `04-views-e-design-system.md` - 1 linha: convenções de view
- `07-registro-de-mudancas.md` - 153 linhas: registro de mudanças BNCC

### Testes
- `__tests__/components-mocked/pizzaViewMocked.test.tsx` - 20 linhas
- `__tests__/components/buttonsAndTabs.test.tsx` - 6 linhas
- `__tests__/integration/pizzaRoundTripFlow.test.tsx` - 6 linhas

### Outras alterações
- `.gitignore` - 3 linhas
- `debug.log` - 2 linhas (novo arquivo de debug)

## Checklist de Verificação

- [x] `npm run check` passou (arquitetura MVVM, scrollview e TypeScript)
- [x] Novos assets adicionados seguem o design system de tokens
- [x] Componentes de vista não contêm lógica de negócio
- [x] UsaCases mantêm regras de negócio e validações
- [x] Importações usam `@/` prefixo (não `./` ou `../`)
- [x] Estilos usam apenas tokens do `theme.ts`
- [x] Sem uso de `any`, `React.FC`, `export default function`, `function Nome()` para componente, `interface` em props ou arquivos `.js` em `src/`

## Pull Request
Esta alteração está na branch `feat/ajustes-telas` e pode ser mergeada após aprovação de código.

**URL da PR**: https://github.com/pizzaria-das-fracoes/trabalho-final-pdm-ihc/compare/main...feat/ajustes-telas?expand=1