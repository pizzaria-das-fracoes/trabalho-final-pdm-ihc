import { fireEvent, render } from "@testing-library/react-native";
import { ChefGameBoard } from "@/view/components/chefGameBoard";

const game = { mode: "boss" as const, round: 0, health: 3, mistakes: 0, cursor: 0, finished: false, won: false };
const challenge = { prompt: "Escolha", options: ["A", "B", "C"], answer: 0 };

describe("ChefGameBoard (boss)", () => {
  it("renderiza boss jogando", async () => {
    const onPlay = jest.fn();
    const { getByText } = await render(
      <ChefGameBoard game={game} challenge={challenge} sequence={[]} showing={false} busy={false} saved={false} message="" onPlay={onPlay} onHide={jest.fn()} onRestart={jest.fn()} onBack={jest.fn()} onSave={jest.fn()} />
    );
    fireEvent.press(getByText("A"));
    expect(onPlay).toHaveBeenCalledWith(0);
  });
});
