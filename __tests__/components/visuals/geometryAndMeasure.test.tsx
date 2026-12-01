import { render } from "@testing-library/react-native";
import { GeometryAndMeasureVisual } from "@/view/components/visuals/GeometryAndMeasureVisual";

describe("GeometryAndMeasureVisual", () => {
  it("renderiza linhas geometricas", async () => {
    const { toJSON } = await render(<GeometryAndMeasureVisual kind="geometry-lines" diagram="parallel" />);
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza solido 3d", async () => {
    const { toJSON } = await render(<GeometryAndMeasureVisual kind="solid-3d" shape="cube" />);
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza escala de formas", async () => {
    const { toJSON } = await render(
      <GeometryAndMeasureVisual kind="shapes-scale" baseW={10} baseH={5} scaleFactor={2} shapeName="quadrado" />
    );
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza transferidor", async () => {
    const { toJSON } = await render(<GeometryAndMeasureVisual kind="protractor" angleDeg={45} />);
    expect(toJSON()).toBeTruthy();
  });
});
