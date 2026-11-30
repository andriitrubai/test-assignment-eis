import { expect, test } from "@playwright/test";

import { tabTo } from "./support/keyboard";
import { findSitemapPage, readSitemap } from "./support/sitemap";

test.describe("keyboard journey", () => {
  test("skip link, menu, hub, filter, service page and form without a pointer", async ({ page, request }) => {
    const hubPath = (await findSitemapPage(page, await readSitemap(request), '[data-testid="catalog-filters"]')).path;

    await page.goto("/");

    await page.keyboard.press("Tab");
    await expect(page.getByTestId("skip-link")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);

    const trigger = page.getByTestId("navbar-menu").getByTestId("navbar-menu-trigger").first();

    await tabTo(page, trigger);
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    const hubLink = page.getByTestId("navbar-panel").locator(`[data-testid="navbar-megamenu-link"][href="${hubPath}"]`);

    await tabTo(page, hubLink);
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("catalog-filters")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const filter = page
      .getByTestId("catalog-filters")
      .getByTestId("catalog-filter-statuses-closed")
      .getByRole("checkbox");

    await tabTo(page, filter, 120);
    await page.keyboard.press("Space");
    await expect(filter).toBeChecked();
    await expect(page.getByTestId("catalog-count")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(filter).not.toBeChecked();

    const firstCard = page.getByTestId("catalog-service-card").first();

    await expect(firstCard).toBeVisible();
    await tabTo(page, firstCard, 120);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/teenused\/[^/]+$/);

    const form = page.getByTestId("contact-form");
    const nameField = form.locator('input[name="name"]');

    await tabTo(page, nameField, 200);
    await page.keyboard.type("Test Kasutaja");
    await expect(nameField).toHaveValue("Test Kasutaja");

    await page.keyboard.press("Tab");
    await expect(form.locator('input[name="email"]')).toBeFocused();
  });
});
