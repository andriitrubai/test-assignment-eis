import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../empty-state.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ compact }) => ({ compact: compact === "true" }),
  exclude: ({ style }) =>
    style === "minimal" ? "Minimal style is out of scope (services-catalog-block, Decision 6)" : undefined,
});
