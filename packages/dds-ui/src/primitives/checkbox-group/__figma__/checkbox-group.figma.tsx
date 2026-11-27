import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../checkbox-group.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ state, error }) => ({
    label: "Label",
    defaultValue: ["personal"],
    isDisabled: state === "disabled",
    isInvalid: error === "true",
    errorMessage: error === "true" ? "This is an error message" : undefined,
  }),
});
