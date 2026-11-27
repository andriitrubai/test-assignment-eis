import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./item/figma.json";
import * as stories from "../checkbox.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Item",
  args: ({ showDescription }) => ({
    children: "Label",
    description: showDescription === "true" ? "Description" : undefined,
    defaultSelected: true,
  }),
});
