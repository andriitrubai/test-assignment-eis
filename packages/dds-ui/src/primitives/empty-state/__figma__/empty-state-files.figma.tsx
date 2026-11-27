import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./files/figma.json";
import * as stories from "../empty-state.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Files",
  args: () => ({}),
});
