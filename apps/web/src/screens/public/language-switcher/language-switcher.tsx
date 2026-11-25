"use client";

import NextLink from "next/link";
import { useLocale } from "next-intl";

import { getPathname, routing, usePathname } from "@/infra/routing";

import type { Locale } from "next-intl";

const getLanguageName = (locale: Locale): string => {
  return new Intl.DisplayNames([locale], { type: "language" }).of(locale) ?? locale;
};

export const LanguageSwitcher = () => {
  const currentLocale = useLocale();
  const pathname = usePathname();

  return (
    <ul>
      {routing.locales.map((locale) => (
        <li key={locale}>
          <NextLink
            href={getPathname({ href: pathname, locale })}
            lang={locale}
            hrefLang={locale}
            aria-label={`${locale.toUpperCase()} ${getLanguageName(locale)}`}
            aria-current={locale === currentLocale ? "true" : undefined}
          >
            {locale.toUpperCase()}
          </NextLink>
        </li>
      ))}
    </ul>
  );
};
