import { expect, test } from "@playwright/test";

import type { Page } from "@playwright/test";

const revalidateSecret = process.env["REVALIDATE_SECRET"] ?? "local-development-revalidate-secret";

const firstMenuTrigger = (page: Page) => page.getByTestId("navbar-menu").getByTestId("navbar-menu-trigger").first();

test.describe("site header", () => {
  test("open the megamenu above the page content", async ({ page }) => {
    await page.goto("/");
    await firstMenuTrigger(page).click();

    const panel = page.getByTestId("navbar-panel");

    await expect(panel.getByTestId("navbar-megamenu")).toBeVisible();
    await panel.getByTestId("navbar-megamenu-action").click({ trial: true, timeout: 5_000 });
  });

  test("lay out every group of the megamenu in one row", async ({ page }) => {
    await page.goto("/");
    await firstMenuTrigger(page).click();

    const columns = page.getByTestId("navbar-megamenu-column");

    await expect(columns.first()).toBeVisible();

    const tops = await columns.evaluateAll((elements) =>
      elements.map((element) => Math.round(element.getBoundingClientRect().top)),
    );

    expect(tops.length).toBeGreaterThan(1);
    expect(new Set(tops).size).toBe(1);
  });

  test("close the megamenu on a press beside the card and keep it open on a press inside", async ({ page }) => {
    await page.goto("/");

    const trigger = firstMenuTrigger(page);

    await trigger.click();
    const card = page.getByTestId("navbar-megamenu");

    await card.click({ position: { x: 16, y: 48 } });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    const box = await card.boundingBox();

    await page.mouse.click((box?.x ?? 0) / 2, (box?.y ?? 0) + (box?.height ?? 0) / 2);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("switch the language from the top bar", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("navbar-language").getByRole("button").first().click();
    await page.locator('[role="option"][lang="en"]').click();

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test.describe("site revalidation", () => {
  test("revalidates the whole site with the secret", async ({ request }) => {
    const response = await request.post("/api/revalidate", {
      headers: { "x-revalidate-secret": revalidateSecret },
      data: { scope: "site" },
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, scope: "site" });
  });

  test("refuses the site scope without the secret", async ({ request }) => {
    const response = await request.post("/api/revalidate", { data: { scope: "site" } });

    expect(response.status()).toBe(401);
  });
});
