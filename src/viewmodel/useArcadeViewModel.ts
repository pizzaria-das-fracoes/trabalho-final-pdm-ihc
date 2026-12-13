import { type Href, useNavigation, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import type { ArcadeQuestion } from "@/model/entities/generator";
import { DEFAULT_PROFILE, type PlayerProfile } from "@/model/entities/progress";
import { DomainError } from "@/model/errors";
import type { IActivityUseCases } from "@/usecase/iActivityUseCases";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

export const ARCADE_MAX_LIVES = 3;

export const ARCADE_LEVELS = { easy: 60, medium: 45, hard: 25, training: 0 } as const;
export type ArcadeLevel = keyof typeof ARCADE_LEVELS;
export type ArcadePhase = "ready" | "playing" | "gameover";

export type ArcadeState = {
  profile: PlayerProfile;
  activeRoute: string;
  phase: ArcadePhase;
  confirmingExit: boolean;
  level: ArcadeLevel;
  timeLeft: number;
  lives: number;
  lostHeartIdx: number | null;
  current: ArcadeQuestion | undefined;
  score: number;
  combo: number;
  reveal: { picked: string; correct: boolean } | null;
  error: string | null;
};

export type ArcadeActions = {
  handleNavigate: (route: string) => void;
  handleBackToMap: () => void;
  handleToggleSound: () => void;
  handleSetLevel: (level: ArcadeLevel) => void;
  handleStartGame: () => void;
  handleReturnToArcade: () => void;
  handleRequestExit: () => void;
  handleContinue: () => void;
  handleSystemBack: () => boolean;
  handleAnswerQuestion: (option: string) => void;
};

export function useArcadeViewModel(
  progUseCases: IProgressUseCases = progressUseCases,
  actUseCases: IActivityUseCases = activityUseCases
): [ArcadeState, ArcadeActions] {
  const router = useRouter();
  const navigation = useNavigation();
  const pathname = usePathname();
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [questions, setQuestions] = useState<ArcadeQuestion[]>([]);
  const [phase, setPhase] = useState<ArcadePhase>("ready");
  const [confirmingExit, setConfirmingExit] = useState(false);
  const [level, setLevel] = useState<ArcadeLevel>("medium");
  const [timeLeft, setTimeLeft] = useState(45);
  const [lives, setLives] = useState(ARCADE_MAX_LIVES);
  const [lostHeartIdx, setLostHeartIdx] = useState<number | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [reveal, setReveal] = useState<{ picked: string; correct: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const deadline = useRef<number | null>(null);
  const pausedAt = useRef<number | null>(null);
  const runningRef = useRef(false);
  const timedRef = useRef(true);
  const latestScore = useRef(0);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  useEffect(() => {
    return () => {
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    };
  }, []);

  const stopGame = useCallback(() => {
    runningRef.current = false;
    deadline.current = null;
    pausedAt.current = null;
    setConfirmingExit(false);
    if (revealTimerRef.current !== null) {
      clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    setReveal(null);
    setLostHeartIdx(null);
  }, []);

  const finishGame = useCallback(() => {
    if (!runningRef.current) return;
    stopGame();
    setPhase("gameover");
    if (timedRef.current) {
      void progUseCases.recordArcadeScore(latestScore.current);
    }
  }, [progUseCases, stopGame]);

  const handleReturnToArcade = useCallback(() => {
    stopGame();
    progUseCases.playSound("pop", profile.soundEnabled);
    setPhase("ready");
  }, [profile.soundEnabled, progUseCases, stopGame]);

  const handleRequestExit = useCallback(() => {
    if (!runningRef.current || pausedAt.current !== null) return;
    const now = Date.now();
    pausedAt.current = now;
    if (deadline.current !== null) {
      setTimeLeft(Math.max(0, Math.ceil((deadline.current - now) / 1000)));
    }
    setConfirmingExit(true);
  }, []);

  const handleContinue = useCallback(() => {
    if (pausedAt.current === null) return;
    if (deadline.current !== null) {
      deadline.current += Date.now() - pausedAt.current;
    }
    pausedAt.current = null;
    setConfirmingExit(false);
  }, []);

  const handleSystemBack = useCallback(() => {
    if (!runningRef.current || !navigation.isFocused()) return false;
    handleRequestExit();
    return true;
  }, [handleRequestExit, navigation]);

  const expireGame = useCallback(() => {
    setTimeLeft(0);
    progUseCases.playSound("oops", profile.soundEnabled);
    finishGame();
  }, [finishGame, profile.soundEnabled, progUseCases]);

  useEffect(() => {
    if (phase !== "playing" || !timedRef.current) return;
    const timer = setInterval(() => {
      if (deadline.current === null || pausedAt.current !== null) return;
      const remaining = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining === 0) expireGame();
    }, 250);
    return () => clearInterval(timer);
  }, [phase, expireGame]);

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

  const handleSetLevel = useCallback(
    (next: ArcadeLevel) => {
      progUseCases.playSound("pop", profile.soundEnabled);
      setLevel(next);
    },
    [profile.soundEnabled, progUseCases]
  );

  const handleStartGame = useCallback(() => {
    if (runningRef.current) return;
    progUseCases.playSound("pop", profile.soundEnabled);
    setQuestions(actUseCases.createArcadeSession());
    setQIdx(0);
    latestScore.current = 0;
    setScore(0);
    setCombo(0);
    setLives(ARCADE_MAX_LIVES);
    setLostHeartIdx(null);
    const timed = level !== "training";
    timedRef.current = timed;
    runningRef.current = true;
    if (timed) {
      const duration = ARCADE_LEVELS[level];
      deadline.current = Date.now() + duration * 1000;
      setTimeLeft(duration);
    } else {
      deadline.current = null;
      setTimeLeft(0);
    }
    setReveal(null);
    setPhase("playing");
  }, [actUseCases, level, profile.soundEnabled, progUseCases]);

  const handleAnswerQuestion = useCallback(
    (option: string) => {
      if (!runningRef.current || pausedAt.current !== null || revealTimerRef.current !== null) return;
      if (timedRef.current && deadline.current !== null && Date.now() >= deadline.current) {
        expireGame();
        return;
      }
      const current = questions[qIdx];
      if (!current) return;

      const correct = option === current.answer;
      const nextLives = correct ? lives : lives - 1;
      setReveal({ picked: option, correct });

      if (correct) {
        progUseCases.playSound("success", profile.soundEnabled);
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        latestScore.current += 20 + nextCombo * 5;
        setScore(latestScore.current);
      } else {
        progUseCases.playSound("oops", profile.soundEnabled);
        setLives(nextLives);
        setLostHeartIdx(nextLives);
        setCombo(0);
      }

      if (nextLives === 0) {
        finishGame();
        return;
      }

      revealTimerRef.current = setTimeout(() => {
        revealTimerRef.current = null;
        if (!runningRef.current) return;
        if (pausedAt.current === null && timedRef.current && deadline.current !== null && Date.now() >= deadline.current) {
          expireGame();
          return;
        }
        setReveal(null);
        setLostHeartIdx(null);
        if (qIdx + 1 >= questions.length) {
          setQuestions(actUseCases.createArcadeSession());
          setQIdx(0);
        } else {
          setQIdx(qIdx + 1);
        }
      }, correct ? 220 : 650);
    },
    [actUseCases, combo, expireGame, finishGame, lives, profile.soundEnabled, progUseCases, qIdx, questions]
  );

  return [
    {
      profile,
      activeRoute: pathname,
      phase,
      confirmingExit,
      level,
      timeLeft,
      lives,
      lostHeartIdx,
      current: questions[qIdx],
      score,
      combo,
      reveal,
      error
    },
    {
      handleNavigate,
      handleBackToMap,
      handleToggleSound,
      handleSetLevel,
      handleStartGame,
      handleReturnToArcade,
      handleRequestExit,
      handleContinue,
      handleSystemBack,
      handleAnswerQuestion
    }
  ];
}
