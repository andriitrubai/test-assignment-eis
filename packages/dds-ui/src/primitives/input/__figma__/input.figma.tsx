import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../input.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ state, error, size }) => ({
    label: "Label",
    size: size === "sm" ? "sm" : "md",
    defaultValue: state === "filled" || state === "disabled" ? "Content" : undefined,
    isDisabled: state === "disabled",
    isInvalid: error === "true",
    errorMessage: error === "true" ? "This is an error message" : undefined,
    isSkeleton: state === "skeleton",
  }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "focus") return "focus-visible";
    return undefined;
  },
  target: "input",
});
