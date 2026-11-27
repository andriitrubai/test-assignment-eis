import { defineFigmaComparison } from "@eis/storybook-utils";
import photoHorizontal from "./card-photo-horizontal.jpg";
import photoVertical from "./card-photo-vertical.jpg";
import figma from "./figma.json";
import * as stories from "../card-horizontal.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ mobileTablet }) => {
    const vertical = mobileTablet === "true";
    return {
      layout: vertical ? "vertical" : "horizontal",
      headline: "Headline",
      description: "Description",
      href: "#",
      image: <img src={vertical ? photoVertical : photoHorizontal} alt="" />,
    };
  },
  exclude: ({ state }) => (state === "blur" ? "State=Blur is not built (Decision 5)" : undefined),
  interaction: ({ state }) => (state === "hover" ? "hover" : undefined),
});
