import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { TRAIL_LESSONS, getTrailLessonById } from "@/model/entities/curriculum";
import { GAME_WORLDS } from "@/model/entities/game";
import { generateLessonSession } from "@/model/entities/lessonGenerator";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import { ProgressUseCases } from "@/usecase/progressUseCases";

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  return { ds, sound, prog: new ProgressUseCases(ds, sound) };
};

describe("Desafio Final da Aventura", () => {
  it("inclui todas as estações do Mapa com a mesma rota e a mesma chave de estrelas", () => {
    for (const world of GAME_WORLDS) {
      expect(TRAIL_LESSONS).toContainEqual(expect.objectContaining({
        route: world.route,
        progressKey: world.id
      }));
    }
    expect(getTrailLessonById("pizza").title).toBe("Monte a Pizza");
    expect(TRAIL_LESSONS).toHaveLength(46);
  });

  it("nodo final usa rota de licao e nao /arcade", () => {
    const finalNode = TRAIL_LESSONS[TRAIL_LESSONS.length - 1];
    expect(finalNode.id).toBe("chef-supremo");
    expect(finalNode.route).toBe("/lesson/chef-supremo");
    expect(finalNode.route).not.toBe("/arcade");
  });

  it("gera questoes matematicas validas para o desafio final", () => {
    const session = generateLessonSession("chef-supremo");
    expect(session.questions.length).toBeGreaterThan(0);
    for (const q of session.questions) {
      expect(q.options).toBeDefined();
      expect(q.options!.length).toBeGreaterThan(0);
      expect(q.expected).toBeTruthy();
    }
  });

  it("usa fallback de questoes para licao inexistente", () => {
    const session = generateLessonSession("nao-existe");
    expect(session.questions.length).toBeGreaterThan(0);
  });

  it("getTrailLessonById retorna o desafio final", () => {
    expect(getTrailLessonById("chef-supremo").id).toBe("chef-supremo");
  });

  it("concluir o desafio final marca a jornada como completa", async () => {
    const { prog } = setup();
    for (const lesson of TRAIL_LESSONS) {
      await prog.awardWorldStars(lesson.id, 3);
    }
    const snapshot = await prog.loadProgress();
    const allCompleted = TRAIL_LESSONS.every((l) => (snapshot.profile.worldStars[l.id] ?? 0) > 0);
    expect(allCompleted).toBe(true);
    expect(snapshot.profile.worldStars["chef-supremo"]).toBe(3);
    expect(DEFAULT_PROFILE.onboardingCompleted).toBe(false);
  });
});
