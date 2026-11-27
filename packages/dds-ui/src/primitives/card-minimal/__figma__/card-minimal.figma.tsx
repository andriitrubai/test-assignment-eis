import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../card-minimal.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ direction }) => ({
    layout: direction === "horizontal" ? "horizontal" : "vertical",
    headline: "Headline",
    description: "Description",
    href: "#",
  }),
  interaction: ({ state }) => (state === "hover" ? "hover" : undefined),
  target: "a",
});
