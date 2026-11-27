import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./journey/figma.json";
import * as stories from "../block-content.stories";

export default defineFigmaComparison(figma, stories, {
  story: "FigmaJourney",
  args: () => ({}),
});
