import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../breadcrumb.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ mobile, mobileStyle }) => {
    if (mobileStyle === "back-only") return { variant: "back-only" };
    return { variant: mobile === "true" ? "mobile" : "default" };
  },
  thresholds: ({ mobileStyle }) => (mobileStyle === "collapsed" ? { maxDiffRatio: 0.07 } : undefined),
});
