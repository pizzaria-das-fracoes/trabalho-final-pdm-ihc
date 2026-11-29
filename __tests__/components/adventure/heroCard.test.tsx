import { fireEvent, render } from "@testing-library/react-native";
import { AdventureHeroCard } from "@/view/components/adventure/AdventureHeroCard";

describe("AdventureHeroCard", () => {
  it("renderiza progresso e CTA ativo/concluido", async () => {
    const onPlay = jest.fn();
    const { getByLabelText, rerender } = await render(
      <AdventureHeroCard
        chefName="Ana"
        hat="chef"
        totalCoursePercent={40}
        totalStars={5}
        completedLessonsCount={2}
        totalLessonsCount={10}
        activeLessonTitle="Fracoes"
        allCompleted={false}
        onPlayActive={onPlay}
      />
    );
    fireEvent.press(getByLabelText(/Continuar: Fracoes/));
    expect(onPlay).toHaveBeenCalled();
    await rerender(
      <AdventureHeroCard
        chefName="Ana"
        hat="chef"
        totalCoursePercent={100}
        totalStars={30}
        completedLessonsCount={10}
        totalLessonsCount={10}
        activeLessonTitle="Fracoes"
        allCompleted
        reducedMotion
        onPlayActive={onPlay}
      />
    );
    expect(getByLabelText(/Jornada Completa/)).toBeTruthy();
  });
});