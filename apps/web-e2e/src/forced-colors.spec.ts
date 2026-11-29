import { expect, test } from "@playwright/test";

const paths = ["/", "/teenused", "/teenused/laenukaeendus", "/meist"];

const visibleBlurLayersScript = `[...document.querySelectorAll("body *")]
  .filter((element) => getComputedStyle(element).filter.includes("blur") || element.hasAttribute("filter"))
  .filter((element) => element.getClientRects().length > 0)
  .map((element) => element.tagName)`;

for (const colorScheme of ["dark", "light"] as const) {
  test.describe(`forced colors, ${colorScheme} theme`, () => {
    test.use({ forcedColors: "active", colorScheme });

    for (const path of paths) {
      test(`hides decorative blobs on ${path}`, async ({ page }) => {
        await page.goto(path);

        const visibleBlurLayers = await page.evaluate<string[]>(visibleBlurLayersScript);

        expect(visibleBlurLayers).toEqual([]);
      });
    }
  });
}

test("keeps decorative blobs outside forced colors", async ({ page }) => {
  await page.goto("/");

  const visibleBlurLayers = await page.evaluate<string[]>(visibleBlurLayersScript);

  expect(visibleBlurLayers.length).toBeGreaterThan(0);
});
