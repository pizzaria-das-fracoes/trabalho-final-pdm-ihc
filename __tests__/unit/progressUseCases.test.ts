import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { TRAIL_LESSONS } from "@/model/entities/curriculum";
import { ProgressUseCases } from "@/usecase/progressUseCases";

describe("ProgressUseCases — regras de progresso, combo, estrelas e perfil", () => {
  const createSubject = () => {
    const dataSource = new MemoryProgressDataSource();
    const soundService = new MemorySoundService();
    const useCases = new ProgressUseCases(dataSource, soundService);
    return { dataSource, soundService, useCases };
  };

  it("notifica apenas uma vez por tentativa registrada", async () => {
    const { useCases } = createSubject();
    const listener = jest.fn();
    const unsubscribe = useCases.onProgressChanged(listener);

    await useCases.recordAttempt({
      questionId: "q-notify",
      worldId: "pizza",
      correct: true,
      answer: "1"
    });

    expect(listener).toHaveBeenCalledTimes(1);

    const snapshot = await useCases.loadProgress();
    expect(snapshot.attempts).toHaveLength(1);
    expect(snapshot.profile.streak).toBe(1);

    unsubscribe();
  });

  it("preserva notificacoes de operacoes independentes", async () => {
    const { useCases } = createSubject();
    const listener = jest.fn();
    const unsubscribe = useCases.onProgressChanged(listener);

    await useCases.toggleSound();
    await useCases.updateChefName("Chef Teste");

    expect(listener).toHaveBeenCalledTimes(2);
    unsubscribe();
  });

  it("libera notificacoes pendentes quando uma operacao falha", async () => {
    const { dataSource } = createSubject();
    const listener = jest.fn();
    const unsubscribe = dataSource.onProgressChanged(listener);

    await expect(
      dataSource.batchNotifications(async () => {
        const profile = await dataSource.getProfile();
        await dataSource.saveProfile(profile);
        throw new Error("Falha de teste");
      })
    ).rejects.toThrow("Falha de teste");

    expect(listener).toHaveBeenCalledTimes(1);

    await dataSource.saveProfile(await dataSource.getProfile());
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
  });

  it("registra combos sem pagar por resposta e reinicia a sequência no erro", async () => {
    const { useCases } = createSubject();

    const r1 = await useCases.recordAttempt({ questionId: "q1", worldId: "pizza", correct: true, answer: "3/4" });
    expect(r1).toMatchObject({ xpEarned: 0, coinsEarned: 0, newStreak: 1 });
    expect(r1.newlyUnlockedAchievements).toContain("Primeira Fornada");

    const r2 = await useCases.recordAttempt({ questionId: "q2", worldId: "pizza", correct: true, answer: "1/2" });
    expect(r2).toMatchObject({ xpEarned: 0, coinsEarned: 0, newStreak: 2 });

    const r3 = await useCases.recordAttempt({ questionId: "q3", worldId: "pizza", correct: true, answer: "2/3" });
    expect(r3).toMatchObject({ xpEarned: 0, coinsEarned: 0, newStreak: 3 });
    expect(r3.newlyUnlockedAchievements).toContain("Combo Quentinho");

    const miss = await useCases.recordAttempt({ questionId: "q4", worldId: "pizza", correct: false, answer: "1/4" });
    expect(miss).toMatchObject({ xpEarned: 0, coinsEarned: 0, newStreak: 0 });
    expect(miss.profile.bestStreak).toBe(3);
  });

  it("limita estrelas entre 0 e 3 e recompensa apenas evolução positiva no mapa", async () => {
    const { useCases } = createSubject();

    const initial = await useCases.awardWorldStars("pizza", 1);
    expect(initial).toMatchObject({ xp: 30, coins: 45 });

    const first = await useCases.awardWorldStars("pizza", 2);
    expect(first.xp).toBe(65);
    expect(first.worldStars.pizza).toBe(2);
    expect(first.coins).toBe(60); // 30 iniciais + 2 * 15

    const sameOrLower = await useCases.awardWorldStars("pizza", 1);
    expect(sameOrLower.worldStars.pizza).toBe(2);
    expect(sameOrLower).toEqual(first);

    const mastered = await useCases.awardWorldStars("pizza", 3);
    expect(mastered).toMatchObject({ xp: 110, coins: 75 });

    const clampedHigh = await useCases.awardWorldStars("compare", 99);
    expect(clampedHigh.worldStars.compare).toBe(3);
    expect(clampedHigh).toMatchObject({ xp: 220, coins: 120 });
  });

  it("registra recorde do Arcade e desbloqueia conquista Raio da Pizzaria", async () => {
    const { useCases } = createSubject();

    const high = await useCases.recordArcadeScore(120);
    expect(high.arcadeHighScore).toBe(120);
    expect(high).toMatchObject({ xp: 20, coins: 40 });
    expect(high.achievements).toContain("arcade-hero");

    const lower = await useCases.recordArcadeScore(20);
    expect(lower.arcadeHighScore).toBe(120);
    expect(lower).toEqual(high);

    const higherWithoutMilestone = await useCases.recordArcadeScore(249);
    expect(higherWithoutMilestone).toMatchObject({ arcadeHighScore: 249, xp: 20, coins: 40 });

    const top = await useCases.recordArcadeScore(1500);
    expect(top).toMatchObject({ arcadeHighScore: 1500, xp: 80, coins: 70 });
    expect(await useCases.recordArcadeScore(1500)).toEqual(top);
  });

  it("recalcula os títulos por nível e ignora a Lenda legada sem domínio da Aventura", async () => {
    const { dataSource, useCases } = createSubject();
    const initial = await dataSource.getProfile();
    await dataSource.saveProfile({ ...initial, xp: 470, worldStars: { compare: 3 }, equippedTitle: "lenda", unlockedTitles: ["aprendiz", "lenda"] });
    expect((await useCases.loadProgress()).profile).toMatchObject({
      equippedTitle: "aprendiz",
      unlockedTitles: ["aprendiz"],
      coins: initial.coins
    });

    const result = await useCases.awardWorldStars("pizza", 1);
    expect(result).toMatchObject({ xp: 500, equippedTitle: "velocista", coins: initial.coins + 15 });
    await dataSource.saveProfile({ ...result, xp: 6000 });
    expect((await useCases.loadProgress()).profile).toMatchObject({
      equippedTitle: "mestre",
      unlockedTitles: ["aprendiz", "velocista", "cortador", "mestre"]
    });
  });

  it("libera a Lenda somente quando todas as fases da Aventura têm três estrelas", async () => {
    const { dataSource, useCases } = createSubject();
    const initial = await dataSource.getProfile();
    const worldStars = Object.fromEntries(TRAIL_LESSONS.map(({ progressKey }) => [progressKey, 3]));
    worldStars["chef-supremo"] = 2;
    await dataSource.saveProfile({ ...initial, xp: 3000, worldStars, arcadeHighScore: 1000 });

    expect((await useCases.loadProgress()).profile.equippedTitle).toBe("mestre");
    const result = await useCases.awardWorldStars("chef-supremo", 3);
    expect(result).toMatchObject({
      xp: 3045,
      equippedTitle: "lenda",
      unlockedTitles: ["aprendiz", "velocista", "cortador", "mestre", "lenda"]
    });
  });

  it("registra replay após três estrelas e preserva o melhor resultado", async () => {
    const { useCases } = createSubject();
    const [first, duplicate] = await Promise.all([
      useCases.awardWorldStars("pizza", 3),
      useCases.awardWorldStars("pizza", 3)
    ]);
    expect(duplicate).toEqual(first);
    const attempt = await useCases.recordAttempt({ questionId: "q1", worldId: "pizza", correct: true, answer: "1" });
    expect(attempt.profile.xp).toBe(first.xp);
    expect(attempt.profile.coins).toBe(first.coins);
    const replay = await useCases.awardWorldStars("pizza", 1);
    expect(replay.worldStars.pizza).toBe(3);
    expect(replay.xp).toBe(attempt.profile.xp);
    expect(replay.coins).toBe(attempt.profile.coins);
    expect(new Set(replay.achievements).size).toBe(replay.achievements.length);
    const snapshot = await useCases.loadProgress();
    expect(snapshot.attempts).toHaveLength(1);
    expect(snapshot.profile).toEqual(replay);
  });

  it("sanitiza nome do chef, alterna som, notifica assinantes e zera progresso", async () => {
    const { useCases, soundService } = createSubject();
    const listener = jest.fn();
    const unsubscribe = useCases.onProgressChanged(listener);

    const longNamed = await useCases.updateChefName("   Mestre Pizzaiolo Extra Longo   ");
    expect(longNamed.chefName).toBe("Mestre Pizzaiolo E");
    expect(longNamed.chefName.length).toBe(18);

    const emptyNamed = await useCases.updateChefName("    ");
    expect(emptyNamed.chefName).toBe("Chef");

    const muted = await useCases.toggleSound();
    expect(muted.soundEnabled).toBe(false);
    useCases.playSound("pop", muted.soundEnabled);
    useCases.playSound("coin", true);
    expect(soundService.played).toEqual(["coin"]);

    const resetProfile = await useCases.resetProgress();
    expect(resetProfile.coins).toBe(30);
    expect(listener).toHaveBeenCalled();

    unsubscribe();
    const callsBefore = listener.mock.calls.length;
    await useCases.toggleSound();
    expect(listener.mock.calls.length).toBe(callsBefore);
  });
});
