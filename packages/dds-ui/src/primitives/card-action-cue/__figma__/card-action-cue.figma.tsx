import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../card-action-cue.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ type, state, size }) => ({
    type: type === "glass" ? "glass" : "default",
    size: size === "large" ? "large" : "small",
    isHovered: state === "hover",
  }),
});
