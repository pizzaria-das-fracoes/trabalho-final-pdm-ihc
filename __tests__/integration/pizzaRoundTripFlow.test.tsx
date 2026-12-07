import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { progressUseCases } from "@/di/container";
import PizzaScreen from "@/view/pizza";
import ProgressScreen from "@/view/progress";

describe("Integração Real: Sessão Completa de Pedidos de Pizza até Estrelas na Sala de Troféus", () => {
  jest.setTimeout(15000);

  beforeEach(async () => {
    await progressUseCases.resetProgress();
  });

  it("completa os 4 pedidos reais de Monte a Pizza, grava estrelas e reflete conquista na Sala de Troféus", async () => {
    const pizzaView = await render(<PizzaScreen />);

    for (let round = 1; round <= 4; round++) {
      const fractionImgs = await screen.findAllByRole("image", { name: /^Fração \d+ sobre \d+$/ });
      const targetLabel = fractionImgs[0].props.accessibilityLabel as string;
      const match = /Fração (\d+) sobre (\d+)/.exec(targetLabel);
      expect(match).not.toBeNull();
      const targetNum = Number(match![1]);
      const targetDen = Number(match![2]);

      if (round === 1) {
        await fireEvent.press(screen.getByRole("button", { name: "Entregar pizza!" }));
        await waitFor(() =>
          expect(screen.getByText("Quase lá — tente outro caminho!")).toBeTruthy()
        );
      }

      expect(screen.queryByLabelText(/Quantidade de cortes/)).toBeNull();
      expect(screen.getAllByRole("checkbox", { name: /^Fatia \d+ de \d+$/ })).toHaveLength(
        targetDen
      );

      for (let slice = 0; slice < targetNum; slice++) {
        await fireEvent.press(
          screen.getByRole("checkbox", { name: `Fatia ${slice + 1} de ${targetDen}` })
        );
      }

      await fireEvent.press(screen.getByRole("button", { name: "Entregar pizza!" }));
      await waitFor(() => expect(screen.getByText("Pedido Perfeito!")).toBeTruthy());

      const advanceLabel = round < 4 ? "Próximo pedido" : "Pegar estrelas!";
      await waitFor(() => expect(screen.getByRole("button", { name: advanceLabel })).toBeTruthy());
      await fireEvent.press(screen.getByRole("button", { name: advanceLabel }));
    }

    await waitFor(() => expect(screen.getByText("Fornada Completa!")).toBeTruthy());
    expect(screen.getByLabelText("2 de 3 estrelas")).toBeTruthy();

    await pizzaView.unmount();

    const snapshot = await progressUseCases.loadProgress();
    expect(snapshot.attempts.filter((attempt) => attempt.correct)).toHaveLength(4);
    expect(snapshot.profile.worldStars.pizza).toBe(2);
    await render(<ProgressScreen />);
    await waitFor(() => expect(screen.getByText(`${snapshot.profile.xp % 100}/100 XP`)).toBeTruthy());
  });
});
