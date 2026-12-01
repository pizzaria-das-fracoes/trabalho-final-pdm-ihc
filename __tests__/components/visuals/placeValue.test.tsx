import { render } from "@testing-library/react-native";
import { PlaceValueBoxesVisual } from "@/view/components/visuals/PlaceValueBoxesVisual";

describe("PlaceValueBoxesVisual", () => {
  it("renderiza caixas de valor posicional", async () => {
    const { toJSON } = await render(
      <PlaceValueBoxesVisual boxes={[{ label: "Centena", value: "1", count: 1 }, { label: "Dezena", value: "2" }]} multiplierLabel="x10" />
    );
    expect(toJSON()).toBeTruthy();
  });
});
