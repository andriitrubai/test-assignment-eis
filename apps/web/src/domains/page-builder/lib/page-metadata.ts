import type { PageAlternates, ResolvedPage } from "../models/page.model";
import type { SeoFields } from "@/infra/content";
import type { Metadata } from "next";
import type { Locale } from "next-intl";

export const defaultSiteName = "EIS";

export type PageMetadataInput = {
  page: Pick<ResolvedPage, "title">;
  locale: Locale;
  alternates: PageAlternates;
  pageSeo: SeoFields;
  siteSeo: SeoFields;
};

const openGraphLocales = { et: "et_EE", en: "en_US" } as const satisfies Record<Locale, string>;

export const toPageMetadata = ({ page, locale, alternates, pageSeo, siteSeo }: PageMetadataInput): Metadata => {
  const title = pageSeo.title ?? page.title;
  const description = pageSeo.description ?? siteSeo.description ?? undefined;
  const imageUrl = pageSeo.imageUrl ?? siteSeo.imageUrl;
  const images = imageUrl === null ? undefined : [imageUrl];

  return {
    title: pageSeo.title === null ? title : { absolute: title },
    description,
    alternates,
    robots: { index: !(pageSeo.noIndex || siteSeo.noIndex), follow: !(pageSeo.noFollow || siteSeo.noFollow) },
    openGraph: {
      type: "website",
      siteName: siteSeo.title ?? defaultSiteName,
      locale: openGraphLocales[locale],
      url: alternates.canonical,
      title,
      description,
      images,
    },
    twitter: {
      card: images === undefined ? "summary" : "summary_large_image",
      title,
      description,
      images,
    },
  };
};
