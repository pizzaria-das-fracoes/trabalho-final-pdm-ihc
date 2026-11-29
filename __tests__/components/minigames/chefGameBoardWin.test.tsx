import { fireEvent, render } from "@testing-library/react-native";
import { ChefGameBoard } from "@/view/components/chefGameBoard";

const game = { mode: "boss" as const, round: 5, health: 3, mistakes: 0, cursor: 0, finished: true, won: true };
const challenge = { prompt: "Escolha", options: ["A"], answer: 0 };

describe("ChefGameBoard (vitoria)", () => {
  it("renderiza vitoria e salva estrelas", async () => {
    const onSave = jest.fn();
    const { getByText } = await render(
      <ChefGameBoard game={game} challenge={challenge} sequence={[]} showing={false} busy={false} saved={false} message="" onPlay={jest.fn()} onHide={jest.fn()} onRestart={jest.fn()} onBack={jest.fn()} onSave={onSave} />
    );
    fireEvent.press(getByText("Receber estrelas"));
    expect(onSave).toHaveBeenCalled();
  });
});
