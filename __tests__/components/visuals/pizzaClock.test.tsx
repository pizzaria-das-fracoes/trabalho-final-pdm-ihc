import { render } from "@testing-library/react-native";
import { PizzaClockVisual } from "@/view/components/visuals/PizzaClockVisual";

describe("PizzaClockVisual", () => {
  it("renderiza relogio de pizza", async () => {
    const { toJSON } = await render(<PizzaClockVisual romanLabel="XII" hour={10} minute={30} badgeText="10:30" />);
    expect(toJSON()).toBeTruthy();
  });
});
