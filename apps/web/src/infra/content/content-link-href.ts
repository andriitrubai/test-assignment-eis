import type { ContentLink } from "./content-link.schema";

export const toContentLinkHref = (link: ContentLink | null): string | null => {
  return link === null || link.type === "action" ? null : link.href;
};

export const isExternalContentLink = (link: ContentLink | null): boolean => {
  return link?.type === "url" && /^https?:\/\//i.test(link.href);
};
