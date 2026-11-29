import { expect, test } from "@playwright/test";

import type { Locator } from "@playwright/test";

const waitForHydration = async (target: Locator) => {
  await expect
    .poll(() => target.evaluate((element) => Object.keys(element).some((key) => key.startsWith("__reactProps"))))
    .toBe(true);
};

test.describe("site search", () => {
  test("opens the results page from the hero search on Enter", async ({ page }) => {
    await page.goto("/");

    const field = page.getByTestId("hero-search").getByRole("searchbox");

    await waitForHydration(field);
    await field.fill("laen");
    await field.press("Enter");

    await expect(page).toHaveURL(/\/otsing\?q=laen$/);
    await expect(page.getByRole("heading", { level: 1, name: "Otsingu tulemused" })).toBeVisible();
    await expect(page.getByTestId("site-search-results").getByRole("link").first()).toHaveAttribute("href", /^\//);
  });

  test("keeps the submit buttons disabled and stays on the page for an empty query", async ({ page }) => {
    await page.goto("/");

    const form = page.getByTestId("hero-search");
    const field = form.getByRole("searchbox");

    await waitForHydration(field);
    await expect(form.getByRole("button", { name: "Otsi", exact: true })).toBeDisabled();

    await field.fill("   ");
    await field.press("Enter");
    await expect(page).toHaveURL(/\/$/);

    await page.getByTestId("navbar-search-trigger").click();

    const navbarSearch = page.getByTestId("navbar-search");

    for (const button of await navbarSearch.locator('button[type="submit"]').all()) {
      await expect(button).toBeDisabled();
    }

    await navbarSearch.getByRole("searchbox").press("Enter");
    await expect(page).toHaveURL(/\/$/);
  });

  test("opens the English results page from the hero search", async ({ page }) => {
    await page.goto("/en");

    const field = page.getByTestId("hero-search").getByRole("searchbox");

    await waitForHydration(field);
    await field.fill("loan");
    await field.press("Enter");

    await expect(page).toHaveURL(/\/en\/search\?q=loan$/);
    await expect(page.getByTestId("site-search-results").getByRole("link").first()).toBeVisible();
  });

  test("opens the results page from a popular query chip", async ({ page }) => {
    await page.goto("/");

    const chip = page.getByTestId("hero-search-popular").getByRole("link").first();
    const label = (await chip.textContent()) ?? "";

    await chip.click();

    await expect(page).toHaveURL(/\/otsing\?q=/);
    await expect(page.getByTestId("site-search-form").getByRole("searchbox")).toHaveValue(label);
  });

  test("opens the results page from the navbar search", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("navbar-search-trigger").click();

    const field = page.getByTestId("navbar-search").getByRole("searchbox");

    await field.fill("laen");
    await field.press("Enter");

    await expect(page).toHaveURL(/\/otsing\?q=laen$/);
    await expect(page.getByTestId("site-search-results").getByRole("link").first()).toBeVisible();
  });
});
