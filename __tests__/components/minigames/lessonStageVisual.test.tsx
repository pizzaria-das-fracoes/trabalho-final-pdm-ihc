import { render } from "@testing-library/react-native";
import { LessonStageVisual } from "@/view/components/lessonStageVisual";

describe("LessonStageVisual", () => {
  it("renderiza valor posicional", async () => {
    const { toJSON } = await render(
      <LessonStageVisual
        visual={{ kind: "place-value", boxes: [{ label: "Centena", value: "1" }] }}
        topping="olive"
        selectedAnswer={null}
      />
    );
    expect(toJSON()).toBeTruthy();
  });
});
