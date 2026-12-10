import { render } from "@testing-library/react-native";
import { AdventureLessonFooter } from "@/view/components/adventure/AdventureLessonFooter";

describe("AdventureLessonFooter (feedback incorreto)", () => {
  it("renderiza estado de erro e opcao de tentar novamente", async () => {
    const { getByText, getByRole } = await render(
      <AdventureLessonFooter
        feedback={{ correct: false, message: "Tente" }}
        hat="chef"
        busy={false}
        isLastRound={false}
        reducedMotion
        onNextRound={jest.fn()}
      />
    );
    expect(getByText("Vamos tentar de novo")).toBeTruthy();
    expect(getByRole("button", { name: "Próximo desafio" })).toBeDisabled();
  });
});
