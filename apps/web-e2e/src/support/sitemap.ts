import type { APIRequestContext, Page } from "@playwright/test";

export type SiteLocale = "et" | "en";

export interface SitemapPage {
  readonly path: string;
  readonly locale: SiteLocale;
  readonly alternates: Readonly<Partial<Record<SiteLocale, string>>>;
}

const toPath = (url: string): string => {
  const parsed = new URL(url);

  return `${parsed.pathname}${parsed.search}`;
};

export const localeOfPath = (path: string): SiteLocale => (path === "/en" || path.startsWith("/en/") ? "en" : "et");

const readAlternates = (entry: string): Partial<Record<SiteLocale, string>> => {
  const alternates: Partial<Record<SiteLocale, string>> = {};

  for (const [link] of entry.matchAll(/<xhtml:link\b[^>]*>/g)) {
    const language = /hreflang="([^"]+)"/.exec(link)?.[1];
    const href = /href="([^"]+)"/.exec(link)?.[1];

    if ((language === "et" || language === "en") && href !== undefined) {
      alternates[language] = toPath(href);
    }
  }

  return alternates;
};

export const parseSitemap = (xml: string): SitemapPage[] =>
  [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, entry = ""]) => {
    const loc = /<loc>([^<]+)<\/loc>/.exec(entry)?.[1];

    if (loc === undefined) {
      return [];
    }

    const path = toPath(loc);

    return [{ path, locale: localeOfPath(path), alternates: readAlternates(entry) }];
  });

export const readSitemap = async (request: APIRequestContext): Promise<SitemapPage[]> => {
  const response = await request.get("/sitemap.xml");

  if (!response.ok()) {
    throw new Error(`/sitemap.xml answered ${String(response.status())}`);
  }

  const pages = parseSitemap(await response.text());

  if (pages.length === 0) {
    throw new Error("/sitemap.xml lists no pages");
  }

  return pages;
};

export const findSitemapPage = async (
  page: Page,
  pages: readonly SitemapPage[],
  selector: string,
  locale: SiteLocale = "et",
): Promise<SitemapPage> => {
  for (const candidate of pages.filter((item) => item.locale === locale)) {
    await page.goto(candidate.path);

    if ((await page.locator(selector).count()) > 0) {
      return candidate;
    }
  }

  throw new Error(`no ${locale} page in the sitemap renders ${selector}`);
};

export const filterSitemapPages = async (
  page: Page,
  pages: readonly SitemapPage[],
  selector: string,
): Promise<SitemapPage[]> => {
  const matching: SitemapPage[] = [];

  for (const candidate of pages) {
    await page.goto(candidate.path);

    if ((await page.locator(selector).count()) > 0) {
      matching.push(candidate);
    }
  }

  return matching;
};
