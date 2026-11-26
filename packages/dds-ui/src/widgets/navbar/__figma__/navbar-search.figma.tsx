import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./search/figma.json";
import * as stories from "../navbar.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ mobile }) => (mobile === "true" ? "SearchMobile" : "Search"),
  args: ({ state }) => (state === "typed" ? { defaultValue: "Presentation" } : {}),
  viewport: ({ mobile }) => (mobile === "true" ? 393 : 1440),
});
