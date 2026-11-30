import { generateMemoryDeck, generateMonsterSession, generatePizzaSession } from "@/model/entities/generator";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import { ActivityUseCases } from "@/usecase/activityUseCases";

const act = new ActivityUseCases();

describe("cobertura de ramos", () => {
  it("memory especial e arcade acima do pool", () => {
    expect(generateMemoryDeck("especial").length).toBeGreaterThan(0);
    expect(generateMonsterSession(50).length).toBeGreaterThan(0);
    expect(generatePizzaSession(50).length).toBeGreaterThan(0);
  });

  it("progresso arcade por estrelas e highscore", () => {
    const base = { ...DEFAULT_PROFILE, worldStars: {}, arcadeHighScore: 0 };
    expect(act.getCurriculumProgress({ ...base, worldStars: { arcade: 2 } })).toBeDefined();
    expect(act.getCurriculumProgress({ ...base, arcadeHighScore: 120 })).toBeDefined();
    expect(act.getCurriculumProgress({ ...base, arcadeHighScore: 70 })).toBeDefined();
    expect(act.getCurriculumProgress(base)).toBeDefined();
  });
});
