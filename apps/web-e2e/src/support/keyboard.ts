import { expect, type Locator, type Page } from "@playwright/test";

export const tabTo = async (page: Page, target: Locator, maxPresses = 60) => {
  for (let press = 0; press < maxPresses; press += 1) {
    await page.keyboard.press("Tab");

    if (await target.evaluate((element) => element === element.ownerDocument.activeElement)) {
      return press + 1;
    }
  }

  await expect(target, `target not reached in ${String(maxPresses)} Tab presses`).toBeFocused();

  return maxPresses;
};

export const hasVisibleFocusIndicator = (target: Locator) =>
  target.evaluate((element) => {
    const style = element.ownerDocument.defaultView?.getComputedStyle(element);

    if (!style) {
      return false;
    }

    return (style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== "none";
  });
