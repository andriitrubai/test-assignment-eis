import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./bulleted-list-item/figma.json";
import * as stories from "../rich-text.stories";

export default defineFigmaComparison(figma, stories, {
  story: "GroupBulletedListItem",
  args: ({ size }) => ({ preset: size === "md-16px" ? "base" : "lg", lists: "group" }),
});
