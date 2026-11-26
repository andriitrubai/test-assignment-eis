"use client";

import { Navbar } from "@eis/dds-ui";
import { useLocale, useTranslations } from "next-intl";

import { routing, usePathname, useRouter } from "@/infra/routing";

import type { Locale } from "next-intl";

type AppNavbarLanguageProps = Pick<Navbar.LanguageSelector.Props, "placement" | "trigger">;

const isLocale = (value: string): value is Locale => {
  return (routing.locales as readonly string[]).includes(value);
};

const getLanguageName = (locale: Locale): string => {
  return new Intl.DisplayNames([locale], { type: "language" }).of(locale) ?? locale;
};

export const AppNavbarLanguage = ({ placement, trigger }: AppNavbarLanguageProps) => {
  const t = useTranslations("app.navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Navbar.LanguageSelector
      aria-label={t("language")}
      placement={placement}
      trigger={trigger}
      value={locale}
      onValueChange={(value) => {
        if (isLocale(value) && value !== locale) {
          router.replace(pathname, { locale: value });
        }
      }}
    >
      {routing.locales.map((option) => (
        <Navbar.LanguageOption key={option} value={option} lang={option}>
          {getLanguageName(option)}
        </Navbar.LanguageOption>
      ))}
    </Navbar.LanguageSelector>
  );
};
