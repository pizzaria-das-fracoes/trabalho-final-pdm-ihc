import { type Href, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import { resolveMapReturnRoute } from "@/model/entities/adventureConfig";
import { equivalent, fraction } from "@/model/entities/fraction";
import {
  MEMORY_DIFFICULTIES,
  type MemoryCardSpec
} from "@/model/entities/game";
import { DEFAULT_PROFILE, type MemoryDifficulty, type PlayerProfile } from "@/model/entities/progress";
import { DomainError } from "@/model/errors";
import type { IActivityUseCases } from "@/usecase/iActivityUseCases";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

export type MemoryResetTarget = "restart" | "levels" | null;

export type MemoryState = {
  profile: PlayerProfile;
  loading: boolean;
  activeRoute: string;
  difficulty: MemoryDifficulty;
  difficulties: typeof MEMORY_DIFFICULTIES;
  hasStarted: boolean;
  confirmResetTarget: MemoryResetTarget;
  cards: MemoryCardSpec[];
  flippedIndices: number[];
  matchedPairIds: string[];
  moves: number;
  mistakes: number;
  locked: boolean;
  completed: boolean;
  earnedStars: number;
  feedbackText: string;
  fatinhoMood: "happy" | "excited" | "thinking";
  error: string | null;
};

export type MemoryActions = {
  handleNavigate: (route: string) => void;
  handleBackToMap: () => void;
  handleToggleSound: () => void;
  handleSelectDifficulty: (difficulty: MemoryDifficulty) => void;
  handleStartDifficulty: (difficulty: MemoryDifficulty) => void;
  handleBackToDifficulties: () => void;
  handleRequestRestart: () => void;
  handleConfirmReset: () => void;
  handleCancelReset: () => void;
  handleFlipCard: (index: number) => void;
  handleRestart: () => void;
};

export function useMemoryViewModel(
  progUseCases: IProgressUseCases = progressUseCases,
  actUseCases: IActivityUseCases = activityUseCases
): [MemoryState, MemoryActions] {
  const router = useRouter();
  const pathname = usePathname();
  const params = useLocalSearchParams<{ origin?: string | string[] }>();
  const originRoute = resolveMapReturnRoute(params.origin);
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [difficulty, setDifficulty] = useState<MemoryDifficulty>("facil");
  const [hasStarted, setHasStarted] = useState(false);
  const [confirmResetTarget, setConfirmResetTarget] = useState<MemoryResetTarget>(null);
  const [cards, setCards] = useState<MemoryCardSpec[]>(() => actUseCases.createMemoryDeck("facil"));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [locked, setLocked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [earnedStars, setEarnedStars] = useState(0);
  const [feedbackText, setFeedbackText] = useState("Vire duas cartas com frações equivalentes!");
  const [fatinhoMood, setFatinhoMood] = useState<"happy" | "excited" | "thinking">("happy");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const load = useCallback(async () => {
    try {
      const snapshot = await progUseCases.loadProgress();
      setProfile(snapshot.profile);
      setError(null);
    } catch (err: unknown) {
      if (err instanceof DomainError) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [progUseCases]);

  useEffect(() => {
    void load();
    return progUseCases.onProgressChanged(() => {
      void load();
    });
  }, [load, progUseCases]);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  const startDeck = useCallback(
    (nextDiff: MemoryDifficulty) => {
      clearPendingTimer();
      setDifficulty(nextDiff);
      setCards(actUseCases.createMemoryDeck(nextDiff));
      setFlippedIndices([]);
      setMatchedPairIds([]);
      setMoves(0);
      setMistakes(0);
      setLocked(false);
      setCompleted(false);
      setEarnedStars(0);
      setConfirmResetTarget(null);
      setFeedbackText("Vire duas cartas que representam a mesma quantidade!");
      setFatinhoMood("happy");
    },
    [actUseCases, clearPendingTimer]
  );

  const handleNavigate = useCallback(
    (route: string) => {
      progUseCases.playSound("pop", profile.soundEnabled);
      router.push(route as Href);
    },
    [profile.soundEnabled, progUseCases, router]
  );

  const handleBackToMap = useCallback(() => {
    progUseCases.playSound("pop", profile.soundEnabled);
    router.push(originRoute as Href);
  }, [originRoute, profile.soundEnabled, progUseCases, router]);

  const handleToggleSound = useCallback(() => {
    const nextEnabled = !profile.soundEnabled;
    if (nextEnabled) {
      progUseCases.playSound("pop", true);
    }
    void progUseCases.toggleSound();
  }, [profile.soundEnabled, progUseCases]);

  const handleSelectDifficulty = useCallback(
    (nextDiff: MemoryDifficulty) => {
      progUseCases.playSound("pop", profile.soundEnabled);
      setHasStarted(true);
      startDeck(nextDiff);
    },
    [profile.soundEnabled, progUseCases, startDeck]
  );

  const handleStartDifficulty = useCallback(
    (nextDiff: MemoryDifficulty) => {
      progUseCases.playSound("pop", profile.soundEnabled);
      setHasStarted(true);
      startDeck(nextDiff);
    },
    [profile.soundEnabled, progUseCases, startDeck]
  );

  const handleBackToDifficulties = useCallback(() => {
    progUseCases.playSound("pop", profile.soundEnabled);
    if (moves > 0 && !completed) {
      setConfirmResetTarget("levels");
      return;
    }
    clearPendingTimer();
    setConfirmResetTarget(null);
    setHasStarted(false);
  }, [clearPendingTimer, completed, moves, profile.soundEnabled, progUseCases]);

  const handleRequestRestart = useCallback(() => {
    progUseCases.playSound("pop", profile.soundEnabled);
    if (moves > 0 && !completed) {
      setConfirmResetTarget("restart");
      return;
    }
    startDeck(difficulty);
  }, [completed, difficulty, moves, profile.soundEnabled, progUseCases, startDeck]);

  const handleConfirmReset = useCallback(() => {
    progUseCases.playSound("pop", profile.soundEnabled);
    if (confirmResetTarget === "levels") {
      clearPendingTimer();
      setConfirmResetTarget(null);
      setHasStarted(false);
      return;
    }
    startDeck(difficulty);
  }, [clearPendingTimer, confirmResetTarget, difficulty, profile.soundEnabled, progUseCases, startDeck]);

  const handleCancelReset = useCallback(() => {
    setConfirmResetTarget(null);
  }, []);

  const handleFlipCard = useCallback(
    (index: number) => {
      if (locked || completed) return;
      const target = cards[index];
      if (!target) return;
      if (flippedIndices.includes(index) || matchedPairIds.includes(target.pairId)) return;

      progUseCases.playSound("pop", profile.soundEnabled);
      const nextFlipped = [...flippedIndices, index];
      setFlippedIndices(nextFlipped);

      if (nextFlipped.length < 2) {
        return;
      }

      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];
      setMoves((m) => m + 1);

      const isMatch =
        firstCard.pairId === secondCard.pairId ||
        equivalent(
          fraction(firstCard.numerator, firstCard.denominator),
          fraction(secondCard.numerator, secondCard.denominator)
        );

      if (isMatch) {
        const nextMatched = [...matchedPairIds, firstCard.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedIndices([]);
        setFatinhoMood("excited");
        setFeedbackText(`Par encontrado! ${firstCard.label} combina com ${secondCard.label}!`);
        progUseCases.playSound("success", profile.soundEnabled);

        void progUseCases.recordAttempt({
          questionId: `${difficulty}-${firstCard.pairId}`,
          worldId: "memory",
          correct: true,
          answer: `${firstCard.label}=${secondCard.label}`
        });

        const totalPairs = cards.length / 2;
        if (nextMatched.length >= totalPairs) {
          const stars = actUseCases.computeStars(Math.floor(mistakes / 2));
          setEarnedStars(stars);
          void (async () => {
            try {
              await progUseCases.awardWorldStars("memory", stars);
              progUseCases.playSound("fanfare", profile.soundEnabled);
              setCompleted(true);
            } catch (err: unknown) {
              if (err instanceof DomainError) {
                setError(err.message);
              }
            }
          })();
        }
      } else {
        setLocked(true);
        setMistakes((m) => m + 1);
        setFatinhoMood("thinking");
        setFeedbackText(
          `Quase! ${firstCard.label} e ${secondCard.label} são quantidades diferentes. Observe as fatias!`
        );
        progUseCases.playSound("oops", profile.soundEnabled);

        timerRef.current = setTimeout(() => {
          setFlippedIndices([]);
          setLocked(false);
        }, 850);
      }
    },
    [
      actUseCases,
      cards,
      completed,
      difficulty,
      flippedIndices,
      locked,
      matchedPairIds,
      mistakes,
      profile.soundEnabled,
      progUseCases
    ]
  );

  const handleRestart = useCallback(() => {
    progUseCases.playSound("pop", profile.soundEnabled);
    startDeck(difficulty);
  }, [difficulty, profile.soundEnabled, progUseCases, startDeck]);

  return [
    {
      profile,
      loading,
      activeRoute: pathname,
      difficulty,
      difficulties: MEMORY_DIFFICULTIES,
      hasStarted,
      confirmResetTarget,
      cards,
      flippedIndices,
      matchedPairIds,
      moves,
      mistakes,
      locked,
      completed,
      earnedStars,
      feedbackText,
      fatinhoMood,
      error
    },
    {
      handleNavigate,
      handleBackToMap,
      handleToggleSound,
      handleSelectDifficulty,
      handleStartDifficulty,
      handleBackToDifficulties,
      handleRequestRestart,
      handleConfirmReset,
      handleCancelReset,
      handleFlipCard,
      handleRestart
    }
  ];
}
