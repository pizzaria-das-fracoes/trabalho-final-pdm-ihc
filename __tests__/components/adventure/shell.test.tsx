import { Text } from "react-native";
import { fireEvent, render } from "@testing-library/react-native";
import { AdventureShell } from "@/view/components/adventure/AdventureShell";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";

describe("AdventureShell", () => {
  it("pede confirmação ao voltar e não exibe o controle de som", async () => {
    const onNavigate = jest.fn();
    const onBack = jest.fn();
    const Lesson = () => {
      const [state, actions] = useBackGuardViewModel();
      return <AdventureShell
        title="Licao"
        equippedTopping="olive"
        onNavigate={onNavigate}
        coins={10}
        onBack={onBack}
        matchExit={{ active: true, exitConfirmation: { ...state, ...actions }, onExit: onBack, title: "Sair da fase?" }}
        lessonMeta={{ unitTitle: "Unidade", roundIndex: 1, totalRounds: 3, streak: 1 }}
      >
        <Text>Conteudo</Text>
      </AdventureShell>;
    };
    const { getByText, getByRole, queryByRole } = await render(<Lesson />);
    expect(getByText("Conteudo")).toBeTruthy();
    expect(queryByRole("button", { name: /sons do jogo/i })).toBeNull();
    const voltar = () => fireEvent.press(getByRole("button", { name: "Voltar para a Trilha" }));
    await voltar();
    expect(getByRole("header", { name: "Sair da fase?" })).toBeTruthy();
    expect(onBack).not.toHaveBeenCalled();
    await fireEvent.press(getByRole("button", { name: "Continuar" }));
    expect(getByText("2/3")).toBeTruthy();
    expect(onBack).not.toHaveBeenCalled();
    await voltar();
    await fireEvent.press(getByRole("button", { name: "Sair" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

});
