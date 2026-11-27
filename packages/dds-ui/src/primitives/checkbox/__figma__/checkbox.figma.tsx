import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../checkbox.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ selected, mixed, state }) => ({
    isSelected: selected === "true",
    isIndeterminate: mixed === "true",
    isDisabled: state === "disabled",
  }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    return undefined;
  },
  target: "label",
});
