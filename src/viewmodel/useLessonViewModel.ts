import { type Href, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import { ADVENTURE_ROUTES } from "@/model/entities/adventureConfig";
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
  busy: boolean;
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
  }>();
  const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
  const lessonId = explicitLessonId ?? rawId ?? "u1-romanos";
  const originRoute = ADVENTURE_ROUTES.adventureMap;

  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [session, setSession] = useState<LessonSessionSpec>(() =>
    actUseCases.createLessonSession(lessonId)
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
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

  const handleSelectAnswer = useCallback((value: string) => {
    if (pending.current || feedback?.correct || completed || loading || wrongAttempts.includes(value)) return;
    pending.current = true;
    setBusy(true);
    setSelectedAnswer(value);
    setFeedback(null);
    setError(null);
    void (async () => {
      try {
        const correct = value === question.expected;
        await progUseCases.recordAttempt({
          questionId: question.id,
          worldId: session.lessonId,
          correct,
          answer: value
        });

        if (!correct) {
          progUseCases.playSound("oops", profile.soundEnabled);
          setMistakes((m) => m + 1);
          setWrongAttempts((prev) =>
            prev.includes(value) ? prev : [...prev, value]
          );
          setSelectedAnswer(null);
          setFeedback({ correct: false, message: `Dica: ${question.hint}` });
          return;
        }

        progUseCases.playSound("success", profile.soundEnabled);
        setFeedback({
          correct: true,
          message: question.explanation
        });
      } catch (err: unknown) {
        setSelectedAnswer(null);
        setError(err instanceof DomainError ? err.message : "Não foi possível conferir a resposta. Tente novamente.");
      } finally {
        pending.current = false;
        setBusy(false);
      }
    })();
  }, [
    completed,
    feedback?.correct,
    loading,
    profile.soundEnabled,
    progUseCases,
    question,
    session.lessonId,
    wrongAttempts
  ]);

  const handleNextRound = useCallback(() => {
    if (pending.current || !feedback?.correct || completed) return;
    pending.current = true;
    setBusy(true);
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
          setSessionXpEarned(bonusXp);
          setSessionCoinsEarned(bonusCoins);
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
      } finally {
        pending.current = false;
        setBusy(false);
      }
    })();
  }, [
    actUseCases,
    completed,
    feedback?.correct,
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
    if (pending.current || earnedStars >= 3) return;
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
      busy,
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
      handleNextRound,
      handleRestart
    }
  ];
}
