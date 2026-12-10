import { type AdventureNodeKind, getAdventureNodeKind } from "@/model/entities/adventureConfig";

export type CurriculumUnitId =
  | "u1"
  | "u2"
  | "u3"
  | "u4"
  | "u5"
  | "u6"
  | "u7"
  | "u8"
  | "u9"
  | "u10"
  | "final";

export type CurriculumAccent = "action" | "success" | "gold" | "magic";

export type TrailIconKind =
  | "pizza"
  | "monster"
  | "memory"
  | "equivalent"
  | "compare"
  | "quantity"
  | "number-line"
  | "decimal"
  | "operations"
  | "arcade"
  | "clock-roman"
  | "decimal-grid"
  | "decimal-line"
  | "place-value"
  | "rounding"
  | "compare-decimal"
  | "natural-ops"
  | "area-model"
  | "zero-div"
  | "word-steps"
  | "powers"
  | "primes"
  | "factors"
  | "divisibility"
  | "parentheses"
  | "decimal-ops"
  | "decimal-mul"
  | "decimal-div"
  | "pemdas"
  | "algebra-box"
  | "algebra-expr"
  | "unequal-share"
  | "geometry-lines"
  | "cartesian"
  | "solid-3d"
  | "shapes-scale"
  | "unit-convert"
  | "protractor"
  | "floorplan"
  | "charts"
  | "probability"
  | "finance-budget"
  | "finance-discount";

export type CurriculumUnit = {
  id: CurriculumUnitId;
  number: number;
  title: string;
  shortTitle: string;
  accent: CurriculumAccent;
};

export type TrailLesson = {
  id: string;
  unitId: CurriculumUnitId;
  order: number;
  title: string;
  iconKind: TrailIconKind;
  route: string;
  progressKey: string;
  requiredLessonId: string | null;
  nodeKind: AdventureNodeKind;
};

export const CURRICULUM_UNITS: CurriculumUnit[] = [
  {
    id: "u1",
    number: 1,
    title: "Números e Decimais na Pizza",
    shortTitle: "Números e Decimais",
    accent: "action"
  },
  {
    id: "u2",
    number: 2,
    title: "Contas da Pizzaria",
    shortTitle: "Contas da Loja",
    accent: "success"
  },
  {
    id: "u3",
    number: 3,
    title: "Dividir Pizzas em Grupos",
    shortTitle: "Dividir em Grupos",
    accent: "magic"
  },
  {
    id: "u4",
    number: 4,
    title: "Frações na Pizzaria",
    shortTitle: "Frações",
    accent: "gold"
  },
  {
    id: "u5",
    number: 5,
    title: "Contas com Fatias e Decimais",
    shortTitle: "Fatias e Decimais",
    accent: "action"
  },
  {
    id: "u6",
    number: 6,
    title: "Receitas Misteriosas",
    shortTitle: "Receitas Misteriosas",
    accent: "success"
  },
  {
    id: "u7",
    number: 7,
    title: "Formas e Caixas de Pizza",
    shortTitle: "Formas e Caixas",
    accent: "magic"
  },
  {
    id: "u8",
    number: 8,
    title: "Medidas e Cortes da Pizza",
    shortTitle: "Medidas e Cortes",
    accent: "gold"
  },
  {
    id: "u9",
    number: 9,
    title: "Gráficos e Sabores",
    shortTitle: "Gráficos e Chances",
    accent: "action"
  },
  {
    id: "u10",
    number: 10,
    title: "Preços e Descontos",
    shortTitle: "Preços e Descontos",
    accent: "success"
  },
  {
    id: "final",
    number: 11,
    title: "Grande Fornada Final",
    shortTitle: "Chef Supremo",
    accent: "gold"
  }
];

type RawTrailNode = Omit<TrailLesson, "order" | "requiredLessonId" | "nodeKind">;

