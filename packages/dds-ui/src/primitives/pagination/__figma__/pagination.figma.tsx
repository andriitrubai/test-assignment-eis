import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../pagination.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ type }) => (type === "full-width" ? "FullWidth" : "Default"),
  args: ({ type }) => ({
    type: type === "full-width" ? "full-width" : "default",
    page: 1,
    totalPages: 20,
  }),
});
