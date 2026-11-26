import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./inline/figma.json";
import * as stories from "../separator.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Line",
  args: ({ style }) => (style === "dot" ? { variant: "dot" } : { orientation: "vertical", variant: "solid", inline: true }),
});
