import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./heading/figma.json";
import * as stories from "../separator.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Heading",
  args: () => ({}),
});
