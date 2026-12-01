import { render } from "@testing-library/react-native";
import { TicketsAndCouponsVisual } from "@/view/components/visuals/TicketsAndCouponsVisual";

describe("TicketsAndCouponsVisual", () => {
  it("renderiza cupom de pizza", async () => {
    const { toJSON } = await render(
      <TicketsAndCouponsVisual kind="coupon-pizza" priceCoins={10} discountPercent={25} shadedFourthCount={1} topping="olive" />
    );
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza pedido", async () => {
    const { toJSON } = await render(
      <TicketsAndCouponsVisual
        kind="order-ticket"
        title="Pedido"
        badgeText="#1"
        rows={[{ label: "Pizza", value: "1", tone: "action" }]}
        highlightFormula="1+1"
      />
    );
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza ferramenta de medida", async () => {
    const { toJSON } = await render(
      <TicketsAndCouponsVisual kind="measure-tool" tool="ruler" primaryValue="5 cm" secondaryValue="2 cm" badgeText="5" />
    );
    expect(toJSON()).toBeTruthy();
  });
});
