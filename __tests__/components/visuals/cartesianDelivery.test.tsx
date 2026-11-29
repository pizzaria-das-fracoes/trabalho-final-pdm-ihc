import { render } from "@testing-library/react-native";
import { CartesianDeliveryVisual } from "@/view/components/visuals/CartesianDeliveryVisual";

describe("CartesianDeliveryVisual", () => {
  it("renderiza plano cartesiano", async () => {
    const { toJSON } = await render(
      <CartesianDeliveryVisual maxCoord={5} points={[{ x: 1, y: 2, label: "A" }]} selectedAnswer={null} />
    );
    expect(toJSON()).toBeTruthy();
  });
});
