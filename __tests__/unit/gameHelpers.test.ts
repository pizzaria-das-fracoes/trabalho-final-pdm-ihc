import { DEFAULT_PROFILE } from "@/model/entities/progress";
import { getPizzeriaLevelInfo } from "@/model/entities/game";

const base = { ...DEFAULT_PROFILE, worldStars: {}, unlockedDecorations: [], xp: 0 };

describe("getPizzeriaLevelInfo", () => {
  it("nivel pequeno", () => {
    expect(getPizzeriaLevelInfo(base).tier).toBe("small");
  });

  it("nivel cidade", () => {
    const info = getPizzeriaLevelInfo({ ...base, worldStars: { pizza: 3, compare: 3 }, xp: 900 });
    expect(info.tier).toBe("city");
  });

  it("nivel imperio", () => {
    const info = getPizzeriaLevelInfo({
      ...base,
      worldStars: { pizza: 3, compare: 3, equivalent: 3, memory: 3, decimal: 3, quantity: 3 },
      xp: 600
    });
    expect(info.tier).toBe("empire");
    expect(info.nextGoalLabel).toContain("Falta 1 degrau");
  });

  it("nivel maximo", () => {
    const info = getPizzeriaLevelInfo({ ...base, worldStars: { pizza: 3, compare: 3, equivalent: 3, memory: 3, decimal: 3, quantity: 3, monster: 3, kitchen: 3, boss: 3, sequence: 3 }, xp: 5000, unlockedDecorations: ["wood_oven", "gold_oven", "rustic_table"] });
    expect(info.level).toBe(10);
    expect(info.nextGoalLabel).toContain("máximo");
  });
});