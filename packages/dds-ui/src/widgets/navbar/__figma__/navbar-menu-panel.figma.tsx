import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./menu-panel/figma.json";
import * as stories from "../navbar.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ level }) => (level === "2" ? "MobileMenuLevel2" : "MobileMenuLevel1"),
  args: () => ({}),
  viewport: () => 393,
});
