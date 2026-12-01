import { render } from "@testing-library/react-native";
import { ChartsAndChanceVisual } from "@/view/components/visuals/ChartsAndChanceVisual";

describe("ChartsAndChanceVisual", () => {
  it("renderiza grafico de barras", async () => {
    const { toJSON } = await render(
      <ChartsAndChanceVisual kind="bar-chart" title="Vendas" bars={[{ label: "A", value: 3 }]} />
    );
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza roleta", async () => {
    const { toJSON } = await render(
      <ChartsAndChanceVisual kind="spinner" segments={[{ label: "A", count: 2, tone: "action" }]} />
    );
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza pictograma", async () => {
    const { toJSON } = await render(
      <ChartsAndChanceVisual kind="pictogram" title="Qtd" itemLabel="pizza" count={4} valuePerIcon={1} badgeText="4" />
    );
    expect(toJSON()).toBeTruthy();
  });
});
