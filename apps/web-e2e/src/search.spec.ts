import { expect, test } from "@playwright/test";

import { hasVisibleFocusIndicator, tabTo } from "./support/keyboard";

test.describe("navbar search", () => {
  test("shows a visible focus indicator on the trigger and on the field", async ({ page }) => {
    await page.goto("/");

    const trigger = page.getByTestId("navbar-search-trigger");

    await tabTo(page, trigger);
    expect(await hasVisibleFocusIndicator(trigger)).toBe(true);

    await page.keyboard.press("Enter");

    const field = page.getByTestId("navbar-search").getByRole("searchbox");

    await expect(field).toBeFocused();
    expect(await hasVisibleFocusIndicator(field)).toBe(true);
  });
});
