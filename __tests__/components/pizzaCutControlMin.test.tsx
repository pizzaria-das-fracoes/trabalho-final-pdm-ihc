import { fireEvent, render } from "@testing-library/react-native";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";

describe("PizzaCutControl minimo", () => {
  it("desabilita a diminuicao no limite minimo", async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(
      <PizzaCutControl denominator={2} min={2} max={6} onChange={onChange} />
    );
    const decreaseButton = getByRole("button", { name: "Diminuir cortes" });
    expect(decreaseButton.props.accessibilityState.disabled).toBe(true);
    fireEvent.press(decreaseButton);
    expect(onChange).not.toHaveBeenCalled();
  });
});
