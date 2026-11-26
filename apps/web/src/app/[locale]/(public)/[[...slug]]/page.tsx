import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { BlocksRenderer, getPageBlocks, siteBlockRegistry } from "@/domains/blocks/index.server";
import {
  findPageRedirect,
  findTranslatedPath,
  getPageAlternates,
  getPagePathResolver,
  resolvePage,
} from "@/domains/pages/index.server";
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

  return page ? { title: page.title, alternates: getPageAlternates(page, locale) } : {};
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

  const blocks = await getPageBlocks(page.id, locale, await getPagePathResolver());

  return <BlocksRenderer blocks={blocks} registry={siteBlockRegistry} />;
};

export default Page;
