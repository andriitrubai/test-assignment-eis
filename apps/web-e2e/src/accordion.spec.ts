import { expect, test } from "@playwright/test";

import { sitePages } from "./support/pages";

import type { Page } from "@playwright/test";

const servicePages = sitePages.filter(({ path }) => path.startsWith("/teenused/"));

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
  for (const { name, path } of servicePages) {
    test(`${name} points every trigger to an existing element, collapsed and expanded`, async ({ page }) => {
      await page.goto(path);

      const triggers = accordionTriggers(page);
      const count = await triggers.count();

      test.info().annotations.push({ type: "triggers", description: String(count) });

      const collapsed = await readTriggers(page);

      expect(collapsed.filter(({ targetExists }) => !targetExists)).toEqual([]);

      for (let index = 0; index < count; index += 1) {
        await triggers.nth(index).click();
      }

      const expanded = await readTriggers(page);

      expect(expanded.filter(({ expanded: state }) => state !== "true")).toEqual([]);
      expect(expanded.filter(({ targetExists }) => !targetExists)).toEqual([]);
    });
  }
});
