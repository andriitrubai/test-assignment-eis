import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./mobile-menu-item/figma.json";
import * as stories from "../navbar.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ type }) => (type === "back" ? "MobileMenuBack" : "MobileMenuLink"),
  args: ({ type }) => {
    if (type === "level2") return { level: 2, children: "Menu subitem" };
    if (type === "back") return { children: "Menu item" };
    return { level: 1, children: "Menu item" };
  },
});
