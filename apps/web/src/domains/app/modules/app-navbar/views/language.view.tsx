"use client";

import { Navbar } from "@eis/dds-ui";
import { useLocale, useTranslations } from "next-intl";

import { routing, usePathname, useRouter } from "@/infra/routing";

import { toLanguageName } from "../lib/app-navbar-language";

import type { Locale } from "next-intl";

type LanguageViewProps = Pick<Navbar.LanguageSelector.Props, "placement" | "popoverPlacement" | "trigger">;

const isLocale = (value: string): value is Locale => {
  return (routing.locales as readonly string[]).includes(value);
};

export const LanguageView = ({ placement, popoverPlacement, trigger }: LanguageViewProps) => {
  const t = useTranslations("app.navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Navbar.LanguageSelector
      aria-label={t("language")}
      placement={placement}
      popoverPlacement={popoverPlacement}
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
          {toLanguageName(option)}
        </Navbar.LanguageOption>
      ))}
    </Navbar.LanguageSelector>
  );
};
