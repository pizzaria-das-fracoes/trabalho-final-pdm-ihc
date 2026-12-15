# FatiaMática

FatiaMática é um aplicativo educativo em React Native, Expo e TypeScript para apoiar estudantes do 6º ano no aprendizado de frações. O jogador monta pizzas, compara frações, reconhece equivalências, posiciona valores na reta, relaciona frações com decimais, calcula frações de quantidade e realiza operações com frações utilizando denominadores comuns.

O app reúne 46 fases na Aventura, Duelo Relâmpago (com Modo Treino), conquistas, personalização integrada ao Perfil e onboarding de boas-vindas. As fases incluem Memória das Fatias, Monstrinho Comilão, Pizzaria Maluca, Chefão da Fornalha e Chef de Memória.

## Equipe

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/AnaRosa2">
        <img src="https://avatars.githubusercontent.com/u/222070960?v=4" width="120" alt="Foto de perfil de Ana Rosa" />
        <br />
        <sub><b>Ana Rosa</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Gisele002">
        <img src="https://avatars.githubusercontent.com/u/222076250?v=4" width="120" alt="Foto de perfil de Gisele Dias" />
        <br />
        <sub><b>Gisele Dias</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/WesleyTiagg">
        <img src="https://avatars.githubusercontent.com/u/120102623?v=4" width="120" alt="Foto de perfil de Wesley Tiago" />
        <br />
        <sub><b>Wesley Tiago</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Nilson-Rodrigo">
        <img src="https://avatars.githubusercontent.com/u/196046956?v=4" width="120" alt="Foto de perfil de Nilson Rodrigo" />
        <br />
        <sub><b>Nilson Rodrigo</b></sub>
      </a>
    </td>
  </tr>
</table>

## Objetivos do projeto

- Apresentar frações como parte de um todo de forma visual.
- Relacionar numerador e denominador a uma representação concreta.
- Permitir que o estudante teste respostas, receba feedback e tente novamente.
- Registrar progresso e estrelas de forma local.
- Trabalhar sem depender de API ou conexão com a internet.
- Manter uma arquitetura organizada para testes e evolução.

O conteúdo matemático e as atividades estão alinhados principalmente às habilidades BNCC EF06MA07, EF06MA08, EF06MA09 e EF06MA10.

## Como o aplicativo funciona

### Capturas das telas

Capturas da versão atual do FatiaMática no Expo Web (390 × 844), com destaque para as novas atividades das Unidades 1 e 2.

| Boas-vindas | Mapa da aventura |
|---|---|
| ![Boas-vindas](docs/screenshots-v2/index.png) | ![Mapa da aventura](docs/screenshots-v2/adventure.png) |
| Apresentação do Chef Fatia e início da aventura. | Trilha progressiva com 46 fases. |

| Pedidos Romanos | Fatias Decimais |
|---|---|
| ![Pedidos Romanos](docs/screenshots-v2/u1-romanos.png) | ![Fatias Decimais](docs/screenshots-v2/u1-decimais.png) |
| Interpretação de números romanos nos pedidos. | Representação visual dos números decimais. |

| Reta das Fatias | Caixas de Dez Pizzas |
|---|---|
| ![Reta das Fatias](docs/screenshots-v2/u1-reta.png) | ![Caixas de Dez Pizzas](docs/screenshots-v2/u1-posicional.png) |
| Localização de números na reta numérica. | Agrupamentos e valor posicional. |

| Arredondar Pedidos | Comparar Pizzas |
|---|---|
| ![Arredondar Pedidos](docs/screenshots-v2/u1-arredondar.png) | ![Comparar Pizzas](docs/screenshots-v2/u1-comparar.png) |
| Arredondamento de números decimais. | Comparação de números decimais. |

| Somar e Tirar Pizzas | Bandejas de Pizza |
|---|---|
| ![Somar e Tirar Pizzas](docs/screenshots-v2/u2-soma-sub.png) | ![Bandejas de Pizza](docs/screenshots-v2/u2-area.png) |
| Operações matemáticas com Tomatix. | Multiplicação e decomposição com Nina. |

As imagens documentam estados visuais do navegador; não substituem validações em aparelho Android, TalkBack ou avaliação com estudantes.

### Boas-vindas e onboarding

Ao abrir o aplicativo, o estudante inicia o onboarding da Pizzaria FatiaMática. As etapas apresentam o app, permitem informar o nome do Chef e mostram dicas antes de seguir para as atividades.

### Navegação principal

A Aventura abre após as boas-vindas e reúne as fases e os minigames. O menu inferior apresenta **Aventura**, **Arcade** e **Perfil**, nessa ordem. O endereço antigo `/home` redireciona para a Aventura.

### Atividades

