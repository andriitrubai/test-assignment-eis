"use client";

import { useRouter as useNextRouter } from "next/navigation";
import { Navbar } from "@eis/dds-ui";
import { useLocale, useTranslations } from "next-intl";

import { routing, usePathname, useRouter } from "@/infra/routing";

import { findAlternatePath } from "../lib/app-navbar-alternate";
import { toLanguageName } from "../lib/app-navbar-language";

import type { Locale } from "next-intl";

type LanguageViewProps = Pick<Navbar.LanguageSelector.Props, "placement" | "popoverPlacement" | "trigger"> & {
  testId?: string;
};

const isLocale = (value: string): value is Locale => {
  return (routing.locales as readonly string[]).includes(value);
};

export const LanguageView = ({ placement, popoverPlacement, trigger, testId }: LanguageViewProps) => {
  const t = useTranslations("app.navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const nextRouter = useNextRouter();

  return (
    <Navbar.LanguageSelector
      aria-label={t("language")}
      triggerLabel={t("languageCurrent", { language: toLanguageName(locale), code: locale.toUpperCase() })}
      placement={placement}
      popoverPlacement={popoverPlacement}
      trigger={trigger}
      data-testid={testId}
      value={locale}
      onValueChange={(value) => {
        if (!isLocale(value) || value === locale) return;

        const alternate = findAlternatePath(document.head, value);

        if (alternate === null) {
          router.replace(pathname, { locale: value });
        } else {
          nextRouter.replace(alternate);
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
