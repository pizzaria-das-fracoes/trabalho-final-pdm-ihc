import { render } from "@testing-library/react-native";
import { MemoryCardView } from "@/view/components/memoryCardView";

const card = { id: "c1", pairId: "p1", kind: "fraction" as const, numerator: 1, denominator: 2, label: "1/2", equivalentLabel: "2/4" };

describe("MemoryCardView", () => {
  it("renderiza carta virada e combinada", async () => {
    const { getByRole, rerender } = await render(
      <MemoryCardView card={card} faceUp={false} matched={false} topping="olive" onPress={jest.fn()} />
    );
    expect(getByRole("button")).toBeTruthy();
    await rerender(<MemoryCardView card={card} faceUp matched topping="olive" onPress={jest.fn()} disabled />);
    expect(getByRole("button")).toBeTruthy();
  });

  it("expõe a indisponibilidade de uma carta travada também para acessibilidade", async () => {
    const { getByRole } = await render(
      <MemoryCardView
        card={card}
        faceUp={false}
        matched={false}
        topping="olive"
        size={48}
        disabled
        onPress={jest.fn()}
      />
    );

    expect(getByRole("button").props.accessibilityState).toEqual({
      selected: false,
      disabled: true
    });
  });
});
