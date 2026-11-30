import { expect, test } from "@playwright/test";

import { isInternalHref, loadLazyContent, readCspViolations, watchPageProblems } from "./support/page-health";
import { readSitemap } from "./support/sitemap";

import type { Page } from "@playwright/test";
import type { SitemapPage } from "./support/sitemap";

const repeatedLocalePrefix = /^\/(et|en)(\/|$)/;

const readHeadLinks = (page: Page) =>
  page.evaluate(() => ({
    canonical: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? null,
    alternates: Object.fromEntries(
      [...document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')]
        .filter((link) => link.hreflang === "et" || link.hreflang === "en")
        .map((link) => [link.hreflang, new URL(link.href).pathname]),
    ),
  }));

const toPathname = (url: string | null) => (url === null ? null : new URL(url).pathname);

const missingBackLinks = (pages: readonly SitemapPage[]) =>
  pages.flatMap((item) =>
    Object.entries(item.alternates)
      .filter(([, path]) => path !== item.path)
      .filter(([, path]) => {
        const target = pages.find((candidate) => candidate.path === path);

        return target?.alternates[item.locale] !== item.path;
      })
      .map(([language, path]) => `${item.path} -> ${language} ${path}`),
  );

const readInternalHrefs = (page: Page) =>
  page.locator("a[href]").evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));

const readImageProblems = (page: Page) =>
  page.locator("img").evaluateAll((images) =>
    images.flatMap((image) => {
      const element = image as HTMLImageElement;
      const name = element.currentSrc || element.getAttribute("src") || "(no src)";
      const problems: string[] = [];

      if (!element.hasAttribute("alt")) problems.push(`no alt: ${name}`);
      if (element.complete && element.naturalWidth === 0) problems.push(`broken: ${name}`);

      return problems;
    }),
  );

const settleImages = (page: Page) =>
  page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(
        images.map((image) =>
          Promise.race([
            (image as HTMLImageElement).decode().catch(() => undefined),
            new Promise((resolve) => setTimeout(resolve, 3_000)),
          ]),
        ),
      ),
    );

const readCurrentLinks = (page: Page) =>
  page
    .locator('a[aria-current="page"]')
    .evaluateAll((links) => links.map((link) => new URL((link as HTMLAnchorElement).href).pathname));

test.describe("sitemap crawl", () => {
  test.describe.configure({ timeout: 180_000 });

  test("every sitemap page answers 200 in the language of its locale", async ({ page, request }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        const response = await page.goto(item.path);

        expect.soft(response?.status(), item.path).toBe(200);
        await expect.soft(page.locator("html"), item.path).toHaveAttribute("lang", item.locale);
      });
    }
  });

  test("every sitemap page is its own canonical and lists the sitemap alternates", async ({ page, request }) => {
    const pages = await readSitemap(request);

    for (const item of pages) {
      await test.step(item.path, async () => {
        await page.goto(item.path);

        const { canonical, alternates } = await readHeadLinks(page);

        expect.soft(toPathname(canonical), item.path).toBe(new URL(item.path, "http://site").pathname);
        expect.soft(alternates, item.path).toEqual(item.alternates);
      });
    }

    expect(missingBackLinks(pages)).toEqual([]);
  });

  test("every sitemap page loads without console errors, page errors or CSP violations", async ({ page, request }) => {
    const problems = await watchPageProblems(page);

    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        problems.consoleErrors.length = 0;
        problems.pageErrors.length = 0;

        await page.goto(item.path, { waitUntil: "load" });
        await loadLazyContent(page);

        expect.soft(problems.consoleErrors, item.path).toEqual([]);
        expect.soft(problems.pageErrors, item.path).toEqual([]);
        expect.soft(await readCspViolations(page), item.path).toEqual([]);
      });
    }
  });

  test("every internal link resolves and carries one locale prefix at most", async ({ page, request }) => {
    const hrefs = new Map<string, string>();

    for (const item of await readSitemap(request)) {
      await page.goto(item.path);

      for (const href of (await readInternalHrefs(page)).filter(isInternalHref)) {
        hrefs.set(href, hrefs.get(href) ?? item.path);
      }
    }

    expect(hrefs.size).toBeGreaterThan(0);

    for (const [href, source] of hrefs) {
      await test.step(href, async () => {
        const rest = href.replace(repeatedLocalePrefix, "/");

        expect.soft(repeatedLocalePrefix.test(rest), `${href} on ${source}`).toBe(false);

        const response = await request.get(href);

        expect.soft(response.status(), `${href} on ${source}`).toBeLessThan(400);
      });
    }
  });

  test("every image loads and has an alt attribute", async ({ page, request }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        await page.goto(item.path, { waitUntil: "load" });
        await loadLazyContent(page);
        await settleImages(page);

        expect.soft(await readImageProblems(page), item.path).toEqual([]);
      });
    }
  });

  test("a current page link points to the page itself", async ({ page, request }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        await page.goto(item.path);

        const current = await readCurrentLinks(page);

        expect.soft(current.length, item.path).toBeLessThanOrEqual(1);
        expect
          .soft(
            current.filter((path) => path !== item.path),
            item.path,
          )
          .toEqual([]);
      });
    }
  });
});