| Rota | Tela | O que o usuário faz |
|---|---|---|
| `/pizza` | Monte a Pizza | Seleciona as fatias que representam a fração solicitada pelo cliente |
| `/compare` | Duelo de Pizzas | Compara duas frações e responde se uma é maior, menor ou equivalente |
| `/equivalent` | Fornada Equivalente | Escolhe representações equivalentes à fração de referência |
| `/decimal` | Medidor da Pizza | Relaciona frações positivas a decimais exatos |
| `/number-line` | Entrega na Reta | Posiciona ou identifica uma fração na reta |
| `/quantity` | Ingredientes da Pizza | Calcula uma fração de uma quantidade informada |
| `/operations` | Somar e Tirar Fatias | Soma ou subtrai frações, utilizando denominadores comuns |
| `/arcade` | Duelo Relâmpago | Escolhe dificuldade ou Treino e responde perguntas rápidas |
| `/sandbox` | Bancada Mágica | Mistura e compara frações em um ambiente de experimentação |
| `/monster` | Monstrinho Comilão | Calcula quantidades para alimentar o monstrinho |
| `/memory` | Memória das Fatias | Escolhe um nível e encontra pares de pizzas e frações equivalentes |
| `/kitchen` | Pizzaria Maluca | Prepara pedidos seguindo regras de frações |
| `/boss` | Chefão da Fornalha | Enfrenta desafios especiais em uma partida contra o chefão |
| `/sequence` | Chef de Memória | Memoriza e reproduz sequências em ordem |

### Outras telas

| Rota | Tela | Função |
|---|---|---|
| `/adventure` | Aventura | Apresenta o progresso do curso, a próxima lição e o caminho de fases |
| `/progress` | Perfil | Reúne classificação, experiência, personalização e conquistas |
| `/shop` | Oficina do Chef | Permite comprar e equipar acessórios, coberturas e títulos |
| `/settings` | Configurações | Altera preferências, consulta a política e permite redefinir o progresso |
| `/about` | Como Jogar | Explica o projeto e apresenta a equipe |
| `/privacy-policy` | Política de Privacidade | Exibe as informações sobre dados e privacidade |

### Perfil e configurações

A tela `/progress` reúne o nível e a experiência do Chef, as opções de personalização e as conquistas. As configurações ficam disponíveis pelo ícone de engrenagem e permitem:

- alterar o nome do Chef e a preferência de som;
- consultar a Política de Privacidade;
- solicitar a redefinição do progresso.

## Fluxo principal de uso

1. O usuário abre o aplicativo.
2. Inicia o onboarding e avança pelas etapas de apresentação.
3. Chega ao mapa **Escolha sua aventura**.
4. Escolhe uma estação, como **Monte a Pizza**.
5. Seleciona as fatias que representam a quantidade solicitada.
6. Entrega a resposta e recebe feedback.
7. Ao concluir a rodada, ganha experiência, Queijos e estrelas.
8. O progresso fica salvo no dispositivo e pode ser acompanhado no Perfil ou na Aventura.

## Persistência e funcionamento offline

O progresso é armazenado localmente com `@react-native-async-storage/async-storage`.

As implementações em memória existentes permitem executar testes e desenvolver sem depender de persistência externa. O container de DI decide qual implementação será usada.

Não são necessários login, API, banco remoto ou servidor para as funções principais do MVP.

## Arquitetura

O projeto utiliza MVVM Sofisticado:

```text
src/
├── app/          Rotas finas do Expo Router
├── view/         Telas e componentes visuais
├── viewmodel/    Estado, ações e navegação
├── usecase/      Regras de negócio e coordenação
├── model/        Entidades, contratos e erros de domínio
├── infra/        AsyncStorage, memória e serviços reais
└── di/           Construção e ligação das dependências
```

### Responsabilidades

- `app/`: conecta uma rota fina à tela correspondente em `view/`.
- `view/`: renderiza estado e recebe ações; não navega nem acessa dados.
- `viewmodel/`: mantém estado, executa Use Cases e controla navegação.
- `usecase/`: valida entradas e aplica regras matemáticas e de progresso.
- `model/`: contém entidades e contratos sem bibliotecas externas.
- `infra/`: implementa persistência e serviços.
- `di/container.ts`: instancia a infraestrutura e cria os Use Cases.

O checker arquitetural impede imports incorretos e violações das regras do projeto.

## Design System

A interface utiliza exclusivamente valores definidos em `src/view/theme.ts`.

Cores, espaçamentos, tipos, bordas e raios não devem ser escritos literalmente nas telas ou componentes.

O sistema oficial está em `docs/design-system/`, incluindo:

- princípios;
- tokens;
- fundamentos;
- componentes;
- padrões de interação;
- acessibilidade;
- estado da evolução visual.

## Pré-requisitos

- Node.js compatível com Expo SDK 58
- npm
- Android Studio e emulador, ou dispositivo Android com Expo Go/build compatível
- Maestro, caso execute os fluxos Android
- Playwright, caso execute os fluxos Web E2E

## Instalação

Na raiz do projeto:

```bash
npm install
npx expo install --fix
```

Não edite manualmente diretórios nativos `android/` ou `ios/`.

## Executar no Expo

### Web

```bash
npm run dev
```

O servidor padrão é iniciado em:

```text
http://localhost:3000
```

