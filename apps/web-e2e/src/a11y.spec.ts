import { expect, test } from "@playwright/test";

import { wcagAxe } from "./support/axe";
import { sitePages } from "./support/pages";

test.describe("axe wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa", () => {
  for (const sitePage of sitePages) {
    test(`${sitePage.name} (${sitePage.path}) has no violations`, async ({ page }) => {
      await page.goto(sitePage.path);
      await expect(page.locator("html")).toHaveAttribute("lang", sitePage.lang);

      const results = await wcagAxe(page).analyze();

      expect(results.violations).toEqual([]);
    });
  }
});
