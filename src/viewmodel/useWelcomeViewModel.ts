import { type Href, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { progressUseCases } from "@/di/container";
import { DEFAULT_PROFILE, type PlayerProfile } from "@/model/entities/progress";
import type { MemoryCardSpec } from "@/model/entities/game";
import { DomainError } from "@/model/errors";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

const TUTORIAL_MEMORY_CARDS: MemoryCardSpec[] = [
  { id: "a", pairId: "half", kind: "pizza", numerator: 1, denominator: 2, label: "1/2", equivalentLabel: "1/2" },
  { id: "b", pairId: "third", kind: "fraction", numerator: 1, denominator: 3, label: "1/3", equivalentLabel: "1/3" },
  { id: "c", pairId: "half", kind: "fraction", numerator: 1, denominator: 2, label: "1/2", equivalentLabel: "1/2" },
  { id: "d", pairId: "third", kind: "pizza", numerator: 1, denominator: 3, label: "1/3", equivalentLabel: "1/3" }
];

export type WelcomeState = {
  profile: PlayerProfile;
  activeRoute: string;
  error: string | null;
  loading: boolean;
  showOnboarding: boolean;
  onboardingStep: number;
  draftName: string;
  tutorialMode: boolean;
  tutorialSlices: number[];
  tutorialPizzaConfirmed: boolean;
  tutorialPizzaHint: number | null;
  tutorialPizzaMessage: string;
  tutorialMemoryCards: MemoryCardSpec[];
  tutorialMemoryFlipped: number[];
  tutorialMemoryMatched: string[];
  tutorialMemoryLocked: boolean;
  tutorialMemoryMessage: string;
};

export type WelcomeActions = {
  handleStart: () => void;
  handleNavigate: (route: string) => void;
  handleToggleSound: () => void;
  handleBeginOnboarding: () => void;
  handleDraftNameChange: (value: string) => void;
  handleContinueName: () => void;
  handleSkipName: () => void;
  handleNextTutorial: () => void;
  handleTutorialSlice: (index: number) => void;
  handleConfirmTutorialPizza: () => void;
  handleTutorialMemoryFlip: (index: number) => void;
  handleBackStep: () => void;
  handleFinishOnboarding: () => void;
  handleSkipTutorial: () => void;
};

export function useWelcomeViewModel(
  useCases: IProgressUseCases = progressUseCases
): [WelcomeState, WelcomeActions] {
  const router = useRouter();
  const pathname = usePathname();
  const params = useLocalSearchParams<{ tutorial?: string }>();
  const tutorialMode = params.tutorial === "1";
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [draftName, setDraftName] = useState(DEFAULT_PROFILE.chefName);

  const [tutorialSlices, setTutorialSlices] = useState<number[]>([]);
  const [tutorialPizzaConfirmed, setTutorialPizzaConfirmed] = useState(false);

  const tutorialPizzaHint =
    [0, 1].find((index) => !tutorialSlices.includes(index)) ?? null;

  const tutorialPizzaMessage = tutorialPizzaConfirmed
    ? "Parabéns, chef! Uma de duas fatias representa 1/2."
    : tutorialSlices.length === 0
      ? "Toque em uma das duas fatias!"
      : "Muito bem! Agora aperte Conferir.";

  const handleTutorialSlice = useCallback((index: number) => {
    if (onboardingStep !== 3 || tutorialPizzaConfirmed) return;
    if (!Number.isInteger(index) || index < 0 || index > 1) return;
    if (tutorialSlices.includes(index) || tutorialSlices.length >= 1) return;

    setTutorialSlices((previous) =>
      previous.includes(index) || previous.length >= 1
        ? previous
        : [...previous, index]
    );
    useCases.playSound("pop", profile.soundEnabled);
  }, [onboardingStep, tutorialPizzaConfirmed, tutorialSlices, useCases, profile.soundEnabled]);

  const handleConfirmTutorialPizza = useCallback(() => {
    if (onboardingStep !== 3 || tutorialSlices.length !== 1 || tutorialPizzaConfirmed) return;
    setTutorialPizzaConfirmed(true);
    useCases.playSound("success", profile.soundEnabled);
  }, [onboardingStep, tutorialSlices.length, tutorialPizzaConfirmed, useCases, profile.soundEnabled]);

  const [tutorialMemoryFlipped, setMemoryFlipped] = useState<number[]>([]);
  const [tutorialMemoryMatched, setMemoryMatched] = useState<string[]>([]);
  const [tutorialMemoryLocked, setMemoryLocked] = useState(false);
  const [tutorialMemoryMessage, setMemoryMessage] = useState(
    "Encontre as cartas que representam a mesma fração!"
  );

  const flippedRef = useRef<number[]>([]);
  const matchedRef = useRef<string[]>([]);
  const lockedRef = useRef(false);
  const memoryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (memoryTimer.current !== null) {
        clearTimeout(memoryTimer.current);
        memoryTimer.current = null;
      }
      lockedRef.current = false;
      flippedRef.current = [];
    };
  }, []);

  const handleTutorialMemoryFlip = useCallback((index: number) => {
    if (onboardingStep !== 4 || lockedRef.current) return;

    const card = TUTORIAL_MEMORY_CARDS[index];
    if (!card || flippedRef.current.includes(index)) return;
    if (matchedRef.current.includes(card.pairId)) return;

    const next = [...flippedRef.current, index];
    flippedRef.current = next;
    setMemoryFlipped(next);
    useCases.playSound("pop", profile.soundEnabled);

    if (next.length !== 2) return;

    const first = TUTORIAL_MEMORY_CARDS[next[0]];
    if (first.pairId === card.pairId) {
      const matched = [...matchedRef.current, card.pairId];
      matchedRef.current = matched;
      setMemoryMatched(matched);
      flippedRef.current = [];
      setMemoryFlipped([]);
      setMemoryMessage(matched.length === 2
        ? "Parabéns! Você encontrou os dois pares!"
        : "Muito bem! Encontre o próximo par!");
      useCases.playSound("success", profile.soundEnabled);
      return;
    }

    lockedRef.current = true;
    setMemoryLocked(true);
    setMemoryMessage("Quase! Essas frações são diferentes.");
    useCases.playSound("oops", profile.soundEnabled);

    memoryTimer.current = setTimeout(() => {
      flippedRef.current = [];
      lockedRef.current = false;
      setMemoryFlipped([]);
      setMemoryLocked(false);
      memoryTimer.current = null;
    }, 1200);
  }, [onboardingStep, profile.soundEnabled, useCases]);

  const load = useCallback(async () => {
    try {
      const snapshot = await useCases.loadProgress();
      const isLegacy =
        !snapshot.profile.onboardingCompleted &&
        (snapshot.profile.xp > 0 ||
          Object.keys(snapshot.profile.worldStars).length > 0 ||
          snapshot.attempts.length > 0 ||
          snapshot.profile.arcadeHighScore > 0);
      if (isLegacy && !tutorialMode) {
        const updated = await useCases.completeOnboarding();
        setProfile(updated);
        setDraftName(updated.chefName);
      } else {
        setProfile(snapshot.profile);
        setDraftName(snapshot.profile.chefName);
      }
      setError(null);
      if (snapshot.profile.onboardingCompleted && !tutorialMode) {
        router.replace("/adventure" as Href);
      }
    } catch (err: unknown) {
      if (err instanceof DomainError) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [router, tutorialMode, useCases]);

  useEffect(() => {
    void load();
    return useCases.onProgressChanged(() => {
      void load();
    });
  }, [load, useCases]);

  const handleStart = useCallback(() => {
    useCases.playSound("success", profile.soundEnabled);
    router.replace("/adventure" as Href);
  }, [profile.soundEnabled, router, useCases]);

  const handleNavigate = useCallback(
    (route: string) => {
      if (route === pathname) return;
      useCases.playSound("pop", profile.soundEnabled);
      router.replace(route as Href);
    },
    [pathname, profile.soundEnabled, router, useCases]
  );

  const handleToggleSound = useCallback(() => {
    const nextEnabled = !profile.soundEnabled;
    if (nextEnabled) {
      useCases.playSound("pop", true);
    }
    void useCases.toggleSound();
  }, [profile.soundEnabled, useCases]);

  const handleBeginOnboarding = useCallback(() => {
    useCases.playSound("pop", profile.soundEnabled);
    setOnboardingStep(tutorialMode ? 2 : 1);
  }, [profile.soundEnabled, tutorialMode, useCases]);

  const handleDraftNameChange = useCallback((value: string) => {
    setDraftName(value);
  }, []);

  const handleContinueName = useCallback(() => {
    void (async () => {
      try {
        const updated = await useCases.updateChefName(draftName);
        setProfile(updated);
        setOnboardingStep(2);
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [draftName, useCases]);

  const handleSkipName = useCallback(() => {
    setDraftName(DEFAULT_PROFILE.chefName);
    setOnboardingStep(2);
  }, []);

  const handleNextTutorial = useCallback(() => {
    useCases.playSound("pop", profile.soundEnabled);
    setOnboardingStep((step) => Math.min(6, step + 1));
  }, [profile.soundEnabled, useCases]);

  const handleBackStep = useCallback(() => {
    setOnboardingStep((step) => tutorialMode && step === 2 ? 0 : Math.max(0, step - 1));
  }, [tutorialMode]);

  const finish = useCallback(() => {
    void (async () => {
      try {
        if (tutorialMode) {
          useCases.playSound("success", profile.soundEnabled);
        } else {
          const updated = await useCases.completeOnboarding();
          setProfile(updated);
          useCases.playSound("success", updated.soundEnabled);
        }
        router.replace("/adventure" as Href);
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [router, tutorialMode, useCases, profile.soundEnabled]);

  const handleFinishOnboarding = useCallback(() => {
    finish();
  }, [finish]);

  const handleSkipTutorial = useCallback(() => {
    useCases.playSound("pop", profile.soundEnabled);
    setOnboardingStep(6);
  }, [profile.soundEnabled, useCases]);

  return [
    {
      profile,
      activeRoute: pathname,
      error,
      loading,
      showOnboarding: !profile.onboardingCompleted || tutorialMode,
      onboardingStep,
      draftName,
      tutorialMode,
      tutorialSlices,
      tutorialPizzaConfirmed,
      tutorialPizzaHint: tutorialSlices.length < 1 ? tutorialPizzaHint : null,
      tutorialPizzaMessage,
      tutorialMemoryCards: TUTORIAL_MEMORY_CARDS,
      tutorialMemoryFlipped,
      tutorialMemoryMatched,
      tutorialMemoryLocked,
      tutorialMemoryMessage
    },
    {
      handleStart,
      handleNavigate,
      handleToggleSound,
      handleBeginOnboarding,
      handleDraftNameChange,
      handleContinueName,
      handleSkipName,
      handleNextTutorial,
      handleTutorialSlice,
      handleConfirmTutorialPizza,
      handleTutorialMemoryFlip,
      handleBackStep,
      handleFinishOnboarding,
      handleSkipTutorial
    }
  ];
}
