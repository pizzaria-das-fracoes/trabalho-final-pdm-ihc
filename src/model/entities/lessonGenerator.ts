import { CURRICULUM_UNITS, getTrailLessonById } from "@/model/entities/curriculum";
import type { LessonQuestion, LessonSessionSpec } from "@/model/entities/lesson";

const LESSON_BANKS: Record<string, LessonQuestion[]> = {
  "chef-supremo": [
    {
      id: "chef-supremo-1",
      prompt: "O Chef Supremo precisa somar 1/2 + 1/4. Qual é o resultado?",
      hint: "1/2 equivale a 2/4. Some 2/4 + 1/4.",
      explanation: "1/2 + 1/4 = 2/4 + 1/4 = 3/4.",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 75 },
      interaction: "choice",
      options: ["2/4", "3/4", "1/4"],
      expected: "3/4"
    },
    {
      id: "chef-supremo-2",
      prompt: "Qual representação decimal equivale a 1/2?",
      hint: "Divida 1 por 2.",
      explanation: "1 ÷ 2 = 0,5.",
      visual: { kind: "decimal-line", min: 0, max: 1, step: 0.1, targetValue: 0.5, interactiveLine: true },
      interaction: "choice",
      options: ["0,5", "0,2", "0,8"],
      expected: "0,5"
    },
    {
      id: "chef-supremo-3",
      prompt: "De 4 fatias, o cliente pediu 3/4. Quantas fatias são?",
      hint: "3/4 de 4 = 3 fatias.",
      explanation: "3/4 de 4 fatias = 3 fatias.",
      visual: { kind: "divisibility-pizza", totalSlices: 4, highlightGroup: 3, badgeText: "3/4" },
      interaction: "choice",
      options: ["2", "3", "4"],
      expected: "3"
    },
    {
      id: "chef-supremo-4",
      prompt: "Simplifique 2/4.",
      hint: "Divida numerador e denominador por 2.",
      explanation: "2/4 = 1/2.",
      visual: { kind: "area-model", rows: 2, cols: 2, leftLabel: "1/2", topLabel: "1/2", splitTop: ["1/4", "1/4"] },
      interaction: "choice",
      options: ["1/2", "1/4", "3/4"],
      expected: "1/2"
    }
  ],
  "u1-romanos": [
    {
      id: "u1-rom-1",
      prompt: "O pedido indica XIV pizzas. Quantas pizzas devem ser preparadas?",
      hint: "X vale 10 pizzas e IV vale 4 pizzas (5 menos 1).",
      explanation: "XIV = 10 + 4 = 14 pizzas entregues!",
      visual: { kind: "clock-roman", romanLabel: "XIV", badgeText: "Caixa de Pizza" },
      interaction: "numeric-keyboard",
      expected: "14"
    },
    {
      id: "u1-rom-2",
      prompt: "O relógio de pizza marca 2 horas de forno. Quantos minutos são?",
      hint: "Cada volta do relógio de 12 fatias tem 60 minutos.",
      explanation: "2 × 60 = 120 minutos assando pizzas!",
      visual: { kind: "clock-roman", hour: 2, minute: 0, badgeText: "Relógio de Pizza" },
      interaction: "choice",
      options: ["100 min", "120 min", "200 min"],
      expected: "120 min"
    },
    {
      id: "u1-rom-3",
      prompt: "A mesa 29 da pizzaria usa placa romana. Como fica?",
      hint: "20 é XX e 9 é IX (1 antes de 10).",
      explanation: "29 = XX (20) + IX (9) = Mesa XXIX!",
      visual: { kind: "clock-roman", romanLabel: "29", badgeText: "Mesa da Pizzaria" },
      interaction: "roman-keyboard",
      expected: "XXIX"
    },
    {
      id: "u1-rom-4",
      prompt: "A pizzaria assou 405 pizzas hoje. O zero em 405 mostra:",
      hint: "O zero guarda o lugar das dezenas vazias de caixas.",
      explanation: "Em 405, há 4 centenas, 0 dezenas e 5 pizzas soltas!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "Centena", value: "4" },
          { label: "Dezena", value: "0" },
          { label: "Unidade", value: "5" }
        ],
        multiplierLabel: "405 pizzas"
      },
      interaction: "choice",
      options: ["0 dezenas", "0 centenas", "40 unidades"],
      expected: "0 dezenas"
    }
  ],

  "u1-decimais": [
    {
      id: "u1-dec-1",
      prompt: "Gisele pintou parte da malha. Qual número decimal representa a parte pintada?",
      hint: "São 35 quadradinhos pintados de 100.",
      explanation: "35 centésimos escrevemos como 0,35!",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 35 },
      interaction: "decimal-keyboard",
      expected: "0,35"
    },
    {
      id: "u1-dec-2",
      prompt: "3 fatias de 10 formam qual decimal?",
      hint: "3 décimos ficam na primeira casa após a vírgula.",
      explanation: "3/10 de pizza = 0,3!",
      visual: { kind: "decimal-grid", totalCells: 10, filledCells: 3, pizzaSlices: 3, pizzaDenominator: 10 },
      interaction: "choice",
      options: ["0,03", "0,3", "3,10"],
      expected: "0,3"
    },
    {
      id: "u1-dec-3",
      prompt: "Como se escreve 2 + 0,4 + 0,07?",
      hint: "Junte 2 inteiros, 4 décimos e 7 centésimos.",
      explanation: "2 + 0,4 + 0,07 = 2,47!",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 47, wholeUnits: 2 },
      interaction: "choice",
      options: ["2,47", "2,74", "24,7"],
      expected: "2,47"
    },
    {
      id: "u1-dec-4",
      prompt: "Quanto vale 1 pizza inteira e 25 centésimos em decimal?",
      hint: "1 inteiro são 100/100 mais 25/100.",
      explanation: "1,25 = 125/100 ou 1 inteiro e 25/100!",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 25, wholeUnits: 1 },
      interaction: "choice",
      options: ["1,25", "0,125", "12,5"],
      expected: "1,25"
    }
  ],

  "u1-reta": [
    {
      id: "u1-ret-1",
      prompt: "Maria precisa de 0,7 kg de farinha para preparar a massa. Arraste o marcador até essa quantidade.",
      hint: "Conte 7 pulos de 0,1 depois do 0.",
      explanation: "0,7 fica sete décimos após o zero!",
      visual: { kind: "decimal-line", min: 0, max: 1, step: 0.1, targetValue: 0.7, interactiveLine: true },
      interaction: "line-tap",
      expected: "0,7"
    },
    {
      id: "u1-ret-2",
      prompt: "Maria separou 0,04 kg de fermento. Arraste o marcador até essa quantidade.",
      hint: "Cada tracinho vale 0,01 (um centésimo).",
      explanation: "O quarto tracinho entre 0 e 0,1 é 0,04!",
      visual: { kind: "decimal-line", min: 0, max: 0.1, step: 0.01, targetValue: 0.04, interactiveLine: true },
      interaction: "line-tap",
      expected: "0,04"
    },
    {
      id: "u1-ret-3",
      prompt: "O termômetro da cozinha marca exatamente entre 20,2 °C e 20,3 °C. Qual é a temperatura?",
      hint: "Entre 20,20 °C e 20,30 °C há dez centésimos. Conte cinco.",
      explanation: "20,25 °C está exatamente entre 20,2 °C e 20,3 °C!",
      visual: {
        kind: "decimal-line",
        min: 20.2,
        max: 20.3,
        step: 0.01,
        targetValue: 20.25,
        hideTargetLabel: true,
        markerLabel: "?"
      },
      interaction: "decimal-keyboard",
      expected: "20,25"
    },
    {
      id: "u1-ret-4",
      prompt: "Maria precisa de 0,006 kg de orégano. Arraste o marcador até essa quantidade.",
      hint: "Milésimos ficam na terceira casa após a vírgula.",
      explanation: "6 milésimos = 0,006!",
      visual: { kind: "decimal-line", min: 0, max: 0.01, step: 0.001, targetValue: 0.006, interactiveLine: true },
      interaction: "line-tap",
      expected: "0,006"
    }
  ],

  "u1-posicional": [
    {
      id: "u1-pos-1",
      prompt: "Wesley tem um lote de 100 pizzas. Quantas caixas de 10 ele pode montar?",
      hint: "Cada ordem à esquerda vale 10 vezes mais.",
      explanation: "100 = 10 × 10! São 10 caixas de 10.",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "Lote", value: "100" },
          { label: "Caixas", value: "10" }
        ],
        multiplierLabel: undefined
      },
      interaction: "choice",
      options: ["10 caixas", "100 caixas", "2 caixas"],
      expected: "10 caixas"
    },
    {
      id: "u1-pos-2",
      prompt: "Wesley recebeu 10 pedidos de 45 pizzas. Quantas pizzas são ao todo?",
      hint: "Multiplicar por 10 anda os dígitos uma casa para a esquerda.",
      explanation: "45 × 10 = 450 fatias!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "Dezenas", value: "40", count: 4 },
          { label: "Unidades", value: "5", count: 5 }
        ],
        multiplierLabel: "×10"
      },
      interaction: "numeric-keyboard",
      expected: "450"
    },
    {
      id: "u1-pos-3",
      prompt: "Wesley registrou 3.720 pizzas no estoque. Quanto vale o algarismo 7?",
      hint: "O 7 está na casa das centenas.",
      explanation: "7 centenas = 700!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "Milhar", value: "3.000", count: 3 },
          { label: "Centena", value: "700", count: 7 },
          { label: "Dezena", value: "20", count: 2 }
        ]
      },
      interaction: "choice",
      options: ["70", "700", "7.000"],
      expected: "700"
    },
    {
      id: "u1-pos-4",
      prompt: "Wesley vai dividir 380 pizzas igualmente em 10 pedidos. Quantas vão em cada pedido?",
      hint: "Dividir por 10 recua uma casa decimal.",
      explanation: "380 ÷ 10 = 38!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "Centenas", value: "300", count: 3 },
          { label: "Dezenas", value: "80", count: 8 }
        ],
        multiplierLabel: "÷10"
      },
      interaction: "numeric-keyboard",
      expected: "38"
    }
  ],

  "u1-arredondar": [
    {
      id: "u1-arr-1",
      prompt: "Beatriz pesou 4,67 kg de farinha. Arredonde para o décimo mais próximo.",
      hint: "O 7 nos centésimos é ≥ 5, então sobe o 6 para 7.",
      explanation: "4,67 fica mais perto de 4,7 do que de 4,6!",
      visual: { kind: "decimal-line", min: 4.6, max: 4.7, step: 0.01, targetValue: 4.67 },
      interaction: "choice",
      options: ["4,6", "4,7", "5,0"],
      expected: "4,7"
    },
    {
      id: "u1-arr-2",
      prompt: "A pizzaria recebeu 284 encomendas de pizza. Arredonde para a dezena mais próxima.",
      hint: "A unidade é 4 (menor que 5), mantém 280.",
      explanation: "284 está mais perto de 280!",
      visual: { kind: "decimal-line", min: 280, max: 290, step: 1, targetValue: 284 },
      interaction: "choice",
      options: ["280", "290", "300"],
      expected: "280"
    },
    {
      id: "u1-arr-3",
      prompt: "Beatriz separou 3,42 kg de queijo. Arredonde para o inteiro mais próximo.",
      hint: "3,42 está abaixo da metade (3,5).",
      explanation: "3,42 arredonda para 3 inteiros!",
      visual: {
        kind: "decimal-line",
        min: 3,
        max: 4,
        step: 0.1,
        targetValue: 3.42,
        markerLabel: "3,42"
      },
      interaction: "numeric-keyboard",
      expected: "3"
    },
    {
      id: "u1-arr-4",
      prompt: "Beatriz conferiu o estoque da pizzaria e encontrou 1.680 kg de farinha. Arredonde essa quantidade para a centena mais próxima.",
      hint: "80 está bem perto da próxima centena.",
      explanation: "1.680 arredonda para 1.700!",
      visual: { kind: "decimal-line", min: 1600, max: 1700, step: 10, targetValue: 1680 },
      interaction: "choice",
      options: ["1.600", "1.700", "2.000"],
      expected: "1.700"
    }
  ],

  "u1-comparar": [
    {
      id: "u1-cmp-1",
      prompt: "Carlos recebeu dois pedidos de massa. Qual é maior: 9,97 kg ou 9,798 kg?",
      hint: "Compare os décimos primeiro: 9 décimos vs 7 décimos.",
      explanation: "9,97 tem 9 décimos e 9,798 tem 7 décimos, logo 9,97 é maior!",
      visual: {
        kind: "order-ticket",
        title: "Comparar Pedidos",
        badgeText: "Décimos primeiro",
        rows: [
          { label: "Pedido A", value: "9,97 kg", tone: "gold" },
          { label: "Pedido B", value: "9,798 kg", tone: "magic" }
        ],
        highlightFormula: "Qual número é maior?"
      },
      interaction: "choice",
      options: ["9,97", "9,798", "São iguais"],
      expected: "9,97"
    },
    {
      id: "u1-cmp-2",
      prompt: "Carlos serviu 0,8 de uma pizza. Qual fração representa essa quantidade?",
      hint: "0,8 é 8/10. Simplifique dividindo por 2!",
      explanation: "8/10 = 4/5 = 0,8!",
      visual: { kind: "decimal-grid", totalCells: 10, filledCells: 8, pizzaSlices: 8, pizzaDenominator: 10 },
      interaction: "choice",
      options: ["4/5", "3/4", "2/8"],
      expected: "4/5"
    },
    {
      id: "u1-cmp-3",
      prompt: "Um cliente pediu 11/25 de uma pizza. Quanto isso representa em número decimal?",
      hint: "Multiplique em cima e embaixo por 4 para virar /100.",
      explanation: "11/25 = 44/100 = 0,44!",
      visual: { kind: "decimal-grid", totalCells: 25, filledCells: 11 },
      interaction: "decimal-keyboard",
      expected: "0,44"
    },
    {
      id: "u1-cmp-4",
      prompt: "Carlos precisa organizar as porções de pizza da menor para a maior. Qual é a ordem correta?",
      hint: "Compare décimos: 0,4 < 0,45 < 0,5.",
      explanation: "0,40 < 0,45 < 0,50!",
      visual: { kind: "decimal-line", min: 0, max: 1, step: 0.1, targetValue: 0.45 },
      interaction: "choice",
      options: ["0,4 · 0,45 · 0,5", "0,45 · 0,4 · 0,5", "0,5 · 0,45 · 0,4"],
      expected: "0,4 · 0,45 · 0,5"
    }
  ],

  "u2-soma-sub": [
    {
      id: "u2-ss-1",
      prompt: "Tomatix registrou 1.250 pizzas de manhã e 380 à tarde. Quantas pizzas foram preparadas?",
      hint: "1.250 + 300 = 1.550; depois + 80.",
      explanation: "1.250 + 380 = 1.630 pizzas!",
      visual: {
        kind: "order-ticket",
        title: "Comandas do Dia",
        badgeText: "Adição",
        rows: [
          { label: "Manhã", value: "1.250 pizzas", tone: "gold" },
          { label: "Tarde", value: "+ 380 pizzas", tone: "success" }
        ],
        highlightFormula: "Total = ?"
      },
      interaction: "choice",
      options: ["1.530", "1.630", "1.730"],
      expected: "1.630"
    },
    {
      id: "u2-ss-2",
      prompt: "Tomatix tinha 800 caixas e entregou 245. Quantas sobraram?",
      hint: "800 − 200 = 600; depois 600 − 45.",
      explanation: "800 − 245 = 555 caixas!",
      visual: {
        kind: "order-ticket",
        title: "Estoque de Caixas",
        badgeText: "Subtração",
        rows: [
          { label: "Inicial", value: "800 caixas", tone: "gold" },
          { label: "Entregues", value: "− 245 caixas", tone: "action" }
        ],
        highlightFormula: "Sobraram = ?"
      },
      interaction: "choice",
      options: ["555", "565", "655"],
      expected: "555"
    },
    {
      id: "u2-ss-3",
      prompt: "Tomatix preparou 470 pizzas. Quantas faltam para chegar a 1.000?",
      hint: "Quanto falta de 470 para 500 e depois até 1.000?",
      explanation: "470 + 530 = 1.000!",
      visual: {
        kind: "decimal-line",
        min: 400,
        max: 1000,
        step: 100,
        targetValue: 470,
        markerLabel: "470"
      },
      interaction: "choice",
      options: ["430", "530", "630"],
      expected: "530"
    },
    {
      id: "u2-ss-4",
      prompt: "Tomatix assou 2.405 pizzas e entregou 1.150. Quantas restam?",
      hint: "Subtraia milhares, centenas e dezenas com troca.",
      explanation: "2.405 − 1.150 = 1.255!",
      visual: {
        kind: "order-ticket",
        title: "Controle da Fornada",
        badgeText: "Subtração",
        rows: [
          { label: "Assadas", value: "2.405", tone: "gold" },
          { label: "Entregues", value: "− 1.150", tone: "action" }
        ],
        highlightFormula: "Restam = ?"
      },
      interaction: "choice",
      options: ["1.255", "1.355", "1.245"],
      expected: "1.255"
    }
  ],

  "u2-area": [
    {
      id: "u2-ar-1",
      prompt: "Seis mesas pediram 24 mini pizzas cada. Quantas mini pizzas foram pedidas ao todo?",
      hint: "6 × 20 = 120 e 6 × 4 = 24. Some os dois!",
      explanation: "6 × 20 = 120 e 6 × 4 = 24. Juntando os subtotais, 120 + 24 = 144 mini pizzas.",
      visual: { kind: "area-model", rows: 6, cols: 24, leftLabel: "6", topLabel: "24", splitTop: ["20", "4"] },
      interaction: "choice",
      options: ["144", "124", "164"],
      expected: "144"
    },
    {
      id: "u2-ar-2",
      prompt: "A pizzaria preparou 35 caixas com 100 mini pizzas em cada uma. Quantas mini pizzas foram preparadas?",
      hint: "Separe as caixas em 30 e 5. Calcule 30 grupos de 100 e 5 grupos de 100.",
      explanation: "30 grupos de 100 são 3.000 e 5 grupos de 100 são 500. Ao todo, 3.500 mini pizzas.",
      visual: { kind: "area-model", rows: 100, cols: 35, leftLabel: "100", topLabel: "35" },
      interaction: "choice",
      options: ["350", "3.500", "35.000"],
      expected: "3.500"
    },
    {
      id: "u2-ar-3",
      prompt: "Quatro mesas pediram 38 mini pizzas cada. Qual é o total?",
      hint: "Separe 38 em 30 + 8. Calcule cada parte para as quatro mesas.",
      explanation: "4 × 30 = 120 e 4 × 8 = 32. Juntando 120 + 32, são 152 mini pizzas.",
      visual: { kind: "area-model", rows: 4, cols: 38, leftLabel: "4", topLabel: "38", splitTop: ["30", "8"] },
      interaction: "choice",
      options: ["142", "152", "162"],
      expected: "152"
    },
    {
      id: "u2-ar-4",
      prompt: "Doze mesas pediram 15 mini pizzas cada. Quantas mini pizzas serão necessárias?",
      hint: "Separe 15 em 10 + 5. Calcule os dois grupos para as doze mesas.",
      explanation: "12 × 10 = 120 e 12 × 5 = 60. Juntando 120 + 60, são 180 mini pizzas.",
      visual: { kind: "area-model", rows: 12, cols: 15, leftLabel: "12", topLabel: "15", splitTop: ["10", "5"] },
      interaction: "choice",
      options: ["165", "180", "195"],
      expected: "180"
    }
  ],

  "u2-div-zeros": [
    {
      id: "u2-dz-1",
      prompt: "Theo distribui 600 pizzas em 30 pedidos iguais. Quantas vão em cada pedido?",
      hint: "Corte 1 zero de cada lado: vira 60 ÷ 3.",
      explanation: "60 ÷ 3 = 20!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "600", value: "60Ø" },
          { label: "÷ 30", value: "3Ø" }
        ],
        multiplierLabel: "Corte 1 zero (÷10)"
      },
      interaction: "choice",
      options: ["2", "20", "200"],
      expected: "20"
    },
    {
      id: "u2-dz-2",
      prompt: "Theo divide 2.400 mini pizzas em 400 caixas iguais. Quantas vão em cada caixa?",
      hint: "Corte 2 zeros dos dois lados: fica 24 ÷ 4.",
      explanation: "24 ÷ 4 = 6!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "2.400", value: "24ØØ" },
          { label: "÷ 400", value: "4ØØ" }
        ],
        multiplierLabel: "Corte 2 zeros (÷100)"
      },
      interaction: "choice",
      options: ["6", "60", "600"],
      expected: "6"
    },
    {
      id: "u2-dz-3",
      prompt: "Theo reparte 144 fatias em 12 caixas. Quantas fatias por caixa?",
      hint: "Qual número vezes 12 dá 144?",
      explanation: "144 ÷ 12 = 12 fatias por caixa!",
      visual: { kind: "area-model", rows: 12, cols: 12, leftLabel: "12", topLabel: "?" },
      interaction: "choice",
      options: ["11", "12", "14"],
      expected: "12"
    },
    {
      id: "u2-dz-4",
      prompt: "Theo distribui 3.500 pizzas em 50 pedidos iguais. Quantas vão em cada pedido?",
      hint: "Corte 1 zero de cada: 350 ÷ 5.",
      explanation: "350 ÷ 5 = 70!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "3.500", value: "350Ø" },
          { label: "÷ 50", value: "5Ø" }
        ],
        multiplierLabel: "Corte 1 zero (÷10)"
      },
      interaction: "choice",
      options: ["7", "70", "700"],
      expected: "70"
    }
  ],

  "u2-problemas": [
    {
      id: "u2-pr-1",
      prompt: "3 mesas pedem 4 pizzas de 8 fatias. Total de fatias?",
      hint: "Primeiro 3 × 4 = 12 pizzas, depois × 8.",
      explanation: "3 × 4 × 8 = 96 fatias!",
      visual: { kind: "area-model", rows: 4, cols: 8, leftLabel: "3 mesas", topLabel: "4 × 8" },
      interaction: "choice",
      options: ["64", "84", "96"],
      expected: "96"
    },
    {
      id: "u2-pr-2",
      prompt: "Assou 50 pizzas, vendeu 32 e assou mais 15. Quantas há?",
      hint: "Faça 50 − 32 primeiro, depois some 15.",
      explanation: "50 − 32 = 18; 18 + 15 = 33 pizzas!",
      visual: {
        kind: "order-ticket",
        title: "Movimento do Forno",
        badgeText: "2 Etapas",
        rows: [
          { label: "Início", value: "50 pizzas", tone: "gold" },
          { label: "Vendeu", value: "− 32", tone: "action" },
          { label: "Assou", value: "+ 15", tone: "success" }
        ],
        highlightFormula: "Saldo final = ?"
      },
      interaction: "choice",
      options: ["33", "27", "37"],
      expected: "33"
    },
    {
      id: "u2-pr-3",
      prompt: "48 fatias para 6 amigos e cada um comeu 3. Sobraram?",
      hint: "48 ÷ 6 = 8 por amigo; tirou 3 de cada um...",
      explanation: "Comeram 6 × 3 = 18; 48 − 18 = 30 fatias!",
      visual: { kind: "divisibility-pizza", totalSlices: 8, highlightGroup: 3, badgeText: "2 Etapas" },
      interaction: "choice",
      options: ["24", "30", "36"],
      expected: "30"
    },
    {
      id: "u2-pr-4",
      prompt: "Luna prepara 2 fornadas de 18 mini pizzas e divide em 9 caixas. Quantas por caixa?",
      hint: "2 × 18 = 36 mini pizzas ao todo; depois ÷ 9.",
      explanation: "36 ÷ 9 = 4 mini pizzas por caixa!",
      visual: { kind: "area-model", rows: 2, cols: 18, leftLabel: "2×18", topLabel: "÷ 9" },
      interaction: "choice",
      options: ["3", "4", "6"],
      expected: "4"
    }
  ],

  "u2-potencias": [
    {
      id: "u2-pot-1",
      prompt: "Uma bandeja quadrada 5 × 5 tem quantas mini-pizzas?",
      hint: "5² significa 5 × 5.",
      explanation: "5² = 5 × 5 = 25 mini-pizzas!",
      visual: { kind: "area-model", rows: 5, cols: 5, leftLabel: "5", topLabel: "5" },
      interaction: "choice",
      options: ["10", "25", "52"],
      expected: "25"
    },
    {
      id: "u2-pot-2",
      prompt: "Quanto vale 10³?",
      hint: "10 × 10 × 10 tem 3 zeros depois do 1.",
      explanation: "10³ = 1.000!",
      visual: {
        kind: "place-value",
        boxes: [
          { label: "10¹", value: "10", count: 1 },
          { label: "10²", value: "100", count: 2 },
          { label: "10³", value: "1.000", count: 3 }
        ]
      },
      interaction: "choice",
      options: ["30", "100", "1.000"],
      expected: "1.000"
    },
    {
      id: "u2-pot-3",
      prompt: "Quanto vale (1/2)²?",
      hint: "Multiplique 1/2 × 1/2!",
      explanation: "(1/2)² = 1/2 × 1/2 = 1/4!",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 25, pizzaSlices: 1, pizzaDenominator: 4 },
      interaction: "choice",
      options: ["1/4", "2/2", "1/8"],
      expected: "1/4"
    },
    {
      id: "u2-pot-4",
      prompt: "Qual é o resultado de 7⁰?",
      hint: "Todo número diferente de zero elevado a 0 vale 1!",
      explanation: "7⁰ = 1!",
      visual: {
        kind: "order-ticket",
        title: "Potência no Forno",
        badgeText: "Expoente Zero",
        rows: [{ label: "Expressão", value: "7⁰", tone: "gold" }],
        highlightFormula: "7⁰ = ?"
      },
      interaction: "choice",
      options: ["0", "1", "7"],
      expected: "1"
    }
  ],

  "u3-primos": [
    {
      id: "u3-pri-1",
      prompt: "Qual quantidade de fatias só forma 1 fila (primo)?",
      hint: "Número primo só divide por 1 e por ele mesmo.",
      explanation: "7 é primo! 6 e 8 podem ser divididos em grupos iguais.",
      visual: { kind: "divisibility-pizza", totalSlices: 7, badgeText: "7 fatias" },
      interaction: "choice",
      options: ["6", "7", "8"],
      expected: "7"
    },
    {
      id: "u3-pri-2",
      prompt: "O número 9 é primo ou composto?",
      hint: "9 pode ser dividido em 3 grupos de 3?",
      explanation: "9 = 3 × 3, então 9 é composto!",
      visual: { kind: "divisibility-pizza", totalSlices: 9, highlightGroup: 3, badgeText: "3 × 3" },
      interaction: "choice",
      options: ["Primo", "Composto"],
      expected: "Composto"
    },
    {
      id: "u3-pri-3",
      prompt: "Qual é o único número primo par?",
      hint: "Todos os outros pares dividem por 2.",
      explanation: "2 só divide por 1 e por 2, é o único primo par!",
      visual: { kind: "divisibility-pizza", totalSlices: 2, highlightGroup: 2, badgeText: "Primo Par" },
      interaction: "choice",
      options: ["2", "4", "6"],
      expected: "2"
    },
    {
      id: "u3-pri-4",
      prompt: "Qual número abaixo é primo?",
      hint: "15 = 3×5 e 21 = 3×7. E o 13?",
      explanation: "13 só tem 1 e 13 como divisores: é primo!",
      visual: { kind: "divisibility-pizza", totalSlices: 13, badgeText: "13 fatias" },
      interaction: "choice",
      options: ["13", "15", "21"],
      expected: "13"
    }
  ],

  "u3-fatores": [
    {
      id: "u3-fat-1",
      prompt: "Qual par multiplica e forma 12 fatias?",
      hint: "Teste 3 × 4, 2 × 5 ou 4 × 4.",
      explanation: "3 e 4 são fatores de 12 (3 × 4 = 12)!",
      visual: { kind: "area-model", rows: 3, cols: 4, leftLabel: "3", topLabel: "4" },
      interaction: "choice",
      options: ["3 e 4", "2 e 5", "4 e 4"],
      expected: "3 e 4"
    },
    {
      id: "u3-fat-2",
      prompt: "Qual número é múltiplo de 6?",
      hint: "Tabuada do 6: 6, 12, 18, 24...",
      explanation: "24 = 6 × 4, logo 24 é múltiplo de 6!",
      visual: { kind: "divisibility-pizza", totalSlices: 6, highlightGroup: 6, badgeText: "× 6" },
      interaction: "choice",
      options: ["20", "24", "28"],
      expected: "24"
    },
    {
      id: "u3-fat-3",
      prompt: "Qual NÃO é divisor de 18?",
      hint: "18 divide exato por 2, 3, 6 e 9.",
      explanation: "18 ÷ 4 não é exato (sobra 2), então 4 não é divisor!",
      visual: { kind: "divisibility-pizza", totalSlices: 18, highlightGroup: 6, badgeText: "Divisores de 18" },
      interaction: "choice",
      options: ["3", "4", "9"],
      expected: "4"
    },
    {
      id: "u3-fat-4",
      prompt: "Qual é o menor múltiplo comum de 4 e 6?",
      hint: "Múltiplos de 4: 4, 8, 12... De 6: 6, 12...",
      explanation: "12 divide por 4 e por 6 exato!",
      visual: {
        kind: "order-ticket",
        title: "Múltiplos na Bandeja",
        badgeText: "MMC de 4 e 6",
        rows: [
          { label: "Bandeja A", value: "4 em 4 fatias", tone: "action" },
          { label: "Bandeja B", value: "6 em 6 fatias", tone: "magic" }
        ],
        highlightFormula: "Menor encontro = ?"
      },
      interaction: "choice",
      options: ["10", "12", "24"],
      expected: "12"
    }
  ],

  "u3-divisibilidade": [
    {
      id: "u3-div-1",
      prompt: "Qual número divide exato por 5?",
      hint: "Divisíveis por 5 terminam sempre em 0 ou 5!",
      explanation: "75 termina em 5, logo divide exato por 5!",
      visual: {
        kind: "order-ticket",
        title: "Regra do 5",
        badgeText: "Critério ÷ 5",
        rows: [{ label: "Terminação", value: "0 ou 5", tone: "gold" }],
        highlightFormula: "72 · 75 · 78"
      },
      interaction: "choice",
      options: ["72", "75", "78"],
      expected: "75"
    },
    {
      id: "u3-div-2",
      prompt: "126 divide exato por 3 e por 9?",
      hint: "Some os algarismos: 1 + 2 + 6 = 9!",
      explanation: "Como 9 divide por 3 e por 9, 126 divide pelos dois!",
      visual: {
        kind: "order-ticket",
        title: "Soma dos Dígitos",
        badgeText: "Critério 3 e 9",
        rows: [
          { label: "Número", value: "126", tone: "gold" },
          { label: "Algarismos", value: "1 + 2 + 6 = 9", tone: "magic" }
        ]
      },
      interaction: "choice",
      options: ["Sim, pelos dois", "Só por 2", "Nenhum"],
      expected: "Sim, pelos dois"
    },
    {
      id: "u3-div-3",
      prompt: "Para dividir por 6, o número precisa dividir por:",
      hint: "6 = 2 × 3!",
      explanation: "Precisa ser par (÷ 2) e ter soma dos dígitos ÷ 3!",
      visual: { kind: "divisibility-pizza", totalSlices: 6, highlightGroup: 2, badgeText: "÷ 2 e ÷ 3" },
      interaction: "choice",
      options: ["2 e 3", "2 e 5", "3 e 4"],
      expected: "2 e 3"
    },
    {
      id: "u3-div-4",
      prompt: "Qual número divide por 10?",
      hint: "Divisíveis por 10 sempre terminam em 0.",
      explanation: "340 termina em 0, logo 340 ÷ 10 = 34!",
      visual: {
        kind: "order-ticket",
        title: "Regra do 10",
        badgeText: "Critério ÷ 10",
        rows: [{ label: "Terminação", value: "Final 0", tone: "success" }],
        highlightFormula: "305 · 340 · 342"
      },
      interaction: "choice",
      options: ["305", "340", "342"],
      expected: "340"
    }
  ],

  "u3-parenteses": [
    {
      id: "u3-par-1",
      prompt: "Calcule 2 × (4 + 3)",
      hint: "Resolva primeiro o que está dentro dos parênteses!",
      explanation: "4 + 3 = 7; depois 2 × 7 = 14!",
      visual: { kind: "area-model", rows: 2, cols: 7, leftLabel: "2", topLabel: "(4 + 3)", splitTop: ["4", "3"] },
      interaction: "choice",
      options: ["11", "14", "16"],
      expected: "14"
    },
    {
      id: "u3-par-2",
      prompt: "Quanto dá (15 − 3) ÷ 4?",
      hint: "Primeiro 15 − 3 = 12, depois divida por 4.",
      explanation: "12 ÷ 4 = 3!",
      visual: {
        kind: "order-ticket",
        title: "Comanda com Parênteses",
        badgeText: "Parênteses 1º",
        rows: [{ label: "1º passo", value: "(15 − 3)", tone: "action" }],
        highlightFormula: "(15 − 3) ÷ 4 = ?"
      },
      interaction: "choice",
      options: ["3", "4", "12"],
      expected: "3"
    },
    {
      id: "u3-par-3",
      prompt: "Qual expressão significa 'o dobro da soma de 5 e 2'?",
      hint: "A soma (5 + 2) precisa dos parênteses antes de × 2.",
      explanation: "2 × (5 + 2) soma primeiro e depois dobra!",
      visual: {
        kind: "order-ticket",
        title: "Traduzir Pedido",
        badgeText: "Expressão",
        rows: [
          { label: "Soma", value: "5 e 2", tone: "gold" },
          { label: "Depois", value: "Dobro (× 2)", tone: "magic" }
        ]
      },
      interaction: "choice",
      options: ["2 × 5 + 2", "2 × (5 + 2)", "(2 × 5) + 2"],
      expected: "2 × (5 + 2)"
    },
    {
      id: "u3-par-4",
      prompt: "Calcule 20 − (6 + 4)",
      hint: "Faça 6 + 4 = 10 dentro dos parênteses.",
      explanation: "20 − 10 = 10!",
      visual: {
        kind: "order-ticket",
        title: "Ordem Segura",
        badgeText: "Parênteses 1º",
        rows: [{ label: "Dentro dos ()", value: "(6 + 4)", tone: "success" }],
        highlightFormula: "20 − (6 + 4) = ?"
      },
      interaction: "choice",
      options: ["10", "18", "22"],
      expected: "10"
    }
  ],

  "u5-soma-sub": [
    {
      id: "u5-ss-1",
      prompt: "Some na balança: 1,45 + 2,30",
      hint: "Alinhe vírgula embaixo de vírgula!",
      explanation: "1,45 + 2,30 = 3,75!",
      visual: {
        kind: "order-ticket",
        title: "Balança da Cozinha",
        badgeText: "Vírgula sob vírgula",
        rows: [
          { label: "Massa A", value: "1,45 kg", tone: "gold" },
          { label: "Massa B", value: "+ 2,30 kg", tone: "success" }
        ],
        highlightFormula: "Total = ? kg"
      },
      interaction: "choice",
      options: ["3,75", "3,48", "4,05"],
      expected: "3,75"
    },
    {
      id: "u5-ss-2",
      prompt: "Quanto dá 4,5 − 1,25?",
      hint: "Pense em 4,50 − 1,25.",
      explanation: "4,50 − 1,25 = 3,25!",
      visual: {
        kind: "measure-tool",
        tool: "scale",
        primaryValue: "4,50 kg",
        secondaryValue: "− 1,25 kg",
        badgeText: "Balança"
      },
      interaction: "choice",
      options: ["3,25", "3,35", "3,75"],
      expected: "3,25"
    },
    {
      id: "u5-ss-3",
      prompt: "Junte 0,625 + 0,375",
      hint: "625 milésimos + 375 milésimos = 1.000 milésimos.",
      explanation: "0,625 + 0,375 = 1,000 = 1 inteiro!",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 100 },
      interaction: "choice",
      options: ["0,900", "1,0", "1,25"],
      expected: "1,0"
    },
    {
      id: "u5-ss-4",
      prompt: "De 2,00 kg tirou 0,85 kg. Restou:",
      hint: "200 centésimos menos 85 centésimos.",
      explanation: "2,00 − 0,85 = 1,15 kg!",
      visual: {
        kind: "measure-tool",
        tool: "scale",
        primaryValue: "2,00 kg",
        secondaryValue: "− 0,85 kg",
        badgeText: "Balança"
      },
      interaction: "choice",
      options: ["1,15", "1,25", "1,85"],
      expected: "1,15"
    }
  ],

  "u5-mult-malha": [
    {
      id: "u5-mm-1",
      prompt: "4 pizzas de 0,6 de queijo dão:",
      hint: "4 × 6 décimos = 24 décimos.",
      explanation: "4 × 0,6 = 2,4 pizzas!",
      visual: {
        kind: "decimal-grid",
        totalCells: 10,
        filledCells: 6,
        repeatCount: 4,
        pizzaSlices: 6,
        pizzaDenominator: 10
      },
      interaction: "choice",
      options: ["0,24", "2,4", "24"],
      expected: "2,4"
    },
    {
      id: "u5-mm-2",
      prompt: "Na malha: 0,5 × 0,4 vale:",
      hint: "Metade de 4 décimos são 2 décimos (20 centésimos).",
      explanation: "0,5 × 0,4 = 0,20 = 0,2!",
      visual: {
        kind: "decimal-grid",
        totalCells: 100,
        filledCells: 20,
        factorRows: 5,
        factorCols: 4
      },
      interaction: "choice",
      options: ["0,2", "2,0", "0,09"],
      expected: "0,2"
    },
    {
      id: "u5-mm-3",
      prompt: "3 × 0,25 dá quanto?",
      hint: "Pense em 3 moedas de 25 centavos.",
      explanation: "3 × 0,25 = 0,75!",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 25, repeatCount: 3 },
      interaction: "choice",
      options: ["0,65", "0,75", "7,5"],
      expected: "0,75"
    },
    {
      id: "u5-mm-4",
      prompt: "2,5 × 2 pizzas são:",
      hint: "O dobro de 2 pizzas e meia!",
      explanation: "2,5 × 2 = 5 pizzas inteiras!",
      visual: { kind: "decimal-grid", totalCells: 10, filledCells: 5, wholeUnits: 2, repeatCount: 2 },
      interaction: "choice",
      options: ["4,5", "5,0", "5,5"],
      expected: "5,0"
    }
  ],

  "u5-div-decimal": [
    {
      id: "u5-dd-1",
      prompt: "Divida 3 pizzas por 2 amigos:",
      hint: "Cada um pega 1 inteira e metade de outra.",
      explanation: "3 ÷ 2 = 1,5 pizza!",
      visual: {
        kind: "order-ticket",
        title: "Dividir Pizzas",
        badgeText: "3 ÷ 2",
        rows: [
          { label: "Pizzas inteiras", value: "3 pizzas", tone: "gold" },
          { label: "Amigos", value: "÷ 2", tone: "action" }
        ],
        highlightFormula: "Para cada = ?"
      },
      interaction: "choice",
      options: ["1,2", "1,5", "2,5"],
      expected: "1,5"
    },
    {
      id: "u5-dd-2",
      prompt: "1,6 litro de molho em 4 potes dá:",
      hint: "16 décimos divididos por 4.",
      explanation: "1,6 ÷ 4 = 0,4 litro por pote!",
      visual: {
        kind: "measure-tool",
        tool: "pitcher",
        primaryValue: "1,6 L",
        secondaryValue: "÷ 4 potes",
        badgeText: "Molho de Tomate"
      },
      interaction: "choice",
      options: ["0,4", "0,04", "4,0"],
      expected: "0,4"
    },
    {
      id: "u5-dd-3",
      prompt: "Quantas fatias de 0,25 cabem em 1 inteira?",
      hint: "0,25 + 0,25 + 0,25 + 0,25 = 1.",
      explanation: "1 ÷ 0,25 = 4 fatias!",
      visual: { kind: "decimal-grid", totalCells: 100, filledCells: 25, pizzaSlices: 4, pizzaDenominator: 4 },
      interaction: "choice",
      options: ["2", "4", "8"],
      expected: "4"
    },
    {
      id: "u5-dd-4",
      prompt: "5 ÷ 4 em decimal vale:",
      hint: "4/4 = 1 e sobra 1/4 = 0,25.",
      explanation: "5 ÷ 4 = 1,25!",
      visual: {
        kind: "order-ticket",
        title: "Repartir nas Caixas",
        badgeText: "5 ÷ 4",
        rows: [
          { label: "Pizzas", value: "5 inteiras", tone: "gold" },
          { label: "Caixas", value: "÷ 4 iguais", tone: "success" }
        ],
        highlightFormula: "Por caixa = ?"
      },
      interaction: "choice",
      options: ["1,2", "1,25", "1,4"],
      expected: "1,25"
    }
  ],

  "u5-pemdas": [
    {
      id: "u5-pe-1",
      prompt: "Calcule 2 + 3 × 4",
      hint: "Multiplicação vem antes da soma!",
      explanation: "3 × 4 = 12; depois 2 + 12 = 14!",
      visual: {
        kind: "order-ticket",
        title: "Ordem dos Pedidos",
        badgeText: "× antes de +",
        rows: [{ label: "Expressão", value: "2 + 3 × 4", tone: "action" }],
        highlightFormula: "Prioridade: × depois +"
      },
      interaction: "choice",
      options: ["14", "20", "24"],
      expected: "14"
    },
    {
      id: "u5-pe-2",
      prompt: "Quanto dá 3² + 1?",
      hint: "Resolva a potência 3² = 9 primeiro!",
      explanation: "9 + 1 = 10!",
      visual: { kind: "area-model", rows: 3, cols: 3, leftLabel: "3²", topLabel: "+ 1" },
      interaction: "choice",
      options: ["7", "10", "16"],
      expected: "10"
    },
    {
      id: "u5-pe-3",
      prompt: "Calcule 10 − 6 ÷ 2",
      hint: "Divisão vem antes da subtração!",
      explanation: "6 ÷ 2 = 3; depois 10 − 3 = 7!",
      visual: {
        kind: "order-ticket",
        title: "Ordem dos Pedidos",
        badgeText: "÷ antes de −",
        rows: [{ label: "Expressão", value: "10 − 6 ÷ 2", tone: "magic" }],
        highlightFormula: "Prioridade: ÷ depois −"
      },
      interaction: "choice",
      options: ["2", "7", "8"],
      expected: "7"
    },
    {
      id: "u5-pe-4",
      prompt: "Quanto vale (2 + 1)² × 2?",
      hint: "Parênteses → Potência → Multiplicação.",
      explanation: "3² = 9; 9 × 2 = 18!",
      visual: {
        kind: "order-ticket",
        title: "Ordem Completa",
        badgeText: "() → x² → ×",
        rows: [{ label: "Expressão", value: "(2 + 1)² × 2", tone: "gold" }],
        highlightFormula: "() → potência → ×"
      },
      interaction: "choice",
      options: ["12", "18", "36"],
      expected: "18"
    }
  ],

  "u6-variavel": [
    {
      id: "u6-var-1",
      prompt: "A balança está igual: x + 4 = 10. Quanto vale x?",
      hint: "Tire 4 dos dois pratos!",
      explanation: "10 − 4 = 6, logo x = 6!",
      visual: { kind: "balance-scale", leftItems: ["x", "4"], rightValue: "10", unknownLabel: "x = ?" },
      interaction: "choice",
      options: ["4", "6", "14"],
      expected: "6"
    },
    {
      id: "u6-var-2",
      prompt: "Se 3 caixas iguais pesam 15, quanto vale cada x?",
      hint: "Divida 15 igualmente por 3!",
      explanation: "3 × 5 = 15, logo x = 5!",
      visual: { kind: "balance-scale", leftItems: ["x", "x", "x"], rightValue: "15", unknownLabel: "x = ?" },
      interaction: "choice",
      options: ["3", "5", "12"],
      expected: "5"
    },
    {
      id: "u6-var-3",
      prompt: "Descubra x em: x − 3 = 9",
      hint: "Qual número tirando 3 sobra 9?",
      explanation: "9 + 3 = 12!",
      visual: { kind: "balance-scale", leftItems: ["x − 3"], rightValue: "9", unknownLabel: "x = ?" },
      interaction: "choice",
      options: ["6", "9", "12"],
      expected: "12"
    },
    {
      id: "u6-var-4",
      prompt: "2x + 1 = 9. Quanto vale x?",
      hint: "Tirando 1, fica 2x = 8.",
      explanation: "8 ÷ 2 = 4, então x = 4!",
      visual: { kind: "balance-scale", leftItems: ["x", "x", "1"], rightValue: "9", unknownLabel: "x = ?" },
      interaction: "choice",
      options: ["4", "5", "8"],
      expected: "4"
    }
  ],

  "u6-expressoes": [
    {
      id: "u6-exp-1",
      prompt: "Se cada caixa tem p = 8 fatias, quanto vale p + 5?",
      hint: "Troque p por 8 e some 5.",
      explanation: "8 + 5 = 13 fatias!",
      visual: { kind: "balance-scale", leftItems: ["p = 8", "5"], rightValue: "?", unknownLabel: "p + 5" },
      interaction: "choice",
      options: ["12", "13", "85"],
      expected: "13"
    },
    {
      id: "u6-exp-2",
      prompt: "Com n = 4 pizzas, quanto vale 3n − 2?",
      hint: "3n significa 3 × n = 3 × 4.",
      explanation: "3 × 4 − 2 = 12 − 2 = 10!",
      visual: {
        kind: "order-ticket",
        title: "Receita Secreta",
        badgeText: "n = 4",
        rows: [
          { label: "Dado", value: "n = 4 pizzas", tone: "gold" },
          { label: "Fórmula", value: "3n − 2", tone: "magic" }
        ],
        highlightFormula: "3 × n − 2 = ?"
      },
      interaction: "choice",
      options: ["10", "14", "32"],
      expected: "10"
    },
    {
      id: "u6-exp-3",
      prompt: "Qual letra mostra 'o dobro de fatias mais 3'?",
      hint: "Dobro é 2 × f.",
      explanation: "2f + 3 representa o dobro de f somado com 3!",
      visual: {
        kind: "order-ticket",
        title: "Montar Expressão",
        badgeText: "Álgebra",
        rows: [
          { label: "Fatias", value: "letra f", tone: "gold" },
          { label: "Regra", value: "dobro + 3 extras", tone: "action" }
        ]
      },
      interaction: "choice",
      options: ["f + 2", "2f + 3", "3f + 2"],
      expected: "2f + 3"
    },
    {
      id: "u6-exp-4",
      prompt: "Se k = 10, quanto vale k ÷ 2 + 4?",
      hint: "10 ÷ 2 = 5, depois + 4.",
      explanation: "5 + 4 = 9!",
      visual: {
        kind: "order-ticket",
        title: "Calcular Receita",
        badgeText: "k = 10",
        rows: [
          { label: "Dado", value: "k = 10", tone: "gold" },
          { label: "Fórmula", value: "k ÷ 2 + 4", tone: "success" }
        ],
        highlightFormula: "Resultado = ?"
      },
      interaction: "choice",
      options: ["7", "9", "14"],
      expected: "9"
    }
  ],

  "u6-partilha": [
    {
      id: "u6-par-1",
      prompt: "Dividir 12 pizzas: Bia ganha o dobro de Leo. Leo ganha?",
      hint: "1 parte para Leo + 2 partes para Bia = 3 partes iguais!",
      explanation: "12 ÷ 3 = 4! Leo ganha 4 e Bia ganha 8.",
      visual: {
        kind: "balance-scale",
        mode: "share",
        leftItems: ["Leo (1 parte)", "Bia (2 partes)"],
        rightValue: "12",
        unknownLabel: "Leo = ?"
      },
      interaction: "choice",
      options: ["3", "4", "6"],
      expected: "4"
    },
    {
      id: "u6-par-2",
      prompt: "20 fatias: Maya pega 4 a mais que Téo. Quantas Maya pega?",
      hint: "Tire 4 primeiro (16), divida por 2 (8) e devolva os 4!",
      explanation: "Téo pega 8 e Maya pega 8 + 4 = 12!",
      visual: {
        kind: "balance-scale",
        mode: "share",
        leftItems: ["Téo", "Téo + 4"],
        rightValue: "20",
        unknownLabel: "Maya = ?"
      },
      interaction: "choice",
      options: ["10", "12", "14"],
      expected: "12"
    },
    {
      id: "u6-par-3",
      prompt: "Repartir 18 em partes iguais de 1 para A e 2 para B. Quanto vale B?",
      hint: "Total = 3 partes iguais de 18 ÷ 3 = 6.",
      explanation: "Cada parte vale 6; B fica com 2 × 6 = 12!",
      visual: {
        kind: "balance-scale",
        mode: "share",
        leftItems: ["A (1 parte)", "B (2 partes)"],
        rightValue: "18",
        unknownLabel: "B = ?"
      },
      interaction: "choice",
      options: ["6", "9", "12"],
      expected: "12"
    },
    {
      id: "u6-par-4",
      prompt: "30 moedas: Ana leva o quádruplo de Rui. Rui leva?",
      hint: "1 parte de Rui + 4 partes de Ana = 5 partes iguais.",
      explanation: "30 ÷ 5 = 6 moedas para Rui (e 24 para Ana)!",
      visual: { kind: "balance-scale", leftItems: ["Rui", "Ana(×4)"], rightValue: "30", unknownLabel: "Rui = ?" },
      interaction: "choice",
      options: ["5", "6", "10"],
      expected: "6"
    }
  ],

  "u7-retas": [
    {
      id: "u7-ret-1",
      prompt: "Que figura tem começo e fim bem marcados?",
      hint: "Não segue infinito para nenhum lado.",
      explanation: "O segmento de reta liga dois pontos fixos!",
      visual: { kind: "geometry-lines", diagram: "segment" },
      interaction: "choice",
      options: ["Reta", "Semirreta", "Segmento"],
      expected: "Segmento"
    },
    {
      id: "u7-ret-2",
      prompt: "As bordas da caixa nunca se cruzam. Elas são:",
      hint: "Mantêm sempre a mesma distância entre si.",
      explanation: "Retas que nunca se encontram são paralelas!",
      visual: { kind: "geometry-lines", diagram: "parallel" },
      interaction: "choice",
      options: ["Paralelas", "Perpendiculares", "Curvas"],
      expected: "Paralelas"
    },
    {
      id: "u7-ret-3",
      prompt: "Os cortes da pizza formam 90° em cruz. São retas:",
      hint: "Formam um canto reto perfeito.",
      explanation: "Retas que se cruzam formando 90° são perpendiculares!",
      visual: { kind: "geometry-lines", diagram: "perpendicular" },
      interaction: "choice",
      options: ["Paralelas", "Perpendiculares", "Semirretas"],
      expected: "Perpendiculares"
    },
    {
      id: "u7-ret-4",
      prompt: "Tem ponto de partida e segue infinito para um lado:",
      hint: "Começa num ponto e tem uma seta na ponta.",
      explanation: "Essa é a semirreta!",
      visual: { kind: "geometry-lines", diagram: "ray" },
      interaction: "choice",
      options: ["Segmento", "Semirreta", "Paralela"],
      expected: "Semirreta"
    }
  ],

  "u7-cartesiano": [
    {
      id: "u7-car-1",
      prompt: "Toque na entrega em (3, 2) no mapa!",
      hint: "Ande 3 para a direita (x) e suba 2 (y).",
      explanation: "Ponto (3, 2) entregue certinho!",
      visual: {
        kind: "cartesian-q1",
        maxCoord: 5,
        points: [{ x: 1, y: 4, label: "Forno" }],
        interactivePoint: true,
        targetPoint: { x: 3, y: 2 }
      },
      interaction: "cartesian-tap",
      expected: "3,2"
    },
    {
      id: "u7-car-2",
      prompt: "Toque na casa em (2, 4)!",
      hint: "x = 2 na horizontal e y = 4 na vertical.",
      explanation: "Coordenada (2, 4) marcada!",
      visual: {
        kind: "cartesian-q1",
        maxCoord: 5,
        points: [{ x: 4, y: 1, label: "Loja" }],
        interactivePoint: true,
        targetPoint: { x: 2, y: 4 }
      },
      interaction: "cartesian-tap",
      expected: "2,4"
    },
    {
      id: "u7-car-3",
      prompt: "Qual vértice fecha o retângulo: (1,1), (4,1), (4,3)?",
      hint: "Falta o canto superior esquerdo alinhado em x=1 e y=3.",
      explanation: "O quarto vértice é (1, 3)!",
      visual: {
        kind: "cartesian-q1",
        maxCoord: 5,
        points: [
          { x: 1, y: 1, label: "A" },
          { x: 4, y: 1, label: "B" },
          { x: 4, y: 3, label: "C" }
        ]
      },
      interaction: "choice",
      options: ["(1, 3)", "(3, 1)", "(4, 4)"],
      expected: "(1, 3)"
    },
    {
      id: "u7-car-4",
      prompt: "Retângulo de largura 3 e altura 2 tem área:",
      hint: "Conte os quadradinhos: 3 × 2.",
      explanation: "Área = 3 × 2 = 6 quadradinhos!",
      visual: {
        kind: "cartesian-q1",
        maxCoord: 5,
        points: [
          { x: 1, y: 1, label: "A" },
          { x: 4, y: 1, label: "B" },
          { x: 4, y: 3, label: "C" },
          { x: 1, y: 3, label: "D" }
        ]
      },
      interaction: "choice",
      options: ["5", "6", "10"],
      expected: "6"
    }
  ],

  "u7-solidos": [
    {
      id: "u7-sol-1",
      prompt: "Quantas faces quadradas tem a caixa cúbica?",
      hint: "Igual a um dado comum: topo, base e 4 lados.",
      explanation: "O cubo tem 6 faces iguais!",
      visual: { kind: "solid-3d", shape: "cube" },
      interaction: "choice",
      options: ["4", "6", "8"],
      expected: "6"
    },
    {
      id: "u7-sol-2",
      prompt: "Quantos vértices (pontas) tem o cubo?",
      hint: "4 pontas em cima + 4 pontas embaixo.",
      explanation: "O cubo possui 8 vértices!",
      visual: { kind: "solid-3d", shape: "cube" },
      interaction: "choice",
      options: ["6", "8", "12"],
      expected: "8"
    },
    {
      id: "u7-sol-3",
      prompt: "Quantas arestas tem uma pirâmide de base quadrada?",
      hint: "4 lados na base + 4 subindo até o topo.",
      explanation: "4 + 4 = 8 arestas!",
      visual: { kind: "solid-3d", shape: "pyramid" },
      interaction: "choice",
      options: ["5", "8", "10"],
      expected: "8"
    },
    {
      id: "u7-sol-4",
      prompt: "Quantos vértices tem o prisma triangular?",
      hint: "3 pontas no triângulo da frente + 3 atrás.",
      explanation: "3 + 3 = 6 vértices!",
      visual: { kind: "solid-3d", shape: "prism" },
      interaction: "choice",
      options: ["5", "6", "9"],
      expected: "6"
    }
  ],

  "u7-poligonos": [
    {
      id: "u7-pol-1",
      prompt: "Um triângulo com 3 lados iguais chama-se:",
      hint: "Todos os lados têm a mesma medida.",
      explanation: "Triângulo equilátero tem 3 lados iguais!",
      visual: { kind: "shapes-scale", baseW: 3, baseH: 3, scaleFactor: 1, shapeName: "Triângulo" },
      interaction: "choice",
      options: ["Equilátero", "Escaleno", "Retângulo"],
      expected: "Equilátero"
    },
    {
      id: "u7-pol-2",
      prompt: "Quadrilátero com 4 lados iguais e 4 ângulos de 90°:",
      hint: "A forma clássica da caixa de pizza quadrada.",
      explanation: "É o quadrado!",
      visual: { kind: "shapes-scale", baseW: 4, baseH: 4, scaleFactor: 1, shapeName: "Quadrado" },
      interaction: "choice",
      options: ["Trapézio", "Quadrado", "Losango"],
      expected: "Quadrado"
    },
    {
      id: "u7-pol-3",
      prompt: "Ampliar um quadrado 2×2 por escala 3 dá lados de:",
      hint: "Multiplique o lado 2 pelo fator 3.",
      explanation: "2 × 3 = 6 unidades cada lado!",
      visual: { kind: "shapes-scale", baseW: 2, baseH: 2, scaleFactor: 3, shapeName: "Escala ×3" },
      interaction: "choice",
      options: ["5", "6", "8"],
      expected: "6"
    },
    {
      id: "u7-pol-4",
      prompt: "O perímetro de um retângulo 5 por 3 é:",
      hint: "Some os 4 lados: 5 + 3 + 5 + 3.",
      explanation: "5 + 3 + 5 + 3 = 16!",
      visual: { kind: "shapes-scale", baseW: 5, baseH: 3, scaleFactor: 1, shapeName: "Perímetro" },
      interaction: "choice",
      options: ["8", "15", "16"],
      expected: "16"
    }
  ],

  "u8-medidas": [
    {
      id: "u8-med-1",
      prompt: "Quantos metros valem 350 centímetros?",
      hint: "1 metro = 100 cm. Divida por 100!",
      explanation: "350 ÷ 100 = 3,5 metros!",
      visual: {
        kind: "measure-tool",
        tool: "ruler",
        primaryValue: "350 cm",
        secondaryValue: "= ? m",
        badgeText: "1 m = 100 cm"
      },
      interaction: "choice",
      options: ["3,5 m", "35 m", "0,35 m"],
      expected: "3,5 m"
    },
    {
      id: "u8-med-2",
      prompt: "2,5 kg de farinha são quantos gramas?",
      hint: "1 kg = 1.000 gramas.",
      explanation: "2,5 × 1.000 = 2.500 g!",
      visual: {
        kind: "measure-tool",
        tool: "scale",
        primaryValue: "2,5 kg",
        secondaryValue: "= ? g",
        badgeText: "1 kg = 1.000 g"
      },
      interaction: "choice",
      options: ["250 g", "2.500 g", "25.000 g"],
      expected: "2.500 g"
    },
    {
      id: "u8-med-3",
      prompt: "1 hora e meia tem quantos minutos?",
      hint: "60 + 30 minutos!",
      explanation: "1 h 30 min = 90 minutos!",
      visual: { kind: "clock-roman", hour: 1, minute: 30, badgeText: "Tempo" },
      interaction: "choice",
      options: ["75 min", "90 min", "130 min"],
      expected: "90 min"
    },
    {
      id: "u8-med-4",
      prompt: "1,2 litro de suco equivale a quantos mL?",
      hint: "1 litro = 1.000 mL.",
      explanation: "1,2 × 1.000 = 1.200 mL!",
      visual: {
        kind: "measure-tool",
        tool: "pitcher",
        primaryValue: "1,2 L",
        secondaryValue: "= ? mL",
        badgeText: "1 L = 1.000 mL"
      },
      interaction: "choice",
      options: ["120 mL", "1.200 mL", "12.000 mL"],
      expected: "1.200 mL"
    }
  ],

  "u8-transferidor": [
    {
      id: "u8-tra-1",
      prompt: "Qual é o ângulo desta fatia de 1/4 de pizza?",
      hint: "Uma pizza inteira tem 360°. 360° ÷ 4 = ?",
      explanation: "1/4 da pizza forma um ângulo reto de 90°!",
      visual: { kind: "protractor", angleDeg: 90 },
      interaction: "choice",
      options: ["45°", "90°", "180°"],
      expected: "90°"
    },
    {
      id: "u8-tra-2",
      prompt: "A pizza de 8 fatias dá qual ângulo por fatia?",
      hint: "Metade de 90°!",
      explanation: "360° ÷ 8 = 45°!",
      visual: { kind: "protractor", angleDeg: 45 },
      interaction: "choice",
      options: ["30°", "45°", "60°"],
      expected: "45°"
    },
    {
      id: "u8-tra-3",
      prompt: "Meia pizza aberta no transferidor mede:",
      hint: "Dois ângulos retos juntos (90° + 90°).",
      explanation: "Meia volta = 180° (ângulo raso)!",
      visual: { kind: "protractor", angleDeg: 180 },
      interaction: "choice",
      options: ["90°", "135°", "180°"],
      expected: "180°"
    },
    {
      id: "u8-tra-4",
      prompt: "1/6 de pizza tem qual ângulo?",
      hint: "Divida 360° por 6!",
      explanation: "360° ÷ 6 = 60°!",
      visual: { kind: "protractor", angleDeg: 60 },
      interaction: "choice",
      options: ["45°", "60°", "75°"],
      expected: "60°"
    }
  ],

  "u8-planta": [
    {
      id: "u8-pla-1",
      prompt: "Na planta, a Cozinha mede 4 m × 3 m. Qual a área?",
      hint: "Multiplique largura × comprimento.",
      explanation: "4 × 3 = 12 m²!",
      visual: {
        kind: "floorplan",
        rooms: [
          { name: "Cozinha", widthM: 4, heightM: 3 },
          { name: "Salão", widthM: 6, heightM: 4 }
        ]
      },
      interaction: "choice",
      options: ["7 m²", "12 m²", "14 m²"],
      expected: "12 m²"
    },
    {
      id: "u8-pla-2",
      prompt: "Qual o perímetro do Salão 6 m × 4 m?",
      hint: "Some os 4 lados: 6 + 4 + 6 + 4.",
      explanation: "6 + 4 + 6 + 4 = 20 metros!",
      visual: {
        kind: "floorplan",
        rooms: [
          { name: "Cozinha", widthM: 4, heightM: 3 },
          { name: "Salão", widthM: 6, heightM: 4 }
        ]
      },
      interaction: "choice",
      options: ["10 m", "20 m", "24 m"],
      expected: "20 m"
    },
    {
      id: "u8-pla-3",
      prompt: "Quanto vale a área total da Cozinha (12) + Salão (24)?",
      hint: "Some 12 m² + 24 m²!",
      explanation: "12 + 24 = 36 m² ao todo!",
      visual: {
        kind: "floorplan",
        rooms: [
          { name: "Cozinha", widthM: 4, heightM: 3 },
          { name: "Salão", widthM: 6, heightM: 4 }
        ]
      },
      interaction: "choice",
      options: ["32 m²", "36 m²", "40 m²"],
      expected: "36 m²"
    },
    {
      id: "u8-pla-4",
      prompt: "Se 1 cm no desenho vale 2 m reais, 3 cm valem:",
      hint: "Multiplique 3 × 2 metros.",
      explanation: "3 × 2 = 6 metros reais!",
      visual: { kind: "shapes-scale", baseW: 3, baseH: 2, scaleFactor: 2, shapeName: "1 cm = 2 m" },
      interaction: "choice",
      options: ["5 m", "6 m", "8 m"],
      expected: "6 m"
    }
  ],

  "u9-graficos": [
    {
      id: "u9-gr-1",
      prompt: "Qual sabor vendeu mais no gráfico?",
      hint: "Olhe a barra mais alta!",
      explanation: "Queijo liderou com 16 pedidos!",
      visual: {
        kind: "bar-chart",
        title: "Pizzas Vendidas",
        bars: [
          { label: "Queijo", value: 16 },
          { label: "Tomate", value: 10 },
          { label: "Oliva", value: 6 }
        ]
      },
      interaction: "choice",
      options: ["Queijo", "Tomate", "Oliva"],
      expected: "Queijo"
    },
    {
      id: "u9-gr-2",
      prompt: "Quantas pizzas de Queijo a mais que Oliva?",
      hint: "Faça 16 − 6!",
      explanation: "16 − 6 = 10 pizzas de diferença!",
      visual: {
        kind: "bar-chart",
        title: "Diferença de Vendas",
        bars: [
          { label: "Queijo", value: 16 },
          { label: "Oliva", value: 6 }
        ]
      },
      interaction: "choice",
      options: ["8", "10", "12"],
      expected: "10"
    },
    {
      id: "u9-gr-3",
      prompt: "Se cada ícone vale 2 pizzas, 4 ícones valem:",
      hint: "Pictograma: multiplique 4 × 2.",
      explanation: "4 × 2 = 8 pizzas!",
      visual: {
        kind: "pictogram",
        title: "Pictograma da Fornada",
        itemLabel: "fatia",
        count: 4,
        valuePerIcon: 2,
        badgeText: "1 fatia = 2 pizzas"
      },
      interaction: "choice",
      options: ["6", "8", "10"],
      expected: "8"
    },
    {
      id: "u9-gr-4",
      prompt: "No fluxograma: massa → molho → forno. Qual vem antes do forno?",
      hint: "Leia a ordem da seta!",
      explanation: "Depois da massa, colocamos o molho antes do forno!",
      visual: {
        kind: "kitchen-flow",
        steps: ["Massa", "Molho", "Forno"],
        badgeText: "Ordem da Cozinha"
      },
      interaction: "choice",
      options: ["Massa", "Molho", "Caixa"],
      expected: "Molho"
    }
  ],

  "u9-probabilidade": [
    {
      id: "u9-pr-1",
      prompt: "Qual a chance de sair Queijo nesta roleta?",
      hint: "Conte quantas fatias são de Queijo de um total de 4.",
      explanation: "2 de 4 fatias são Queijo: 2/4 = 1/2!",
      visual: {
        kind: "spinner",
        segments: [
          { label: "Queijo", count: 2, tone: "gold" },
          { label: "Tomate", count: 1, tone: "action" },
          { label: "Oliva", count: 1, tone: "success" }
        ]
      },
      interaction: "choice",
      options: ["1/4", "2/4", "3/4"],
      expected: "2/4"
    },
    {
      id: "u9-pr-2",
      prompt: "Qual sabor tem menos chance de ser sorteado?",
      hint: "Veja a fatia em menor quantidade na roleta.",
      explanation: "Oliva tem apenas 1 de 6 partes!",
      visual: {
        kind: "spinner",
        segments: [
          { label: "Queijo", count: 3, tone: "gold" },
          { label: "Tomate", count: 2, tone: "action" },
          { label: "Oliva", count: 1, tone: "success" }
        ]
      },
      interaction: "choice",
      options: ["Queijo", "Tomate", "Oliva"],
      expected: "Oliva"
    },
    {
      id: "u9-pr-3",
      prompt: "Ao jogar uma moeda justa, a chance de Cara é:",
      hint: "São 2 lados possíveis e 1 deles é Cara.",
      explanation: "1/2 (50% de chance)!",
      visual: {
        kind: "spinner",
        segments: [
          { label: "Cara", count: 1, tone: "gold" },
          { label: "Coroa", count: 1, tone: "magic" }
        ]
      },
      interaction: "choice",
      options: ["1/2", "1/3", "2/2"],
      expected: "1/2"
    },
    {
      id: "u9-pr-4",
      prompt: "Se todos os 4 espaços são Queijo, a chance é:",
      hint: "Evento certo = 4 de 4 = 1 inteiro!",
      explanation: "4/4 = 1 (100% de certeza)!",
      visual: {
        kind: "spinner",
        segments: [{ label: "Queijo", count: 4, tone: "gold" }]
      },
      interaction: "choice",
      options: ["0", "1/2", "1"],
      expected: "1"
    }
  ],

  "u10-orcamento": [
    {
      id: "u10-orc-1",
      prompt: "Com 50 Q, comprando forno de 32 Q, quanto sobra?",
      hint: "Faça 50 − 32!",
      explanation: "50 − 32 = 18 Queijos no caixa!",
      visual: {
        kind: "order-ticket",
        title: "Caixa da Pizzaria",
        badgeText: "Orçamento",
        rows: [
          { label: "Caixa inicial", value: "50 Q", tone: "gold" },
          { label: "Forno novo", value: "− 32 Q", tone: "action" }
        ],
        highlightFormula: "Restante = ? Q"
      },
      interaction: "choice",
      options: ["18 Q", "22 Q", "28 Q"],
      expected: "18 Q"
    },
    {
      id: "u10-orc-2",
      prompt: "Qual pacote sai mais barato por pizza?",
      hint: "Divida o preço pela quantidade de pizzas.",
      explanation: "4 pizzas por 24 Q = 6 Q cada (mais barato que 8 Q)!",
      visual: {
        kind: "order-ticket",
        title: "Comparar Ofertas",
        badgeText: "Preço por Unidade",
        rows: [
          { label: "Oferta A", value: "1 pizza · 8 Q", tone: "action" },
          { label: "Oferta B", value: "4 pizzas · 24 Q", tone: "success" }
        ],
        highlightFormula: "Qual sai mais em conta?"
      },
      interaction: "choice",
      options: ["1 por 8 Q", "4 por 24 Q"],
      expected: "4 por 24 Q"
    },
    {
      id: "u10-orc-3",
      prompt: "Economizando 15 Q por semana, em 4 semanas terá:",
      hint: "Multiplique 15 × 4.",
      explanation: "15 × 4 = 60 Queijos economizados!",
      visual: { kind: "area-model", rows: 4, cols: 15, leftLabel: "4 sem", topLabel: "15 Q" },
      interaction: "choice",
      options: ["45 Q", "60 Q", "75 Q"],
      expected: "60 Q"
    },
    {
      id: "u10-orc-4",
      prompt: "Se o gasto subiu de 20 Q para 30 Q, o aumento foi:",
      hint: "30 − 20 = 10 Q, que é metade de 20 Q.",
      explanation: "Aumentou 10 Q (50%)!",
      visual: {
        kind: "bar-chart",
        title: "Comparação de Gastos (Q)",
        bars: [
          { label: "Antes", value: 20 },
          { label: "Depois", value: 30 }
        ]
      },
      interaction: "choice",
      options: ["10 Q", "20 Q", "50 Q"],
      expected: "10 Q"
    }
  ],

  "u10-descontos": [
    {
      id: "u10-des-1",
      prompt: "Pizza de 40 Q com 50% de desconto sai por:",
      hint: "50% é exatamente a metade (1/2)!",
      explanation: "Metade de 40 Q = 20 Queijos!",
      visual: { kind: "coupon-pizza", priceCoins: 40, discountPercent: 50, shadedFourthCount: 2 },
      interaction: "choice",
      options: ["10 Q", "20 Q", "30 Q"],
      expected: "20 Q"
    },
    {
      id: "u10-des-2",
      prompt: "Qual é 25% de desconto em 80 Q?",
      hint: "25% é 1/4 do valor (divida por 4)!",
      explanation: "80 ÷ 4 = 20 Q de desconto!",
      visual: { kind: "coupon-pizza", priceCoins: 80, discountPercent: 25, shadedFourthCount: 1 },
      interaction: "choice",
      options: ["15 Q", "20 Q", "40 Q"],
      expected: "20 Q"
    },
    {
      id: "u10-des-3",
      prompt: "Cupom de 10% sobre 60 Q economiza:",
      hint: "10% é dividir por 10!",
      explanation: "60 ÷ 10 = 6 Q economizados!",
      visual: { kind: "coupon-pizza", priceCoins: 60, discountPercent: 10, shadedFourthCount: 1, denominator: 10 },
      interaction: "choice",
      options: ["6 Q", "10 Q", "54 Q"],
      expected: "6 Q"
    },
    {
      id: "u10-des-4",
      prompt: "75% de uma pizza equivale a qual fração?",
      hint: "75% = 75/100 = 3 de 4 partes!",
      explanation: "75% = 3/4 da pizza!",
      visual: { kind: "coupon-pizza", priceCoins: 100, discountPercent: 75, shadedFourthCount: 3 },
      interaction: "choice",
      options: ["1/4", "2/4", "3/4"],
      expected: "3/4"
    }
  ]
};

export const generateLessonSession = (lessonId: string): LessonSessionSpec => {
  const lesson = getTrailLessonById(lessonId);
  const unit = CURRICULUM_UNITS.find((u) => u.id === lesson.unitId) ?? CURRICULUM_UNITS[0];
  const questions = LESSON_BANKS[lesson.id] ?? LESSON_BANKS["u1-romanos"];
  return {
    lessonId: lesson.id,
    title: lesson.title,
    unitTitle: `Unidade ${unit.number} · ${unit.shortTitle}`,
    questions
  };
};
