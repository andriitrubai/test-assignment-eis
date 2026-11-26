import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./select-menu-item/figma.json";
import * as stories from "../navbar.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ selected }) => (selected === "true" ? "LanguageOptionSelected" : "LanguageOption"),
  args: () => ({}),
  exclude: ({ variant }) => (variant === "option" ? undefined : "belongs to the Select menu primitive"),
  interaction: ({ state }) => (state === "hover" ? "hover" : undefined),
  target: "[role=option]",
});
