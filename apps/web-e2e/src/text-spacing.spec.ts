import { expect, test } from "@playwright/test";

import { readSitemap } from "./support/sitemap";

import type { Page } from "@playwright/test";

const viewports = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];
const textSpacing =
  "* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }";
const textNodeType = 3;

const readClippedText = (page: Page) =>
  page.locator("body *:not(nextjs-portal *, .skip-link)").evaluateAll(
    (elements, nodeType) =>
      elements
        .filter((element) => {
          const view = element.ownerDocument.defaultView;
          const style = view?.getComputedStyle(element);
          const hasText = [...element.childNodes].some(
            (node) => node.nodeType === nodeType && (node.textContent ?? "").trim() !== "",
          );
          const clipsBlock = style?.overflowY !== "visible" || style.webkitLineClamp !== "none";
          const isVisuallyHidden = style?.position === "absolute" && style.clip === "rect(0px, 0px, 0px, 0px)";

          return (
            style?.display !== "none" &&
            !isVisuallyHidden &&
            hasText &&
            clipsBlock &&
            element.clientHeight > 0 &&
            element.scrollHeight > element.clientHeight + 1
          );
        })
        .map((element) => `${element.tagName.toLowerCase()}: ${(element.textContent ?? "").trim().slice(0, 40)}`),
    textNodeType,
  );

const readOffscreenControls = (page: Page, width: number) =>
  page
    .locator("main button, main a")
    .evaluateAll(
      (elements, viewportWidth) =>
        elements
          .filter((element) => element.getBoundingClientRect().right > viewportWidth + 1)
          .map((element) => (element.textContent ?? "").trim().slice(0, 40)),
      width,
    );

const readHorizontalOverflow = (page: Page) =>
  page.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth);

for (const viewport of viewports) {
  test.describe(`text spacing at ${String(viewport.width)}px`, () => {
    test.use({ viewport });
    test.describe.configure({ timeout: 120_000 });

    test("every sitemap page clips no text and does not overflow horizontally", async ({ page, request }) => {
      for (const item of await readSitemap(request)) {
        await test.step(item.path, async () => {
          await page.goto(item.path);
          await page.addStyleTag({ content: textSpacing });

          expect.soft(await readClippedText(page), item.path).toEqual([]);
          expect.soft(await readOffscreenControls(page, viewport.width), item.path).toEqual([]);
          expect.soft(await readHorizontalOverflow(page), item.path).toBeLessThanOrEqual(0);
        });
      }
    });
  });
}

test.describe("top bar at 320px with text spacing", () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const path of ["/", "/en"]) {
    test(`${path} keeps every direction toggle inside the viewport`, async ({ page }) => {
      await page.goto(path);
      await page.addStyleTag({ content: textSpacing });

      const toggles = page.locator('[data-origin-component="Navbar.TopBarToggle"]');
      await expect(toggles.first()).toBeVisible();

      const outside = await toggles.evaluateAll((elements) =>
        elements
          .filter((element) => {
            const box = element.getBoundingClientRect();
            const label = element.firstElementChild;

            return box.left < 0 || box.right > 320 || (label !== null && label.scrollWidth > label.clientWidth + 1);
          })
          .map((element) => (element.textContent ?? "").trim()),
      );

      expect(outside).toEqual([]);
    });
  }
});
