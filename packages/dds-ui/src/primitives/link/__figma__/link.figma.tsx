import { createElement } from "react";
import { Icon } from "@eis/dds-assets";
import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./figma.json";
import * as stories from "../link.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Default",
  args: ({ icon, leftIconFront, size }) => {
    const iconSize = size === "sm-14px" ? "16" : "18";
    const front = leftIconFront === "true";

    return {
      children: "Link",
      size: size === "sm-14px" ? "sm" : "md",
      icon: icon === "true" ? createElement(front ? Icon.Plus : Icon.ArrowRight, { size: iconSize }) : undefined,
      iconPosition: icon === "true" ? (front ? "start" : "end") : undefined,
    };
  },
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus-keyboard-only") return "focus-visible";
    return undefined;
  },
  thresholds: ({ state, icon, leftIconFront, size }) => {
    if (state === "pressed" && icon === "true" && leftIconFront === "false" && size === "sm-14px") {
      return { maxDiffRatio: 0.03 };
    }
    if (state === "focus-keyboard-only" && size === "md-16px") return { maxDiffRatio: 0.035 };
    return undefined;
  },
  target: "a",
});
