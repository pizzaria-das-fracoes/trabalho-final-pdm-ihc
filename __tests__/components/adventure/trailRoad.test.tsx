import { render } from "@testing-library/react-native";
import { AdventureTrailRoad } from "@/view/components/adventure/AdventureTrailRoad";

describe("AdventureTrailRoad", () => {
  it("renderiza segmentos", async () => {
    const { toJSON, rerender } = await render(
      <AdventureTrailRoad from="left" to="center" trackWidth={300} clusterWidth={128} completed />
    );
    expect(toJSON()).toBeTruthy();
    await rerender(<AdventureTrailRoad from="right" to="left" trackWidth={300} clusterWidth={128} />);
    expect(toJSON()).toBeTruthy();
  });
});