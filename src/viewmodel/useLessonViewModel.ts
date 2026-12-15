import { type Href, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import { ADVENTURE_ROUTES } from "@/model/entities/adventureConfig";
import { normalizeLessonDecimal, type LessonQuestion, type LessonSessionSpec } from "@/model/entities/lesson";
import {
  summarizeU2AreaPractice,
  toggleU2AreaPracticeGroup,
  type U2AreaPedagogyStage,
  type U2AreaPracticeSelection,
  type U2AreaRepresentation,
  U2_AREA_ASSESSMENT_REPRESENTATIONS,
  U2_AREA_LEARNING_REPRESENTATION
} from "@/model/entities/u2AreaPedagogy";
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
  keyboardAnswer: string;
  draftAnswer: string | null;
  canConfirmKeyboard: boolean;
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
  pedagogyStage: U2AreaPedagogyStage | null;
  learningReturnStage: U2AreaPedagogyStage;
  practiceSelection: U2AreaPracticeSelection;
  practiceSummary: ReturnType<typeof summarizeU2AreaPractice>;
  practiceMessage: string | null;
  practiceComplete: boolean;
  showPedagogyHint: boolean;
  pedagogyRepresentation: U2AreaRepresentation | null;
  reviewingLearning: boolean;
};

export type LessonActions = {
  handleNavigate: (route: string) => void;
  handleBackToMap: () => void;
  handleToggleSound: () => void;
  handleInteractionSound: (effect: import("@/model/services/iSoundService").SoundEffect) => void;
  handleSelectAnswer: (value: string) => void;
  handleChooseAnswer: (value: string) => void;
  handleChoiceConfirm: () => void;
  handleKeyboardKey: (key: string) => void;
  handleKeyboardDelete: () => void;
  handleKeyboardClear: () => void;
  handleKeyboardConfirm: () => void;
  handleRetryAnswer: () => void;
  handleNextRound: () => void;
  handleRestart: () => void;
  handleSkipLearning: () => void;
  handleBeginPractice: () => void;
  handleSelectPracticeGroup: (kind: "tens" | "threes", groupIndex: number) => void;
  handleResetPractice: () => void;
  handleCheckPractice: () => void;
  handleBeginAssessment: () => void;
  handleReviewLearning: () => void;
  handleTogglePedagogyHint: () => void;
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
  const [draftAnswer, setDraftAnswer] = useState<string | null>(null);
  const [keyboardAnswer, setKeyboardAnswer] = useState("");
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
  const isU2AreaLesson = lessonId === "u2-area";
  const [pedagogyStage, setPedagogyStage] = useState<U2AreaPedagogyStage | null>(
    isU2AreaLesson ? "learning" : null
  );
  const [practiceSelection, setPracticeSelection] = useState<U2AreaPracticeSelection>({
    tensGroups: [],
    threesGroups: []
  });
  const [practiceMessage, setPracticeMessage] = useState<string | null>(null);
  const [practiceComplete, setPracticeComplete] = useState(false);
  const [showPedagogyHint, setShowPedagogyHint] = useState(false);
  const [reviewingLearning, setReviewingLearning] = useState(false);
  const pedagogyReturnStage = useRef<U2AreaPedagogyStage>("assessment");
  const practiceSummary = summarizeU2AreaPractice(practiceSelection);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setSession(actUseCases.createLessonSession(lessonId));
    setRoundIndex(0);
    setSelectedAnswer(null);
    setDraftAnswer(null);
    setWrongAttempts([]);
    setFeedback(null);
    setMistakes(0);
    setCompleted(false);
    setEarnedStars(0);
    setIsFirstClear(false);
    setSessionXpEarned(0);
    setSessionCoinsEarned(0);
    setPedagogyStage(lessonId === "u2-area" ? "learning" : null);
    setPracticeSelection({ tensGroups: [], threesGroups: [] });
    setPracticeMessage(null);
    setPracticeComplete(false);
    setShowPedagogyHint(false);
    setReviewingLearning(false);
    pedagogyReturnStage.current = "assessment";
  }, [actUseCases, lessonId]);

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

  const question = session.questions[roundIndex] ?? session.questions[0];
  useEffect(() => {
    setKeyboardAnswer("");
  }, [session, roundIndex]);

  const pedagogyRepresentation = !isU2AreaLesson
    ? null
    : pedagogyStage === "learning" || pedagogyStage === "practice"
      ? U2_AREA_LEARNING_REPRESENTATION
      : U2_AREA_ASSESSMENT_REPRESENTATIONS[question.id] ?? U2_AREA_LEARNING_REPRESENTATION;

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

  const handleSelectAnswer = useCallback((value: string) => {
    if ((isU2AreaLesson && pedagogyStage !== "assessment") || feedback?.correct || completed || loading || wrongAttempts.includes(value)) return;
    if (
      (session.lessonId.startsWith("u1-") || session.lessonId.startsWith("u2-")) &&
      feedback?.correct === false
    ) return;
    if (pending.current) {
      if (!feedback) return;
      pending.current = false;
      setBusy(false);
    }
    pending.current = true;
    setBusy(true);
    setSelectedAnswer(value);
    setFeedback(null);
    setError(null);
    void (async () => {
      try {
        const correct = question.interaction === "decimal-keyboard"
          ? normalizeLessonDecimal(value) !== null &&
            normalizeLessonDecimal(value) === normalizeLessonDecimal(question.expected)
          : value === question.expected;
        void progUseCases.recordAttempt({
          questionId: question.id,
          worldId: session.lessonId,
          correct,
          answer: value
        }).catch((err: unknown) => {
          setSelectedAnswer(null);
          setDraftAnswer(null);
          setError(err instanceof DomainError ? err.message : "Não foi possível conferir a resposta. Tente novamente.");
        });

        if (!correct) {
          progUseCases.playSound("oops", profile.soundEnabled);
          setMistakes((m) => m + 1);
          setWrongAttempts((prev) =>
            prev.includes(value) ? prev : [...prev, value]
          );
          if (session.lessonId !== "u1-reta" || question.interaction !== "line-tap") {
            setSelectedAnswer(null);
          }
          setDraftAnswer(null);
          setFeedback({ correct: false, message: session.lessonId.startsWith("u1-") && session.lessonId !== "u1-romanos" && session.lessonId !== "u1-decimais" ? `Dica: ${question.hint}\n\n${question.explanation}` : `Dica: ${question.hint}` });
          return;
        }

        progUseCases.playSound("success", profile.soundEnabled);
        setFeedback({
          correct: true,
          message: question.explanation
        });
      } catch (err: unknown) {
        setSelectedAnswer(null);
        setDraftAnswer(null);
        setError(err instanceof DomainError ? err.message : "Não foi possível conferir a resposta. Tente novamente.");
      } finally {
        setBusy(false);
      }
    })();
  }, [
    completed,
    feedback?.correct,
    isU2AreaLesson,
    loading,
    pedagogyStage,
    profile.soundEnabled,
    progUseCases,
    question,
    session.lessonId,
    wrongAttempts
  ]);

  const keyboardEnabled =
    !loading && !busy && !completed && !feedback &&
    (question.interaction === "roman-keyboard" ||
      question.interaction === "numeric-keyboard" ||
      question.interaction === "decimal-keyboard");

  const handleKeyboardKey = (key: string) => {
    if (!keyboardEnabled) return;

    const valid = question.interaction === "roman-keyboard"
      ? /^[IVXLCDM]$/.test(key)
      : question.interaction === "decimal-keyboard"
        ? /^[0-9,]$/.test(key)
        : /^[0-9]$/.test(key);

    if (!valid) return;

    setKeyboardAnswer((current) => {
      if (current.length >= 16) return current;
      if (key === ",") {
        if (current.includes(",")) return current;
        return current ? current + "," : "0,";
      }
      return current + key;
    });
    progUseCases.playSound("pop", profile.soundEnabled);
  };

  const handleKeyboardDelete = () => {
    if (!keyboardEnabled) return;
    setKeyboardAnswer((current) => current.slice(0, -1));
  };

  const handleKeyboardClear = () => {
    if (!keyboardEnabled) return;
    setKeyboardAnswer("");
  };

  const canConfirmKeyboard = keyboardEnabled && Boolean(keyboardAnswer) &&
    (question.interaction === "decimal-keyboard"
      ? normalizeLessonDecimal(keyboardAnswer) !== null && !wrongAttempts.some(
          (attempt) => normalizeLessonDecimal(attempt) === normalizeLessonDecimal(keyboardAnswer)
        )
      : !wrongAttempts.includes(keyboardAnswer));

  const handleKeyboardConfirm = () => {
    if (canConfirmKeyboard) handleSelectAnswer(keyboardAnswer);
  };

  const handleChooseAnswer = (value: string) => {
    if (loading || busy || completed || feedback || !(question.interaction === "choice" || (session.lessonId === "u1-reta" && question.interaction === "line-tap")) ||
        (question.interaction === "choice" && !question.options?.includes(value)) || wrongAttempts.includes(value)) return;
    setDraftAnswer(value);
  };

  const handleChoiceConfirm = () => {
    if (loading || busy || completed || feedback || !(question.interaction === "choice" || (session.lessonId === "u1-reta" && question.interaction === "line-tap")) ||
        draftAnswer === null || (question.interaction === "choice" && !question.options?.includes(draftAnswer)) ||
        wrongAttempts.includes(draftAnswer)) return;
    handleSelectAnswer(draftAnswer);
  };

  const handleRetryAnswer = useCallback(() => {
    if (busy || completed || !feedback || feedback.correct) return;

    pending.current = false;
    setSelectedAnswer(null);
    setDraftAnswer(null);
    setKeyboardAnswer("");
    setFeedback(null);
  }, [busy, completed, feedback]);

  const handleNextRound = useCallback(() => {
    if (!feedback?.correct || completed) return;
    pending.current = false;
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
          setEarnedStars(stars);
          setIsFirstClear(prevStars === 0 && stars > 0);
          setSessionXpEarned(0);
          setSessionCoinsEarned(0);
          void progUseCases.awardWorldStars(session.lessonId, stars).then((updatedProfile) => {
            if (!mountedRef.current) return;
            setSessionXpEarned(Math.max(0, updatedProfile.xp - prevXp));
            setSessionCoinsEarned(Math.max(0, updatedProfile.coins - prevCoins));
          }).catch((err: unknown) => {
            if (mountedRef.current && err instanceof DomainError) setError(err.message);
          });
          progUseCases.playSound("fanfare", profile.soundEnabled);
          setCompleted(true);
          return;
        }
        progUseCases.playSound("pop", profile.soundEnabled);
        setRoundIndex(next);
        setSelectedAnswer(null);
        setDraftAnswer(null);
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
    if (earnedStars >= 3) return;
    pending.current = false;
    setSession(actUseCases.createLessonSession(lessonId));
    setRoundIndex(0);
    setSelectedAnswer(null);
    setDraftAnswer(null);
    setWrongAttempts([]);
    setFeedback(null);
    setMistakes(0);
    setCompleted(false);
    setEarnedStars(0);
    setIsFirstClear(false);
    setSessionXpEarned(0);
    setSessionCoinsEarned(0);
    setPedagogyStage(isU2AreaLesson ? "learning" : null);
    setPracticeSelection({ tensGroups: [], threesGroups: [] });
    setPracticeMessage(null);
    setPracticeComplete(false);
    setShowPedagogyHint(false);
    setReviewingLearning(false);
    pedagogyReturnStage.current = "assessment";
  }, [actUseCases, lessonId, earnedStars, isU2AreaLesson]);

  const handleBeginPractice = useCallback(() => {
    if (!isU2AreaLesson || pedagogyStage !== "learning") return;
    setPedagogyStage(
      pedagogyReturnStage.current === "assessment" && practiceComplete ? "assessment" : "practice"
    );
    setReviewingLearning(false);
  }, [isU2AreaLesson, pedagogyStage, practiceComplete]);

  const handleSkipLearning = useCallback(() => {
    if (!isU2AreaLesson || pedagogyStage !== "learning") return;
    setPedagogyStage(
      pedagogyReturnStage.current === "assessment" && practiceComplete ? "assessment" : "practice"
    );
    setReviewingLearning(false);
  }, [isU2AreaLesson, pedagogyStage, practiceComplete]);

  const handleSelectPracticeGroup = useCallback((kind: "tens" | "threes", groupIndex: number) => {
    if (!isU2AreaLesson || pedagogyStage !== "practice" || !Number.isInteger(groupIndex) || groupIndex < 0 || groupIndex > 3) return;
    setPracticeSelection((current) => ({
      tensGroups: kind === "tens" ? toggleU2AreaPracticeGroup(current.tensGroups, groupIndex) : current.tensGroups,
      threesGroups: kind === "threes" ? toggleU2AreaPracticeGroup(current.threesGroups, groupIndex) : current.threesGroups
    }));
    setPracticeMessage(null);
    setPracticeComplete(false);
  }, [isU2AreaLesson, pedagogyStage]);

  const handleResetPractice = useCallback(() => {
    if (!isU2AreaLesson || pedagogyStage !== "practice") return;
    setPracticeSelection({ tensGroups: [], threesGroups: [] });
    setPracticeMessage("Prática reiniciada. Selecione quatro bandejas de cada tipo.");
    setPracticeComplete(false);
  }, [isU2AreaLesson, pedagogyStage]);

  const handleCheckPractice = useCallback(() => {
    if (!isU2AreaLesson || pedagogyStage !== "practice") return;
    const summary = summarizeU2AreaPractice(practiceSelection);
    if (!summary.complete) {
      setPracticeMessage("Ainda faltam bandejas. Selecione quatro grupos de 10 e quatro grupos de 3.");
      setPracticeComplete(false);
      return;
    }
    setPracticeMessage("4 grupos de 10 são 40. 4 grupos de 3 são 12. Juntando: 52 mini pizzas.");
    setPracticeComplete(true);
  }, [isU2AreaLesson, pedagogyStage, practiceSelection]);

  const handleBeginAssessment = useCallback(() => {
    if (!isU2AreaLesson || pedagogyStage !== "practice" || !practiceComplete) return;
    setPedagogyStage("assessment");
    setPracticeMessage(null);
  }, [isU2AreaLesson, pedagogyStage, practiceComplete]);

  const handleReviewLearning = useCallback(() => {
    if (!isU2AreaLesson || pedagogyStage === "learning" || pedagogyStage === null) return;
    pedagogyReturnStage.current = pedagogyStage;
    setPedagogyStage("learning");
    setReviewingLearning(true);
  }, [isU2AreaLesson, pedagogyStage]);

  const handleTogglePedagogyHint = useCallback(() => {
    if (!isU2AreaLesson || pedagogyStage !== "assessment") return;
    setShowPedagogyHint((current) => !current);
  }, [isU2AreaLesson, pedagogyStage]);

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
      keyboardAnswer,
      draftAnswer,
      canConfirmKeyboard,
      busy,
      wrongAttempts,
      feedback,
      completed,
      earnedStars,
      isFirstClear,
      sessionXpEarned,
      sessionCoinsEarned,
      mistakes,
      error,
      pedagogyStage,
      learningReturnStage: pedagogyReturnStage.current,
      practiceSelection,
      practiceSummary,
      practiceMessage,
      practiceComplete,
      showPedagogyHint,
      pedagogyRepresentation,
      reviewingLearning
    },
    {
      handleNavigate,
      handleBackToMap,
      handleToggleSound,
      handleInteractionSound: (effect) => progUseCases.playSound(effect, profile.soundEnabled),
      handleSelectAnswer,
      handleChooseAnswer,
      handleChoiceConfirm,
      handleKeyboardKey,
      handleKeyboardDelete,
      handleKeyboardClear,
      handleKeyboardConfirm,
      handleRetryAnswer,
      handleNextRound,
      handleRestart,
      handleSkipLearning,
      handleBeginPractice,
      handleSelectPracticeGroup,
      handleResetPractice,
      handleCheckPractice,
      handleBeginAssessment,
      handleReviewLearning,
      handleTogglePedagogyHint
    }
  ];
}
