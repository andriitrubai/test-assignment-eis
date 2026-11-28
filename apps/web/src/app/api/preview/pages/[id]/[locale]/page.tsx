import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { findPreviewPage, PageContent } from "@/domains/page-builder/index.server";
import { redirect, routing } from "@/infra/routing";

import type { App } from "@/infra/types";

type Props = App.PageProps<"/api/preview/pages/[id]/[locale]">;

export const dynamic = "force-dynamic";

const loadPreview = async ({ params }: Props) => {
  const { id, locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return null;
  }

  const page = await findPreviewPage(id, locale);

  return page ? { locale, page } : null;
};

const Page: App.Page<"/api/preview/pages/[id]/[locale]"> = async (props) => {
  const [preview, searchParams] = await Promise.all([loadPreview(props), props.searchParams]);

  if (!preview) {
    notFound();
  }

  const { locale, page } = preview;
  const publicPath = page.paths[locale];

  if (searchParams.redirect === "1") {
    if (publicPath === undefined) {
      notFound();
    }

    redirect({ href: publicPath, locale });
  }

  return (
    <>
      <title>{page.title}</title>
      <PageContent page={page} locale={locale} includeUnpublished />
    </>
  );
};

export default Page;
