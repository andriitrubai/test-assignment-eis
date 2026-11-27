import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./numbers/figma.json";
import * as stories from "../block-hero-with-numbers.stories";

export default defineFigmaComparison(figma, stories, {
  story: "FigmaNumbers",
  args: () => ({}),
});
