import { render } from "@testing-library/react-native";
import type { LessonVisualSpec } from "@/model/entities/lesson";
import { LessonStageVisual } from "@/view/components/lessonStageVisual";

const specs: LessonVisualSpec[] = [
  { kind: "clock-roman", romanLabel: "XII", hour: 10, minute: 30, badgeText: "10:30" },
  { kind: "decimal-grid", totalCells: 100, filledCells: 40 },
  { kind: "decimal-grid", totalCells: 10, filledCells: 3, interactiveGrid: true, targetFilled: 5 },
  { kind: "decimal-line", min: 0, max: 10, step: 1, targetValue: 5, interactiveLine: true },
  { kind: "place-value", boxes: [{ label: "Centena", value: "1" }], multiplierLabel: "x10" },
  { kind: "area-model", rows: 2, cols: 3, leftLabel: "2", topLabel: "3", splitTop: ["1", "2"] },
  { kind: "divisibility-pizza", totalSlices: 8, highlightGroup: 2, badgeText: "8" },
  { kind: "balance-scale", leftItems: ["1/2"], rightValue: "1/2", unknownLabel: "?", mode: "share" },
  { kind: "geometry-lines", diagram: "perpendicular" },
  { kind: "cartesian-q1", maxCoord: 5, points: [{ x: 1, y: 2, label: "A" }], interactivePoint: true, targetPoint: { x: 1, y: 2 } },
  { kind: "solid-3d", shape: "prism" },
  { kind: "shapes-scale", baseW: 10, baseH: 5, scaleFactor: 2, shapeName: "quadrado" },
  { kind: "protractor", angleDeg: 45 },
  { kind: "floorplan", rooms: [{ name: "Sala", widthM: 3, heightM: 4 }] },
  { kind: "bar-chart", title: "Vendas", bars: [{ label: "A", value: 3 }] },
  { kind: "spinner", segments: [{ label: "A", count: 2, tone: "action" }] },
  { kind: "coupon-pizza", priceCoins: 10, discountPercent: 25, shadedFourthCount: 1, denominator: 4 },
  { kind: "order-ticket", title: "Pedido", badgeText: "#1", rows: [{ label: "Pizza", value: "1", tone: "action" }], highlightFormula: "1+1" },
  { kind: "measure-tool", tool: "ruler", primaryValue: "5 cm", secondaryValue: "2 cm", badgeText: "5" },
  { kind: "pictogram", title: "Qtd", itemLabel: "pizza", count: 4, valuePerIcon: 1, badgeText: "4" },
  { kind: "kitchen-flow", steps: ["Corte", "Monte"], badgeText: "2" }
];

describe("LessonStageVisual", () => {
  it("renderiza todos os tipos de representacao", async () => {
    for (const visual of specs) {
      const { toJSON } = await render(
        <LessonStageVisual visual={visual} topping="olive" selectedAnswer={null} onSelectAnswer={jest.fn()} />
      );
      expect(toJSON()).toBeTruthy();
    }
  });

  it("renderiza estado selecionado", async () => {
    const { toJSON } = await render(
      <LessonStageVisual
        visual={{ kind: "decimal-line", min: 0, max: 10, step: 1, targetValue: 5, interactiveLine: true }}
        topping="olive"
        selectedAnswer="5"
        onSelectAnswer={jest.fn()}
      />
    );
    expect(toJSON()).toBeTruthy();
  });
});