import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { AppNotFoundView } from "@/domains/app/index.server";
import {
  findPreviewPage,
  getPagePreviewAuth,
  PageContent,
  PagePreviewExpiredError,
} from "@/domains/page-builder/index.server";
import { redirect, routing } from "@/infra/routing";

import type { App } from "@/infra/types";

export const dynamic = "force-dynamic";

const PreviewExpired = async () => {
  const t = await getTranslations("app.previewExpired");

  return (
    <main>
      <title>{t("title")}</title>
      <AppNotFoundView code={t("code")} title={t("title")} description={t("description")} homeLabel={t("homeLink")} />
    </main>
  );
};

const Page: App.Page<"/api/preview/pages/[id]/[locale]"> = async ({ params, searchParams }) => {
  const [{ id, locale }, query] = await Promise.all([params, searchParams]);

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const auth = await getPagePreviewAuth();

  if (auth === null) {
    return <PreviewExpired />;
  }

  let page: Awaited<ReturnType<typeof findPreviewPage>>;

  try {
    page = await findPreviewPage(id, locale, auth);
  } catch (error) {
    if (error instanceof PagePreviewExpiredError) {
      return <PreviewExpired />;
    }

    throw error;
  }

  if (!page) {
    notFound();
  }

  const publicPath = page.paths[locale];

  if (query.redirect === "1") {
    if (publicPath === undefined) {
      notFound();
    }

    redirect({ href: publicPath, locale });
  }

  return (
    <>
      <title>{page.title}</title>
      <PageContent page={page} locale={locale} preview={auth} />
    </>
  );
};

export default Page;
