import { expect, test } from "@playwright/test";

import { readSitemap } from "./support/sitemap";

const visibleBlurLayersScript = `[...document.querySelectorAll("body *")]
  .filter((element) => getComputedStyle(element).filter.includes("blur") || element.hasAttribute("filter"))
  .filter((element) => element.getClientRects().length > 0)
  .map((element) => element.tagName)`;

for (const colorScheme of ["dark", "light"] as const) {
  test.describe(`forced colors, ${colorScheme} theme`, () => {
    test.use({ forcedColors: "active", colorScheme });

    test("hides decorative blobs on every sitemap page", async ({ page, request }) => {
      test.setTimeout(120_000);

      for (const item of await readSitemap(request)) {
        await test.step(item.path, async () => {
          await page.goto(item.path);

          expect.soft(await page.evaluate<string[]>(visibleBlurLayersScript), item.path).toEqual([]);
        });
      }
    });
  });
}

test("keeps decorative blobs outside forced colors", async ({ page }) => {
  await page.goto("/");

  const visibleBlurLayers = await page.evaluate<string[]>(visibleBlurLayersScript);

  expect(visibleBlurLayers.length).toBeGreaterThan(0);
});
