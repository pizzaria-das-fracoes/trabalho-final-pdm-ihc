import { render, screen, waitFor } from "@testing-library/react-native";
import SandboxScreen from "@/view/sandbox";

describe("SandboxScreen", () => {
  it("renderiza bancada", async () => {
    await render(<SandboxScreen />);
    await waitFor(() => expect(screen.getByText("Bancada Mágica")).toBeTruthy());
  });
});
