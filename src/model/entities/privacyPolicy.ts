import rawContent from "@/model/entities/privacyPolicyContent.json";

export type PrivacyPolicySection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
};

export type PrivacyPolicyContent = {
  appName: string;
  appVersion: string;
  androidPackage: string;
  responsible: string;
  team: string;
  academicContext: string;
  contactEmail: string;
  updatedAt: string;
  sections: readonly PrivacyPolicySection[];
};

export const privacyPolicyContent: PrivacyPolicyContent = {
  ...rawContent,
  sections: rawContent.sections.map((section) => ({
    ...section,
    paragraphs: section.paragraphs.map((paragraph) =>
      paragraph.replace("{updatedAt}", rawContent.updatedAt)
    )
  }))
};
