import { render } from "@testing-library/react-native";
import { FractionValue } from "@/view/components/adventure/FractionValue";

describe("FractionValue", () => {
  it("renderiza numerador, traco e denominador centralizados", async () => {
    const { getByText, getByLabelText } = await render(
      <FractionValue numerator={3} denominator={43} label="3 de 43 fases concluídas" />
    );
    expect(getByText("3")).toBeTruthy();
    expect(getByText("43")).toBeTruthy();
    expect(getByLabelText("3 de 43 fases concluídas")).toBeTruthy();
  });
});