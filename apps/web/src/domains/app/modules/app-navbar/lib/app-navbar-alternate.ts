export const findAlternatePath = (root: Pick<ParentNode, "querySelector">, locale: string): string | null => {
  const href = root.querySelector(`link[rel="alternate"][hreflang="${locale}"]`)?.getAttribute("href");

  if (!href) return null;

  const url = new URL(href, "http://localhost");

  return `${url.pathname}${url.search}`;
};
