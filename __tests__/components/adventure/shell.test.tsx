import { Text } from "react-native";
import { fireEvent, render } from "@testing-library/react-native";
import { AdventureShell } from "@/view/components/adventure/AdventureShell";

describe("AdventureShell", () => {
  it("renderiza cabecalho, som e conteudo", async () => {
    const onNavigate = jest.fn();
    const onToggleSound = jest.fn();
    const onBack = jest.fn();
    const { getByText, getByRole } = await render(
      <AdventureShell
        title="Licao"
        equippedTopping="olive"
        onNavigate={onNavigate}
        coins={10}
        soundEnabled
        onToggleSound={onToggleSound}
        onBack={onBack}
        lessonMeta={{ unitTitle: "Unidade", roundIndex: 0, totalRounds: 3, streak: 1 }}
      >
        <Text>Conteudo</Text>
      </AdventureShell>
    );
    expect(getByText("Conteudo")).toBeTruthy();
    fireEvent.press(getByRole("button", { name: "Desligar sons do jogo" }));
    expect(onToggleSound).toHaveBeenCalled();
    fireEvent.press(getByRole("button", { name: "Voltar para a Trilha" }));
    expect(onBack).toHaveBeenCalled();
  });

});
