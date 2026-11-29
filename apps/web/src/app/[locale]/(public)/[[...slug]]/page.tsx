import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { getSiteSeo } from "@/domains/app/index.server";
import {
  findPageRedirect,
  findTranslatedPath,
  getPageAlternates,
  getPageSeo,
  PageContent,
  resolvePage,
  toPageMetadata,
} from "@/domains/page-builder/index.server";
import { redirect } from "@/infra/routing";

import type { App } from "@/infra/types";

type Props = App.PageProps<"/[locale]/[[...slug]]">;

export const revalidate = 60;

export const generateStaticParams = (): { slug: string[] }[] => [];

const loadPage = async ({ params }: Props) => {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const page = await resolvePage(locale, slug);

  return { locale, page, slug };
};

export const generateMetadata = async (props: Props): Promise<App.Metadata> => {
  const { locale, page } = await loadPage(props);

  if (!page) {
    return {};
  }

  const [pageSeo, siteSeo] = await Promise.all([getPageSeo(page.id, locale), getSiteSeo(locale)]);

  return toPageMetadata({ page, locale, alternates: getPageAlternates(page, locale), pageSeo, siteSeo });
};

const Page: App.Page<"/[locale]/[[...slug]]"> = async (props) => {
  const { locale, page, slug } = await loadPage(props);

  if (!page) {
    const redirectPath = (await findPageRedirect(locale, slug)) ?? (await findTranslatedPath(locale, slug));

    if (redirectPath !== null) {
      redirect({ href: redirectPath, locale });
    }

    notFound();
  }

  return <PageContent page={page} locale={locale} />;
};

export default Page;
