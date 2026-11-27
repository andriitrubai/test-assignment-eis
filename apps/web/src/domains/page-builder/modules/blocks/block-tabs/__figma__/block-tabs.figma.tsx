import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../block-tabs.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ breakpoint }) => (breakpoint === "mobile" ? "FigmaMobile" : "Figma"),
  args: () => ({}),
});
