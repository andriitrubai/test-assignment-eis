import { expect, test } from "@playwright/test";

const seededPaths = [
  "/",
  "/en",
  "/teenused",
  "/teenused/laenukaeendus",
  "/teenused/tark-tellija",
  "/teenused/digitaliseerimise-teekaardi-noustamis-ja-arendustegevuste-toetus",
  "/meist/kontaktid",
];

test.describe("page structure", () => {
  for (const path of seededPaths) {
    test(`${path} has exactly one h1`, async ({ page }) => {
      await page.goto(path);

      await expect(page.getByRole("heading", { level: 1, includeHidden: true })).toHaveCount(1);
    });

    test(`${path} has no skipped heading levels`, async ({ page }) => {
      await page.goto(path);

      const levels = await page
        .locator("h1, h2, h3, h4, h5, h6")
        .evaluateAll((headings) => headings.map((heading) => Number(heading.tagName.slice(1))));
      const jumps = levels.filter((level, index) => index > 0 && level - (levels[index - 1] ?? 0) > 1);

      expect(levels[0]).toBe(1);
      expect(jumps).toEqual([]);
    });

    test(`${path} has no dangling aria-controls`, async ({ page }) => {
      await page.goto(path);

      const references = await page.locator("[aria-controls]:not(nextjs-portal *)").evaluateAll((elements) =>
        elements.map((element) => {
          const id = element.getAttribute("aria-controls") ?? "";

          return { id, exists: id !== "" && element.ownerDocument.getElementById(id) !== null };
        }),
      );

      expect(references.filter(({ exists }) => !exists)).toEqual([]);
    });
  }
});
