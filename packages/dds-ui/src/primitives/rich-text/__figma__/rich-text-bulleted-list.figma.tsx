import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./bulleted-list/figma.json";
import * as stories from "../rich-text.stories";

export default defineFigmaComparison(figma, stories, {
  story: "BulletedList",
  args: ({ mobile }) => ({ preset: mobile === "true" ? "base" : "lg" }),
});
