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
  showOnboarding: boolean;
  onboardingStep: number;
  draftName: string;
};

export type WelcomeActions = {
  handleStart: () => void;
  handleNavigate: (route: string) => void;
  handleToggleSound: () => void;
  handleBeginOnboarding: () => void;
  handleDraftNameChange: (value: string) => void;
  handleContinueName: () => void;
  handleNextTutorial: () => void;
  handleBackStep: () => void;
  handleFinishOnboarding: () => void;
  handleSkipOnboarding: () => void;
};

export function useWelcomeViewModel(
  useCases: IProgressUseCases = progressUseCases
): [WelcomeState, WelcomeActions] {
  const router = useRouter();
  const pathname = usePathname();
  const params = useLocalSearchParams<{ tutorial?: string }>();
  const tutorialOnly = params.tutorial === "1";
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [error, setError] = useState<string | null>(null);
  const [onboardingStep, setOnboardingStep] = useState(tutorialOnly ? 2 : 0);
  const [draftName, setDraftName] = useState(DEFAULT_PROFILE.chefName);

  const load = useCallback(async () => {
    try {
      const snapshot = await useCases.loadProgress();
      const isLegacy =
        !snapshot.profile.onboardingCompleted &&
        (snapshot.profile.xp > 0 || Object.keys(snapshot.profile.worldStars).length > 0);
      if (isLegacy) {
        const updated = await useCases.completeOnboarding();
        setProfile(updated);
        setDraftName(updated.chefName);
      } else {
        setProfile(snapshot.profile);
        setDraftName(snapshot.profile.chefName);
      }
      setError(null);
    } catch (err: unknown) {
      if (err instanceof DomainError) {
        setError(err.message);
      }
    }
  }, [useCases]);

  useEffect(() => {
    void load();
    return useCases.onProgressChanged(() => {
      void load();
    });
  }, [load, useCases]);

  const goHome = useCallback(() => {
    router.push("/home" as Href);
  }, [router]);

  const handleStart = useCallback(() => {
    useCases.playSound("success", profile.soundEnabled);
    goHome();
  }, [goHome, profile.soundEnabled, useCases]);

  const handleNavigate = useCallback(
    (route: string) => {
      useCases.playSound("pop", profile.soundEnabled);
      router.push(route as Href);
    },
    [profile.soundEnabled, router, useCases]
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

  const handleNextTutorial = useCallback(() => {
    useCases.playSound("pop", profile.soundEnabled);
    setOnboardingStep((step) => Math.min(6, step + 1));
  }, [profile.soundEnabled, useCases]);

  const handleBackStep = useCallback(() => {
    setOnboardingStep((step) => Math.max(0, step - 1));
  }, []);

  const finish = useCallback(() => {
    void (async () => {
      try {
        const updated = await useCases.completeOnboarding();
        setProfile(updated);
        useCases.playSound("success", updated.soundEnabled);
        goHome();
      } catch (err: unknown) {
        if (err instanceof DomainError) {
          setError(err.message);
        }
      }
    })();
  }, [goHome, useCases]);

  const handleFinishOnboarding = useCallback(() => {
    finish();
  }, [finish]);

  const handleSkipOnboarding = useCallback(() => {
    if (tutorialOnly) {
      router.back();
      return;
    }
    finish();
  }, [finish, router, tutorialOnly]);

  return [
    {
      profile,
      activeRoute: pathname,
      error,
      showOnboarding: !profile.onboardingCompleted || tutorialOnly,
      onboardingStep,
      draftName
    },
    {
      handleStart,
      handleNavigate,
      handleToggleSound,
      handleBeginOnboarding,
      handleDraftNameChange,
      handleContinueName,
      handleNextTutorial,
      handleBackStep,
      handleFinishOnboarding,
      handleSkipOnboarding
    }
  ];
}