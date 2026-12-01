import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { progressUseCases } from "@/di/container";
import PizzaScreen from "@/view/pizza";
import ProgressScreen from "@/view/progress";

const tapSlice = async (denominator: number, sliceIndex: number) => {
  const pizzaButton = screen.getByRole("button", { name: /^Pizza cortada em/ });
  const style = StyleSheet.flatten(pizzaButton.props.style) as { width?: number; height?: number };
  const size = style.width ?? style.height ?? 244;
  const center = size / 2;
  const radius = center * 0.55;
  const angle = (Math.PI * 2 * (sliceIndex + 0.5)) / denominator - Math.PI / 2;
  await fireEvent.press(pizzaButton, {
    nativeEvent: {
      locationX: center + radius * Math.cos(angle),
      locationY: center + radius * Math.sin(angle)
    }
  });
};

describe("Integração Real: Sessão Completa de Pedidos de Pizza até Estrelas na Sala de Troféus", () => {
  beforeEach(async () => {
    await progressUseCases.resetProgress();
  });

  it("completa os 4 pedidos reais de Monte a Pizza, grava estrelas e reflete conquista na Sala de Troféus", async () => {
    const pizzaView = await render(<PizzaScreen />);
    await waitFor(() => expect(screen.getByText("Pedido 1/4")).toBeTruthy());

    for (let round = 1; round <= 4; round++) {
      await waitFor(() => expect(screen.getByText(`Pedido ${round}/4`)).toBeTruthy());

      const fractionImgs = screen.getAllByRole("image", { name: /^Fração \d+ sobre \d+$/ });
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

      for (let g = 0; g < 30; g++) {
        const label = screen.getByLabelText(/Quantidade de cortes/).props.accessibilityLabel as string;
        const current = Number(/: (\d+)/.exec(label)?.[1]);
        if (current === targetDen) break;
        await fireEvent.press(
          screen.getByRole("button", { name: current < targetDen ? "Aumentar cortes" : "Diminuir cortes" })
        );
      }

      for (let slice = 0; slice < targetNum; slice++) {
        await tapSlice(targetDen, slice);
      }

      await fireEvent.press(screen.getByRole("button", { name: "Entregar pizza!" }));
      await waitFor(() => expect(screen.getByText("Pedido Perfeito!")).toBeTruthy());

      const advanceLabel = round < 4 ? "Próximo pedido" : "Pegar estrelas!";
      await fireEvent.press(screen.getByRole("button", { name: advanceLabel }));
    }

    await waitFor(() => expect(screen.getByText("Fornada Completa!")).toBeTruthy());
    expect(screen.getByLabelText("2 de 3 estrelas")).toBeTruthy();

    await pizzaView.unmount();

    await render(<ProgressScreen />);
    await waitFor(() => expect(screen.getByLabelText("4 acertos")).toBeTruthy());
    expect(screen.getByText(/2 de 30/)).toBeTruthy();
  });
});