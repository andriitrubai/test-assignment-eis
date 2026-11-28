import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../modal.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Panel",
  args: () => ({}),
  viewport: ({ mobile }) => (mobile === "true" ? 429 : 852),
});
