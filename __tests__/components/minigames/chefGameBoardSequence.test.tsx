import { fireEvent, render } from "@testing-library/react-native";
import { ChefGameBoard } from "@/view/components/chefGameBoard";

const game = { mode: "sequence" as const, round: 0, health: 3, mistakes: 0, cursor: 0, finished: false, won: false };
const challenge = { prompt: "Escolha", options: ["A"], answer: 0 };

describe("ChefGameBoard (sequencia)", () => {
  it("renderiza memorizacao e jogo", async () => {
    const onHide = jest.fn();
    const { getByText } = await render(
      <ChefGameBoard game={game} challenge={challenge} sequence={[0, 1]} showing={true} busy={false} saved={false} message="" onPlay={jest.fn()} onHide={onHide} onRestart={jest.fn()} onBack={jest.fn()} onSave={jest.fn()} />
    );
    fireEvent.press(getByText("Estou pronto"));
    expect(onHide).toHaveBeenCalled();
  });
});
