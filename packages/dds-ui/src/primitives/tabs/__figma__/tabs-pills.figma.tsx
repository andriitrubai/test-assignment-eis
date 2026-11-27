import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./pills/figma.json";
import * as stories from "../tabs.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Pills",
  args: () => ({}),
  thresholds: () => ({ maxSizeDiff: 3, maxDiffRatio: 0.04 }),
});
