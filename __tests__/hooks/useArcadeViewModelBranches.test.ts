import { act, renderHook, waitFor } from "@testing-library/react-native";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { ActivityUseCases } from "@/usecase/activityUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useArcadeViewModel } from "@/viewmodel/useArcadeViewModel";

jest.mock("expo-router", () => ({
  useRouter: jest.fn(() => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() })),
  usePathname: jest.fn(() => "/arcade"),
  useNavigation: jest.fn(() => ({ isFocused: () => true })),
}));

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const actUseCases = new ActivityUseCases();
  return { ds, sound, progUseCases, actUseCases };
};

describe("useArcadeViewModel (niveis e tempo)", () => {
  afterEach(() => jest.useRealTimers());

  it("altera nivel e reinicia estado", async () => {
    const { progUseCases, actUseCases } = setup();
    const { result } = await renderHook(() => useArcadeViewModel(progUseCases, actUseCases));
    await waitFor(() => expect(result.current[0].phase).toBe("ready"));

    await act(async () => {
      result.current[1].handleSetLevel("hard");
    });
    expect(result.current[0].level).toBe("hard");
    expect(result.current[0].phase).toBe("ready");
  });

  it("modo easy inicia com 60s e expira por tempo", async () => {
    jest.useFakeTimers();
    const { progUseCases, actUseCases } = setup();
    const { result, unmount } = await renderHook(() => useArcadeViewModel(progUseCases, actUseCases));
    await waitFor(() => expect(result.current[0].phase).toBe("ready"));

    await act(async () => {
      result.current[1].handleSetLevel("easy");
    });
    await waitFor(() => expect(result.current[0].level).toBe("easy"));

    await act(async () => {
      result.current[1].handleStartGame();
    });
    expect(result.current[0].timeLeft).toBe(60);

    await act(async () => {
      jest.advanceTimersByTime(61000);
    });
    expect(result.current[0].phase).toBe("gameover");
    await unmount();
  });

});
