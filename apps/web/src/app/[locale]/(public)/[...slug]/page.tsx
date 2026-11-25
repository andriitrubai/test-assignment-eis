import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { findTranslatedPath, getPageAlternates, redirect, resolvePage } from "@/infra/routing";
import { CmsPageScreen } from "@/screens/public/cms-page";

import type { App } from "@/infra/types";

type Props = App.PageProps<"/[locale]/[...slug]">;

const loadPage = async ({ params }: Props) => {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const page = await resolvePage(locale, slug);

  return { locale, page, slug };
};

export const generateMetadata = async (props: Props): Promise<App.Metadata> => {
  const { locale, page } = await loadPage(props);

  return page ? { title: page.title, alternates: getPageAlternates(page, locale) } : {};
};

const Page: App.Page<"/[locale]/[...slug]"> = async (props) => {
  const { locale, page, slug } = await loadPage(props);

  if (!page) {
    const translatedPath = await findTranslatedPath(locale, slug);

    if (translatedPath !== null) {
      redirect({ href: translatedPath, locale });
    }

    notFound();
  }

  return <CmsPageScreen page={page} />;
};

export default Page;
