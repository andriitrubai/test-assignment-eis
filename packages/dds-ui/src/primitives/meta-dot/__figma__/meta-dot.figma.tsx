import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../meta-dot.stories";

const sizes = { "xs-12px": "xs", "sm-14px": "sm", "md-16px": "md" } as const;

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ size }) => {
    const value = Object.entries(sizes).find(([key]) => key === size)?.[1];
    if (value === undefined) return null;
    return { size: value, items: ["Item", "Item", "Item", "Item"] };
  },
  thresholds: ({ size }) => (size === "sm-14px" || size === "xs-12px" ? { maxDiffRatio: 0.04 } : undefined),
});
