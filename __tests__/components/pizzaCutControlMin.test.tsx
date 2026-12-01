import { fireEvent, render } from "@testing-library/react-native";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";

describe("PizzaCutControl minimo", () => {
  it("nao ultrapassa minimo", async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(
      <PizzaCutControl denominator={2} min={2} max={6} onChange={onChange} />
    );
    fireEvent.press(getByRole("button", { name: "Diminuir cortes" }));
    expect(onChange).toHaveBeenCalledWith(2);
  });
});
