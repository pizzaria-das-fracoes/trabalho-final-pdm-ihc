# Changelog

Versões no formato `MAIOR.MENOR.CORREÇÃO`. Mudança grande = versão nova (ex.: 2.4.1 → 3.0.0).

> As entradas abaixo preservam o histórico documental. Referências a processos antigos não descrevem o fluxo operacional vigente.

## 1.2.2 · 01/12/2026

- Harmonizada a versão documental com o changelog e a referência de estado.
- Atualizado o estado de recursos com base no código V2, distinguindo presença técnica, cobertura parcial e validação pendente.
- Criado o índice navegável do catálogo de componentes e corrigida a discrepância de versão anterior entre o README e o changelog.
- Nenhuma proposta visual foi aprovada nem incorporada ao tema por esta atualização documental.

## 1.2.1 · 01/12/2026

- Removida de Monte a Pizza a cena animada de entrega e qualquer mudança temporária para paisagem; após o acerto, a tela mantém o feedback e a ação explícita de avançar.
- A ideia futura de uma entrega com moto até a casa do cliente permanece fora desta implementação e requer uma solicitação própria.

## 1.2.0 · 01/12/2026

- Aplicada a primeira fatia visual do CHG-044 em Mapa e Monte a Pizza, para avaliação antes de expandir o padrão aos demais jogos.
- Reutilizados fachada, mascote, retratos, ilustrações e estações que já pertenciam ao projeto; nenhum arquivo externo foi incorporado.
- Mapeados em `02-tokens.md` os aliases de runtime efetivamente usados; saldo e configurações do cabeçalho/Perfil receberam superfícies claras, ícones escuros e alvos de 48 dp. O par `goldInk`/`goldSoft` tem contraste calculado de 8,15:1.
- Monte a Pizza ganhou bancada aberta, comanda compacta e seleção acessível por fatia. Na revisão seguinte, os cortes passaram a iniciar conforme o pedido, sem controles `+`/`−`; a lista horizontal orienta o estudante a deslizar para selecionar.
- Memória das Fatias usa cartas quadradas dimensionadas pelo espaço disponível, com conteúdo compacto e estado desabilitado anunciado. Monte a Pizza apresenta uma corrida curta do Fatinho após o acerto, usa paisagem apenas durante a entrega e retorna a retrato; orientação indisponível e movimento reduzido têm alternativas textuais/estáticas.
- A cena reutiliza somente ilustrações próprias do FatiaMática; nenhum asset externo foi incorporado.
- Capturas web em seis dimensões foram geradas para as duas telas. Android físico e TalkBack não foram executados.
- **Status:** implementação inicial submetida à avaliação visual do responsável; não representa validação humana ou aprovação coletiva.

## 1.1.0 · 17/11/2026

- Atualizada a documentação do Fatia Design System para usar `docs/oi.html` como referência visual mobile, mantendo o próprio Design System como documentação de conhecimento independente do Harness.
- Documentados cabeçalho, mascote, representação numérica da fração, visualizações de atividade, seleção por rádio e painel de acessibilidade.
- Atualizados tokens, fundamentos, componentes, padrões e orientações de acessibilidade para refletir a composição e os estados demonstrados no protótipo.
- Criado `08-estado-e-evolucao.md` para distinguir protótipo, implementação parcial/atual e funções propostas. A inclusão no HTML não significa que a função esteja implementada ou aprovada no app.
- A versão visual indicada no HTML permanece 1.0.0; 1.1.0 é a revisão documental do Fatia Design System.
- **Responsáveis:** documentação assistida por IA; conteúdo sujeito à revisão da equipe FatiaMática.

## 1.0.0 · 21/10/2026

- Primeira versão do sistema, preparada para apresentação na aula de 21/10.
- **Responsáveis:** Nilson Rodrigo, Ana Rosa e Wesley Tiago.
- **Mudanças:** Definição inicial do Fatia Design System com base no Google Material Design 3, incluindo princípios, tokens, fundamentos, componentes, padrões de interação e requisitos de acessibilidade para o FatiaMática.
- **Ajustes feitos após o teste com IA:** Especificação da comparação entre duas frações com inteiros de dimensões equivalentes, seleção única acessível por radio buttons Material 3, regra de empilhamento em largura insuficiente ou com texto ampliado e delimitação do indicador de progresso fora do recorte da tela “Compare as pizzas” na versão 1.0.0.
- **Correção de ambiguidade após o primeiro teste com IA:** Substituída a expressão “botões de resposta” no inventário por “Radio Buttons Material 3 para seleção única” e explicitada a distinção entre `PizzaFracao` interativa, com controles equivalentes de no mínimo 48 dp nas atividades de montagem, e pizzas estáticas com seleção exclusivamente por Radio Buttons Material 3 em “Compare as pizzas”.
- **Rodada 2 do teste com IA concluída:** após a correção documental, a nova avaliação da tela “Compare as pizzas” confirmou a eliminação das ambiguidades identificadas na Rodada 1, incluindo a distinção entre pizzas estáticas e interativas, o uso de Radio Buttons Material 3 para seleção única e o uso de um único botão “Conferir resposta”.
- **Fechamento da PizzaFracao:** definidos `pizza.size` (176 dp), separador de 2 dp, tokens de partes selecionadas/não selecionadas, denominadores de 2 a 8 e interação acessível por controles textuais equivalentes de 48 dp.
- **Revisão final do README:** removidos textos residuais do template e exemplos de fluxos que não pertencem ao FatiaMática.

## Proposta G1 — sem mudança de versão oficial

- Registrada em `08-proposta-paleta-atelie.md` a divergência entre as cores dos tokens 1.0.0 e a paleta Ateliê Matemático solicitada para avaliação.
- Calculadas combinações candidatas de texto/fundo; a proposta permanece separada e **não aprovada**, sem alterar os valores oficiais em `02-tokens.md`.
- Nenhum teste em aparelho, TalkBack ou tela foi executado por esta documentação.
