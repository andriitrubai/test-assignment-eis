import { expect, test } from "@playwright/test";

const revalidateSecret = process.env["REVALIDATE_SECRET"] ?? "local-development-revalidate-secret";

test.describe("site header and footer", () => {
  test("render the Estonian content of the CMS on the Estonian homepage", async ({ page }) => {
    await page.goto("/");

    const header = page.getByRole("banner");
    const footer = page.getByRole("contentinfo");

    await expect(header.getByRole("button", { name: "Ettevõte Eestis" })).toHaveAttribute("aria-pressed", "true");
    await expect(
      header.getByRole("navigation", { name: "Peamenüü" }).getByRole("button", { name: "Võimalused" }),
    ).toBeVisible();
    await expect(footer.getByRole("heading", { name: "Avasta Eestit" })).toBeVisible();
    await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/company/enterprise-estonia/",
    );
  });

  test("render the English content of the CMS on the English homepage", async ({ page }) => {
    await page.goto("/en");

    const header = page.getByRole("banner");
    const footer = page.getByRole("contentinfo");

    await expect(header.getByRole("button", { name: "Company in Estonia" })).toBeVisible();
    await expect(
      header.getByRole("navigation", { name: "Main menu" }).getByRole("button", { name: "Opportunities" }),
    ).toBeVisible();
    await expect(footer.getByRole("heading", { name: "Discover Estonia" })).toBeVisible();
    await expect(footer.getByText("Managed by")).toBeVisible();
  });

  test("open the megamenu above the page content", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Peamenüü" }).getByRole("button", { name: "Võimalused" }).click();

    const panel = page.locator('[data-origin-component="Navbar.Panel"]');
    const action = panel.getByRole("button", { name: "Contact us" });

    await expect(panel.getByText("Tüübi järgi")).toBeVisible();
    await action.click({ trial: true, timeout: 5_000 });
  });

  test("lay out every group of the megamenu in one row", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Peamenüü" }).getByRole("button", { name: "Võimalused" }).click();

    const labels = ["Tüübi järgi", "Ärilise eesmärgi järgi", "Eesti tegevussuunad"];
    const tops = await Promise.all(
      labels.map(async (label) => Math.round((await page.getByText(label).boundingBox())?.y ?? -1)),
    );

    expect(new Set(tops).size).toBe(1);
  });

  test("close the megamenu on a press beside the card and keep it open on a press inside", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("navigation", { name: "Peamenüü" }).getByRole("button", { name: "Võimalused" });

    await trigger.click();
    const card = page.locator('[data-origin-component="Navbar.Megamenu"]');

    await card.click({ position: { x: 16, y: 48 } });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    const box = await card.boundingBox();

    await page.mouse.click((box?.x ?? 0) / 2, (box?.y ?? 0) + (box?.height ?? 0) / 2);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("switch the language from the top bar", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("button", { name: /Keel/ }).first().click();
    await page.getByRole("option", { name: "English" }).click();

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
