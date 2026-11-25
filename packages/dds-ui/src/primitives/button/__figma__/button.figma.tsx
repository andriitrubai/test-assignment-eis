import { Icon } from "@eis/dds-assets";
import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../button.stories";

const variants: Record<string, string> = {
  primary: "primary",
  secondary: "secondary",
  tertiary: "tertiary",
  "secondary-glass": "glass",
};

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ type = "", size, state, iconOnly }) => {
    const variant = variants[type];
    if (variant === undefined) return null;
    const content =
      iconOnly === "true"
        ? { iconOnly: true, "aria-label": "Button", children: <Icon.Heart /> }
        : { iconOnly: false, children: "Button" };
    return { ...content, variant, size, isDisabled: state === "disabled", isPending: state === "loading" };
  },
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus-keyboard") return "focus-visible";
    return undefined;
  },
});
