import { generateArcadeSession, generatePizzaSession } from "@/model/entities/generator";
import { ActivityUseCases } from "@/usecase/activityUseCases";

describe("geradores limites", () => {
  it("arcade zero e acima do pool", () => {
    expect(generateArcadeSession(0)).toEqual([]);
    expect(generateArcadeSession(50).length).toBeGreaterThan(0);
  });

  it("pizza zero", () => {
    expect(generatePizzaSession(0)).toEqual([]);
  });

  it("createArcadeSession zero", () => {
    const act = new ActivityUseCases();
    expect(act.createArcadeSession(0)).toEqual([]);
  });
});
