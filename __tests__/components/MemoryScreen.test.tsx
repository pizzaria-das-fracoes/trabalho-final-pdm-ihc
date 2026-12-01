import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import MemoryScreen from "@/view/memory";

describe("MemoryScreen", () => {
  it("renderiza lobby e inicia partida facil", async () => {
    await render(<MemoryScreen />);
    await waitFor(() => expect(screen.getByText("Memória das Fatias")).toBeTruthy());
    await fireEvent.press(screen.getByRole("button", { name: /Fácil/ }));
    await waitFor(() => expect(screen.getByText(/Pares:/)).toBeTruthy());
  });
});