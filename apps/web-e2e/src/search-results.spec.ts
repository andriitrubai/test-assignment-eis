import { expect, test } from "@playwright/test";

import { message } from "./support/messages";
import { readSitemap } from "./support/sitemap";

import type { Page } from "@playwright/test";

const searchPaths = { et: "/otsing", en: "/en/search" } as const;
const unmatchedQuery = "e2e-zzqqxx-nothing-matches";
const markupQuery = '<img src="e2e-x" onerror="window.__e2eInjected=true">e2e';

const searchField = (page: Page) => page.getByTestId("site-search-form").locator('input[name="q"]');

test.describe("search results page", () => {
  for (const locale of ["et", "en"] as const) {
    test(`a ${locale} query without matches keeps the query and shows the empty state`, async ({ page }) => {
      await page.goto(`${searchPaths[locale]}?q=${unmatchedQuery}`);

      await expect(searchField(page)).toHaveValue(unmatchedQuery);
      await expect(page.getByTestId("site-search-empty")).toBeVisible();
      await expect(page.getByTestId("site-search-status")).toHaveText(
        message(locale, "page-builder", "siteSearch.empty"),
      );
    });
  }

  test("markup in the query is shown as text and never runs", async ({ page }) => {
    await page.goto(`${searchPaths.et}?q=${encodeURIComponent(markupQuery)}`);

    await expect(searchField(page)).toHaveValue(markupQuery);
    await expect(page.locator('img[src="e2e-x"]')).toHaveCount(0);
    expect(await page.evaluate(() => (window as unknown as { __e2eInjected?: boolean }).__e2eInjected)).toBeUndefined();
  });

  test("the title of a page finds that page", async ({ page, request }) => {
    const target = (await readSitemap(request)).find((item) => item.locale === "et" && item.path !== "/");

    expect(target, "an Estonian sitemap page besides the home page").toBeDefined();

    await page.goto(target?.path ?? "/");

    const title = (await page.getByRole("heading", { level: 1 }).innerText()).trim();

    await page.goto(`${searchPaths.et}?q=${encodeURIComponent(title)}`);

    await expect(
      page
        .getByTestId("site-search-results")
        .locator(`a[href="${target?.path ?? ""}"]`)
        .first(),
    ).toBeVisible();
  });
});
