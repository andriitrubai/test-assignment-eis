import { useTranslations } from "next-intl";

import { Link } from "@/infra/routing";

import { LanguageSwitcher } from "./language-switcher";
import { SiteFooter } from "./site-footer";

import type { PropsWithChildren } from "react";

export const PublicLayout = ({ children }: PropsWithChildren) => {
  const t = useTranslations("app");

  return (
    <>
      <header>
        <nav aria-label={t("test")}>
          <Link href="/">{t("test")}</Link>
        </nav>
        <LanguageSwitcher />
      </header>
      <main>{children}</main>
      <SiteFooter />
    </>
  );
};
