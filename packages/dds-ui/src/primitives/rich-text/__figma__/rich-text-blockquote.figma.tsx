import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./blockquote/figma.json";
import * as stories from "../rich-text.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ mobile }) => (mobile === "true" ? "BlockquoteMobile" : "Blockquote"),
  args: ({ mobile }) => ({ preset: mobile === "true" ? "base" : "lg" }),
  viewport: ({ mobile }) => (mobile === "true" ? 375 : undefined),
});
