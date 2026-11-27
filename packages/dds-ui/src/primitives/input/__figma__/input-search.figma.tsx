import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./search/figma.json";
import * as stories from "../input.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Search",
  args: () => ({}),
});
