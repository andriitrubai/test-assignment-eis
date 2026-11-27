import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./column/figma.json";
import * as stories from "../highlight.stories";

export default defineFigmaComparison(figma, stories, {
  story: "ColumnList",
  args: () => ({}),
});
