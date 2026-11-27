import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./empty/figma.json";
import * as stories from "../block-services-catalog.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Empty",
  args: () => ({}),
});
