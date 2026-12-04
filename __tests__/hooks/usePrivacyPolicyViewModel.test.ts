import { act, renderHook } from "@testing-library/react-native";
import { useRouter } from "expo-router";
import { usePrivacyPolicyViewModel } from "@/viewmodel/usePrivacyPolicyViewModel";

const mockRouter = {
  canGoBack: jest.fn(),
  back: jest.fn(),
  replace: jest.fn()
};

jest.mock("expo-router", () => ({
  useRouter: jest.fn(() => mockRouter)
}));

describe("usePrivacyPolicyViewModel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("retorna ao histórico de navegação quando disponível", async () => {
    mockRouter.canGoBack.mockReturnValue(true);
    const { result } = await renderHook(() => usePrivacyPolicyViewModel());

    await act(async () => result.current[1].handleBack());

    expect(mockRouter.back).toHaveBeenCalledTimes(1);
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it("volta ao Perfil quando a política é a primeira rota", async () => {
    mockRouter.canGoBack.mockReturnValue(false);
    const { result } = await renderHook(() => usePrivacyPolicyViewModel());

    await act(async () => result.current[1].handleBack());

    expect(mockRouter.replace).toHaveBeenCalledWith("/settings");
  });

  it("expõe dados de contato e conteúdo local", async () => {
    const { result } = await renderHook(() => usePrivacyPolicyViewModel());

    expect(result.current[0].contactEmail).toBe("fatiamaticaoficial@gmail.com");
    expect(result.current[0].sections[0].title).toBe(
      "Identificação do aplicativo e dos responsáveis"
    );
  });
});
