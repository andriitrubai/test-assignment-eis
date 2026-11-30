import { expect, test } from "@playwright/test";

import { findSitemapPage, readSitemap } from "./support/sitemap";

import type { Locator } from "@playwright/test";

const animationNames = (root: Locator) =>
  root.evaluate((element) =>
    [element, ...element.querySelectorAll("*")].map((node) => getComputedStyle(node).animationName),
  );

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test.describe(`prefers-reduced-motion: ${reducedMotion}`, () => {
    test.use({ reducedMotion });

    test("the megamenu panel uses the matching entrance animation", async ({ page }) => {
      await page.goto("/");
      await page.getByTestId("navbar-menu").getByTestId("navbar-menu-trigger").first().click();

      const names = await animationNames(page.getByTestId("navbar-panel"));

      expect(names).toContain(reducedMotion === "reduce" ? "fade-in" : "panel-in");
      expect(names).not.toContain(reducedMotion === "reduce" ? "panel-in" : "fade-in");
    });

    test("the accordion panel animates its height only without the preference", async ({ page, request }) => {
      await findSitemapPage(page, await readSitemap(request), '[data-testid="content-accordion"]');

      const transition = await page
        .getByTestId("content-accordion")
        .first()
        .locator(".accordion__panel")
        .first()
        .evaluate((element) => getComputedStyle(element).transitionProperty);

      expect(transition).toBe(reducedMotion === "reduce" ? "none" : "height");
    });
  });
}
