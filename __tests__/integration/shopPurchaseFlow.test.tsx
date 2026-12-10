import { act, fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { progressUseCases } from "@/di/container";
import ShopScreen from "@/view/shop";

describe("Integração Real: Loja e Economia entre View -> ViewModel -> ShopUseCases -> DataSource", () => {
  beforeEach(async () => {
    await progressUseCases.resetProgress();
  });

  it("impede compra de acessório sem saldo e equipa automaticamente o título obtido por XP", async () => {
    const view = await render(<ShopScreen />);

    await waitFor(() => expect(screen.getAllByLabelText("30 queijos").length).toBeGreaterThanOrEqual(1));

    const capButton = screen.getByRole("button", { name: "160 Q" });
    expect(capButton.props.accessibilityState).toEqual({ disabled: true });

    await fireEvent.press(screen.getByRole("tab", { name: "Títulos" }));
    expect(screen.getByText("Nível 6")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "25 Q" })).toBeNull();
    await act(async () => {
      for (const worldId of ["pizza", "compare", "equivalent", "memory", "decimal"]) {
        await progressUseCases.awardWorldStars(worldId, 3);
      }
    });
    await waitFor(() => expect(screen.getAllByText("Entregador Relâmpago")).toHaveLength(2));

    await view.unmount();

    const snapshot = await progressUseCases.loadProgress();
    expect(snapshot.profile.coins).toBe(255);
    expect(snapshot.profile.unlockedTitles).toContain("velocista");
    expect(snapshot.profile.equippedTitle).toBe("velocista");
  });
});
