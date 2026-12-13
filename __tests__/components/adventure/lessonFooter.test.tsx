import { fireEvent, render } from "@testing-library/react-native";
import { AdventureLessonFooter } from "@/view/components/adventure/AdventureLessonFooter";

describe("AdventureLessonFooter", () => {
  it("renderiza feedback correto/incorreto e navega", async () => {
    const onNext = jest.fn();
    const { getByRole, getByText, rerender } = await render(
      <AdventureLessonFooter feedback={null} hat="chef" busy={false} isLastRound={false} onNextRound={onNext} />
    );
    const next = getByRole("button", { name: "Próximo desafio" });
    expect(next).toBeDisabled();
    await fireEvent.press(next);
    expect(onNext).not.toHaveBeenCalled();

    await rerender(
      <AdventureLessonFooter
        feedback={{ correct: true, message: "Boa!" }}
        hat="chef"
        busy={false}
        isLastRound
        onNextRound={onNext}
      />
    );
    expect(getByText("Mandou bem!")).toBeTruthy();
    await fireEvent.press(getByRole("button", { name: "Concluir fase!" }));
    expect(onNext).toHaveBeenCalled();
  });
});
