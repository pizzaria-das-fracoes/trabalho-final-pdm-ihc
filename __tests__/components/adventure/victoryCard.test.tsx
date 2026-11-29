import { fireEvent, render } from "@testing-library/react-native";
import { AdventureVictoryCard } from "@/view/components/adventure/AdventureVictoryCard";

describe("AdventureVictoryCard", () => {
  it("renderiza vitoria e acoes", async () => {
    const onReplay = jest.fn();
    const onMap = jest.fn();
    const { getByRole } = await render(
      <AdventureVictoryCard
        worldTitle="Fracoes"
        stars={2}
        chefName="Ana"
        hat="chef"
        isFirstClear
        sessionXpEarned={10}
        sessionCoinsEarned={5}
        onReplay={onReplay}
        onMap={onMap}
      />
    );
    fireEvent.press(getByRole("button", { name: "Jogar de novo" }));
    expect(onReplay).toHaveBeenCalled();
    fireEvent.press(getByRole("button", { name: "Continuar trilha" }));
    expect(onMap).toHaveBeenCalled();
  });
});