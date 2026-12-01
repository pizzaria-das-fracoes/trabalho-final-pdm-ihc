import { render } from "@testing-library/react-native";
import { MonsterSprite } from "@/view/components/monsterSprite";

describe("MonsterSprite", () => {
  it("renderiza humores", async () => {
    const { toJSON } = await render(<MonsterSprite mood="hungry" animated label="monstro" />);
    expect(toJSON()).toBeTruthy();
  });
});
