export const siteLanguages = ["et", "en"] as const;

export type SiteLanguage = (typeof siteLanguages)[number];

const directusLanguage: Record<SiteLanguage, string> = {
  et: "et-EE",
  en: "en-US",
};

export const toSiteLanguage = (value: string | undefined): SiteLanguage | null => {
  if (value === "et" || value === "et-EE") return "et";
  if (value === "en" || value === "en-US") return "en";

  return null;
};

export const toDirectusLanguage = (language: SiteLanguage): string => directusLanguage[language];
