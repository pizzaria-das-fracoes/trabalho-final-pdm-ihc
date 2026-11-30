import { renderHook, waitFor } from "@testing-library/react-native";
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
});