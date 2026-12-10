import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { progressUseCases } from "@/di/container";
import AdventureScreen from "@/view/adventure";
import ProgressScreen from "@/view/progress";
import SettingsScreen from "@/view/settings";

describe("Integração Real: Perfil do Chef, Som e Reset entre View -> ViewModel -> UseCase -> DataSource", () => {
  beforeEach(async () => {
    await progressUseCases.resetProgress();
  });

  it("persiste o nome do Chef entre desmontagem e nova montagem", async () => {
    await progressUseCases.updateChefName("Chef Lara");

    const firstMount = await render(<AdventureScreen />);
    await waitFor(() => expect(screen.getByText(/Chef Lara!/)).toBeTruthy());

    await firstMount.unmount();

    await render(<AdventureScreen />);
    await waitFor(() => expect(screen.getByText(/Chef Lara!/)).toBeTruthy());
  });

  it("edita e persiste o nome do Chef pelas Configurações do Perfil", async () => {
    const firstMount = await render(<SettingsScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Editar nome" }));
    await fireEvent.changeText(screen.getByLabelText("Nome do Chef"), "Chef Bia");
    await waitFor(() =>
      expect(screen.getByLabelText("Nome do Chef").props.value).toBe("Chef Bia")
    );
    await fireEvent.press(screen.getByRole("button", { name: "Salvar" }));

    await waitFor(() => expect(screen.getByRole("button", { name: "Editar nome" })).toBeTruthy());
    await firstMount.unmount();

    await render(<ProgressScreen />);
    await waitFor(() => expect(screen.getByText(/Chef Bia/)).toBeTruthy());
  });

  it("exibe o XP gravado e executa o reset completo pela UI", async () => {
    await progressUseCases.updateChefName("Lucas");
    await progressUseCases.recordAttempt({
      questionId: "int-q1",
      worldId: "pizza",
      correct: true,
      answer: "3/4"
    });
    await progressUseCases.awardWorldStars("pizza", 3);

    const profileView = await render(<ProgressScreen />);
    await waitFor(() => expect(screen.getByText("10/100 XP")).toBeTruthy());
    expect((await progressUseCases.loadProgress()).profile.worldStars.pizza).toBe(3);

    await profileView.rerender(<SettingsScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Zerar progresso" }));
    await fireEvent.press(screen.getByRole("button", { name: "Confirmar" }));

    await waitFor(() => expect(screen.getByRole("button", { name: "Zerar progresso" })).toBeTruthy());
    await profileView.rerender(<ProgressScreen />);
    await waitFor(() => expect(screen.getByText("0/100 XP")).toBeTruthy());

    const snapshot = await progressUseCases.loadProgress();
    expect(snapshot.profile.chefName).toBe("Chef");
    expect(snapshot.profile.worldStars).toEqual({});
    expect(snapshot.attempts).toHaveLength(0);
  });
});
