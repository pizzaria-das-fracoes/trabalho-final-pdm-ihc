import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { useNavigation, useRouter } from "expo-router";
import { BackHandler, Platform } from "react-native";
import BossScreen from "@/view/boss";
import SequenceScreen from "@/view/sequence";
import { ActionButton } from "@/view/components/actionButton";
import { Screen } from "@/view/components/screen";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useState } from "react";

type TestScreenProps = {
  root?: boolean;
  active?: boolean;
  onExit: () => void;
};

const TestScreen = ({ root = false, active = true, onExit }: TestScreenProps) => {
  const [exitState, exitActions] = useBackGuardViewModel(root);
  const [roundIndex, setRoundIndex] = useState(0);
  const exitConfirmation = { ...exitState, ...exitActions };

  return (
    <Screen
      title="Memória das Fatias"
      coins={12345}
      activeRoute={root ? "/home" : "/memory"}
      equippedTopping="pepperoni"
      navigation={false}
      onNavigate={jest.fn()}
      appExitConfirmation={root ? exitConfirmation : undefined}
      match={root ? undefined : {
        active,
        exitConfirmation,
        onExit,
        showBalance: true,
        progress: { roundIndex, totalRounds: 4, streak: 0 }
      }}
    >
      <ActionButton label="Próximo pedido" onPress={() => setRoundIndex(1)} />
    </Screen>
  );
};

describe("confirmação de saída no Android", () => {
  let onBack: () => boolean | null | undefined;
  let isFocused: jest.Mock;
  let canGoBack: jest.Mock;

  beforeEach(() => {
    jest.replaceProperty(Platform, "OS", "android");
    isFocused = jest.fn(() => true);
    canGoBack = jest.fn(() => false);
    jest.mocked(useNavigation).mockReturnValue({ isFocused, canGoBack } as ReturnType<typeof useNavigation>);
    jest.spyOn(BackHandler, "addEventListener").mockImplementation((_event, handler) => {
      onBack = () => handler({ type: "hardwareBackPress", timeStamp: 0 });
      return { remove: jest.fn() };
    });
  });

  afterEach(() => jest.restoreAllMocks());

  it("mantém a rodada ao continuar e só segue a saída após confirmar", async () => {
    const onExit = jest.fn();
    await render(<TestScreen onExit={onExit} />);
    expect(screen.getByLabelText("12345 queijos")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Próximo pedido" }));

    isFocused.mockReturnValue(false);
    await act(() => expect(onBack()).toBe(false));
    expect(screen.queryByText("Sair da partida?")).toBeNull();
    isFocused.mockReturnValue(true);
    canGoBack.mockReturnValue(true);

    await act(() => {
      expect(onBack()).toBe(true);
      expect(onBack()).toBe(true);
    });
    expect(screen.getAllByRole("header", { name: "Sair da partida?" })).toHaveLength(1);
    await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));
    expect(onExit).not.toHaveBeenCalled();
    expect(screen.getByText("Pedido 2/4")).toBeTruthy();

    await fireEvent.press(screen.getByRole("button", { name: "Voltar para a Aventura" }));
    await fireEvent.press(screen.getByRole("button", { name: "Sair" }));
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it("segue a saída diretamente quando a partida está inativa", async () => {
    const onExit = jest.fn();
    await render(<TestScreen active={false} onExit={onExit} />);
    expect(BackHandler.addEventListener).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole("button", { name: "Voltar para a Aventura" }));
    expect(onExit).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Sair da partida?")).toBeNull();
  });

  it.each([
    ["Chefão da Fornalha", BossScreen],
    ["Chef de Memória", SequenceScreen]
  ] as const)("%s confirma a saída mantendo o cabeçalho e o estado", async (title, GameScreen) => {
    const router = jest.mocked(useRouter);
    const previous = router.getMockImplementation();
    const replace = jest.fn();
    if (!previous) throw new Error("Mock de useRouter indisponível");
    router.mockImplementation(() => ({ ...previous(), replace }));
    try {
      await render(<GameScreen />);
      expect(screen.getByText(title)).toBeTruthy();
      const header = screen.getByRole("button", { name: "Abrir a trilha da Aventura" });
      const back = screen.getByRole("button", { name: "Voltar à Aventura" });
      const ready = screen.queryByRole("button", { name: "Estou pronto" });
      if (ready) await fireEvent.press(ready);
      const challenge = ready ? /Repita a sequência/ : "Fases: 0/5";
      const progress = screen.getByText(challenge).props.children;

      await fireEvent.press(back);
      expect(screen.getByText("Sair da partida?")).toBeTruthy();
      await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));
      expect(screen.getByText(challenge).props.children).toEqual(progress);
      expect(replace).not.toHaveBeenCalled();

      await fireEvent.press(header);
      expect(screen.getByText("Sair da partida?")).toBeTruthy();
      await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));

      await act(() => expect(onBack()).toBe(true));
      expect(screen.getByText("Sair da partida?")).toBeTruthy();
      await fireEvent.press(screen.getByRole("button", { name: "Sair" }));
      expect(replace).toHaveBeenCalledTimes(1);
      expect(replace).toHaveBeenCalledWith("/adventure");
    } finally {
      router.mockImplementation(previous);
    }
  });

  it("só pergunta se deve fechar o jogo quando a rota está na raiz", async () => {
    const exitApp = jest.spyOn(BackHandler, "exitApp").mockImplementation(() => undefined);
    await render(<TestScreen root onExit={jest.fn()} />);
    canGoBack.mockReturnValue(true);
    await act(() => expect(onBack()).toBe(false));
    expect(screen.queryByText("Sair do jogo?")).toBeNull();

    canGoBack.mockReturnValue(false);
    await act(() => expect(onBack()).toBe(true));
    expect(screen.getByRole("header", { name: "Sair do jogo?" })).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));
    expect(exitApp).not.toHaveBeenCalled();

    await act(() => expect(onBack()).toBe(true));
    await fireEvent.press(screen.getByRole("button", { name: "Sair" }));
    expect(exitApp).toHaveBeenCalledTimes(1);
  });
});
