import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../navbar.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ breakpoint, megamenu, topBar }) => {
    const withTopBar = topBar === "true";
    if (breakpoint === "mobile-tablet") return withTopBar ? "MobileWithTopBar" : "Mobile";
    if (megamenu === "true") return withTopBar ? "MegamenuWithTopBar" : "Megamenu";
    return withTopBar ? "WithTopBar" : "Default";
  },
  args: ({ breakpoint, megamenu, mobileOpen, searchOpen }) => {
    if (breakpoint === "mobile-tablet") {
      if (mobileOpen !== "true") return { value: "" };
      return { value: searchOpen === "true" ? "search" : "mobile" };
    }
    if (searchOpen === "true") return { value: "search" };
    return { value: megamenu === "true" ? "business" : "" };
  },
  exclude: ({ breakpoint, mobileOpen, topBar }) =>
    breakpoint === "mobile-tablet" && topBar === "true" && mobileOpen === "false"
      ? "Figma draws the close button on a closed menu"
      : undefined,
  viewport: ({ breakpoint }) => (breakpoint === "mobile-tablet" ? 393 : 1440),
});
