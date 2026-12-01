import { render } from "@testing-library/react-native";
import { PizzeriaFacade, CustomerPortrait } from "@/view/components/pizzeriaArt";

describe("pizzeriaArt", () => {
  it("renderiza fachada e retrato", async () => {
    const { toJSON } = await render(<PizzeriaFacade tier="small" />);
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza retrato de cliente", async () => {
    const { toJSON } = await render(<CustomerPortrait customerName="Léo" happy />);
    expect(toJSON()).toBeTruthy();
  });
});
