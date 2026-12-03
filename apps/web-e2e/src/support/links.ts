import type { APIRequestContext } from "@playwright/test";

const repeatedLocalePrefix = /^\/(et|en)\/(et|en)(\/|$)/;

const browserUserAgent =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const cloudflareBlockedTheClient = (status: number, headers: Record<string, string>): boolean =>
  status === 403 && (headers["cf-ray"] !== undefined || headers["server"]?.toLowerCase() === "cloudflare");

export const findBrokenHrefs = async (request: APIRequestContext, hrefs: Iterable<string>): Promise<string[]> => {
  const broken: string[] = [];

  for (const href of new Set(hrefs)) {
    if (repeatedLocalePrefix.test(href)) {
      broken.push(`${href} repeats the locale prefix`);
      continue;
    }

    const response = await request.get(href, { headers: { "user-agent": browserUserAgent } });
    const status = response.status();

    if (status >= 400 && !cloudflareBlockedTheClient(status, response.headers())) {
      broken.push(`${href} answered ${String(status)}`);
    }
  }

  return broken;
};
