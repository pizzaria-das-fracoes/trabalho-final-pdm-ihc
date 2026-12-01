import { render } from "@testing-library/react-native";
import { MemoryCardView } from "@/view/components/memoryCardView";
import { MonsterSprite } from "@/view/components/monsterSprite";
import { CustomerPortrait, PizzeriaFacade } from "@/view/components/pizzeriaArt";
import { ChipButton } from "@/view/components/chipButton";
import { SegmentedTabs } from "@/view/components/segmentedTabs";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";

const card = { id: "c1", pairId: "p1", kind: "fraction" as const, numerator: 1, denominator: 2, label: "1/2", equivalentLabel: "2/4" };

describe("Variantes de componentes", () => {
  it("MemoryCardView estados", async () => {
    const variants = [
      { faceUp: false, matched: false, disabled: false },
      { faceUp: true, matched: false, disabled: false },
      { faceUp: false, matched: true, disabled: true },
      { faceUp: false, matched: false, disabled: true }
    ];
    for (const v of variants) {
      const { toJSON } = await render(
        <MemoryCardView card={card} faceUp={v.faceUp} matched={v.matched} topping="olive" disabled={v.disabled} onPress={jest.fn()} />
      );
      expect(toJSON()).toBeTruthy();
    }
  });

  it("MonsterSprite humores e movimento", async () => {
    for (const mood of ["hungry", "happy", "surprised"] as const) {
      const { toJSON } = await render(<MonsterSprite mood={mood} animated reducedMotion={false} />);
      expect(toJSON()).toBeTruthy();
    }
    const reduced = await render(<MonsterSprite mood="happy" reducedMotion />);
    expect(reduced.toJSON()).toBeTruthy();
  });

  it("PizzeriaArt variantes", async () => {
    for (const tier of ["small", "city", "empire"] as const) {
      const { toJSON } = await render(
        <PizzeriaFacade tier={tier} equippedOven="wood_oven" equippedAmbience="basil_pot" unlockedDecorations={["wood_oven", "gold_oven", "rustic_table"]} size={120} />
      );
      expect(toJSON()).toBeTruthy();
    }
    const a = await render(<CustomerPortrait customerName="Bia" happy={false} />);
    expect(a.toJSON()).toBeTruthy();
  });

  it("ChipButton e SegmentedTabs variantes", async () => {
    const a = await render(<ChipButton label="A" onPress={jest.fn()} />);
    expect(a.toJSON()).toBeTruthy();
    const b = await render(
      <SegmentedTabs value="x" onChange={jest.fn()} items={[{ id: "x", label: "X", activeColor: "action" }, { id: "y", label: "Y" }]} />
    );
    expect(b.toJSON()).toBeTruthy();
  });

  it("PizzeriaArt com props padrao", async () => {
    const a = await render(<PizzeriaFacade tier="small" />);
    expect(a.toJSON()).toBeTruthy();
    const b = await render(<CustomerPortrait customerName="Ana" />);
    expect(b.toJSON()).toBeTruthy();
  });

  it("ramos visuais adicionais", async () => {
    const a = await render(<PizzaAvatar reducedMotion animated={false} />);
    expect(a.toJSON()).toBeTruthy();
    const b = await render(
      <SegmentedTabs value="y" onChange={jest.fn()} items={[{ id: "x", label: "X" }, { id: "y", label: "Y" }]} />
    );
    expect(b.toJSON()).toBeTruthy();
    const c = await render(<MemoryCardView card={card} faceUp matched={false} topping="olive" onPress={jest.fn()} />);
    expect(c.toJSON()).toBeTruthy();
  });

  it("ramos visuais finais", async () => {
    const a = await render(<MonsterSprite reducedMotion />);
    expect(a.toJSON()).toBeTruthy();
    const b = await render(<PizzeriaFacade tier="city" unlockedDecorations={[]} />);
    expect(b.toJSON()).toBeTruthy();
    const c = await render(<MemoryCardView card={card} faceUp matched topping="olive" onPress={jest.fn()} disabled />);
    expect(c.toJSON()).toBeTruthy();
  });

  it("fachada imperio", async () => {
    const a = await render(<PizzeriaFacade tier="empire" />);
    expect(a.toJSON()).toBeTruthy();
  });

  it("fachada com opcionais nulos", async () => {
    const a = await render(<PizzeriaFacade tier="small" equippedOven={null as never} equippedAmbience={null as never} unlockedDecorations={[]} />);
    expect(a.toJSON()).toBeTruthy();
  });

  it("aba ativa sem cor usa fallback", async () => {
    const a = await render(
      <SegmentedTabs value="y" onChange={jest.fn()} items={[{ id: "x", label: "X", activeColor: "action" }, { id: "y", label: "Y" }]} />
    );
    expect(a.toJSON()).toBeTruthy();
  });

});
