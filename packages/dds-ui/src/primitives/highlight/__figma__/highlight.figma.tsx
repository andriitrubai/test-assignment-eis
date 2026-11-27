import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../highlight.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ column, sideIcon }) =>
    column === "true"
      ? { column: true, sideIcon: sideIcon === "true", lastItem: true }
      : { column: false, sideIcon: sideIcon === "true", showSeparator: true },
});
