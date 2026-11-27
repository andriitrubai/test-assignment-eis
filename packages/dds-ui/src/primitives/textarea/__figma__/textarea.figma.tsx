import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../textarea.stories";

const rowsByHeight = {
  "extra-short-1-row": 1,
  "short-2-rows": 2,
  "medium-5-rows": 5,
  "long-8-rows": 8,
} as const;

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ state, error, height }) => ({
    label: "Label",
    rows: rowsByHeight[height as keyof typeof rowsByHeight],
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
  target: "textarea",
});
