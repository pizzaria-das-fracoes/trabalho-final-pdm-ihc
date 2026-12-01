import { fireEvent, render } from "@testing-library/react-native";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";

describe("PizzaCutControl limite", () => {
  it("nao ultrapassa maximo", async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(
      <PizzaCutControl denominator={6} min={2} max={6} onChange={onChange} />
    );
    fireEvent.press(getByRole("button", { name: "Aumentar cortes" }));
    expect(onChange).toHaveBeenCalledWith(6);
  });
});
