import type { TrailNodeStatus } from "@/model/entities/adventureConfig";
import type { CurriculumUnit, TrailLesson } from "@/model/entities/curriculum";
import type {
  CompareChallenge,
  MemoryCardSpec,
  MonsterChallenge,
  NumberLineChallenge,
  PizzaOrderChallenge,
  QuantityChallenge,
  QuizChallenge
} from "@/model/entities/game";
import type { ArcadeQuestion } from "@/model/entities/generator";
import type { LessonSessionSpec } from "@/model/entities/lesson";
import type { IngredientId, MemoryDifficulty, PlayerProfile } from "@/model/entities/progress";

export type { TrailNodeStatus };

export type HomeWorldsSummary = {
  completedWorlds: number;
  totalStars: number;
  maxStars: number;
};

export type TrailLessonProgress = {
  lesson: TrailLesson;
  stars: number;
  status: TrailNodeStatus;
};

export type CurriculumUnitProgress = {
  unit: CurriculumUnit;
  masteryPercent: number;
  completedCount: number;
  totalCount: number;
  lessons: TrailLessonProgress[];
};

export type CurriculumProgressSummary = {
  units: CurriculumUnitProgress[];
  activeLesson: TrailLesson;
  allCompleted: boolean;
  completedLessonsCount: number;
  totalLessonsCount: number;
  totalCoursePercent: number;
  totalStarsEarned: number;
};

export interface IActivityUseCases {
  createPizzaSession(count?: number): PizzaOrderChallenge[];
  createCompareSession(count?: number): CompareChallenge[];
  createEquivalentSession(count?: number): QuizChallenge[];
  createDecimalSession(count?: number): QuizChallenge[];
  createOperationsSession(count?: number): QuizChallenge[];
  createNumberLineSession(count?: number): NumberLineChallenge[];
  createQuantitySession(count?: number): QuantityChallenge[];
  createArcadeSession(count?: number): ArcadeQuestion[];
  createMemoryDeck(difficulty: MemoryDifficulty): MemoryCardSpec[];
  createMonsterSession(count?: number): MonsterChallenge[];
  createLessonSession(lessonId: string): LessonSessionSpec;
  checkPizzaAnswer(
    selectedCount: number,
    denominator: number,
    targetNumerator: number,
    targetDenominator: number
  ): boolean;
  checkMultiIngredientPizza(
    sliceIngredients: Record<number, IngredientId>,
    denominator: number,
    challenge: PizzaOrderChallenge
  ): boolean;
  checkMonsterAnswer(
    totalSelected: number,
    denominator: number,
    challenge: MonsterChallenge
  ): boolean;
  computeStars(mistakes: number): number;
  getHomeWorldsSummary(profile: PlayerProfile): HomeWorldsSummary;
  getCurriculumProgress(profile: PlayerProfile): CurriculumProgressSummary;
}
