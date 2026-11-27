import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../tag.stories";

const tones = ["neutral", "brand", "error", "success", "info"] as const;

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ style, variant, size }) => {
    const tone = tones.find((value) => value === style);
    if (tone === undefined) return null;
    if (tone === "neutral") return { children: "Tag", size, tone, variant: "light" };
    return { children: "Tag", size, tone, variant: variant === "strong" ? "strong" : "light" };
  },
});
