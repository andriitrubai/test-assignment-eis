import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../block-services-catalog.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Figma",
  args: () => ({}),
});
