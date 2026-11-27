import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../keywords.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ wrapOnTheSecondRow }) => ({ wrap: wrapOnTheSecondRow === "true" }),
});
