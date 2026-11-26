import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./language-selector/figma.json";
import * as stories from "../navbar.stories";

export default defineFigmaComparison(figma, stories, {
  story: "LanguageSelector",
  args: () => ({}),
});
