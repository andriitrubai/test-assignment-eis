import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../video-player.stories";

export default defineFigmaComparison(figma, stories, {
  story: ({ mobile }) => (mobile === "true" ? "Mobile" : "Static"),
  args: ({ mobile }) => ({ mobile: mobile === "true" }),
  exclude: ({ state }) =>
    state === "default-static" ? undefined : "Only the static state is built: the player does not play (Decision 1, 5)",
});
