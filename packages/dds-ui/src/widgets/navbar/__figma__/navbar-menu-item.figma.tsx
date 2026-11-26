import { Icon } from "@eis/dds-assets";
import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./menu-item/figma.json";
import * as stories from "../navbar.stories";

const types = {
  default: {},
  link: { external: true },
  "with-icon": { icon: <Icon.Heart /> },
  "icon-only": { icon: <Icon.Search />, children: undefined, "aria-label": "Search" },
};

export default defineFigmaComparison(figma, stories, {
  story: "MenuLink",
  args: ({ type = "default", selected, placement }) => ({
    ...types[type as keyof typeof types],
    selected: selected === "true",
    placement,
  }),
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    return undefined;
  },
});
