import { type Href, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import { resolveMapReturnRoute } from "@/model/entities/adventureConfig";
import type { LessonQuestion, LessonSessionSpec } from "@/model/entities/lesson";
import { DEFAULT_PROFILE, type PlayerProfile } from "@/model/entities/progress";
import { DomainError } from "@/model/errors";
import type { IActivityUseCases } from "@/usecase/iActivityUseCases";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

export type LessonState = {
  profile: PlayerProfile;
  loading: boolean;
  activeRoute: string;
  originRoute: string;
  session: LessonSessionSpec;
  question: LessonQuestion;
  roundIndex: number;
  totalRounds: number;
  selectedAnswer: string | null;
  wrongAttempts: string[];
  feedback: { correct: boolean; message: string; xp?: number } | null;
  completed: boolean;
  earnedStars: number;
  isFirstClear: boolean;
  sessionXpEarned: number;
  sessionCoinsEarned: number;
  mistakes: number;
  error: string | null;
};

export type LessonActions = {
  handleNavigate: (route: string) => void;
  handleBackToMap: () => void;
  handleToggleSound: () => void;
  handleSelectAnswer: (value: string) => void;
  handleSubmit: () => void;
  handleNextRound: () => void;
  handleRestart: () => void;
};

export function useLessonViewModel(
  progUseCases: IProgressUseCases = progressUseCases,
  actUseCases: IActivityUseCases = activityUseCases,
  explicitLessonId?: string
): [LessonState, LessonActions] {
  const router = useRouter();
  const pathname = usePathname();
  const params = useLocalSearchParams<{
    id?: string | string[];
    origin?: string | string[];
  }>();
  const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
  const lessonId = explicitLessonId ?? rawId ?? "u1-romanos";
  const originRoute = resolveMapReturnRoute(params.origin);

  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [session, setSession] = useState<LessonSessionSpec>(() =>
    actUseCases.createLessonSession(lessonId)
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string; xp?: number } | null>(
    null
  );
  const [mistakes, setMistakes] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [earnedStars, setEarnedStars] = useState(0);
  const [isFirstClear, setIsFirstClear] = useState(false);
  const [sessionXpEarned, setSessionXpEarned] = useState(0);
  const [sessionCoinsEarned, setSessionCoinsEarned] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSession(actUseCases.createLessonSession(lessonId));
    setRoundIndex(0);
    setSelectedAnswer(null);
    setWrongAttempts([]);
    setFeedback(null);
    setMistakes(0);
    setCompleted(false);
    setEarnedStars(0);
    setIsFirstClear(false);
    setSessionXpEarned(0);
    setSessionCoinsEarned(0);
  }, [actUseCases, lessonId]);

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

  const question = session.questions[roundIndex] ?? session.questions[0];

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

  const handleSelectAnswer = useCallback(
    (value: string) => {
      if (feedback?.correct) return;
      progUseCases.playSound("pop", profile.soundEnabled);
      setSelectedAnswer(value);
      setFeedback(null);
    },
    [feedback?.correct, profile.soundEnabled, progUseCases]
  );

  const handleSubmit = useCallback(() => {
    if (selectedAnswer === null) return;
    void (async () => {
      try {
        const correct = selectedAnswer === question.expected;
        const reward = await progUseCases.recordAttempt({
          questionId: question.id,
          worldId: session.lessonId,
          correct,
          answer: selectedAnswer
        });

        if (!correct) {
          progUseCases.playSound("oops", profile.soundEnabled);
          setMistakes((m) => m + 1);
          setWrongAttempts((prev) =>
            prev.includes(selectedAnswer) ? prev : [...prev, selectedAnswer]
          );
          setSelectedAnswer(null);
          setFeedback({ correct: false, message: `Dica: ${question.hint}` });
          return;
        }

        progUseCases.playSound("success", profile.soundEnabled);
        setSessionXpEarned((prev) => prev + reward.xpEarned);
        setSessionCoinsEarned((prev) => prev + reward.coinsEarned);
        setFeedback({
          correct: true,
          xp: reward.xpEarned,
          message: question.explanation
        });
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [
    profile.soundEnabled,
    progUseCases,
    question,
    selectedAnswer,
    session.lessonId
  ]);

  const handleNextRound = useCallback(() => {
    void (async () => {
      try {
        const next = roundIndex + 1;
        if (next >= session.questions.length) {
          const stars = actUseCases.computeStars(mistakes);
          const prevStars = profile.worldStars[session.lessonId] ?? 0;
          const prevXp = profile.xp;
          const prevCoins = profile.coins;
          const updatedProfile = await progUseCases.awardWorldStars(session.lessonId, stars);
          const bonusXp = Math.max(0, updatedProfile.xp - prevXp);
          const bonusCoins = Math.max(0, updatedProfile.coins - prevCoins);

          setEarnedStars(stars);
          setIsFirstClear(prevStars === 0 && stars > 0);
          setSessionXpEarned((prev) => prev + bonusXp);
          setSessionCoinsEarned((prev) => prev + bonusCoins);
          progUseCases.playSound("fanfare", profile.soundEnabled);
          setCompleted(true);
          return;
        }
        progUseCases.playSound("pop", profile.soundEnabled);
        setRoundIndex(next);
        setSelectedAnswer(null);
        setWrongAttempts([]);
        setFeedback(null);
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [
    actUseCases,
    mistakes,
    profile.coins,
    profile.soundEnabled,
    profile.worldStars,
    profile.xp,
    progUseCases,
    roundIndex,
    session.lessonId,
    session.questions.length
  ]);

  const handleRestart = useCallback(() => {
    if (earnedStars >= 3) return;
    setSession(actUseCases.createLessonSession(lessonId));
    setRoundIndex(0);
    setSelectedAnswer(null);
    setWrongAttempts([]);
    setFeedback(null);
    setMistakes(0);
    setCompleted(false);
    setEarnedStars(0);
    setIsFirstClear(false);
    setSessionXpEarned(0);
    setSessionCoinsEarned(0);
  }, [actUseCases, lessonId, earnedStars]);

  return [
    {
      profile,
      loading,
      activeRoute: pathname,
      originRoute,
      session,
      question,
      roundIndex,
      totalRounds: session.questions.length,
      selectedAnswer,
      wrongAttempts,
      feedback,
      completed,
      earnedStars,
      isFirstClear,
      sessionXpEarned,
      sessionCoinsEarned,
      mistakes,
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
