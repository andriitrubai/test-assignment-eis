import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./item/figma.json";
import * as stories from "../pagination.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Item",
  args: ({ selected }) => ({ page: selected === "true" ? 1 : 2, totalPages: 20 }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus-keyboard") return "focus-visible";
    return undefined;
  },
  target: "li button",
});
