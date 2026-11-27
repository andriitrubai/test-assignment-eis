import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./tabs/figma.json";
import * as stories from "../block-tabs.stories";

export default defineFigmaComparison(figma, stories, {
  story: "FigmaTabs",
  args: () => ({}),
});
