import type { APIRequestContext } from "@playwright/test";

const repeatedLocalePrefix = /^\/(et|en)\/(et|en)(\/|$)/;

export const findBrokenHrefs = async (request: APIRequestContext, hrefs: Iterable<string>): Promise<string[]> => {
  const broken: string[] = [];

  for (const href of new Set(hrefs)) {
    if (repeatedLocalePrefix.test(href)) {
      broken.push(`${href} repeats the locale prefix`);
      continue;
    }

    const status = (await request.get(href)).status();

    if (status >= 400) {
      broken.push(`${href} answered ${String(status)}`);
    }
  }

  return broken;
};
