import { act, renderHook, waitFor } from "@testing-library/react-native";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useProgressViewModel } from "@/viewmodel/useProgressViewModel";

jest.mock("expo-router", () => ({
  useRouter: jest.fn(() => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() })),
  usePathname: jest.fn(() => "/progress"),
  useLocalSearchParams: jest.fn(() => ({})),
}));

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  return { ds, sound, prog: new ProgressUseCases(ds, sound) };
};

describe("useProgressViewModel reset", () => {
  it("solicita e cancela reset", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useProgressViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleRequestReset());
    expect(result.current[0].confirmReset).toBe(true);
    await act(async () => result.current[1].handleCancelReset());
    expect(result.current[0].confirmReset).toBe(false);
  });

  it("confirma reset", async () => {
    const { prog } = setup();
    const { result } = await renderHook(() => useProgressViewModel(prog));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => result.current[1].handleRequestReset());
    await act(async () => result.current[1].handleConfirmReset());
    await waitFor(() => expect(result.current[0].confirmReset).toBe(false));
  });
});
