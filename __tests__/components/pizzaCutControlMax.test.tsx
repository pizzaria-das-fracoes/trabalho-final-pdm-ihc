import { fireEvent, render } from "@testing-library/react-native";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";

describe("PizzaCutControl limite", () => {
  it("desabilita o aumento no limite maximo", async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(
      <PizzaCutControl denominator={6} min={2} max={6} onChange={onChange} />
    );
    const increaseButton = getByRole("button", { name: "Aumentar cortes" });
    expect(increaseButton.props.accessibilityState.disabled).toBe(true);
    fireEvent.press(increaseButton);
    expect(onChange).not.toHaveBeenCalled();
  });
});
