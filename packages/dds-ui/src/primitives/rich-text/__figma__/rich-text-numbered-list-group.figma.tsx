import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./numbered-list-group/figma.json";
import * as stories from "../rich-text.stories";

export default defineFigmaComparison(figma, stories, {
  story: "GroupOrderedList",
  args: () => ({ preset: "lg", lists: "group" }),
});
