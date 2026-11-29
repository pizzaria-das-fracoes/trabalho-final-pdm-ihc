import { render } from "@testing-library/react-native";
import { BalanceScaleVisual } from "@/view/components/visuals/BalanceScaleVisual";

describe("BalanceScaleVisual", () => {
  it("renderiza balanca e compartilhamento", async () => {
    const { toJSON } = await render(
      <BalanceScaleVisual leftItems={["1/2", "1/4"]} rightValue="3/4" unknownLabel="?" mode="balance" />
    );
    expect(toJSON()).toBeTruthy();
  });
});
