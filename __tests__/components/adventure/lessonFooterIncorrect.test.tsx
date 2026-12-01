import { render } from "@testing-library/react-native";
import { AdventureLessonFooter } from "@/view/components/adventure/AdventureLessonFooter";

describe("AdventureLessonFooter (feedback incorreto)", () => {
  it("renderiza estado de erro e opcao de tentar novamente", async () => {
    const { getByText } = await render(
      <AdventureLessonFooter
        feedback={{ correct: false, message: "Tente" }}
        hat="chef"
        canSubmit
        isLastRound={false}
        reducedMotion
        onSubmit={jest.fn()}
        onNextRound={jest.fn()}
      />
    );
    expect(getByText("Vamos tentar de novo")).toBeTruthy();
  });
});