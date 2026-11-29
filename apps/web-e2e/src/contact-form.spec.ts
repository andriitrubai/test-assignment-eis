import { execFileSync } from "node:child_process";

import { expect, test } from "@playwright/test";

import { sleep, submitContactForm } from "./support/contact";

import type { Locator, Page } from "@playwright/test";

const databaseContainer = process.env["E2E_DATABASE_CONTAINER"] ?? "eis-database-1";
const servicePath = "/teenused/laenukaeendus";
const marker = `e2e-${String(Date.now())}`;
const minimumSubmitDelayMs = 3_500;

const deleteCreatedRequests = (email: string) => {
  execFileSync("docker", [
    "exec",
    databaseContainer,
    "psql",
    "-U",
    "directus",
    "-c",
    `delete from contact_requests where email = '${email}'`,
  ]);
};

const fillRequiredFields = async (form: Locator, email: string) => {
  await form.locator('input[name="name"]').fill("E2E Kasutaja");
  await form.locator('input[name="email"]').fill(email);
  await form.locator('input[name="phone"]').fill("+3725000000");
  await form.locator('input[name="company_name"]').fill("E2E OÜ");
  await form.locator('textarea[name="message"]').fill("Automaatne e2e test");
};

const openContactPopup = async (page: Page, isMobile: boolean) => {
  const action = page.getByTestId("navbar-action");

  if (!isMobile) {
    await action.click();
    return;
  }

  const name = (await action.textContent())?.trim() ?? "";

  await page.getByRole("button", { name: "Ava menüü" }).click();
  await page.getByRole("navigation", { name: "Mobiilimenüü" }).getByRole("button", { name, exact: true }).click();
};

test.describe("contact form", () => {
  test("announces the errors of an empty submit in the live region", async ({ page }) => {
    await page.goto(servicePath);

    const form = page.getByTestId("contact-form");

    await form.getByTestId("contact-form-submit").click();

    await expect(form.getByTestId("contact-form-status")).not.toBeEmpty();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(6);
  });

  test("reports only the missing consent when every other field is valid", async ({ page }, testInfo) => {
    await page.goto(servicePath);

    const form = page.getByTestId("contact-form");

    await fillRequiredFields(form, `${marker}-${testInfo.project.name}-noconsent@example.test`);
    await form.getByTestId("contact-form-submit").click();

    await expect(form.getByTestId("contact-form-status")).not.toBeEmpty();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(1);
    await expect(form.locator('input[name="consent"]')).toHaveAttribute("aria-invalid", "true");
  });

  test("submits with the consent and the captcha and shows the success message", async ({ page }, testInfo) => {
    test.setTimeout(150_000);

    const email = `${marker}-${testInfo.project.name}@example.test`;

    try {
      await page.goto(servicePath);

      const form = page.getByTestId("contact-form");

      await fillRequiredFields(form, email);
      await form.getByTestId("contact-form-consent").click({ position: { x: 10, y: 10 } });
      await expect(form.locator('input[name="consent"]')).toBeChecked();
      await sleep(minimumSubmitDelayMs);

      const response = await submitContactForm(page, form.getByTestId("contact-form-submit"));

      expect(response.status()).toBe(201);
      await expect(form.getByTestId("contact-form-status")).not.toBeEmpty({ timeout: 20_000 });
      await expect(form.locator('[aria-invalid="true"]')).toHaveCount(0);
    } finally {
      deleteCreatedRequests(email);
    }
  });

  test("submits the navbar contact popup with the consent and the captcha", async ({ page }, testInfo) => {
    test.setTimeout(150_000);

    const email = `${marker}-${testInfo.project.name}-popup@example.test`;

    try {
      await page.goto("/");
      await openContactPopup(page, testInfo.project.name === "mobile");

      const dialog = page.getByRole("dialog").filter({ has: page.getByTestId("contact-form") });
      const form = dialog.getByTestId("contact-form");

      await expect(form).toBeVisible();
      await expect(dialog.locator('input[name="cf-turnstile-response"]')).toHaveCount(1);

      await fillRequiredFields(form, email);
      await form.getByTestId("contact-form-consent").click({ position: { x: 10, y: 10 } });
      await expect(form.locator('input[name="consent"]')).toBeChecked();
      await expect(dialog.locator('input[name="cf-turnstile-response"]')).not.toHaveValue("", { timeout: 30_000 });
      await sleep(minimumSubmitDelayMs);

      const response = await submitContactForm(page, form.getByTestId("contact-form-submit"));

      expect(response.status()).toBe(201);
      expect(response.request().postDataJSON()).toMatchObject({ consent: true, turnstile_token: expect.any(String) });
      await expect(form.getByTestId("contact-form-status")).not.toBeEmpty({ timeout: 20_000 });
      await expect(form.locator('[aria-invalid="true"]')).toHaveCount(0);
    } finally {
      deleteCreatedRequests(email);
    }
  });
});
