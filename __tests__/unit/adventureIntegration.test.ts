import { ActivityUseCases } from "@/usecase/activityUseCases";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import { TRAIL_LESSONS } from "@/model/entities/curriculum";

describe("Integração experimental da Aventura", () => {
  const useCases = new ActivityUseCases();
  it("mantém o mapa original separado da trilha", () => {
    const profile = { ...DEFAULT_PROFILE, worldStars: { "u1-romanos": 3 } };
    expect(useCases.getHomeWorldsSummary(profile).totalStars).toBe(0);
    expect(useCases.getCurriculumProgress(profile).totalStarsEarned).toBe(3);
  });
  it("desbloqueia a próxima lição após a primeira", () => {
    const initial = useCases.getCurriculumProgress(DEFAULT_PROFILE);
    expect(initial.activeLesson.id).toBe(TRAIL_LESSONS[0].id);
    const next = useCases.getCurriculumProgress({ ...DEFAULT_PROFILE, worldStars: { [TRAIL_LESSONS[0].progressKey]: 2 } });
    expect(next.activeLesson.id).toBe(TRAIL_LESSONS[1].id);
  });
  it("mantém alternativas distintas e resposta presente nas questões de escolha", () => {
    for (const lesson of TRAIL_LESSONS.filter((item) => item.route.startsWith("/lesson/"))) {
      for (const question of useCases.createLessonSession(lesson.id).questions) {
        if (question.interaction === "choice") {
          expect(question.options).toContain(question.expected);
          expect(new Set(question.options).size).toBe(question.options?.length);
        }
      }
    }
  });
});
