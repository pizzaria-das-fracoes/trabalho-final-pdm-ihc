import { render } from "@testing-library/react-native";
import { AreaTrayVisual } from "@/view/components/visuals/AreaTrayVisual";
import { BalanceScaleVisual } from "@/view/components/visuals/BalanceScaleVisual";
import { CartesianDeliveryVisual } from "@/view/components/visuals/CartesianDeliveryVisual";
import { DecimalGridVisual } from "@/view/components/visuals/DecimalGridVisual";
import { GeometryAndMeasureVisual } from "@/view/components/visuals/GeometryAndMeasureVisual";
import { NumberLineVisual } from "@/view/components/visuals/NumberLineVisual";
import { PizzaClockVisual } from "@/view/components/visuals/PizzaClockVisual";

describe("Variantes de componentes visuais", () => {
  it("AreaTray sem splitTop", async () => {
    const { toJSON } = await render(<AreaTrayVisual rows={3} cols={4} leftLabel="3" topLabel="4" />);
    expect(toJSON()).toBeTruthy();
  });

  it("BalanceScale modo balance", async () => {
    const { toJSON } = await render(
      <BalanceScaleVisual leftItems={["1/4", "1/4"]} rightValue="1/2" unknownLabel="?" />
    );
    expect(toJSON()).toBeTruthy();
  });

  it("DecimalGrid variantes", async () => {
    const variants = [
      { totalCells: 10 as const, filledCells: 3, topping: "olive" as const },
      { totalCells: 25 as const, filledCells: 13, topping: "olive" as const, wholeUnits: 1 },
      { totalCells: 100 as const, filledCells: 40, topping: "olive" as const, repeatCount: 2, factorRows: 4, factorCols: 5 },
      { totalCells: 100 as const, filledCells: 40, topping: "olive" as const, interactiveGrid: true, targetFilled: 50 }
    ];
    for (const props of variants) {
      const { toJSON } = await render(<DecimalGridVisual {...props} />);
      expect(toJSON()).toBeTruthy();
    }
  });

  it("NumberLine variantes", async () => {
    const variants = [
      { min: 0, max: 10, step: 1, targetValue: 5, selectedAnswer: null },
      { min: 0, max: 10, step: 1, targetValue: 5, selectedAnswer: "5", interactiveLine: true },
      { min: 0, max: 10, step: 1, targetValue: 5, selectedAnswer: null, hideTargetLabel: true, markerLabel: "?" }
    ];
    for (const props of variants) {
      const { toJSON } = await render(<NumberLineVisual {...props} />);
      expect(toJSON()).toBeTruthy();
    }
  });

  it("PizzaClock variantes", async () => {
    const a = await render(<PizzaClockVisual badgeText="12:00" />);
    expect(a.toJSON()).toBeTruthy();
    const b = await render(<PizzaClockVisual hour={3} minute={15} badgeText="3:15" />);
    expect(b.toJSON()).toBeTruthy();
  });

  it("CartesianDelivery interativo", async () => {
    const { toJSON } = await render(
      <CartesianDeliveryVisual
        maxCoord={4}
        points={[{ x: 1, y: 1, label: "A" }]}
        interactivePoint
        selectedAnswer="A"
        onSelectAnswer={jest.fn()}
      />
    );
    expect(toJSON()).toBeTruthy();
  });

  it("Geometry variantes", async () => {
    const variants = [
      { kind: "geometry-lines" as const, diagram: "ray" as const },
      { kind: "geometry-lines" as const, diagram: "segment" as const },
      { kind: "floorplan" as const, rooms: [{ name: "Cozinha", widthM: 4, heightM: 3 }] }
    ];
    for (const props of variants) {
      const { toJSON } = await render(<GeometryAndMeasureVisual {...props} />);
      expect(toJSON()).toBeTruthy();
    }
  });
});