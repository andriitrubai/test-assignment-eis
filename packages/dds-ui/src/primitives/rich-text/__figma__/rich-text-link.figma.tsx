import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./link/figma.json";
import * as stories from "../rich-text.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ externalLink }) => (externalLink === "true" ? "LinkExternal" : "Link"),
  args: () => ({ preset: "lg" }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus") return "focus-visible";
    return undefined;
  },
  target: "a",
});
