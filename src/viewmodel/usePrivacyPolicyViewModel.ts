import { type Href, useRouter } from "expo-router";
import { useCallback } from "react";
import {
  privacyPolicyContent,
  type PrivacyPolicySection
} from "@/model/entities/privacyPolicy";

export type PrivacyPolicyState = {
  appName: string;
  appVersion: string;
  updatedAt: string;
  contactEmail: string;
  sections: readonly PrivacyPolicySection[];
};

export type PrivacyPolicyActions = {
  handleBack: () => void;
};

export const usePrivacyPolicyViewModel = (): [PrivacyPolicyState, PrivacyPolicyActions] => {
  const router = useRouter();

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace("/progress" as Href);
  }, [router]);

  return [
    {
      appName: privacyPolicyContent.appName,
      appVersion: privacyPolicyContent.appVersion,
      updatedAt: privacyPolicyContent.updatedAt,
      contactEmail: privacyPolicyContent.contactEmail,
      sections: privacyPolicyContent.sections
    },
    { handleBack }
  ];
};
