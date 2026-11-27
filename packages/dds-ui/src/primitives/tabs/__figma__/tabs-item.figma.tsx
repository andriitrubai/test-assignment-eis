import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./item/figma.json";
import * as stories from "../tabs.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Item",
  args: ({ active }) => ({ label: "Tab", selected: active === "true" }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    return undefined;
  },
});
