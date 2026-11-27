import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./eligibility/figma.json";
import * as stories from "../block-content.stories";

export default defineFigmaComparison(figma, stories, {
  story: "FigmaEligibility",
  args: ({ breakpoint }) => ({ defaultExpandedIds: breakpoint === "desktop" ? ["collapsible-1"] : [] }),
});
