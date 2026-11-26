import type { Locale } from "next-intl";

const directusLocales = {
  et: "et-EE",
  en: "en-US",
} as const satisfies Record<Locale, string>;

export type DirectusLocale = (typeof directusLocales)[Locale];

export const toDirectusLocale = (locale: Locale): DirectusLocale => {
  return directusLocales[locale];
};

export const fromDirectusLocale = (code: string | null | undefined): Locale | null => {
  const match = Object.entries(directusLocales).find(([, directusLocale]) => directusLocale === code);

  return match ? (match[0] as Locale) : null;
};
