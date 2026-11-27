import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../breadcrumb.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ mobile }) => ({ variant: mobile === "true" ? "mobile" : "default" }),
  exclude: ({ mobileStyle }) =>
    mobileStyle === "back-only" ? "Needs the Link component from catalog-atoms (Decision 1, step 8)" : undefined,
  thresholds: ({ mobileStyle }) => (mobileStyle === "collapsed" ? { maxDiffRatio: 0.07 } : undefined),
});
