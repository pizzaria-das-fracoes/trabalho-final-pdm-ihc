import { render } from "@testing-library/react-native";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";

describe("PizzaCutControl padrao", () => {
  it("renderiza sem compact e sem clique", async () => {
    const view = await render(
      <PizzaCutControl denominator={4} min={2} max={6} onChange={jest.fn()} />
    );
    expect(view.toJSON()).toBeTruthy();
  });
});
