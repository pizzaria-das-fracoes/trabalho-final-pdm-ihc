import { ActivityUseCases } from "@/usecase/activityUseCases";
import type { PizzaOrderChallenge } from "@/model/entities/game";

const act = new ActivityUseCases();

const multiChallenge: PizzaOrderChallenge = {
  id: "multi",
  customer: "multi",
  orderType: "multi",
  targetNumerator: 1,
  targetDenominator: 2,
  initialDenominator: 4,
  allowCutChange: true,
  ingredientTargets: [
    { ingredient: "tomato", numerator: 1, denominator: 4 },
    { ingredient: "cheese", numerator: 1, denominator: 4 }
  ],
  hint: "hint"
};

const simpleChallenge: PizzaOrderChallenge = {
  id: "simple",
  customer: "simple",
  orderType: "simple",
  targetNumerator: 1,
  targetDenominator: 2,
  initialDenominator: 2,
  allowCutChange: false,
  hint: "hint"
};

describe("ActivityUseCases branches", () => {
  it("checkMultiIngredientPizza: vazio, multi correto, ingrediente extra e fallback simples", () => {
    expect(act.checkMultiIngredientPizza({}, 4, multiChallenge)).toBe(false);

    expect(
      act.checkMultiIngredientPizza({ 0: "tomato", 1: "cheese" }, 4, multiChallenge)
    ).toBe(true);

    expect(
      act.checkMultiIngredientPizza({ 0: "tomato", 1: "olive" }, 4, multiChallenge)
    ).toBe(false);

    expect(act.checkMultiIngredientPizza({ 0: "tomato" }, 2, simpleChallenge)).toBe(true);
  });

  it("checkMonsterAnswer: vazio, denominador exigido e equivalente", () => {
    const base = {
      id: "m",
      prompt: "p",
      targetNumerator: 1,
      targetDenominator: 2,
      initialDenominator: 2,
      allowCutChange: false,
      maxPizzas: 1 as const,
      hint: "h",
      reactionSuccess: "r"
    };

    expect(act.checkMonsterAnswer(0, 2, base)).toBe(false);
    expect(act.checkMonsterAnswer(1, 2, { ...base, requiredDenominator: 4 })).toBe(false);
    expect(act.checkMonsterAnswer(1, 2, base)).toBe(true);
  });

  it("createArcadeSession gera partidas", () => {
    expect(act.createArcadeSession().length).toBeGreaterThan(0);
  });

  it("createPizzaSession zero", () => {
    expect(act.createPizzaSession(0)).toEqual([]);
  });
});
