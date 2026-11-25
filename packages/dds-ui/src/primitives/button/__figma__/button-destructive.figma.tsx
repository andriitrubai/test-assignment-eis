import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./destructive/figma.json";
import * as stories from "../button.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ size, state }) => ({
    tone: "destructive",
    children: "Button",
    size,
    isDisabled: state === "disabled",
    isPending: state === "loading",
  }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus-keyboard") return "focus-visible";
    return undefined;
  },
});
