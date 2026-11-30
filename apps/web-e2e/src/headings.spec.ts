import { expect, test } from "@playwright/test";

import { readSitemap } from "./support/sitemap";

import type { Page } from "@playwright/test";

const readHeadingLevels = (page: Page) =>
  page
    .locator("h1, h2, h3, h4, h5, h6")
    .evaluateAll((headings) => headings.map((heading) => Number(heading.tagName.slice(1))));

const skippedLevels = (levels: readonly number[]) =>
  levels.filter((level, index) => index > 0 && level - (levels[index - 1] ?? 0) > 1);

const danglingControls = (page: Page) =>
  page
    .locator("[aria-controls]:not(nextjs-portal *)")
    .evaluateAll((elements) =>
      elements
        .map((element) => element.getAttribute("aria-controls") ?? "")
        .filter((id) => id === "" || document.getElementById(id) === null),
    );

test.describe("page structure", () => {
  test.describe.configure({ timeout: 120_000 });

  test("every sitemap page has exactly one h1", async ({ page, request }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        await page.goto(item.path);

        await expect.soft(page.getByRole("heading", { level: 1, includeHidden: true }), item.path).toHaveCount(1);
      });
    }
  });

  test("every sitemap page starts with h1 and skips no heading level", async ({ page, request }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        await page.goto(item.path);

        const levels = await readHeadingLevels(page);

        expect.soft(levels[0], item.path).toBe(1);
        expect.soft(skippedLevels(levels), item.path).toEqual([]);
      });
    }
  });

  test("every sitemap page has no dangling aria-controls", async ({ page, request }) => {
    for (const item of await readSitemap(request)) {
      await test.step(item.path, async () => {
        await page.goto(item.path);

        expect.soft(await danglingControls(page), item.path).toEqual([]);
      });
    }
  });
});
