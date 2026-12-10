import { useRouter } from "expo-router";
import { useCallback, useEffect } from "react";

export type RedirectHomeState = {
  targetRoute: string;
};

export type RedirectHomeActions = {
  handleRedirectNow: () => void;
};

export function useRedirectHomeViewModel(): [RedirectHomeState, RedirectHomeActions] {
  const router = useRouter();

  const handleRedirectNow = useCallback(() => {
    router.replace("/adventure");
  }, [router]);

  useEffect(() => {
    handleRedirectNow();
  }, [handleRedirectNow]);

  return [{ targetRoute: "/adventure" }, { handleRedirectNow }];
}
