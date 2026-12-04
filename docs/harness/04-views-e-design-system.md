# 04 — Views e Design System

O Design System oficial do **FatiaMática** está em `docs/design-system/`. O arquivo `src/view/theme.ts` traduz esses tokens para o código TypeScript.

## Ordem de leitura no kit de Design

| Arquivo em `docs/design-system/` | Quando ler |
| --- | --- |
| `README.md` | sempre, primeiro |
| `01-principios.md`, `02-tokens.md`, `03-fundamentos.md` | antes de criar ou alterar qualquer tela |
| `04-componentes/<x>.md` | ao criar ou atualizar aquele componente |
| `05-padroes.md` | ao montar um fluxo entre telas |
| `06-acessibilidade.md` | ao revisar e finalizar a tela |

> Atenção: `docs/design-proposta/` contém propostas para revisão; não trate rascunhos de lá como tokens oficiais sem uma decisão de design registrada.

## Regras de `src/view/theme.ts`

- `src/view/theme.ts` é o **único arquivo em `src/view/`** autorizado a conter valores literais de cor (`#hex`, `rgb(...)`, `rgba(...)`) e primitivos numéricos de espaçamento.
- A paleta primitiva (`palette`) permanece privada dentro de `theme.ts` (não exportada).
- Telas e componentes consomem exclusivamente tokens semânticos exportados (`theme.color.*`, `theme.space.*`, `theme.radius.*`, `theme.type.*`, `accentColors`, `rarityColors`, etc.).
- Se faltar algum token para atender a um pedido, **pare e pergunte** antes de inventar um valor na tela.

## Regras para componentes (`src/view/components/*.tsx`)

- Recebe todos os dados e callbacks por `props` (usando `type NomeProps = { ... }`).
- **Nunca** importa nenhuma ViewModel e **nunca** importa `expo-router`.
- Sempre usa export nomeado (`export const Nome = (...) => { ... };`).
- Expõe variantes e estados via props tipadas.

## Regras para telas (`src/view/*.tsx`)

- Consome `const [state, actions] = useXViewModel();`.
- Considera os estados de tela (`loading`, `error`, conteúdo / feedback) e toque mínimo acessível (`>= 48dp` ou `44dp` conforme componente, `accessibilityLabel`, `accessibilityRole`).
- Respeita área segura (`SafeAreaView` / `Screen`) e responsividade mobile (320dp+ e fontes ampliadas).
- Use o quadriculado de `Screen` como fundo de jogo. Painéis, tabuleiros e resultados com fundo creme próprio usam `GameSurface`, de `@/view/components/screen`, para repetir a mesma estampa. Aplique a estampa às superfícies de fundo e preserve os tokens de estado dos controles e das peças.
- Ao concluir uma alteração visual, liste quais tokens e componentes foram utilizados.

## Hierarquia textual e IHC (CHG-034)

- **Uma informação por linha:** não concatenar indicadores de naturezas diferentes (ex.: "Chef · Nível 4 · 1/30 estrelas"). Separar nome, título, nível, estrelas e XP em elementos próprios.
- **Hierarquia:** nome em destaque; título equipado em linha independente; nível e estrelas como chips/ícones com contador curto; XP em barra de progresso.
- **Ícones + texto curto:** usar SVG do design system com `viewBox` e centralização geométrica; nunca emojis como substituto de ilustração.
- **Quebras:** evitar reticências e quebra de palavras; usar `adjustsFontSizeToFit`/`minimumFontScale` em rótulos de abas; exibir nomes completos de itens.
- **Densidade:** evitar excesso de cartões/bordas; preservar enunciados matemáticos e explicações pedagógicas completos.
- **Tokens:** espaçamento/tipografia/cores somente de `@/view/theme`; componentes reutilizáveis.

## Escala tipográfica e linguagem lúdica (CHG-036)

- **Tokens tipográficos** em `@/view/theme` (`theme.type`): `screenTitle` 24, `sectionTitle` 20, `playerName` 22, `subtitle` 16, `body` 16, `indicator` 20, `label` 13, `button` 18 (Fredoka Semibold para títulos/indicadores/botões; Nunito para texto).
- **Hierarquia, não negrito:** usar no máximo um título grande por cartão; evitar `fontExtraBold` indiscriminado; rótulos secundários em Nunito Medium; valores em Fredoka Medium.
- **Indicadores:** 3 colunas alinhadas (rótulo + valor), sem cápsulas/bordas individuais; uma informação por função visual.
- **Repetição:** não repetir nível/XP; consolidar classificação no cartão principal; uma barra de progresso.
- **Linguagem:** tom lúdico de pizzaria; "6º Ano" apenas onde houver finalidade pedagógica; não expor ano escolar em cartões/cabeçalhos recorrentes.
- **Densidade:** menos bordas, mais espaço em branco; reduzir altura sem comprometer legibilidade; preservar áreas de toque e acessibilidade.

## Preservação de interfaces aprovadas (CHG-056)

- Preservar interfaces aprovadas fora do escopo solicitado.
- Reutilizar componentes SVG e tokens oficiais existentes.
- Preservar o comportamento padrão dos componentes compartilhados.
- Implementar variantes específicas por propriedades opcionais.
- Manter as dimensões dos elementos principais durante o feedback.
- Cobrir seleção, remoção, substituição e bloqueio com testes de regressão.
- Aguardar operações assíncronas dos testes, incluindo act().
- Conferir a estrutura e a tipagem reais antes de modificar testes.
- Não reduzir limites de cobertura para aprovar alterações.
- Validar visualmente alterações de interface em dispositivo físico.
