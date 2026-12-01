import { fireEvent, render } from "@testing-library/react-native";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";

describe("PizzaCutControl", () => {
  it("incrementa, decrementa e respeita limites", async () => {
    const onChange = jest.fn();
    const { getByRole, getByLabelText, rerender } = await render(
      <PizzaCutControl denominator={4} min={2} max={6} onChange={onChange} />
    );
    fireEvent.press(getByRole("button", { name: "Aumentar cortes" }));
    expect(onChange).toHaveBeenCalledWith(5);
    fireEvent.press(getByRole("button", { name: "Diminuir cortes" }));
    expect(onChange).toHaveBeenCalledWith(3);
    expect(getByLabelText("Quantidade de cortes: 4")).toBeTruthy();

    await rerender(<PizzaCutControl denominator={6} min={2} max={6} onChange={onChange} compact />);
    fireEvent.press(getByRole("button", { name: "Aumentar cortes" }));
    expect(onChange).toHaveBeenCalledWith(6);
  });

});