### Expo geral

```bash
npm start
```

### Android

```bash
npm run android
```

Use um emulador aberto ou um aparelho com o ambiente Expo configurado.

## Verificação do Harness

```bash
npm run check
```

Esse comando executa:

```bash
node scripts/check-arquitetura.mjs
node scripts/check-scrollview.mjs
tsc --noEmit
```

O projeto não deve ser considerado válido se o checker reportar erros arquiteturais.

## Testes automatizados

```bash
npm test
```

As suítes estão organizadas por responsabilidade:

- `__tests__/unit/`: cálculos, validações, regras e infraestrutura;
- `__tests__/components/`: renderização e acessibilidade de componentes;
- `__tests__/components-mocked/`: isolamento de dependências;
- `__tests__/hooks/`: comportamento das ViewModels;
- `__tests__/integration/`: integração real entre View, ViewModel, Use Case e dados.

### Cobertura

```bash
npm run test:coverage
```

O relatório HTML é gerado em:

```text
coverage/lcov-report/index.html
```

A pasta `coverage/` é gerada e não deve ser enviada ao Git.

O Jest está configurado para exigir pelo menos 80% em statements, branches, functions e lines.

## Fluxos E2E

Os fluxos Maestro estão em:

```text
.maestro/01-boas-vindas-e-nome.yaml
.maestro/02-oficina-compra-titulo.yaml
.maestro/03-atividade-pizza-e-trofeus.yaml
```

Com Maestro instalado e um emulador ou dispositivo Android disponível:

```bash
maestro test .maestro
```

Os fluxos cobrem:

1. boas-vindas, edição de nome e som;
2. compra de título na Oficina;
3. atividade da Pizza, Troféus e reset de progresso.

Esses fluxos Android não foram validados neste ambiente Linux sem emulador físico conectado.

## Estrutura de pastas

```text
src/app/                 Rotas
src/view/                Telas
src/view/components/     Componentes puros
src/view/theme.ts        Tema oficial
src/viewmodel/           ViewModels
src/usecase/             Regras de negócio
src/model/               Entidades e contratos
src/infra/               Adaptadores reais e em memória
src/di/                   Container de dependências
__tests__/               Testes automatizados
.maestro/                Fluxos Android E2E
docs/engenharia/         Requisitos, casos de uso e rastreabilidade
docs/design-system/      Kit oficial de design
docs/harness/            Regras e registros do projeto
```

## Características ISO/IEC 25010 consideradas

- **Adequação funcional:** testes unitários das operações com frações e dos Use Cases.
- **Confiabilidade:** persistência local, recuperação de dados e tratamento de `DomainError`.
- **Usabilidade:** feedback, dicas, acessibilidade e estados visíveis.
- **Manutenibilidade:** separação em camadas e importações auditadas.
- **Compatibilidade:** Expo, React Native Web e Android.

Os resultados automatizados não substituem validações pedagógicas com estudantes, testes em aparelho Android real ou revisão de acessibilidade com leitor de tela.

## Estado atual e limitações

Itens que devem ser tratados como evidência real executada:

- Verificador arquitetural e TypeScript: executados.
- Suíte Jest: executada localmente.
- Cobertura: gerada localmente.
- Expo Web: deve ser conferido manualmente no navegador.
- E2E Maestro: depende de emulador ou dispositivo Android.
- TalkBack: depende de aparelho ou emulador configurado.
- Avaliação pedagógica com crianças: não executada.
- Diagnóstico adaptativo: fora do MVP atual.

## Documentação

Leia antes de alterar o projeto:

- `AGENTS.md`
- `docs/harness/00-estado-do-projeto.md`
- `docs/harness/01-arquitetura-mvvm.md`
- `docs/harness/02-convencoes-de-codigo.md`
- `docs/harness/03-expo-e-react-native.md`
- `docs/harness/04-views-e-design-system.md`
- `docs/engenharia/README.md`
- `docs/engenharia/requisitos.md`
- `docs/engenharia/casos-de-uso.md`
- `docs/engenharia/matriz-bncc.md`
- `docs/design-system/README.md`


## Evidências de validação — 15/12/2026

| Indicador | Resultado |
|---|---:|
| Suítes Jest | 100/100 |
| Testes Jest | 522/522 |
| Statements | 90,00% |
| Branches | 80,05% |
| Functions | 90,43% |
| Lines | 92,51% |
| Fluxos distintos Playwright | 16 |
| Última execução Playwright | 48/48 |

A cobertura considera o escopo configurado no Jest.

### Reprodução dos testes Web

1. No primeiro terminal, execute `npm run web`.
2. Mantenha o servidor ativo na porta 3000.
3. Em outro terminal, confirme a conexão com
   `curl -I http://localhost:3000/`.
4. Execute `npx playwright test --workers=1 --repeat-each=3`.

A revalidação dos 48 testes foi concluída em 3,9 minutos.

A exportação Android do bundle Hermes e dos recursos
foi aprovada. O build AAB e a validação Maestro
ainda dependem de confirmação.
