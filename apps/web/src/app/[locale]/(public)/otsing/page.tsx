import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { SiteSearchPage } from "@/domains/page-builder/index.server";

import type { App } from "@/infra/types";

const Page: App.Page<"/[locale]/otsing"> = async ({ searchParams }) => {
  const [locale, params] = await Promise.all([getLocale(), searchParams]);
  const query = typeof params["q"] === "string" ? params["q"] : "";

  if (locale !== "et") {
    notFound();
  }

  return <SiteSearchPage locale={locale} query={query} />;
};

export const dynamic = "force-dynamic";

export default Page;
