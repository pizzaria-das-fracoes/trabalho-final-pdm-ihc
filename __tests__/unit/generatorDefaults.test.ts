import {
  generatePizzaSession,
  generateMonsterSession,
  generateCompareSession,
  generateEquivalentSession,
  generateDecimalSession,
  generateNumberLineSession,
  generateQuantitySession,
  generateOperationsSession,
  generateArcadeSession
} from "@/model/entities/generator";

describe("geradores com argumentos padrao", () => {
  it("usa valores padrao", () => {
    expect(generatePizzaSession().length).toBeGreaterThan(0);
    expect(generateMonsterSession().length).toBeGreaterThan(0);
    expect(generateCompareSession().length).toBeGreaterThan(0);
    expect(generateEquivalentSession().length).toBeGreaterThan(0);
    expect(generateDecimalSession().length).toBeGreaterThan(0);
    expect(generateNumberLineSession().length).toBeGreaterThan(0);
    expect(generateQuantitySession().length).toBeGreaterThan(0);
    expect(generateOperationsSession().length).toBeGreaterThan(0);
    expect(generateArcadeSession().length).toBeGreaterThan(0);
  });
});
