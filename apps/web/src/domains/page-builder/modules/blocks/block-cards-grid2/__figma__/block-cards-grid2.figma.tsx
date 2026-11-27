import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../block-cards-grid2.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Figma",
  args: () => ({}),
});
