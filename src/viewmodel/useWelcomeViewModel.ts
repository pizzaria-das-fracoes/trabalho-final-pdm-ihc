import { type Href, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { progressUseCases } from "@/di/container";
import { DEFAULT_PROFILE, type PlayerProfile } from "@/model/entities/progress";
import { DomainError } from "@/model/errors";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

export type WelcomeState = {
  profile: PlayerProfile;
  activeRoute: string;
  error: string | null;
  loading: boolean;
  showOnboarding: boolean;
  onboardingStep: number;
  draftName: string;
  tutorialMode: boolean;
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
  const [onboardingStep, setOnboardingStep] = useState(tutorialMode ? 2 : 0);
  const [draftName, setDraftName] = useState(DEFAULT_PROFILE.chefName);

  const load = useCallback(async () => {
    try {
      const snapshot = await useCases.loadProgress();
      const isLegacy =
        !snapshot.profile.onboardingCompleted &&
        (snapshot.profile.xp > 0 ||
          Object.keys(snapshot.profile.worldStars).length > 0 ||
          snapshot.attempts.length > 0 ||
          snapshot.profile.arcadeHighScore > 0);
      if (isLegacy) {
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
    setOnboardingStep(1);
  }, [profile.soundEnabled, useCases]);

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
    setOnboardingStep((step) => Math.max(tutorialMode ? 2 : 0, step - 1));
  }, [tutorialMode]);

  const finish = useCallback(() => {
    void (async () => {
      try {
        const updated = await useCases.completeOnboarding();
        setProfile(updated);
        useCases.playSound("success", updated.soundEnabled);
        if (tutorialMode) {
          router.back();
        } else {
          router.replace("/adventure" as Href);
        }
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [router, tutorialMode, useCases]);

  const handleFinishOnboarding = useCallback(() => {
    finish();
  }, [finish]);

  const handleSkipTutorial = useCallback(() => {
    if (tutorialMode) {
      router.back();
      return;
    }
    finish();
  }, [finish, router, tutorialMode]);

  return [
    {
      profile,
      activeRoute: pathname,
      error,
      loading,
      showOnboarding: !profile.onboardingCompleted || tutorialMode,
      onboardingStep,
      draftName,
      tutorialMode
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
      handleBackStep,
      handleFinishOnboarding,
      handleSkipTutorial
    }
  ];
}
