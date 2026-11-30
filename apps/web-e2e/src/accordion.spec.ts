import { expect, test } from "@playwright/test";

import { filterSitemapPages, readSitemap } from "./support/sitemap";

import type { Page } from "@playwright/test";

const accordionTriggers = (page: Page) => page.getByTestId("content-accordion").locator("button[aria-expanded]");

const readTriggers = (page: Page) =>
  accordionTriggers(page).evaluateAll((buttons) =>
    buttons.map((button) => {
      const id = button.getAttribute("aria-controls") ?? "";

      return {
        id,
        expanded: button.getAttribute("aria-expanded"),
        targetExists: id !== "" && button.ownerDocument.getElementById(id) !== null,
      };
    }),
  );

test.describe("accordion triggers", () => {
  test.describe.configure({ timeout: 120_000 });

  test("every accordion points each trigger to an existing element, collapsed and expanded", async ({
    page,
    request,
  }) => {
    const pages = await filterSitemapPages(page, await readSitemap(request), '[data-testid="content-accordion"]');

    expect(pages.length).toBeGreaterThan(0);

    for (const { path } of pages) {
      await test.step(path, async () => {
        await page.goto(path);

        const triggers = accordionTriggers(page);
        const count = await triggers.count();

        const collapsed = await readTriggers(page);

        expect
          .soft(
            collapsed.filter(({ targetExists }) => !targetExists),
            path,
          )
          .toEqual([]);

        for (let index = 0; index < count; index += 1) {
          await triggers.nth(index).click();
        }

        const expanded = await readTriggers(page);

        expect
          .soft(
            expanded.filter(({ expanded: state }) => state !== "true"),
            path,
          )
          .toEqual([]);
        expect
          .soft(
            expanded.filter(({ targetExists }) => !targetExists),
            path,
          )
          .toEqual([]);
      });
    }
  });
});
