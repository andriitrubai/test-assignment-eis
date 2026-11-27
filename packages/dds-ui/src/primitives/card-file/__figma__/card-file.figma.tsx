import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../card-file.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ size }) => ({
    size: size === "lg" ? "lg" : "md",
    name: "Name.pdf",
    meta: ["PDF", "132kb", "3.11.2025"],
    href: "#",
  }),
  interaction: ({ state }) => {
    if (state === "hover-pressed") return "hover";
    if (state === "focus-keyboard-only") return "focus-visible";
    return undefined;
  },
  target: "a",
});
