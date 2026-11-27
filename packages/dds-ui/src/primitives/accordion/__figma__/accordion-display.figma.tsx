import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./display/figma.json";
import * as stories from "../accordion.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Display",
  args: () => ({}),
});
