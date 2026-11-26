import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./menu-item/figma.json";
import * as stories from "../footer.stories";

export default defineFigmaComparison(figma, stories, {
  story: "MenuItem",
  args: ({ externalLink }) => ({ external: externalLink === "true" }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus-keyboard") return "focus-visible";
    return undefined;
  },
  thresholds: ({ state }) => (state === "hover" || state === "pressed" ? { maxDiffRatio: 0.06 } : undefined),
});
