import { expect, test } from "@playwright/test";

import { wcagAxe } from "./support/axe";
import { readSitemap } from "./support/sitemap";

test.describe("axe wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa", () => {
  test.describe.configure({ timeout: 300_000 });

  test("every sitemap page has no violations", async ({ page, request }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        await page.goto(item.path);
        await expect.soft(page.locator("html"), item.path).toHaveAttribute("lang", item.locale);

        const results = await wcagAxe(page).analyze();

        expect.soft(results.violations, item.path).toEqual([]);
      });
    }
  });
});
