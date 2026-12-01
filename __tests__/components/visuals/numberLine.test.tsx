import { render } from "@testing-library/react-native";
import { NumberLineVisual } from "@/view/components/visuals/NumberLineVisual";

describe("NumberLineVisual", () => {
  it("renderiza reta numerica", async () => {
    const { toJSON } = await render(
      <NumberLineVisual min={0} max={10} step={1} targetValue={5} selectedAnswer={null} />
    );
    expect(toJSON()).toBeTruthy();
  });
});
