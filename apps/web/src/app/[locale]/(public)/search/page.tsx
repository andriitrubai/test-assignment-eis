import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";

import { SiteSearchPage } from "@/domains/page-builder/index.server";

import type { App } from "@/infra/types";

export const generateMetadata = async (): Promise<App.Metadata> => {
  const t = await getTranslations("pageBuilder.siteSearch");

  return { title: t("title") };
};

const Page: App.Page<"/[locale]/search"> = async ({ searchParams }) => {
  const [locale, params] = await Promise.all([getLocale(), searchParams]);
  const query = typeof params["q"] === "string" ? params["q"] : "";

  if (locale !== "en") {
    notFound();
  }

  return <SiteSearchPage locale={locale} query={query} />;
};

export const dynamic = "force-dynamic";

export default Page;
