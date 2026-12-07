import type { IProgressDataSource } from "@/model/datasources/iProgressDataSource";
import { ACHIEVEMENTS, getLevelFromXp, PROGRESS_TITLES } from "@/model/entities/game";
import { isWorldMastered, MAX_WORLD_STARS, type Attempt, type PlayerProfile } from "@/model/entities/progress";
import type { ISoundService, SoundEffect } from "@/model/services/iSoundService";
import { ValidationError } from "@/model/errors";
import type { AttemptReward, IProgressUseCases, ProgressSnapshot } from "@/usecase/iProgressUseCases";

export const withProgressTitles = (profile: PlayerProfile): PlayerProfile => {
  const { level } = getLevelFromXp(profile.xp);
  const unlockedTitles = PROGRESS_TITLES.filter((title) => level >= title.requiredLevel).map((title) => title.id);
  return { ...profile, unlockedTitles, equippedTitle: unlockedTitles.at(-1) ?? "aprendiz" };
};

export class ProgressUseCases implements IProgressUseCases {
  private pendingProgressUpdate = Promise.resolve();

  constructor(
    private readonly progressDataSource: IProgressDataSource,
    private readonly soundService: ISoundService
  ) {}

  async loadProgress(): Promise<ProgressSnapshot> {
    const [profile, attempts] = await Promise.all([
      this.progressDataSource.getProfile(),
      this.progressDataSource.listAttempts()
    ]);
    return { profile: withProgressTitles(profile), attempts };
  }

  onProgressChanged(callback: () => void): () => void {
    return this.progressDataSource.onProgressChanged(callback);
  }

  private updateProgress<T>(update: () => Promise<T>): Promise<T> {
    const result = this.pendingProgressUpdate.then(update);
    this.pendingProgressUpdate = result.then(() => undefined, () => undefined);
    return result;
  }

  recordAttempt(attempt: Omit<Attempt, "timestamp">): Promise<AttemptReward> {
    return this.updateProgress(() => this.saveAttemptReward(attempt));
  }

  private async saveAttemptReward(attempt: Omit<Attempt, "timestamp">): Promise<AttemptReward> {
    const profile = await this.progressDataSource.getProfile();
    if (isWorldMastered(profile, attempt.worldId)) {
      throw new ValidationError("Você já conquistou a pontuação máxima neste jogo.");
    }
    const fullAttempt: Attempt = { ...attempt, timestamp: new Date().toISOString() };
    await this.progressDataSource.saveAttempt(fullAttempt);
    const attempts = await this.progressDataSource.listAttempts();

    const newStreak = attempt.correct ? profile.streak + 1 : 0;
    const bestStreak = Math.max(profile.bestStreak, newStreak);
    const comboBonus = attempt.correct && newStreak >= 3 ? 5 : 0;
    const xpEarned = attempt.correct ? 20 + comboBonus : 5;
    const coinsEarned = attempt.correct ? 10 + (newStreak >= 3 ? 5 : 0) : 0;

    const updated = withProgressTitles({
      ...profile,
      xp: profile.xp + xpEarned,
      coins: profile.coins + coinsEarned,
      streak: newStreak,
      bestStreak
    });

    const totalCorrect = attempts.filter((a) => a.correct).length;
    const newlyUnlockedAchievements: string[] = [];
    for (const achievement of ACHIEVEMENTS) {
      if (!updated.achievements.includes(achievement.id) && achievement.check(updated, totalCorrect)) {
        updated.achievements = [...updated.achievements, achievement.id];
        newlyUnlockedAchievements.push(achievement.title);
      }
    }

    await this.progressDataSource.saveProfile(updated);

    return {
      xpEarned,
      coinsEarned,
      newStreak,
      newlyUnlockedAchievements,
      profile: updated
    };
  }

  awardWorldStars(worldId: string, stars: number): Promise<PlayerProfile> {
    return this.updateProgress(() => this.saveWorldStars(worldId, stars));
  }

  private async saveWorldStars(worldId: string, stars: number): Promise<PlayerProfile> {
    const profile = await this.progressDataSource.getProfile();
    if (isWorldMastered(profile, worldId)) return withProgressTitles(profile);
    const previous = profile.worldStars[worldId] ?? 0;
    const bestStars = Math.max(previous, Math.min(MAX_WORLD_STARS, Math.max(0, stars)));
    const bonusCoins = bestStars > previous ? (bestStars - previous) * 15 : 5;

    const updated = withProgressTitles({
      ...profile,
      coins: profile.coins + bonusCoins,
      xp: profile.xp + 25,
      worldStars: { ...profile.worldStars, [worldId]: bestStars }
    });

    const attempts = await this.progressDataSource.listAttempts();
    const totalCorrect = attempts.filter((a) => a.correct).length;
    for (const achievement of ACHIEVEMENTS) {
      if (!updated.achievements.includes(achievement.id) && achievement.check(updated, totalCorrect)) {
        updated.achievements = [...updated.achievements, achievement.id];
      }
    }

    await this.progressDataSource.saveProfile(updated);
    return updated;
  }

  recordArcadeScore(score: number): Promise<PlayerProfile> {
    return this.updateProgress(() => this.saveArcadeScore(score));
  }

  private async saveArcadeScore(score: number): Promise<PlayerProfile> {
    const profile = await this.progressDataSource.getProfile();
    const coinsEarned = Math.max(5, Math.floor(score / 10));
    const updated = withProgressTitles({
      ...profile,
      coins: profile.coins + coinsEarned,
      xp: profile.xp + Math.max(15, Math.floor(score / 5)),
      arcadeHighScore: Math.max(profile.arcadeHighScore, score)
    });
    const attempts = await this.progressDataSource.listAttempts();
    const totalCorrect = attempts.filter((a) => a.correct).length;
    for (const achievement of ACHIEVEMENTS) {
      if (!updated.achievements.includes(achievement.id) && achievement.check(updated, totalCorrect)) {
        updated.achievements = [...updated.achievements, achievement.id];
      }
    }
    await this.progressDataSource.saveProfile(updated);
    return updated;
  }

  toggleSound(): Promise<PlayerProfile> {
    return this.updateProgress(async () => {
      const profile = await this.progressDataSource.getProfile();
      const updated = withProgressTitles({ ...profile, soundEnabled: !profile.soundEnabled });
      await this.progressDataSource.saveProfile(updated);
      return updated;
    });
  }

  updateChefName(rawName: string): Promise<PlayerProfile> {
    return this.updateProgress(async () => {
      const profile = await this.progressDataSource.getProfile();
      const clean = rawName.trim().slice(0, 18) || "Chef";
      const updated = withProgressTitles({ ...profile, chefName: clean });
      await this.progressDataSource.saveProfile(updated);
      return updated;
    });
  }

  completeOnboarding(): Promise<PlayerProfile> {
    return this.updateProgress(async () => {
      const profile = await this.progressDataSource.getProfile();
      const updated = withProgressTitles({ ...profile, onboardingCompleted: true });
      await this.progressDataSource.saveProfile(updated);
      return updated;
    });
  }

  resetProgress(): Promise<PlayerProfile> {
    return this.updateProgress(async () => {
      await this.progressDataSource.resetAll();
      return this.progressDataSource.getProfile();
    });
  }

  playSound(effect: SoundEffect, enabled: boolean): void {
    this.soundService.play(effect, enabled);
  }
}
