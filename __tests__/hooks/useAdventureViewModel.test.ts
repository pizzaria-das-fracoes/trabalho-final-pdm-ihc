import { act, renderHook, waitFor } from "@testing-library/react-native";
import { usePathname, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { DomainError } from "@/model/errors";
import { ActivityUseCases } from "@/usecase/activityUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useAdventureViewModel } from "@/viewmodel/useAdventureViewModel";

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const actUseCases = new ActivityUseCases();
  return { ds, sound, progUseCases, actUseCases };
};

describe("Hook useAdventureViewModel", () => {
  const push = jest.fn();
  const replace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(useRouter).mockReturnValue({
      push,
      replace,
      back: jest.fn()
    } as never);
    jest.mocked(usePathname).mockReturnValue("/adventure");
  });

  it("carrega progresso inicial e expõe currículo com unidades e lições", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    expect(result.current[0].profile.chefName).toBe("Chef");
    expect(result.current[0].units).toBeDefined();
    expect(result.current[0].units.length).toBeGreaterThan(0);
    expect(result.current[0].totalLessonsCount).toBeGreaterThan(0);
    expect(result.current[0].activeLesson).toBeDefined();
    expect(result.current[0].activeLesson.id).toBe("u1-romanos");
    expect(result.current[0].totalCoursePercent).toBe(0);
    expect(result.current[0].allCompleted).toBe(false);
  });

  it("navega entre rotas e alterna som", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleNavigate("/adventure");
    });
    expect(replace).toHaveBeenCalledWith("/adventure");
    expect(sound.played).toContain("pop");

    await act(async () => {
      result.current[1].handleToggleSound();
    });
    await waitFor(() => expect(result.current[0].profile.soundEnabled).toBe(false));
  });

  it("tenta abrir lição bloqueada e exibe aviso", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const lockedLesson = result.current[0].units.flatMap(u => u.lessons).find(l => l.status === "locked");
    expect(lockedLesson).toBeDefined();

    await act(async () => {
      result.current[1].handleOpenLesson(lockedLesson!.lesson, "locked");
    });

    expect(result.current[0].lockedHint).toContain("Complete a fase anterior");
    expect(push).not.toHaveBeenCalled();
    expect(sound.played).toContain("oops");
  });

  it("abre lição ativa corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const activeLesson = result.current[0].activeLesson;
    await act(async () => {
      result.current[1].handleOpenLesson(activeLesson, "active");
    });

    expect(push).toHaveBeenCalledWith(expect.stringContaining("/lesson/"));
    expect(sound.played).toContain("pop");
  });

  it("dispensa aviso de lição bloqueada", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const lockedLesson = result.current[0].units.flatMap(u => u.lessons).find(l => l.status === "locked");
    await act(async () => {
      result.current[1].handleOpenLesson(lockedLesson!.lesson, "locked");
    });

    expect(result.current[0].lockedHint).not.toBeNull();

    await act(async () => {
      result.current[1].handleDismissLockedHint();
    });

    expect(result.current[0].lockedHint).toBeNull();
  });

  it("inicia lição ativa via handlePlayActiveLesson", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handlePlayActiveLesson();
    });

    expect(push).toHaveBeenCalledWith(expect.stringContaining("/lesson/"));
    expect(sound.played).toContain("pop");
  });

  it("captura DomainError ao carregar progresso", async () => {
    const { ds, progUseCases, actUseCases } = setup();
    jest.spyOn(progUseCases, "loadProfile").mockRejectedValueOnce(new DomainError("Falha ao ler aventura"));

    const { result } = await renderHook(() => useAdventureViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].error).toBe("Falha ao ler aventura"));
  });
});