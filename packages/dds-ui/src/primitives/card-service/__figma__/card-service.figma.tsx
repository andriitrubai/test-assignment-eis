import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../card-service.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: () => ({}),
  exclude: ({ horizontal }) =>
    horizontal === "true" ? "Horizontal layout is out of scope (services-catalog-block, Decision 6)" : undefined,
  interaction: ({ state }) => (state === "hover" ? "hover" : undefined),
  target: "a",
});
