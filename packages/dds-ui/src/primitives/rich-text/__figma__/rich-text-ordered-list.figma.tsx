import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./ordered-list/figma.json";
import * as stories from "../rich-text.stories";

export default defineFigmaComparison(figma, stories, {
  story: "OrderedList",
  args: ({ mobile }) => ({ preset: mobile === "true" ? "base" : "lg" }),
});
