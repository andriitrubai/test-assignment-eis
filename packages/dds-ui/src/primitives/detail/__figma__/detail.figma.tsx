import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../detail.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ type }) => ({ type, label: "Label", value: "Title" }),
  exclude: ({ type }) =>
    type === "link" || type === "company" ? "Not built: only Default and Highlight are in scope (Decision 2)" : undefined,
});
