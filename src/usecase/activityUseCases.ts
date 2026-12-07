import { CURRICULUM_UNITS, TRAIL_LESSONS } from "@/model/entities/curriculum";
import { equivalent, fraction } from "@/model/entities/fraction";
import {
  GAME_WORLDS,
  type CompareChallenge,
  type MemoryCardSpec,
  type MonsterChallenge,
  type NumberLineChallenge,
  type PizzaOrderChallenge,
  type QuantityChallenge,
  type QuizChallenge
} from "@/model/entities/game";
import {
  generateArcadeSession,
  generateCompareSession,
  generateDecimalSession,
  generateEquivalentSession,
  generateMemoryDeck,
  generateMonsterSession,
  generateNumberLineSession,
  generateOperationsSession,
  generatePizzaSession,
  generateQuantitySession,
  type ArcadeQuestion
} from "@/model/entities/generator";
import type { LessonSessionSpec } from "@/model/entities/lesson";
import { generateLessonSession } from "@/model/entities/lessonGenerator";
import type { IngredientId, MemoryDifficulty, PlayerProfile } from "@/model/entities/progress";
import type {
  CurriculumProgressSummary,
  HomeWorldsSummary,
  IActivityUseCases,
  TrailLessonProgress
} from "@/usecase/iActivityUseCases";

export class ActivityUseCases implements IActivityUseCases {
  createPizzaSession(count = 4): PizzaOrderChallenge[] {
    return generatePizzaSession(count);
  }

  createCompareSession(count = 4): CompareChallenge[] {
    return generateCompareSession(count);
  }

  createEquivalentSession(count = 4): QuizChallenge[] {
    return generateEquivalentSession(count);
  }

  createDecimalSession(count = 4): QuizChallenge[] {
    return generateDecimalSession(count);
  }

  createOperationsSession(count = 4): QuizChallenge[] {
    return generateOperationsSession(count);
  }

  createNumberLineSession(count = 4): NumberLineChallenge[] {
    return generateNumberLineSession(count);
  }

  createQuantitySession(count = 4): QuantityChallenge[] {
    return generateQuantitySession(count);
  }

  createArcadeSession(count = 7): ArcadeQuestion[] {
    return generateArcadeSession(count);
  }

  createMemoryDeck(difficulty: MemoryDifficulty): MemoryCardSpec[] {
    return generateMemoryDeck(difficulty);
  }

  createMonsterSession(count = 5): MonsterChallenge[] {
    return generateMonsterSession(count);
  }

  createLessonSession(lessonId: string): LessonSessionSpec {
    return generateLessonSession(lessonId);
  }

  checkPizzaAnswer(
    selectedCount: number,
    denominator: number,
    targetNumerator: number,
    targetDenominator: number
  ): boolean {
    if (selectedCount <= 0) return false;
    return equivalent(
      fraction(selectedCount, denominator),
      fraction(targetNumerator, targetDenominator)
    );
  }

  checkMultiIngredientPizza(
    sliceIngredients: Record<number, IngredientId>,
    denominator: number,
    challenge: PizzaOrderChallenge
  ): boolean {
    const entries = Object.entries(sliceIngredients).filter(
      ([idxStr]) => Number(idxStr) >= 0 && Number(idxStr) < denominator
    );
    if (entries.length === 0) return false;

    if (challenge.orderType === "multi" && challenge.ingredientTargets && challenge.ingredientTargets.length > 1) {
      const counts: Partial<Record<IngredientId, number>> = {};
      for (const [, ing] of entries) {
        counts[ing] = (counts[ing] ?? 0) + 1;
      }
      const totalExpectedSlices = challenge.ingredientTargets.every((target) => {
        const count = counts[target.ingredient] ?? 0;
        if (count <= 0) return false;
        return equivalent(fraction(count, denominator), fraction(target.numerator, target.denominator));
      });
      const expectedKeys = new Set(challenge.ingredientTargets.map((t) => t.ingredient));
      const noExtraIngredients = entries.every(([, ing]) => expectedKeys.has(ing));
      return totalExpectedSlices && noExtraIngredients;
    }

    return this.checkPizzaAnswer(
      entries.length,
      denominator,
      challenge.targetNumerator,
      challenge.targetDenominator
    );
  }

  checkMonsterAnswer(
    totalSelected: number,
    denominator: number,
    challenge: MonsterChallenge
  ): boolean {
    if (totalSelected <= 0) return false;
    if (challenge.requiredDenominator && denominator !== challenge.requiredDenominator) {
      return false;
    }
    return equivalent(
      fraction(totalSelected, denominator),
      fraction(challenge.targetNumerator, challenge.targetDenominator)
    );
  }

  computeStars(mistakes: number): number {
    if (mistakes === 0) return 3;
    if (mistakes <= 2) return 2;
    return 1;
  }

  getHomeWorldsSummary(profile: PlayerProfile): HomeWorldsSummary {
    const completedWorlds = GAME_WORLDS.filter((world) => (profile.worldStars[world.id] ?? 0) > 0).length;
    const totalStars = GAME_WORLDS.reduce((acc, world) => acc + (profile.worldStars[world.id] ?? 0), 0);
    return {
      completedWorlds,
      totalStars,
      maxStars: GAME_WORLDS.length * 3
    };
  }

  getCurriculumProgress(profile: PlayerProfile): CurriculumProgressSummary {
    const getStarsForLesson = (progressKey: string): number => {
      if (progressKey === "arcade") {
        const stored = profile.worldStars.arcade ?? 0;
        if (stored > 0) return stored;
        return profile.arcadeHighScore >= 100
          ? 3
          : profile.arcadeHighScore >= 60
            ? 2
            : profile.arcadeHighScore > 0
              ? 1
              : 0;
      }
      return profile.worldStars[progressKey] ?? 0;
    };

    const lessonsWithStatus: TrailLessonProgress[] = [];
    let foundFirstIncomplete = false;

    for (const lesson of TRAIL_LESSONS) {
      const stars = getStarsForLesson(lesson.progressKey);
      if (stars > 0) {
        lessonsWithStatus.push({ lesson, stars, status: "completed" });
      } else if (!foundFirstIncomplete) {
        foundFirstIncomplete = true;
        lessonsWithStatus.push({ lesson, stars: 0, status: "active" });
      } else {
        lessonsWithStatus.push({ lesson, stars: 0, status: "locked" });
      }
    }

    const completedLessonsCount = lessonsWithStatus.filter((l) => l.status === "completed").length;
    const totalLessonsCount = lessonsWithStatus.length;
    const allCompleted = totalLessonsCount > 0 && completedLessonsCount === totalLessonsCount;
    const activeEntry =
      lessonsWithStatus.find((item) => item.status === "active") ??
      lessonsWithStatus.find((item) => item.stars < 3) ??
      lessonsWithStatus[Math.max(0, lessonsWithStatus.length - 1)];

    const units = CURRICULUM_UNITS.map((unit) => {
      const unitLessons = lessonsWithStatus.filter((item) => item.lesson.unitId === unit.id);
      const completedCount = unitLessons.filter((item) => item.status === "completed").length;
      const totalCount = unitLessons.length;
      const masteryPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
      return {
        unit,
        masteryPercent,
        completedCount,
        totalCount,
        lessons: unitLessons
      };
    });

    const totalCoursePercent =
      totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;
    const totalStarsEarned = lessonsWithStatus.reduce((acc, l) => acc + l.stars, 0);

    return {
      units,
      activeLesson: activeEntry.lesson,
      allCompleted,
      completedLessonsCount,
      totalLessonsCount,
      totalCoursePercent,
      totalStarsEarned
    };
  }
}
