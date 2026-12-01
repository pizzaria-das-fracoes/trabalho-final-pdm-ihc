import { render } from "@testing-library/react-native";
import { DecimalGridVisual } from "@/view/components/visuals/DecimalGridVisual";

describe("DecimalGridVisual", () => {
  it("renderiza grade decimal", async () => {
    const { toJSON } = await render(
      <DecimalGridVisual totalCells={100} filledCells={40} topping="olive" />
    );
    expect(toJSON()).toBeTruthy();
  });
});
