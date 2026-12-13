import { generateLessonSession } from "@/model/entities/lessonGenerator";
import {
  U2_AREA_ASSESSMENT_REPRESENTATIONS,
  U2_AREA_LEARNING_REPRESENTATION,
  summarizeU2AreaPractice,
  toggleU2AreaPracticeGroup
} from "@/model/entities/u2AreaPedagogy";

describe("pedagogia da fase Bandejas de Pizza", () => {
  it("mantém demonstração e prática em valores diferentes dos desafios avaliativos", () => {
    expect(U2_AREA_LEARNING_REPRESENTATION.summary).toBe("30 + 6 = 36 mini pizzas");
    expect(summarizeU2AreaPractice({ tensGroups: [0, 1, 2, 3], threesGroups: [0, 1, 2, 3] })).toMatchObject({
      tensSubtotal: 40,
      threesSubtotal: 12,
      total: 52,
      complete: true
    });

    const session = generateLessonSession("u2-area");
    expect(session.questions.map((question) => question.id)).toEqual([
      "u2-ar-1", "u2-ar-2", "u2-ar-3", "u2-ar-4"
    ]);
    expect(session.questions.map((question) => [question.expected, question.options])).toEqual([
      ["144", ["144", "124", "164"]],
      ["3.500", ["350", "3.500", "35.000"]],
      ["152", ["142", "152", "162"]],
      ["180", ["165", "180", "195"]]
    ]);
  });

  it("descreve agrupamentos de avaliação exatos sem expor subtotais", () => {
    expect(U2_AREA_ASSESSMENT_REPRESENTATIONS["u2-ar-1"].rows).toEqual([
      expect.objectContaining({ groupsLabel: "6 mesas", quantityLabel: "20 mini pizzas por mesa", groupKind: "table" }),
      expect.objectContaining({ groupsLabel: "6 mesas", quantityLabel: "4 mini pizzas por mesa", groupKind: "table" })
    ]);
    expect(U2_AREA_ASSESSMENT_REPRESENTATIONS["u2-ar-2"].rows).toEqual([
      expect.objectContaining({ groupsLabel: "3 grupos de 10 caixas", quantityLabel: "100 mini pizzas por caixa", groupKind: "box" }),
      expect.objectContaining({ groupsLabel: "5 caixas", quantityLabel: "100 mini pizzas por caixa", groupKind: "box" })
    ]);
    expect(U2_AREA_ASSESSMENT_REPRESENTATIONS["u2-ar-3"].rows.map((row) => row.quantityLabel)).toEqual([
      "30 mini pizzas por mesa", "8 mini pizzas por mesa"
    ]);
    expect(U2_AREA_ASSESSMENT_REPRESENTATIONS["u2-ar-4"].rows.map((row) => row.quantityLabel)).toEqual([
      "10 mini pizzas por mesa", "5 mini pizzas por mesa"
    ]);
    expect(Object.values(U2_AREA_ASSESSMENT_REPRESENTATIONS).flatMap((spec) => spec.rows).every((row) => row.subtotalLabel === undefined)).toBe(true);
  });

  it("alterna e remove grupos sem duplicar seleção", () => {
    const one = toggleU2AreaPracticeGroup([], 2);
    expect(one).toEqual([2]);
    expect(toggleU2AreaPracticeGroup(one, 2)).toEqual([]);
    expect(toggleU2AreaPracticeGroup([0, 2], 1)).toEqual([0, 1, 2]);
  });

  it("calcula subtotais progressivos e identifica prática incompleta", () => {
    expect(summarizeU2AreaPractice({ tensGroups: [0, 2], threesGroups: [1] })).toEqual({
      tensSubtotal: 20,
      threesSubtotal: 3,
      total: 23,
      complete: false
    });
  });
});
