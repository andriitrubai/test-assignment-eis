import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./content-item/figma.json";
import * as stories from "../accordion.stories";

export default defineFigmaComparison(figma, stories, {
  story: "ContentItem",
  args: ({ open, mobile }) => ({ isExpanded: open === "true", mobile: mobile === "true" }),
  viewport: ({ mobile }) => (mobile === "true" ? 600 : undefined),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus-keyboard") return "focus-visible";
    return undefined;
  },
});
