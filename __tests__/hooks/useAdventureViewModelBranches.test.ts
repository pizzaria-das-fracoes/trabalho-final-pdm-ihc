import { act, renderHook, waitFor } from "@testing-library/react-native";
import { usePathname, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { TRAIL_LESSONS } from "@/model/entities/curriculum";
import { ActivityUseCases } from "@/usecase/activityUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useAdventureViewModel } from "@/viewmodel/useAdventureViewModel";

jest.mock("expo-router", () => ({
  useRouter: jest.fn(() => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() })),
  usePathname: jest.fn(() => "/adventure"),
  useLocalSearchParams: jest.fn(() => ({})),
}));

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const actUseCases = new ActivityUseCases();
  return { ds, sound, progUseCases, actUseCases };
};

describe("useAdventureViewModel (progressao completa)", () => {
  it("marca todas as lições como concluídas e bloqueia replay após a nota máxima", async () => {
    const { progUseCases, actUseCases } = setup();
    const push = jest.fn();
    jest.mocked(useRouter).mockReturnValue({ ...useRouter(), push });
    for (const lesson of TRAIL_LESSONS) {
      await progUseCases.awardWorldStars(lesson.id, 3);
    }

    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));
    await waitFor(() => expect(result.current[0].loading).toBe(false));

    expect(result.current[0].activeLessonMastered).toBe(true);
    expect(result.current[0].completedLessonsCount).toBe(TRAIL_LESSONS.length);
    expect(result.current[0].totalCoursePercent).toBe(100);

    await act(async () => {
      result.current[1].handlePlayActiveLesson();
    });
    expect(result.current[0].allCompleted).toBe(true);
    expect(push).not.toHaveBeenCalled();
  });

  it("abre licao bloqueada, dispensa aviso e navega", async () => {
    const { progUseCases, actUseCases } = setup();
    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));
    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const locked = result.current[0].units.flatMap((u) => u.lessons).find((l) => l.status === "locked");
    expect(locked).toBeDefined();

    await act(async () => {
      result.current[1].handleOpenLesson(locked!.lesson, "locked");
    });
    expect(result.current[0].lockedHint).not.toBeNull();

    await act(async () => {
      result.current[1].handleDismissLockedHint();
    });
    expect(result.current[0].lockedHint).toBeNull();
  });
});
