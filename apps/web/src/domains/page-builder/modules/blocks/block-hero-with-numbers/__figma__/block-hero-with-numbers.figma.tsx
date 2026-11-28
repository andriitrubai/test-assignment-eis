import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../block-hero-with-numbers.stories";

export default defineFigmaComparison(figma, stories, {
  story: "FigmaHero",
  args: () => ({}),
  thresholds: ({ breakpoint }) => (breakpoint === "mobile" ? { maxSizeDiff: 10 } : { maxDiffRatio: 0.08 }),
});
