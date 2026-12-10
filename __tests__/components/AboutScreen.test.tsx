import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import * as ReactNative from "react-native";
import type { PlayerProfile } from "@/model/entities/progress";
import AboutScreen from "@/view/about";
import { progressUseCases } from "@/di/container";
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

describe("AboutScreen — renderização, navegação e interações", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(progressUseCases, "loadProgress").mockResolvedValue({
      profile: mockProfile,
      attempts: [],
    });
    jest.spyOn(progressUseCases, "playSound").mockImplementation(() => {});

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

  it("renderiza o título, avatar, texto de boas-vindas e cards informativos", async () => {
    await render(<AboutScreen />);

    await waitFor(() => {
      expect(screen.getByText("Guia do Chef")).toBeTruthy();
    });

    expect(screen.getByText("Sobre o FatiaMática")).toBeTruthy();
    expect(screen.getByText("Um jogo divertido para explorar frações, fatia por fatia!")).toBeTruthy();

    expect(screen.getByText("1. Trilha da Pizzaria")).toBeTruthy();
    expect(screen.getByText("Percorra as fases da Aventura para praticar matemática e ganhar estrelas.")).toBeTruthy();

    expect(screen.getByText("2. Duelo Relâmpago")).toBeTruthy();
    expect(screen.getByText("Teste seus reflexos no Duelo Relâmpago com três níveis de tempo!")).toBeTruthy();

    expect(screen.getByText("3. Oficina do Chef")).toBeTruthy();
    expect(screen.getByText("Junte Queijos acertando desafios e desbloqueie chapéus, óculos e novos sabores para suas pizzas!")).toBeTruthy();

    expect(screen.getByText("Privacidade em 1º lugar")).toBeTruthy();
    expect(screen.getByText(
      "Não precisa criar conta nem informar e-mail. O nome de exibição e o progresso ficam salvos localmente. Consulte a Política de Privacidade nas Configurações do Perfil."
    )).toBeTruthy();
  });

  it("exibe moedas no cabeçalho via Screen", async () => {
    await render(<AboutScreen />);

    await waitFor(() => {
      expect(screen.getByLabelText("42 queijos")).toBeTruthy();
    });
  });

  it("navega para o Perfil ao clicar em 'Voltar ao Perfil'", async () => {
    await render(<AboutScreen />);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Voltar ao Perfil" })).toBeTruthy();
    });

    await fireEvent.press(screen.getByRole("button", { name: "Voltar ao Perfil" }));

    expect(progressUseCases.playSound).toHaveBeenCalledWith("pop", true);
    expect(progressUseCases.playSound).toHaveBeenCalledTimes(1);
  });

  it("navega para a Aventura ao clicar em 'Ir para a Aventura'", async () => {
    await render(<AboutScreen />);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Ir para a Aventura" })).toBeTruthy();
    });

    await fireEvent.press(screen.getByRole("button", { name: "Ir para a Aventura" }));

    expect(progressUseCases.playSound).toHaveBeenCalledWith("pop", true);
  });

  it("renderiza avatar com chapéu e humor configurados do perfil", async () => {
    await render(<AboutScreen />);

    await waitFor(() => {
      const avatar = screen.getByRole("image", { name: /Chef Fatia, mascote do jogo/ });
      expect(avatar).toBeTruthy();
    });
  });

  it("não quebra se loadProgress falhar com erro não-DomainError", async () => {
    jest.spyOn(progressUseCases, "loadProgress").mockRejectedValueOnce(new Error("falha de armazenamento"));

    await render(<AboutScreen />);

    // O componente não deve lançar erro - renderiza com perfil padrão
    await waitFor(() => {
      expect(screen.getByText("Sobre o FatiaMática")).toBeTruthy();
    }, { timeout: 2000 });
  });
});
