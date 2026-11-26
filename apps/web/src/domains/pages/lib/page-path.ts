import type { PageIndex } from "../models/page-tree.model";
import type { PagePathResolver } from "@/infra/content";

export const createPagePathResolver = (index: Pick<PageIndex, "pages">): PagePathResolver => {
  const pathsById = new Map(index.pages.map((page) => [page.id, page.paths]));

  return (pageId, locale) => pathsById.get(pageId)?.[locale] ?? null;
};
