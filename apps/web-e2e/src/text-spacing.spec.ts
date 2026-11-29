import { expect, test } from "@playwright/test";

const paths = ["/", "/teenused", "/teenused/laenukaeendus", "/teenused/tark-tellija", "/meist/kontaktid"];
const viewports = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];
const textSpacing =
  "* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }";
const textNodeType = 3;

for (const viewport of viewports) {
  test.describe(`text spacing at ${viewport.width}px`, () => {
    test.use({ viewport });

    for (const path of paths) {
      test(`${path} clips no text and does not overflow horizontally`, async ({ page }) => {
        await page.goto(path);
        await page.addStyleTag({ content: textSpacing });

        const clipped = await page.locator("body *:not(nextjs-portal *, .skip-link)").evaluateAll(
          (elements, nodeType) =>
            elements
              .filter((element) => {
                const view = element.ownerDocument.defaultView;
                const style = view?.getComputedStyle(element);
                const hasText = [...element.childNodes].some(
                  (node) => node.nodeType === nodeType && (node.textContent ?? "").trim() !== "",
                );
                const clipsBlock = style?.overflowY !== "visible" || style.webkitLineClamp !== "none";

                return (
                  style?.display !== "none" &&
                  hasText &&
                  clipsBlock &&
                  element.clientHeight > 0 &&
                  element.scrollHeight > element.clientHeight + 1
                );
              })
              .map((element) => `${element.tagName.toLowerCase()}: ${(element.textContent ?? "").trim().slice(0, 40)}`),
          textNodeType,
        );
        const viewportWidth = viewport.width;
        const offscreen = await page
          .locator("main button, main a")
          .evaluateAll(
            (elements, width) =>
              elements
                .filter((element) => element.getBoundingClientRect().right > width + 1)
                .map((element) => (element.textContent ?? "").trim().slice(0, 40)),
            viewportWidth,
          );
        const overflow = await page.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth);

        expect(clipped).toEqual([]);
        expect(offscreen).toEqual([]);
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  });
}
