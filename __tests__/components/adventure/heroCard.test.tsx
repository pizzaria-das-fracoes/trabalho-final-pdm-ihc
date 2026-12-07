import { fireEvent, render } from "@testing-library/react-native";
import { AdventureHeroCard } from "@/view/components/adventure/AdventureHeroCard";

describe("AdventureHeroCard", () => {
  it("renderiza progresso e CTA ativo/concluido", async () => {
    const onPlay = jest.fn();
    const { getByLabelText, getByText, rerender } = await render(
      <AdventureHeroCard
        chefName="Ana"
        hat="chef"
        totalCoursePercent={40}
        activeLessonNumber={3}
        totalLessonsCount={10}
        activeLessonTitle="Fracoes"
        allCompleted={false}
        activeLessonMastered={false}
        onPlayActive={onPlay}
      />
    );
    expect(getByLabelText("Fase atual 3")).toBeTruthy();
    expect(getByLabelText("10 fases no total")).toBeTruthy();
    expect(getByText("Olá Ana!\nBora desbravar essa aventura?", { normalizer: (text) => text })).toBeTruthy();
    expect(getByText("Fracoes")).toBeTruthy();
    fireEvent.press(getByLabelText(/Continuar: Fracoes/));
    expect(onPlay).toHaveBeenCalled();
    await rerender(
      <AdventureHeroCard
        chefName="Ana"
        hat="chef"
        totalCoursePercent={100}
        activeLessonNumber={10}
        totalLessonsCount={10}
        activeLessonTitle="Fracoes"
        allCompleted
        activeLessonMastered
        reducedMotion
        onPlayActive={onPlay}
      />
    );
    expect(getByLabelText("Fase atual 10")).toBeTruthy();
    expect(getByText("Todas as fases com nota máxima!")).toBeTruthy();
    fireEvent.press(getByLabelText(/Jornada Completa · Rever Fracoes/));
    expect(onPlay).toHaveBeenCalledTimes(2);
  });
});
