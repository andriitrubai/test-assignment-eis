import { expect, test } from "@playwright/test";

import { readSitemap } from "./support/sitemap";

import type { SiteLocale, SitemapPage } from "./support/sitemap";

const otherLocale = (locale: SiteLocale): SiteLocale => (locale === "et" ? "en" : "et");

const homeOf = (locale: SiteLocale) => (locale === "et" ? "/" : "/en");

const expectedTarget = (item: SitemapPage) => {
  const target = otherLocale(item.locale);

  return item.alternates[target] ?? homeOf(target);
};

test.describe("language switch", () => {
  test.describe.configure({ timeout: 180_000 });

  test("leads every sitemap page to its translation or to the home page of the other language", async ({
    page,
    request,
  }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        const target = otherLocale(item.locale);

        await page.goto(item.path);
        await page.getByTestId("navbar-language").getByRole("button").first().click();
        await page.locator(`[role="option"][lang="${target}"]`).click();

        await expect.soft(page, item.path).toHaveURL((url) => url.pathname === expectedTarget(item));
        await expect.soft(page.locator("html"), item.path).toHaveAttribute("lang", target);
      });
    }
  });
});
