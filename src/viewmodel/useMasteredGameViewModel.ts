import { useGlobalSearchParams, usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { progressUseCases } from "@/di/container";
import { resolveMapReturnRoute } from "@/model/entities/adventureConfig";
import { getScoredActivityKey } from "@/model/entities/game";
import { isWorldMastered } from "@/model/entities/progress";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";

export type MasteredGameState = {
  returnRoute: "/home" | "/adventure" | null;
};

export type MasteredGameActions = {
  handleReturnToMap: () => void;
};

export const useMasteredGameViewModel = (
  progress: IProgressUseCases = progressUseCases
): [MasteredGameState, MasteredGameActions] => {
  const pathname = usePathname();
  const router = useRouter();
  const { origin } = useGlobalSearchParams<{ origin?: string }>();
  const [masteredPath, setMasteredPath] = useState<string | null>(null);
  const returnRoute = masteredPath === pathname
    ? pathname.startsWith("/lesson/") ? "/adventure" : resolveMapReturnRoute(origin)
    : null;

  useEffect(() => {
    const worldId = getScoredActivityKey(pathname);
    setMasteredPath(null);
    if (!worldId) return;

    // Check on entry so a newly mastered game can still show its final result.
    let active = true;
    void progress.loadProgress().then(({ profile }) => {
      if (active && isWorldMastered(profile, worldId)) {
        setMasteredPath(pathname);
      }
    }).catch(() => {
      // The game handles progress-loading errors through its own ViewModel.
    });

    return () => { active = false; };
  }, [origin, pathname, progress]);

  const handleReturnToMap = useCallback(() => {
    if (returnRoute) router.replace(returnRoute);
  }, [returnRoute, router]);

  return [{ returnRoute }, { handleReturnToMap }];
};
