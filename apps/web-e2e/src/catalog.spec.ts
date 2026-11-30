import { expect, test } from "@playwright/test";

import { leadingNumber, message } from "./support/messages";
import { findSitemapPage, readSitemap } from "./support/sitemap";

import type { APIRequestContext, Locator, Page } from "@playwright/test";

const unmatchedQuery = "e2e-zzqqxx-no-such-service";

const openCatalog = async (page: Page, request: APIRequestContext) =>
  (await findSitemapPage(page, await readSitemap(request), '[data-testid="catalog-filters"]')).path;

const filterOptions = (page: Page) => page.getByTestId("catalog-filters").locator('[data-testid^="catalog-filter-"]');

const valueOf = async (option: Locator) => ((await option.getAttribute("data-testid")) ?? "").split("-").at(-1) ?? "";

const urlValues = (page: Page) => [...new URL(page.url()).searchParams.values()];

const shownCount = async (page: Page) => leadingNumber(await page.getByTestId("catalog-count").innerText());

const expectCountToMatchCards = async (page: Page) => {
  await expect
    .poll(async () => (await shownCount(page)) - (await page.getByTestId("catalog-service-card").count()))
    .toBe(0);
};

test.describe("services catalog", () => {
  test.describe.configure({ timeout: 90_000 });

  test("every filter writes its value to the URL and keeps the count equal to the cards", async ({ page, request }) => {
    await openCatalog(page, request);

    for (const option of await filterOptions(page).all()) {
      const value = await valueOf(option);

      await option.click();
      await expect(option.getByRole("checkbox")).toBeChecked();
      await expect.poll(() => urlValues(page)).toContain(value);
      await expectCountToMatchCards(page);

      await option.click();
      await expect(option.getByRole("checkbox")).not.toBeChecked();
      await expect.poll(() => urlValues(page)).not.toContain(value);
    }
  });

  test("a reload keeps the selected filter", async ({ page, request }) => {
    await openCatalog(page, request);

    const option = filterOptions(page).first();

    await option.click();
    await expect.poll(() => urlValues(page)).toContain(await valueOf(option));

    const url = page.url();

    await page.reload();

    expect(page.url()).toBe(url);
    await expect(filterOptions(page).first().getByRole("checkbox")).toBeChecked();
    await expectCountToMatchCards(page);
  });

  test("the clear button removes every selected filter", async ({ page, request }) => {
    await openCatalog(page, request);

    const clear = page
      .getByTestId("catalog-filters")
      .getByRole("button", { name: message("et", "page-builder", "blockServicesCatalog.clearFilters") });

    await expect(clear).toBeDisabled();
    await filterOptions(page).nth(0).click();
    await filterOptions(page).nth(1).click();
    await expect(clear).toBeEnabled();

    await clear.click();

    await expect.poll(() => new URL(page.url()).search).toBe("");
    await expect(filterOptions(page).getByRole("checkbox", { checked: true })).toHaveCount(0);
    await expect(clear).toBeDisabled();
  });

  test("the browser back button restores the previous selection", async ({ page, request }) => {
    await openCatalog(page, request);

    const first = filterOptions(page).nth(0);
    const second = filterOptions(page).nth(1);

    await first.click();
    await expect.poll(() => urlValues(page)).toContain(await valueOf(first));
    await second.click();
    await expect.poll(() => urlValues(page)).toContain(await valueOf(second));

    await page.goBack();

    await expect(second.getByRole("checkbox")).not.toBeChecked();
    await expect(first.getByRole("checkbox")).toBeChecked();
  });

  test("a query without matches shows the empty state", async ({ page, request }) => {
    const path = await openCatalog(page, request);

    await page.goto(`${path}?q=${unmatchedQuery}`);

    await expect(page.getByTestId("catalog-service-card")).toHaveCount(0);
    await expect.poll(() => shownCount(page)).toBe(0);
    await expect(
      page.getByRole("heading", { name: message("et", "page-builder", "blockServicesCatalog.emptyTitle") }),
    ).toBeVisible();
  });
});
