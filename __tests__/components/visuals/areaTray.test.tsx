import { render } from "@testing-library/react-native";
import { AreaTrayVisual } from "@/view/components/visuals/AreaTrayVisual";

describe("AreaTrayVisual", () => {
  it("renderiza area e divisao", async () => {
    const { toJSON } = await render(
      <AreaTrayVisual rows={2} cols={3} leftLabel="2" topLabel="3" splitTop={["1", "2"]} />
    );
    expect(toJSON()).toBeTruthy();
  });
});