const RAW_NODES: RawTrailNode[] = [
  // Unidade 1
  {
    id: "u1-romanos",
    unitId: "u1",
    title: "Pedidos Romanos",
    iconKind: "clock-roman",
    route: "/lesson/u1-romanos",
    progressKey: "u1-romanos"
  },
  {
    id: "u1-decimais",
    unitId: "u1",
    title: "Fatias Decimais",
    iconKind: "decimal-grid",
    route: "/lesson/u1-decimais",
    progressKey: "u1-decimais"
  },
  {
    id: "u1-reta",
    unitId: "u1",
    title: "Reta das Fatias",
    iconKind: "decimal-line",
    route: "/lesson/u1-reta",
    progressKey: "u1-reta"
  },
  {
    id: "u1-posicional",
    unitId: "u1",
    title: "Caixas de Dez Pizzas",
    iconKind: "place-value",
    route: "/lesson/u1-posicional",
    progressKey: "u1-posicional"
  },
  {
    id: "u1-arredondar",
    unitId: "u1",
    title: "Arredondar Pedidos",
    iconKind: "rounding",
    route: "/lesson/u1-arredondar",
    progressKey: "u1-arredondar"
  },
  {
    id: "u1-comparar",
    unitId: "u1",
    title: "Comparar Pizzas",
    iconKind: "compare-decimal",
    route: "/lesson/u1-comparar",
    progressKey: "u1-comparar"
  },

  // Unidade 2
  {
    id: "u2-soma-sub",
    unitId: "u2",
    title: "Somar e Tirar Pizzas",
    iconKind: "natural-ops",
    route: "/lesson/u2-soma-sub",
    progressKey: "u2-soma-sub"
  },
  {
    id: "u2-area",
    unitId: "u2",
    title: "Bandejas de Pizza",
    iconKind: "area-model",
    route: "/lesson/u2-area",
    progressKey: "u2-area"
  },
  {
    id: "u2-div-zeros",
    unitId: "u2",
    title: "Dividir Caixas Grandes",
    iconKind: "zero-div",
    route: "/lesson/u2-div-zeros",
    progressKey: "u2-div-zeros"
  },
  {
    id: "u2-problemas",
    unitId: "u2",
    title: "Pedidos em Etapas",
    iconKind: "word-steps",
    route: "/lesson/u2-problemas",
    progressKey: "u2-problemas"
  },
  {
    id: "u2-potencias",
    unitId: "u2",
    title: "Potências na Bandeja",
    iconKind: "powers",
    route: "/lesson/u2-potencias",
    progressKey: "u2-potencias"
  },

  // Unidade 3
  {
    id: "u3-primos",
    unitId: "u3",
    title: "Primos e Compostos",
    iconKind: "primes",
    route: "/lesson/u3-primos",
    progressKey: "u3-primos"
  },
  {
    id: "u3-fatores",
    unitId: "u3",
    title: "Grupos de Fatias",
    iconKind: "factors",
    route: "/lesson/u3-fatores",
    progressKey: "u3-fatores"
  },
  {
    id: "u3-divisibilidade",
    unitId: "u3",
    title: "Dividir Sem Sobras",
    iconKind: "divisibility",
    route: "/lesson/u3-divisibilidade",
    progressKey: "u3-divisibilidade"
  },
  {
    id: "u3-parenteses",
    unitId: "u3",
    title: "Parênteses no Pedido",
    iconKind: "parentheses",
    route: "/lesson/u3-parenteses",
    progressKey: "u3-parenteses"
  },

  // Unidade 4 (Jogos clássicos de frações)
  {
    id: "pizza",
    unitId: "u4",
    title: "Monte a Pizza",
    iconKind: "pizza",
    route: "/pizza",
    progressKey: "pizza"
  },
  {
    id: "equivalent",
    unitId: "u4",
    title: "Fornada Equivalente",
    iconKind: "equivalent",
    route: "/equivalent",
    progressKey: "equivalent"
  },
  {
    id: "memory",
    unitId: "u4",
    title: "Memória das Fatias",
    iconKind: "memory",
    route: "/memory",
    progressKey: "memory"
  },
  {
    id: "compare",
    unitId: "u4",
    title: "Duelo de Pizzas",
    iconKind: "compare",
    route: "/compare",
    progressKey: "compare"
  },
  {
    id: "number-line",
    unitId: "u4",
    title: "Entrega na Reta",
    iconKind: "number-line",
    route: "/number-line",
    progressKey: "number-line"
  },
  {
    id: "quantity",
    unitId: "u4",
    title: "Ingredientes da Pizza",
    iconKind: "quantity",
    route: "/quantity",
    progressKey: "quantity"
  },
  {
    id: "operations",
    unitId: "u4",
    title: "Somar e Tirar Fatias",
    iconKind: "operations",
    route: "/operations",
    progressKey: "operations"
  },
  {
    id: "monster",
    unitId: "u4",
    title: "Monstrinho Comilão",
    iconKind: "monster",
    route: "/monster",
    progressKey: "monster"
  },

  // Unidade 5
  {
    id: "decimal",
    unitId: "u5",
    title: "Medidor da Pizza",
    iconKind: "decimal",
    route: "/decimal",
    progressKey: "decimal"
  },
  {
    id: "u5-soma-sub",
    unitId: "u5",
    title: "Somar Decimais",
    iconKind: "decimal-ops",
    route: "/lesson/u5-soma-sub",
    progressKey: "u5-soma-sub"
  },
  {
    id: "u5-mult-malha",
    unitId: "u5",
    title: "Multiplicar Fatias",
    iconKind: "decimal-mul",
    route: "/lesson/u5-mult-malha",
    progressKey: "u5-mult-malha"
  },
  {
    id: "u5-div-decimal",
    unitId: "u5",
    title: "Repartir em Décimos",
    iconKind: "decimal-div",
    route: "/lesson/u5-div-decimal",
    progressKey: "u5-div-decimal"
  },
  {
    id: "u5-pemdas",
    unitId: "u5",
    title: "Ordem dos Pedidos",
    iconKind: "pemdas",
    route: "/lesson/u5-pemdas",
    progressKey: "u5-pemdas"
  },

  // Unidade 6
  {
    id: "u6-variavel",
    unitId: "u6",
    title: "Fatia Misteriosa",
    iconKind: "algebra-box",
    route: "/lesson/u6-variavel",
    progressKey: "u6-variavel"
  },
  {
    id: "u6-expressoes",
    unitId: "u6",
    title: "Receita Secreta",
    iconKind: "algebra-expr",
    route: "/lesson/u6-expressoes",
    progressKey: "u6-expressoes"
  },
  {
    id: "u6-partilha",
    unitId: "u6",
    title: "Divisão Desigual",
    iconKind: "unequal-share",
    route: "/lesson/u6-partilha",
    progressKey: "u6-partilha"
  },

  // Unidade 7
  {
    id: "u7-retas",
    unitId: "u7",
    title: "Cortes na Pizza",
    iconKind: "geometry-lines",
    route: "/lesson/u7-retas",
    progressKey: "u7-retas"
  },
  {
    id: "u7-cartesiano",
    unitId: "u7",
    title: "Mapa das Entregas",
    iconKind: "cartesian",
    route: "/lesson/u7-cartesiano",
    progressKey: "u7-cartesiano"
  },
  {
    id: "u7-solidos",
    unitId: "u7",
    title: "Caixas de Pizza",
    iconKind: "solid-3d",
    route: "/lesson/u7-solidos",
    progressKey: "u7-solidos"
  },
  {
    id: "u7-poligonos",
    unitId: "u7",
    title: "Formas e Tamanhos",
    iconKind: "shapes-scale",
    route: "/lesson/u7-poligonos",
    progressKey: "u7-poligonos"
  },

  // Unidade 8
  {
    id: "u8-medidas",
    unitId: "u8",
    title: "Peso e Tempo do Forno",
    iconKind: "unit-convert",
    route: "/lesson/u8-medidas",
    progressKey: "u8-medidas"
  },
  {
    id: "u8-transferidor",
    unitId: "u8",
    title: "Ângulos da Fatia",
    iconKind: "protractor",
    route: "/lesson/u8-transferidor",
    progressKey: "u8-transferidor"
  },
  {
    id: "u8-planta",
    unitId: "u8",
    title: "Planta da Pizzaria",
    iconKind: "floorplan",
    route: "/lesson/u8-planta",
    progressKey: "u8-planta"
  },

  // Unidade 9
  {
    id: "u9-graficos",
    unitId: "u9",
    title: "Gráfico de Sabores",
    iconKind: "charts",
    route: "/lesson/u9-graficos",
    progressKey: "u9-graficos"
  },
  {
    id: "u9-probabilidade",
    unitId: "u9",
    title: "Roleta de Pizzas",
    iconKind: "probability",
    route: "/lesson/u9-probabilidade",
    progressKey: "u9-probabilidade"
  },

  // Unidade 10
  {
    id: "u10-orcamento",
    unitId: "u10",
    title: "Caixa da Pizzaria",
    iconKind: "finance-budget",
    route: "/lesson/u10-orcamento",
    progressKey: "u10-orcamento"
  },
  {
    id: "u10-descontos",
    unitId: "u10",
    title: "Cupons de Desconto",
    iconKind: "finance-discount",
    route: "/lesson/u10-descontos",
    progressKey: "u10-descontos"
  },

  // Grande Fornada Final
  {
    id: "kitchen",
    unitId: "final",
    title: "Pizzaria Maluca",
    iconKind: "pizza",
    route: "/kitchen",
    progressKey: "kitchen"
  },
  {
    id: "sequence",
    unitId: "final",
    title: "Chef de Memória",
    iconKind: "memory",
    route: "/sequence",
    progressKey: "sequence"
  },
  {
    id: "boss",
    unitId: "final",
    title: "Chefão da Fornalha",
    iconKind: "monster",
    route: "/boss",
    progressKey: "boss"
  },
  {
    id: "chef-supremo",
    unitId: "final",
    title: "Chef Supremo",
    iconKind: "monster",
    route: "/lesson/chef-supremo",
    progressKey: "chef-supremo"
  }
];

export const TRAIL_LESSONS: TrailLesson[] = RAW_NODES.map((node, index) => ({
  ...node,
  order: index + 1,
  requiredLessonId: index === 0 ? null : RAW_NODES[index - 1].id,
  nodeKind: getAdventureNodeKind(node.id, node.route)
}));

export const getTrailLessonById = (lessonId: string): TrailLesson =>
  TRAIL_LESSONS.find((lesson) => lesson.id === lessonId) ?? TRAIL_LESSONS[0];
