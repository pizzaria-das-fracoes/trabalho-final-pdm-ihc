import { render } from "@testing-library/react-native";
import { AdventureUnitBanner } from "@/view/components/adventure/AdventureUnitBanner";

describe("AdventureUnitBanner", () => {
  it("renderiza progresso da unidade", async () => {
    const { getByText } = await render(
      <AdventureUnitBanner
        unitNumber={1}
        unitId="u1"
        title="Unidade 1"
        accent="action"
        masteryPercent={50}
        completedCount={1}
        totalCount={3}
      />
    );
    expect(getByText("Unidade 1")).toBeTruthy();
  });
});