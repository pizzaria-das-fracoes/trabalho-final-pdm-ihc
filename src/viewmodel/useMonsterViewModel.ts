import { type Href, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import { ADVENTURE_ROUTES } from "@/model/entities/adventureConfig";
import type { MonsterChallenge } from "@/model/entities/game";
import { DEFAULT_PROFILE, type PlayerProfile } from "@/model/entities/progress";
import { DomainError } from "@/model/errors";
import type { IActivityUseCases } from "@/usecase/iActivityUseCases";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

export type MonsterState = {
  profile: PlayerProfile;
  loading: boolean;
  activeRoute: string;
  challenge: MonsterChallenge;
  roundIndex: number;
  totalRounds: number;
  denominator: number;
  selectedPizza1: number[];
  selectedPizza2: number[];
  totalSelected: number;
  monsterMood: "hungry" | "happy" | "surprised";
  feedback: { correct: boolean; message: string; xp?: number } | null;
  completed: boolean;
  earnedStars: number;
  mistakes: number;
  error: string | null;
};

export type MonsterActions = {
  handleNavigate: (route: string) => void;
  handleBackToMap: () => void;
  handleToggleSound: () => void;
  handleSetDenominator: (rawNext: number) => void;
  handleToggleSlice1: (slice: number) => void;
  handleToggleSlice2: (slice: number) => void;
  handleClearSlices: () => void;
  handleFeedMonster: () => void;
  handleNextRound: () => void;
  handleRestart: () => void;
};

export function useMonsterViewModel(
  progUseCases: IProgressUseCases = progressUseCases,
  actUseCases: IActivityUseCases = activityUseCases
): [MonsterState, MonsterActions] {
  const router = useRouter();
  const pathname = usePathname();
  const originRoute = ADVENTURE_ROUTES.adventureMap;
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [challenges, setChallenges] = useState<MonsterChallenge[]>(() =>
    actUseCases.createMonsterSession(5)
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [denominator, setDenominator] = useState(challenges[0].initialDenominator);
  const [selectedPizza1, setSelectedPizza1] = useState<number[]>([]);
  const [selectedPizza2, setSelectedPizza2] = useState<number[]>([]);
  const [monsterMood, setMonsterMood] = useState<"hungry" | "happy" | "surprised">("hungry");
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string; xp?: number } | null>(
    null
  );
  const [mistakes, setMistakes] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [earnedStars, setEarnedStars] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const loadedProfile = await progUseCases.loadProfile();
      setProfile(loadedProfile);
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

  const challenge = challenges[roundIndex];
  const totalSelected =
    selectedPizza1.length + (challenge.maxPizzas === 2 ? selectedPizza2.length : 0);

  const handleNavigate = useCallback(
    (route: string) => {
      progUseCases.playSound("pop", profile.soundEnabled);
      router.replace(route as Href);
    },
    [profile.soundEnabled, progUseCases, router]
  );

  const handleBackToMap = useCallback(() => {
    progUseCases.playSound("pop", profile.soundEnabled);
    router.dismissTo(originRoute as Href);
  }, [originRoute, profile.soundEnabled, progUseCases, router]);

  const handleToggleSound = useCallback(() => {
    const nextEnabled = !profile.soundEnabled;
    if (nextEnabled) {
      progUseCases.playSound("pop", true);
    }
    void progUseCases.toggleSound();
  }, [profile.soundEnabled, progUseCases]);

  const handleSetDenominator = useCallback(
    (rawNext: number) => {
      if (feedback?.correct) return;
      const clamped = Math.min(20, Math.max(2, Math.round(rawNext)));
      if (clamped !== denominator) {
        progUseCases.playSound("pop", profile.soundEnabled);
      }
      setDenominator(clamped);
      setSelectedPizza1((prev) => prev.filter((idx) => idx < clamped));
      setSelectedPizza2((prev) => prev.filter((idx) => idx < clamped));
      setMonsterMood("hungry");
      setFeedback(null);
    },
    [denominator, feedback?.correct, profile.soundEnabled, progUseCases]
  );

  const handleToggleSlice1 = useCallback(
    (slice: number) => {
      if (feedback?.correct) return;
      progUseCases.playSound("pop", profile.soundEnabled);
      setSelectedPizza1((curr) =>
        curr.includes(slice) ? curr.filter((x) => x !== slice) : [...curr, slice]
      );
      setMonsterMood("hungry");
      setFeedback(null);
    },
    [feedback?.correct, profile.soundEnabled, progUseCases]
  );

  const handleToggleSlice2 = useCallback(
    (slice: number) => {
      if (feedback?.correct || challenge.maxPizzas < 2) return;
      progUseCases.playSound("pop", profile.soundEnabled);
      setSelectedPizza2((curr) =>
        curr.includes(slice) ? curr.filter((x) => x !== slice) : [...curr, slice]
      );
      setMonsterMood("hungry");
      setFeedback(null);
    },
    [challenge.maxPizzas, feedback?.correct, profile.soundEnabled, progUseCases]
  );

  const handleClearSlices = useCallback(() => {
    if (feedback?.correct) return;
    progUseCases.playSound("pop", profile.soundEnabled);
    setSelectedPizza1([]);
    setSelectedPizza2([]);
    setMonsterMood("hungry");
    setFeedback(null);
  }, [feedback?.correct, profile.soundEnabled, progUseCases]);

  const handleFeedMonster = useCallback(() => {
    void (async () => {
      try {
        const correct = actUseCases.checkMonsterAnswer(totalSelected, denominator, challenge);
        const rewardPromise = progUseCases.recordAttempt({
          questionId: challenge.id,
          worldId: "monster",
          correct,
          answer: `${totalSelected}/${denominator}`
        });
        void rewardPromise.catch((err: unknown) => {
          if (err instanceof DomainError) setError(err.message);
        });

        if (!correct) {
          progUseCases.playSound("oops", profile.soundEnabled);
          setMistakes((m) => m + 1);
          setMonsterMood("surprised");
          setFeedback({
            correct: false,
            message: `O monstrinho ainda está com a barriga confusa (${totalSelected}/${denominator})! Dica: ${challenge.hint}`
          });
          return;
        }

        progUseCases.playSound("success", profile.soundEnabled);
        setMonsterMood("happy");
        setFeedback({
          correct: true,
          xp: 0,
          message: challenge.reactionSuccess
        });

        // Se for a última rodada e acertou, completa a sessão
        if (roundIndex === challenges.length - 1) {
          const stars = actUseCases.computeStars(mistakes);
          setEarnedStars(stars);
          void progUseCases.awardWorldStars("monster", stars).catch((err: unknown) => {
            if (err instanceof DomainError) setError(err.message);
          });
          progUseCases.playSound("fanfare", profile.soundEnabled);
          setCompleted(true);
        }
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [actUseCases, challenge, challenges, denominator, mistakes, profile.soundEnabled, progUseCases, roundIndex, totalSelected]);

  const handleNextRound = useCallback(() => {
    void (async () => {
      try {
        const next = roundIndex + 1;
        if (next >= challenges.length) {
          const stars = actUseCases.computeStars(mistakes);
          setEarnedStars(stars);
          void progUseCases.awardWorldStars("monster", stars).catch((err: unknown) => {
            if (err instanceof DomainError) setError(err.message);
          });
          progUseCases.playSound("fanfare", profile.soundEnabled);
          setCompleted(true);
          return;
        }
        progUseCases.playSound("pop", profile.soundEnabled);
        setRoundIndex(next);
        setDenominator(challenges[next].initialDenominator);
        setSelectedPizza1([]);
        setSelectedPizza2([]);
        setMonsterMood("hungry");
        setFeedback(null);
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [actUseCases, challenges, mistakes, profile.soundEnabled, progUseCases, roundIndex]);

  const handleRestart = useCallback(() => {
    if (earnedStars >= 3) return;
    const fresh = actUseCases.createMonsterSession(5);
    setChallenges(fresh);
    setRoundIndex(0);
    setDenominator(fresh[0].initialDenominator);
    setSelectedPizza1([]);
    setSelectedPizza2([]);
    setMonsterMood("hungry");
    setFeedback(null);
    setMistakes(0);
    setCompleted(false);
    setEarnedStars(0);
  }, [actUseCases, earnedStars]);

  return [
    {
      profile,
      loading,
      activeRoute: pathname,
      challenge,
      roundIndex,
      totalRounds: challenges.length,
      denominator,
      selectedPizza1,
      selectedPizza2,
      totalSelected,
      monsterMood,
      feedback,
      completed,
      earnedStars,
      mistakes,
      error
    },
    {
      handleNavigate,
      handleBackToMap,
      handleToggleSound,
      handleSetDenominator,
      handleToggleSlice1,
      handleToggleSlice2,
      handleClearSlices,
      handleFeedMonster,
      handleNextRound,
      handleRestart
    }
  ];
}
