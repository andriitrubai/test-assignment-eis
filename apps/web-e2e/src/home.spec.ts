import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("loads with the Estonian document language", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "et");
  });
});
