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

  it("modo tutorial comeca no mapa", async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ tutorial: "1" });
    const { prog } = setup();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    expect(result.current[0].tutorialMode).toBe(true);
    expect(result.current[0].onboardingStep).toBe(2);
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

  it("tutorial finish retorna sem ir ao mapa", async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ tutorial: "1" });
    const { prog } = setup();
    const router = useRouter();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleFinishOnboarding());
    expect(router.back).toHaveBeenCalled();
  });

  it("tutorial skip retorna", async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ tutorial: "1" });
    const { prog } = setup();
    const router = useRouter();
    const { result } = await renderHook(() => useWelcomeViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleSkipTutorial());
    expect(router.back).toHaveBeenCalled();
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
});
