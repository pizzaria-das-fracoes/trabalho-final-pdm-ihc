import { fireEvent, render } from "@testing-library/react-native";
import { AdventureLessonFooter } from "@/view/components/adventure/AdventureLessonFooter";

describe("AdventureLessonFooter", () => {
  it("renderiza feedback correto/incorreto e navega", async () => {
    const onSubmit = jest.fn();
    const onNext = jest.fn();
    const { getByRole, getByText, rerender } = await render(
      <AdventureLessonFooter feedback={null} hat="chef" canSubmit isLastRound={false} onSubmit={onSubmit} onNextRound={onNext} />
    );
    fireEvent.press(getByRole("button", { name: "Conferir" }));
    expect(onSubmit).toHaveBeenCalled();

    await rerender(
      <AdventureLessonFooter
        feedback={{ correct: true, message: "Boa!" }}
        hat="chef"
        canSubmit={false}
        isLastRound
        onSubmit={onSubmit}
        onNextRound={onNext}
      />
    );
    expect(getByText("Mandou bem!")).toBeTruthy();
    fireEvent.press(getByRole("button", { name: "Concluir fase!" }));
    expect(onNext).toHaveBeenCalled();
  });
});