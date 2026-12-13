export type U2AreaPedagogyStage = "learning" | "practice" | "assessment";

export type U2AreaPracticeSelection = {
  tensGroups: number[];
  threesGroups: number[];
};

export type U2AreaPracticeSummary = {
  tensSubtotal: number;
  threesSubtotal: number;
  total: number;
  complete: boolean;
};

export type U2AreaRepresentation = {
  rows: Array<{
    groupsLabel: string;
    quantityLabel: string;
    subtotalLabel?: string;
    groupKind: "table" | "box";
  }>;
  summary?: string;
};

export const U2_AREA_LEARNING_REPRESENTATION: U2AreaRepresentation = {
  rows: [
    { groupsLabel: "3 mesas", quantityLabel: "10 mini pizzas por mesa", subtotalLabel: "30 mini pizzas", groupKind: "table" },
    { groupsLabel: "3 mesas", quantityLabel: "2 mini pizzas por mesa", subtotalLabel: "6 mini pizzas", groupKind: "table" }
  ],
  summary: "30 + 6 = 36 mini pizzas"
};

export const U2_AREA_ASSESSMENT_REPRESENTATIONS: Record<string, U2AreaRepresentation> = {
  "u2-ar-1": {
    rows: [
      { groupsLabel: "6 mesas", quantityLabel: "20 mini pizzas por mesa", groupKind: "table" },
      { groupsLabel: "6 mesas", quantityLabel: "4 mini pizzas por mesa", groupKind: "table" }
    ]
  },
  "u2-ar-2": {
    rows: [
      { groupsLabel: "3 grupos de 10 caixas", quantityLabel: "100 mini pizzas por caixa", groupKind: "box" },
      { groupsLabel: "5 caixas", quantityLabel: "100 mini pizzas por caixa", groupKind: "box" }
    ]
  },
  "u2-ar-3": {
    rows: [
      { groupsLabel: "4 mesas", quantityLabel: "30 mini pizzas por mesa", groupKind: "table" },
      { groupsLabel: "4 mesas", quantityLabel: "8 mini pizzas por mesa", groupKind: "table" }
    ]
  },
  "u2-ar-4": {
    rows: [
      { groupsLabel: "12 mesas", quantityLabel: "10 mini pizzas por mesa", groupKind: "table" },
      { groupsLabel: "12 mesas", quantityLabel: "5 mini pizzas por mesa", groupKind: "table" }
    ]
  }
};

export const U2_AREA_PRACTICE_GROUPS = 4;

export const summarizeU2AreaPractice = (
  selection: U2AreaPracticeSelection
): U2AreaPracticeSummary => {
  const tensSubtotal = selection.tensGroups.length * 10;
  const threesSubtotal = selection.threesGroups.length * 3;

  return {
    tensSubtotal,
    threesSubtotal,
    total: tensSubtotal + threesSubtotal,
    complete:
      selection.tensGroups.length === U2_AREA_PRACTICE_GROUPS &&
      selection.threesGroups.length === U2_AREA_PRACTICE_GROUPS
  };
};

export const toggleU2AreaPracticeGroup = (
  selectedGroups: number[],
  groupIndex: number
): number[] =>
  selectedGroups.includes(groupIndex)
    ? selectedGroups.filter((selected) => selected !== groupIndex)
    : [...selectedGroups, groupIndex].sort((left, right) => left - right);
