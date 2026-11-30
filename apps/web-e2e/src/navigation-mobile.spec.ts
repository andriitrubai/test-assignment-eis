import { expect, test } from "@playwright/test";

import { findBrokenHrefs } from "./support/links";
import { message } from "./support/messages";

import type { Page } from "@playwright/test";

const openLabel = message("et", "app", "navbar.openMenu");
const closeLabel = message("et", "app", "navbar.closeMenu");
const menuLabel = message("et", "app", "navbar.mobileMenu");

const mobileMenu = (page: Page) => page.getByRole("navigation", { name: menuLabel });

const sectionTriggers = (page: Page) =>
  mobileMenu(page).locator('[data-origin-component="Navbar.MobileMenuTrigger"] button');

const openMobileMenu = async (page: Page) => {
  await page.getByRole("button", { name: openLabel }).click();
  await expect(mobileMenu(page)).toBeVisible();
};

test.describe("mobile navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("the menu button opens the menu and Escape closes it with the focus back on the button", async ({ page }) => {
    await openMobileMenu(page);

    await expect(page.getByRole("button", { name: closeLabel })).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");

    const toggle = page.getByRole("button", { name: openLabel });

    await expect(mobileMenu(page)).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
  });

  test("every section moves the focus to its back button and back to its trigger", async ({ page }) => {
    await openMobileMenu(page);

    const count = await sectionTriggers(page).count();

    expect(count).toBeGreaterThan(0);

    for (let index = 0; index < count; index += 1) {
      const trigger = sectionTriggers(page).nth(index);
      const label = (await trigger.textContent())?.trim() ?? "";

      await trigger.click();

      const back = mobileMenu(page).locator('[data-origin-component="Navbar.MobileMenuBack"] button');

      await expect(back).toBeFocused();
      await expect(back).toHaveText(label);

      await page.keyboard.press("Enter");
      await expect(sectionTriggers(page).nth(index)).toBeFocused();
    }
  });

  test("every link of every section opens a page", async ({ page, request }) => {
    await openMobileMenu(page);

    const hrefs: string[] = [];
    const count = await sectionTriggers(page).count();

    for (let index = 0; index < count; index += 1) {
      await sectionTriggers(page).nth(index).click();

      const links = mobileMenu(page).locator('[data-origin-component="Navbar.MobileMenuLink"] a[href]');

      hrefs.push(
        ...(await links.evaluateAll((elements) => elements.map((element) => element.getAttribute("href") ?? ""))),
      );
      await mobileMenu(page).locator('[data-origin-component="Navbar.MobileMenuBack"] button').click();
    }

    expect(hrefs.length).toBeGreaterThan(0);
    expect(await findBrokenHrefs(request, hrefs)).toEqual([]);
  });
});
