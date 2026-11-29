import type { Locator, Page, Response } from "@playwright/test";

const contactEndpointSuffix = "/api/contact";
const maxRateLimitRetries = 2;

export const sleep = (milliseconds: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, milliseconds);
  });

const clickAndReadResponse = async (page: Page, button: Locator): Promise<Response> => {
  const [response] = await Promise.all([
    page.waitForResponse(
      (candidate) => candidate.url().endsWith(contactEndpointSuffix) && candidate.request().method() === "POST",
    ),
    button.click(),
  ]);

  return response;
};

export const submitContactForm = async (page: Page, button: Locator): Promise<Response> => {
  let response = await clickAndReadResponse(page, button);

  for (let attempt = 0; attempt < maxRateLimitRetries && response.status() === 429; attempt += 1) {
    const retryAfter = Number(response.headers()["retry-after"] ?? "60");

    await sleep((retryAfter + 1) * 1_000);
    response = await clickAndReadResponse(page, button);
  }

  return response;
};
