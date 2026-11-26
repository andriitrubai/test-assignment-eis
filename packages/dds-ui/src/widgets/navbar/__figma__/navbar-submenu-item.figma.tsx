import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./submenu-item/figma.json";
import * as stories from "../navbar.stories";

export default defineFigmaComparison(figma, stories, {
  story: "SubmenuItem",
  args: () => ({}),
});
