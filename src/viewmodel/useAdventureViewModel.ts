import { type Href, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { activityUseCases, progressUseCases } from "@/di/container";
import { withAdventureOrigin } from "@/model/entities/adventureConfig";
import type { TrailLesson } from "@/model/entities/curriculum";
import { getLevelFromXp } from "@/model/entities/game";
import { DEFAULT_PROFILE, isWorldMastered, type PlayerProfile } from "@/model/entities/progress";
import { DomainError } from "@/model/errors";
import type {
  CurriculumUnitProgress,
  IActivityUseCases,
  TrailNodeStatus
} from "@/usecase/iActivityUseCases";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

// Fases especiais permanecem acessiveis independentemente da progressao.
const isSpecialLesson = (lesson: TrailLesson): boolean =>
  !lesson.route.startsWith("/lesson/");

export type AdventureState = {
  profile: PlayerProfile;
  loading: boolean;
  error: string | null;
  activeRoute: string;
  level: number;
  totalStars: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  totalCoursePercent: number;
  allCompleted: boolean;
  units: CurriculumUnitProgress[];
  activeLesson: TrailLesson;
  activeLessonMastered: boolean;
  lockedHint: string | null;
};

export type AdventureActions = {
  handleNavigate: (route: string) => void;
  handleToggleSound: () => void;
  handleOpenLesson: (lesson: TrailLesson, status: TrailNodeStatus) => void;
  handlePlayActiveLesson: () => void;
  handleDismissLockedHint: () => void;
};

export function useAdventureViewModel(
  progUseCases: IProgressUseCases = progressUseCases,
  actUseCases: IActivityUseCases = activityUseCases
): [AdventureState, AdventureActions] {
  const router = useRouter();
  const pathname = usePathname();
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [loading, setLoading] = useState(false);
  const [lockedHint, setLockedHint] = useState<string | null>(null);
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

  const { level } = getLevelFromXp(profile.xp);
  const curriculum = actUseCases.getCurriculumProgress(profile);
  const activeLessonMastered = isWorldMastered(profile, curriculum.activeLesson.progressKey);

  const handleNavigate = useCallback(
    (route: string) => {
      progUseCases.playSound("pop", profile.soundEnabled);
      router.replace(route as Href);
    },
    [profile.soundEnabled, progUseCases, router]
  );

  const handleToggleSound = useCallback(() => {
    const nextEnabled = !profile.soundEnabled;
    if (nextEnabled) {
      progUseCases.playSound("pop", true);
    }
    void progUseCases.toggleSound();
  }, [profile.soundEnabled, progUseCases]);

  const handleOpenLesson = useCallback(
    (lesson: TrailLesson, status: TrailNodeStatus) => {
      if (status === "locked" && !isSpecialLesson(lesson)) {
        progUseCases.playSound("oops", profile.soundEnabled);
        setLockedHint(`Complete a fase anterior para abrir ${lesson.title}.`);
        return;
      }
      setLockedHint(null);
      progUseCases.playSound("pop", profile.soundEnabled);
      router.push(withAdventureOrigin(lesson.route) as Href);
    },
    [profile, progUseCases, router]
  );

  const handlePlayActiveLesson = useCallback(() => {
    setLockedHint(null);
    progUseCases.playSound("pop", profile.soundEnabled);
    router.push(withAdventureOrigin(curriculum.activeLesson.route) as Href);
  }, [
    curriculum.activeLesson.route,
    profile.soundEnabled,
    progUseCases,
    router
  ]);

  const handleDismissLockedHint = useCallback(() => {
    setLockedHint(null);
  }, []);

  return [
    {
      profile,
      loading,
      error,
      activeRoute: pathname,
      level,
      totalStars: curriculum.totalStarsEarned,
      completedLessonsCount: curriculum.completedLessonsCount,
      totalLessonsCount: curriculum.totalLessonsCount,
      totalCoursePercent: curriculum.totalCoursePercent,
      allCompleted: curriculum.allCompleted,
      units: curriculum.units.map((unitProgress) => ({
        ...unitProgress,
        lessons: unitProgress.lessons.map((item) => ({
          ...item,
          status: item.status === "locked" && isSpecialLesson(item.lesson)
            ? ("available" as const)
            : item.status
        }))
      })),
      activeLesson: curriculum.activeLesson,
      activeLessonMastered,
      lockedHint
    },
    {
      handleNavigate,
      handleToggleSound,
      handleOpenLesson,
      handlePlayActiveLesson,
      handleDismissLockedHint
    }
  ];
}
