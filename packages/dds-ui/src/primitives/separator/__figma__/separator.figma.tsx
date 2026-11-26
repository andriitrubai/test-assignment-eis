import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../separator.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Line",
  args: ({ style }) => ({ orientation: "horizontal", variant: style }),
});
