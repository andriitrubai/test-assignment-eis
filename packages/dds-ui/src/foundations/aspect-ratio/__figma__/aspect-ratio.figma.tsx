import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../aspect-ratio.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ ratio, portrait }) => ({ ratio, portrait: portrait === "true" }),
});
