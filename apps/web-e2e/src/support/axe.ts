import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

export const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

export const wcagAxe = (page: Page): AxeBuilder => new AxeBuilder({ page }).withTags(wcagTags);
