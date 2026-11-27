import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./bulleted-list-group/figma.json";
import * as stories from "../rich-text.stories";

export default defineFigmaComparison(figma, stories, {
  story: "GroupBulletedList",
  args: () => ({ preset: "lg", lists: "group" }),
});
