import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../background-pattern.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  exclude: ({ pattern }) => (pattern === "3" ? undefined : "Only Pattern 3 is built (list-image-block, Decision 3)"),
  args: ({ pattern, mobile }) => (pattern === "3" ? { pattern, mobile: mobile === "true" } : null),
});
