import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./list/figma.json";
import * as stories from "../checkbox-group.stories";

export default defineFigmaComparison(figma, stories, {
  story: "List",
  args: () => ({}),
});
