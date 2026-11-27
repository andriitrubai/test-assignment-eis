import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./icon/figma.json";
import * as stories from "../accordion.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Icon",
  args: ({ open }) => ({ isExpanded: open === "true" }),
});
