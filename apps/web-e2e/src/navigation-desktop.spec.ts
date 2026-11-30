import { expect, test } from "@playwright/test";

import { findBrokenHrefs } from "./support/links";

import type { Locator, Page } from "@playwright/test";

const menuTriggers = (page: Page) => page.getByTestId("navbar-menu").getByTestId("navbar-menu-trigger");

const directionToggles = (page: Page) => page.locator('[data-origin-component="Navbar.TopBarToggle"]');

const expandedStates = (triggers: Locator) =>
  triggers.evaluateAll((elements) => elements.map((element) => element.getAttribute("aria-expanded")));

const pressedStates = (toggles: Locator) =>
  toggles.evaluateAll((elements) => elements.map((element) => element.getAttribute("aria-pressed")));

const expectOneOpenMegamenu = async (page: Page) => {
  const megamenu = page.getByTestId("navbar-panel").getByTestId("navbar-megamenu");

  await expect(megamenu).toHaveCount(1);
  await expect(megamenu).toBeVisible();
};

const onlyAt = (count: number, index: number, on: string, off: string) =>
  Array.from({ length: count }, (_, position) => (position === index ? on : off));

test.describe("desktop navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("every menu trigger opens its own megamenu and closes the one before", async ({ page }) => {
    const triggers = menuTriggers(page);
    const count = await triggers.count();

    expect(count).toBeGreaterThan(0);

    for (let index = 0; index < count; index += 1) {
      await triggers.nth(index).click();

      await expectOneOpenMegamenu(page);
      expect(await expandedStates(triggers)).toEqual(onlyAt(count, index, "true", "false"));
    }
  });

  test("Escape closes every megamenu and returns the focus to its trigger", async ({ page }) => {
    const triggers = menuTriggers(page);

    for (const trigger of await triggers.all()) {
      await trigger.focus();
      await page.keyboard.press("Enter");
      await expect(trigger).toHaveAttribute("aria-expanded", "true");

      await page.keyboard.press("Escape");
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await expect(trigger).toBeFocused();
    }
  });

  test("every megamenu link opens a page", async ({ page, request }) => {
    const hrefs: string[] = [];

    for (const trigger of await menuTriggers(page).all()) {
      await trigger.click();

      const links = page.getByTestId("navbar-panel").locator('[data-testid="navbar-megamenu-link"][href]');

      await expectOneOpenMegamenu(page);
      hrefs.push(
        ...(await links.evaluateAll((elements) => elements.map((element) => element.getAttribute("href") ?? ""))),
      );
    }

    expect(hrefs.length).toBeGreaterThan(0);
    expect(await findBrokenHrefs(request, hrefs)).toEqual([]);
  });

  test("the direction toggles keep exactly one pressed toggle", async ({ page }) => {
    const toggles = directionToggles(page);
    const count = await toggles.count();

    expect(count).toBeGreaterThan(0);
    expect((await pressedStates(toggles)).filter((state) => state === "true")).toHaveLength(1);

    for (let index = 0; index < count; index += 1) {
      await toggles.nth(index).click();

      await expect(toggles.nth(index)).toHaveAttribute("aria-pressed", "true");
      expect(await pressedStates(toggles)).toEqual(onlyAt(count, index, "true", "false"));
    }
  });
});
