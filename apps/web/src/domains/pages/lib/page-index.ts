import type { Page } from "../models/page.model";
import type { PageIndex, PageNode } from "../models/page-tree.model";
import type { Locale } from "next-intl";

const homePath = "/";

export const toPagePath = (segments: readonly string[]): string => {
  return `/${segments.join("/")}`;
};

const resolvePath = (
  node: PageNode,
  locale: Locale,
  nodes: ReadonlyMap<string, PageNode>,
  keepHomepageSlug = false,
): string | null => {
  const segments: string[] = [];
  const visited = new Set<string>();

  for (let current: PageNode | undefined = node; current !== undefined;) {
    if (visited.has(current.id)) {
      return null;
    }

    visited.add(current.id);

    const translation = current.translations[locale];

    if (translation === undefined) {
      return null;
    }

    if (!current.isHomepage || keepHomepageSlug) {
      if (translation.slug === null) {
        return null;
      }

      segments.unshift(translation.slug);
    }

    if (current.parentId === null) {
      break;
    }

    current = nodes.get(current.parentId);

    if (current === undefined) {
      return null;
    }
  }

  return segments.length === 0 ? homePath : toPagePath(segments);
};

const toPage = (node: PageNode, locales: readonly Locale[], nodes: ReadonlyMap<string, PageNode>): Page => {
  const page: Page = { id: node.id, updatedAt: node.updatedAt, titles: {}, paths: {} };

  for (const locale of locales) {
    const path = resolvePath(node, locale, nodes);
    const translation = node.translations[locale];

    if (path !== null && translation !== undefined) {
      page.paths[locale] = path;
      page.titles[locale] = translation.title;
    }
  }

  return page;
};

export const buildPageIndex = (nodes: readonly PageNode[], locales: readonly Locale[]): PageIndex => {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const byPath = new Map<string, Page>();
  const pages: Page[] = [];

  for (const node of nodes) {
    const page = toPage(node, locales, byId);
    const entries = Object.entries(page.paths).filter(([locale, path]) => !byPath.has(`${locale}:${path}`));

    if (entries.length === 0) {
      continue;
    }

    page.paths = Object.fromEntries(entries);
    page.titles = Object.fromEntries(Object.entries(page.titles).filter(([locale]) => locale in page.paths));

    for (const [locale, path] of entries) {
      byPath.set(`${locale}:${path}`, page);
    }

    pages.push(page);
  }

  const redirects = new Map<string, string>();

  for (const page of pages) {
    const node = byId.get(page.id);

    for (const [locale, path] of Object.entries(page.paths) as [Locale, string][]) {
      const slugPath = node ? resolvePath(node, locale, byId, true) : null;
      const key = `${locale}:${slugPath}`;

      if (slugPath !== null && slugPath !== path && !byPath.has(key) && !redirects.has(key)) {
        redirects.set(key, path);
      }
    }
  }

  return {
    pages,
    find: (locale, path) => byPath.get(`${locale}:${path}`) ?? null,
    findRedirect: (locale, path) => redirects.get(`${locale}:${path}`) ?? null,
  };
};
