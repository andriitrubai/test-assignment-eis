import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../footer.stories";

const widths: Record<string, number> = { default: 1440, tablet: 834, mobile: 393 };

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: () => ({}),
  viewport: ({ breakpoint = "default" }) => widths[breakpoint],
});
