import { type Href, usePathname, useRouter, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import type { QuizChallenge, WorldId } from "@/model/entities/game";
import { DEFAULT_PROFILE, type PlayerProfile } from "@/model/entities/progress";
import { DomainError } from "@/model/errors";
import type { IActivityUseCases } from "@/usecase/iActivityUseCases";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

export type QuizWorldKind = "equivalent" | "decimal" | "operations";

export type QuizActivityState = {
  profile: PlayerProfile;
  activeRoute: string;
  fromAdventure: boolean;
  busy: boolean;
  challenge: QuizChallenge;
  roundIndex: number;
  totalRounds: number;
  answer: string | null;
  wrongAttempts: string[];
  feedback: { correct: boolean; message: string; xp?: number } | null;
  completed: boolean;
  earnedStars: number;
  error: string | null;
};

export type QuizActivityActions = {
  handleNavigate: (route: string) => void;
  handleBackToMap: () => void;
  handleToggleSound: () => void;
  handleSelectAnswer: (option: string) => void;
  handleSubmit: () => void;
  handleNextRound: () => void;
  handleRestart: () => void;
};

const createSessionForWorld = (kind: QuizWorldKind, actUseCases: IActivityUseCases): QuizChallenge[] => {
  if (kind === "equivalent") return actUseCases.createEquivalentSession(4);
  if (kind === "decimal") return actUseCases.createDecimalSession(4);
  return actUseCases.createOperationsSession(4);
};

export function useQuizActivityViewModel(
  worldId: QuizWorldKind,
  progUseCases: IProgressUseCases = progressUseCases,
  actUseCases: IActivityUseCases = activityUseCases
): [QuizActivityState, QuizActivityActions] {
  const router = useRouter();
  const { origin } = useLocalSearchParams<{ origin?: string }>();
  const fromAdventure = origin === "adventure";
  const pathname = usePathname();
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [challenges, setChallenges] = useState<QuizChallenge[]>(() =>
    createSessionForWorld(worldId, actUseCases)
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const submittedOptions = useRef(new Set<string>());
  const roundSolved = useRef(false);
  const [wrongAttempts, setWrongAttempts] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string; xp?: number } | null>(
    null
  );
  const [mistakes, setMistakes] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [earnedStars, setEarnedStars] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const loadedProfile = await progUseCases.loadProfile();
      setProfile(loadedProfile);
      setError(null);
    } catch (err: unknown) {
      if (err instanceof DomainError) {
        setError(err.message);
      }
    }
  }, [progUseCases]);

  useEffect(() => {
    void load();
    return progUseCases.onProgressChanged(() => {
      void load();
    });
  }, [load, progUseCases]);

  const challenge = challenges[roundIndex];

  const handleNavigate = useCallback(
    (route: string) => {
      progUseCases.playSound("pop", profile.soundEnabled);
      router.replace(route as Href);
    },
    [profile.soundEnabled, progUseCases, router]
  );

  const handleBackToMap = useCallback(() => {
    progUseCases.playSound("pop", profile.soundEnabled);
    router.dismissTo("/adventure");
  }, [profile.soundEnabled, progUseCases, router]);

  const handleToggleSound = useCallback(() => {
    const nextEnabled = !profile.soundEnabled;
    if (nextEnabled) {
      progUseCases.playSound("pop", true);
    }
    void progUseCases.toggleSound();
  }, [profile.soundEnabled, progUseCases]);

  const submitAnswer = useCallback((option: string) => {
    if (
      pending.current ||
      roundSolved.current ||
      submittedOptions.current.has(option) ||
      feedback?.correct ||
      completed ||
      wrongAttempts.includes(option)
    ) return;
    pending.current = true;
    setBusy(true);
    void (async () => {
      try {
        const correct = option === challenge.expected;
        submittedOptions.current.add(option);
        roundSolved.current = correct;
        const rewardPromise = progUseCases.recordAttempt({
          questionId: challenge.id,
          worldId: worldId as WorldId,
          correct,
          answer: option
        });
        void rewardPromise.catch((err: unknown) => {
          if (err instanceof DomainError) setError(err.message);
        });

        if (!correct) {
          progUseCases.playSound("oops", profile.soundEnabled);
          setMistakes((m) => m + 1);
          setWrongAttempts((prev) => (prev.includes(option) ? prev : [...prev, option]));
          setAnswer(null);
          setFeedback({ correct: false, message: `Dica do Chef: ${challenge.hint}` });
          return;
        }

        progUseCases.playSound("success", profile.soundEnabled);
        setFeedback({
          correct: true,
          xp: 0,
          message: challenge.explanation
        });
      } catch (err: unknown) {
        if (fromAdventure) setAnswer(null);
        if (err instanceof DomainError) {
          setError(err.message);
        }
      } finally {
        pending.current = false;
        setBusy(false);
      }
    })();
  }, [challenge, completed, feedback?.correct, fromAdventure, profile.soundEnabled, progUseCases, worldId, wrongAttempts]);

  const handleSelectAnswer = useCallback((option: string) => {
    if (
      pending.current ||
      roundSolved.current ||
      submittedOptions.current.has(option) ||
      feedback?.correct ||
      completed ||
      wrongAttempts.includes(option)
    ) return;
    setAnswer(option);
    setFeedback(null);
    if (fromAdventure) {
      submitAnswer(option);
    } else {
      progUseCases.playSound("pop", profile.soundEnabled);
    }
  }, [completed, feedback?.correct, fromAdventure, profile.soundEnabled, progUseCases, submitAnswer, wrongAttempts]);

  const handleSubmit = useCallback(() => {
    if (answer !== null && !fromAdventure) submitAnswer(answer);
  }, [answer, fromAdventure, submitAnswer]);

  const handleNextRound = useCallback(() => {
    if (pending.current || !roundSolved.current || !feedback?.correct || completed) return;
    roundSolved.current = false;
    pending.current = true;
    setBusy(true);
    void (async () => {
      try {
        const next = roundIndex + 1;
        if (next >= challenges.length) {
          const stars = actUseCases.computeStars(mistakes);
          setEarnedStars(stars);
          void progUseCases.awardWorldStars(worldId, stars).catch((err: unknown) => {
            if (err instanceof DomainError) setError(err.message);
          });
          progUseCases.playSound("fanfare", profile.soundEnabled);
          setCompleted(true);
          return;
        }
        progUseCases.playSound("pop", profile.soundEnabled);
        submittedOptions.current.clear();
        setRoundIndex(next);
        setAnswer(null);
        setWrongAttempts([]);
        setFeedback(null);
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      } finally {
        pending.current = false;
        setBusy(false);
      }
    })();
  }, [actUseCases, challenges.length, completed, feedback?.correct, mistakes, profile.soundEnabled, progUseCases, roundIndex, worldId]);

  const handleRestart = useCallback(() => {
    if (earnedStars >= 3) return;
    pending.current = false;
    submittedOptions.current.clear();
    roundSolved.current = false;
    setChallenges(createSessionForWorld(worldId, actUseCases));
    setRoundIndex(0);
    setAnswer(null);
    setWrongAttempts([]);
    setFeedback(null);
    setMistakes(0);
    setCompleted(false);
    setEarnedStars(0);
  }, [actUseCases, worldId, earnedStars]);

  return [
    {
      profile,
      activeRoute: pathname,
      fromAdventure,
      busy,
      challenge,
      roundIndex,
      totalRounds: challenges.length,
      answer,
      wrongAttempts,
      feedback,
      completed,
      earnedStars,
      error
    },
    {
      handleNavigate,
      handleBackToMap,
      handleToggleSound,
      handleSelectAnswer,
      handleSubmit,
      handleNextRound,
      handleRestart
    }
  ];
}
