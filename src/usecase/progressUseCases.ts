import type { IProgressDataSource } from "@/model/datasources/iProgressDataSource";
import { TRAIL_LESSONS } from "@/model/entities/curriculum";
import { ACHIEVEMENTS, getLevelFromXp, PROGRESS_TITLES } from "@/model/entities/game";
import { isWorldMastered, MAX_WORLD_STARS, type Attempt, type PlayerProfile } from "@/model/entities/progress";
import type { ISoundService, SoundEffect } from "@/model/services/iSoundService";
import type { AttemptReward, IProgressUseCases, ProgressSnapshot } from "@/usecase/iProgressUseCases";

const XP_PER_STAR = [30, 35, 45] as const;
const COINS_PER_STAR = 15;
const ARCADE_SCORE_MILESTONES = [100, 250, 500, 1000] as const;
const ARCADE_XP_PER_MILESTONE = 20;
const ARCADE_COINS_PER_MILESTONE = 10;

export const withProgressTitles = (profile: PlayerProfile): PlayerProfile => {
  const { level } = getLevelFromXp(profile.xp);
  const unlockedTitles = PROGRESS_TITLES.filter((title) =>
    title.requiredLevel === null
      ? TRAIL_LESSONS.every(({ progressKey }) => isWorldMastered(profile, progressKey))
      : level >= title.requiredLevel
  ).map((title) => title.id);
  return { ...profile, unlockedTitles, equippedTitle: unlockedTitles.at(-1) ?? "aprendiz" };
};

export class ProgressUseCases implements IProgressUseCases {
  private pendingProgressUpdate = Promise.resolve();

  constructor(
    private readonly progressDataSource: IProgressDataSource,
    private readonly soundService: ISoundService
  ) {}

  async loadProfile(): Promise<PlayerProfile> {
    const profile = await this.progressDataSource.getProfile();
    return withProgressTitles(profile);
  }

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
    return this.updateProgress(() =>
      this.progressDataSource.batchNotifications(() =>
        this.saveAttemptReward(attempt)
      )
    );
  }

  private async saveAttemptReward(attempt: Omit<Attempt, "timestamp">): Promise<AttemptReward> {
    const profile = await this.progressDataSource.getProfile();
    const fullAttempt: Attempt = { ...attempt, timestamp: new Date().toISOString() };
    await this.progressDataSource.saveAttempt(fullAttempt);
    const attempts = await this.progressDataSource.listAttempts();

    const newStreak = attempt.correct ? profile.streak + 1 : 0;
    const bestStreak = Math.max(profile.bestStreak, newStreak);

    const updated = withProgressTitles({
      ...profile,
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
      xpEarned: 0,
      coinsEarned: 0,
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
    const previous = profile.worldStars[worldId] ?? 0;
    const roundedStars = Number.isFinite(stars) ? Math.trunc(stars) : 0;
    const bestStars = Math.max(previous, Math.min(MAX_WORLD_STARS, Math.max(0, roundedStars)));
    if (bestStars === previous) return withProgressTitles(profile);

    const newStars = XP_PER_STAR.slice(previous, bestStars);
    const xpEarned = newStars.reduce<number>((total, xp) => total + xp, 0);

    const updated = withProgressTitles({
      ...profile,
      coins: profile.coins + newStars.length * COINS_PER_STAR,
      xp: profile.xp + xpEarned,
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
    if (!Number.isFinite(score) || score <= profile.arcadeHighScore) {
      return withProgressTitles(profile);
    }
    const milestonesEarned = ARCADE_SCORE_MILESTONES.filter(
      (milestone) => profile.arcadeHighScore < milestone && score >= milestone
    ).length;
    const updated = withProgressTitles({
      ...profile,
      coins: profile.coins + milestonesEarned * ARCADE_COINS_PER_MILESTONE,
      xp: profile.xp + milestonesEarned * ARCADE_XP_PER_MILESTONE,
      arcadeHighScore: score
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
