import { act, fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import * as ReactNative from "react-native";
import type { ArcadeQuestion } from "@/model/entities/generator";
import type { PlayerProfile } from "@/model/entities/progress";
import ArcadeScreen from "@/view/arcade";
import { progressUseCases, activityUseCases } from "@/di/container";
import { DEFAULT_PROFILE } from "@/model/entities/progress";

const mockProfile: PlayerProfile = {
  ...DEFAULT_PROFILE,
  chefName: "Chef Teste",
  coins: 42,
  soundEnabled: true,
  equippedTopping: "pepperoni",
  equippedHat: "chef",
  xp: 150,
  worldStars: { pizza: 3, compare: 2, equivalent: 1, "number-line": 0, decimal: 0, quantity: 0, operations: 0 },
  unlockedHats: ["chef", "cap"],
  unlockedToppings: ["pepperoni", "mushroom"],
  unlockedTitles: ["aprendiz", "velocista"],
  streak: 5,
  bestStreak: 7,
  arcadeHighScore: 250,
};

const mockQuestions: ArcadeQuestion[] = [
  {
    id: "arc-test-1",
    prompt: "Qual fração esta pizza mostra?",
    pizza: { n: 1, d: 2 },
    options: ["1/2", "1/4", "3/4"],
    answer: "1/2",
  },
  {
    id: "arc-test-2",
    prompt: "Qual fração esta pizza mostra?",
    pizza: { n: 2, d: 3 },
    options: ["1/3", "2/3", "3/6"],
    answer: "2/3",
  },
];

describe("ArcadeScreen — renderização, jogabilidade e navegação", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(activityUseCases, "createArcadeSession").mockReturnValue(mockQuestions);
    jest.spyOn(progressUseCases, "loadProgress").mockResolvedValue({ profile: mockProfile, attempts: [] });
    jest.spyOn(progressUseCases, "playSound").mockImplementation(() => {});
    jest.spyOn(progressUseCases, "toggleSound").mockResolvedValue(mockProfile);
    jest.spyOn(progressUseCases, "recordArcadeScore").mockResolvedValue(mockProfile);

    ReactNative.Dimensions.set({
      window: { width: 750, height: 1334, scale: 2, fontScale: 1 },
      screen: { width: 750, height: 1334, scale: 2, fontScale: 1 },
    });
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    ReactNative.Dimensions.set({
      window: { width: 750, height: 1334, scale: 2, fontScale: 1 },
      screen: { width: 750, height: 1334, scale: 2, fontScale: 1 },
    });
  });

  it("renderiza estado pronto: título, modo e botão iniciar", async () => {
    await render(<ArcadeScreen />);

    await waitFor(() => {
      expect(screen.getByText("Duelo Relâmpago!")).toBeTruthy();
    });

    expect(screen.getByText("Recorde atual: 250 pontos")).toBeTruthy();
    expect(screen.getByText("Médio")).toBeTruthy();
    expect(screen.getByText("Começar Duelo!")).toBeTruthy();
  });

  it("alternna modo de jogo via SegmentedTabs", async () => {
    await render(<ArcadeScreen />);

    await waitFor(() => expect(screen.getByText("Tempo de partida: 45s")).toBeTruthy());

    await fireEvent.press(screen.getByRole("tab", { name: "Difícil" }));

    await waitFor(() => expect(screen.getByText("Tempo de partida: 25s")).toBeTruthy());
  });

  it("inicia jogo e exibe primeira pergunta", async () => {
    await render(<ArcadeScreen />);

    await waitFor(() => expect(screen.getByText("Começar Duelo!")).toBeTruthy());
    await fireEvent.press(screen.getByRole("button", { name: "Começar Duelo!" }));

    await waitFor(() => expect(screen.getByText("Qual fração esta pizza mostra?")).toBeTruthy());
    expect(screen.getAllByText("1/2").length).toBeGreaterThan(0);
    expect(screen.getAllByText("1/4").length).toBeGreaterThan(0);
    expect(screen.getAllByText("3/4").length).toBeGreaterThan(0);
  });

  it("resposta correta: feedback mandou bem aparece", async () => {
    await render(<ArcadeScreen />);

    await waitFor(() => expect(screen.getByText("Começar Duelo!")).toBeTruthy());
    await fireEvent.press(screen.getByRole("button", { name: "Começar Duelo!" }));

    await waitFor(() => expect(screen.getByText("Qual fração esta pizza mostra?")).toBeTruthy());
    await fireEvent.press(screen.getByRole("button", { name: "1/2" }));

    await waitFor(() => {
      expect(screen.getByText(/Mandou bem! \+\d+ pts/)).toBeTruthy();
    });
  });

  it("volta ao Arcade durante a partida e cancela o envio da pontuação", async () => {
    jest.useFakeTimers();
    await render(<ArcadeScreen />);
    await fireEvent.press(screen.getByRole("tab", { name: "Difícil" }));
    await fireEvent.press(screen.getByRole("button", { name: "Começar Duelo!" }));
    await fireEvent.press(screen.getByRole("button", { name: "1/2" }));
    await fireEvent.press(screen.getByRole("button", { name: "Voltar ao Arcade" }));

    await act(async () => { jest.advanceTimersByTime(60_000); });
    expect(screen.getByText("Sair da partida?")).toBeTruthy();
    expect(screen.getByText("25s", { includeHiddenElements: true })).toBeTruthy();
    expect(progressUseCases.recordArcadeScore).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));
    await act(async () => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText("24s")).toBeTruthy();

    await fireEvent.press(screen.getByRole("button", { name: "Voltar ao Arcade" }));
    await fireEvent.press(screen.getByRole("button", { name: "Sair" }));
    expect(screen.getByText("Tempo de partida: 25s")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Começar Duelo!" })).toBeTruthy();
    expect(progressUseCases.recordArcadeScore).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole("button", { name: "Começar Duelo!" }));
    expect(screen.getByText("0 pts")).toBeTruthy();
    expect(screen.getByText("3/3")).toBeTruthy();
  });

  it("Novo Duelo abre a seleção do Arcade depois do resultado", async () => {
    jest.useFakeTimers();
    await render(<ArcadeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Começar Duelo!" }));
    await act(async () => { jest.advanceTimersByTime(45_000); });

    expect(screen.getByText("Tempo Esgotado!")).toBeTruthy();
    expect(progressUseCases.recordArcadeScore).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByRole("button", { name: "Novo Duelo!" }));

    expect(screen.getByRole("tab", { name: "Treino" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Começar Duelo!" })).toBeTruthy();
    expect(activityUseCases.createArcadeSession).toHaveBeenCalledTimes(1);
  });

  it("resposta incorreta: feedback com dica da resposta certa", async () => {
    await render(<ArcadeScreen />);

    await waitFor(() => expect(screen.getByText("Começar Duelo!")).toBeTruthy());
    await fireEvent.press(screen.getByRole("button", { name: "Começar Duelo!" }));

    await waitFor(() => expect(screen.getByText("Qual fração esta pizza mostra?")).toBeTruthy());
    await fireEvent.press(screen.getByRole("button", { name: "3/4" }));

    await waitFor(() => {
      expect(screen.getByText("A resposta certa era 1/2!")).toBeTruthy();
    });
  });

  it("navega de volta ao Mapa", async () => {
    await render(<ArcadeScreen />);

    await waitFor(() => expect(screen.getByRole("tab", { name: "Aventura" })).toBeTruthy());
    await fireEvent.press(screen.getByRole("tab", { name: "Aventura" }));
    expect(progressUseCases.playSound).toHaveBeenCalledWith("pop", true);
  });

  it("não quebra se loadProgress falhar", async () => {
    jest.spyOn(progressUseCases, "loadProgress").mockRejectedValueOnce(new Error("falha"));

    await render(<ArcadeScreen />);

    await waitFor(() => {
      expect(screen.getByText("Duelo Relâmpago!")).toBeTruthy();
    }, { timeout: 2000 });
  });

  it("renderiza layout compacto", async () => {
    const { rerender } = await render(<ArcadeScreen />);
    await waitFor(() => expect(screen.getByText("Duelo Relâmpago!")).toBeTruthy());

    ReactNative.Dimensions.set({
      window: { width: 360, height: 640, scale: 2, fontScale: 1 },
      screen: { width: 360, height: 640, scale: 2, fontScale: 1 },
    });
    await rerender(<ArcadeScreen />);

    await waitFor(() => {
      expect(screen.getByText("Duelo Relâmpago!")).toBeTruthy();
    });
  });
});
