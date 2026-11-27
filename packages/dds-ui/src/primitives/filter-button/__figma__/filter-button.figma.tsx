import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../filter-button.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ size, glass, state }) => ({
    children: "Filter",
    size: size === "sm" ? "sm" : "md",
    glass: glass === "true",
    isDisabled: state === "disabled",
  }),
  exclude: ({ state }) =>
    state === "open" || state === "open-align-right"
      ? "overlay not built, mobile filters open in a sheet (Decision 8)"
      : undefined,
  interaction: ({ state }) => {
    if (state === "hover-active") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus-keyboard") return "focus-visible";
    return undefined;
  },
});
