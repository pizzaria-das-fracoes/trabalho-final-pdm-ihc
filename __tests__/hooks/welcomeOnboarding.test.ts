import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useWelcomeViewModel } from "@/viewmodel/useWelcomeViewModel";

jest.mock("expo-router", () => {
  const router = { push: jest.fn(), replace: jest.fn(), back: jest.fn() };
  return {
    useRouter: jest.fn(() => router),
    usePathname: jest.fn(() => "/"),
    useLocalSearchParams: jest.fn(() => ({})),
  };
});

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  return { ds, sound, prog: new ProgressUseCases(ds, sound) };
};

describe("useWelcomeViewModel onboarding", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(useLocalSearchParams).mockReturnValue({});
  });
  it("nao impoe onboarding a jogador existente com progresso", async () => {
    const { prog } = setup();
    await prog.updateChefName("Chef Antigo");
    await prog.recordAttempt({ questionId: "q", worldId: "pizza", correct: true, answer: "1" });

    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].profile.chefName).toBe("Chef Antigo"));
    expect(result.current[0].showOnboarding).toBe(false);
  });

  it("mantem onboarding para novo jogador", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].profile.chefName).toBe(DEFAULT_PROFILE.chefName));
    expect(result.current[0].showOnboarding).toBe(true);
  });

  it("completeOnboarding persiste a conclusao", async () => {
    const { prog } = setup();
    const updated = await prog.completeOnboarding();
    expect(updated.onboardingCompleted).toBe(true);
  });

  it("modo tutorial comeca na recepcao e pula o nome", async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ tutorial: "1" });
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    expect(result.current[0].tutorialMode).toBe(true);
    expect(result.current[0].onboardingStep).toBe(0);
    await act(async () => result.current[1].handleBeginOnboarding());
    expect(result.current[0].onboardingStep).toBe(2);
    await act(async () => result.current[1].handleBackStep());
    expect(result.current[0].onboardingStep).toBe(0);
  });

  it("fluxo de onboarding avanca e volta", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleBeginOnboarding());
    expect(result.current[0].onboardingStep).toBe(1);
    await act(async () => result.current[1].handleSkipName());
    expect(result.current[0].onboardingStep).toBe(2);
    await act(async () => result.current[1].handleNextTutorial());
    expect(result.current[0].onboardingStep).toBe(3);
    await act(async () => result.current[1].handleBackStep());
    expect(result.current[0].onboardingStep).toBe(2);
  });

  it("tutorial finish direciona para aventura sem GO_BACK", async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ tutorial: "1" });
    const { prog } = setup();
    const router = useRouter();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleFinishOnboarding());
    expect(router.replace).toHaveBeenCalledWith("/adventure");
    expect(router.back).not.toHaveBeenCalled();
  });

  it("tutorial skip avanca sem sair", async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ tutorial: "1" });
    const { prog } = setup();
    const router = useRouter();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleBeginOnboarding());
    await act(async () => result.current[1].handleSkipTutorial());
    expect(result.current[0].onboardingStep).toBe(3);
    expect(router.replace).not.toHaveBeenCalled();
    expect(router.back).not.toHaveBeenCalled();
  });

  it("nome informado persiste e avanca", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleBeginOnboarding());
    await act(async () => result.current[1].handleDraftNameChange("Bia"));
    await act(async () => result.current[1].handleContinueName());
    await waitFor(() => expect(result.current[0].onboardingStep).toBe(2));
    expect(result.current[0].profile.chefName).toBe("Bia");
  });

  it("handleNavigate ignora rota ativa", async () => {
    const { prog } = setup();
    const router = useRouter();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleNavigate("/"));
    expect(router.push).not.toHaveBeenCalled();
  });

  it("handleNavigate navega para rota diferente", async () => {
    const { prog } = setup();
    const router = useRouter();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleNavigate("/sandbox"));
    expect(router.replace).toHaveBeenCalledWith("/sandbox");
  });

  it("alterna som", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleToggleSound());
    expect(result.current[0].profile.soundEnabled).toBe(false);
  });

  it("fracao exige uma fatia antes de confirmar", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => result.current[1].handleBeginOnboarding());
    await act(async () => result.current[1].handleSkipName());
    await act(async () => result.current[1].handleNextTutorial());

    await act(async () => result.current[1].handleConfirmTutorialPizza());
    expect(result.current[0].tutorialPizzaConfirmed).toBe(false);

    await act(async () => result.current[1].handleTutorialSlice(2));
    expect(result.current[0].tutorialSlices).toEqual([]);

    await act(async () => result.current[1].handleTutorialSlice(0));
    await act(async () => result.current[1].handleTutorialSlice(1));
    expect(result.current[0].tutorialSlices).toEqual([0]);

    await act(async () => result.current[1].handleConfirmTutorialPizza());
    expect(result.current[0].tutorialPizzaConfirmed).toBe(true);
  });

  it("memoria encontra os dois pares sem conceder recompensas", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const before = await prog.loadProgress();

    await act(async () => result.current[1].handleBeginOnboarding());
    await act(async () => result.current[1].handleSkipName());
    await act(async () => result.current[1].handleNextTutorial());
    await act(async () => result.current[1].handleNextTutorial());

    expect(result.current[0].onboardingStep).toBe(4);

    for (const index of [0, 0, 2, 1, 3]) {
      await act(async () => result.current[1].handleTutorialMemoryFlip(index));
    }

    expect(result.current[0].tutorialMemoryMatched).toEqual(["half", "third"]);
    expect(result.current[0].tutorialMemoryFlipped).toEqual([]);

    const after = await prog.loadProgress();
    expect(after.profile).toEqual(before.profile);
    expect(after.attempts).toEqual(before.attempts);
  });

});
