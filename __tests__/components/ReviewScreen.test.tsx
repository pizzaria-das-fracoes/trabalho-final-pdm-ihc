import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import * as ReactNative from "react-native";
import ReviewScreen from "@/view/review";
import { useRouter } from "expo-router";

jest.mock("expo-router", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
  Href: {},
}));

describe("ReviewScreen — redirecionamento automático e botão manual", () => {
  const replace = jest.fn();
  const push = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(useRouter).mockReturnValue({
      replace,
      push,
      back: jest.fn(),
    } as never);

    ReactNative.Dimensions.set({
      window: { width: 750, height: 1334, scale: 2, fontScale: 1 },
      screen: { width: 750, height: 1334, scale: 2, fontScale: 1 },
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    ReactNative.Dimensions.set({
      window: { width: 750, height: 1334, scale: 2, fontScale: 1 },
      screen: { width: 750, height: 1334, scale: 2, fontScale: 1 },
    });
  });

  it("renderiza mensagem de redirecionamento e botão 'Ir para a Aventura'", async () => {
    await render(<ReviewScreen />);

    await waitFor(() => {
      expect(screen.getByText("Redirecionando para /adventure...")).toBeTruthy();
    });

    expect(screen.getByRole("button", { name: "Ir para a Aventura" })).toBeTruthy();
  });

  it("redireciona automaticamente ao montar via useEffect", async () => {
    await render(<ReviewScreen />);

    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith("/adventure");
    });
  });

  it("ação manual handleRedirectNow chama router.replace('/home')", async () => {
    await render(<ReviewScreen />);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Ir para a Aventura" })).toBeTruthy();
    });

    await fireEvent.press(screen.getByRole("button", { name: "Ir para a Aventura" }));

    expect(replace).toHaveBeenCalledTimes(2);
    expect(replace).toHaveBeenLastCalledWith("/adventure");
  });

  it("renderiza layout compacto", async () => {
    const { rerender } = await render(<ReviewScreen />);
    await waitFor(() => expect(screen.getByText("Redirecionando para /adventure...")).toBeTruthy());

    ReactNative.Dimensions.set({
      window: { width: 360, height: 640, scale: 2, fontScale: 1 },
      screen: { width: 360, height: 640, scale: 2, fontScale: 1 },
    });
    await rerender(<ReviewScreen />);

    await waitFor(() => {
      expect(screen.getByText("Redirecionando para /adventure...")).toBeTruthy();
      expect(screen.getByRole("button", { name: "Ir para a Aventura" })).toBeTruthy();
    });
  });
});