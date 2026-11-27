import { Icon } from "@eis/dds-assets";
import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./addon/figma.json";
import { Typography } from "../../../foundations";
import { Button } from "../../button";
import { Separator } from "../../separator";
import * as stories from "../input.stories";

const excluded = new Set(["link", "dropdown", "spinner", "tooltip", "kbd", "error-tooltip", "flag"]);

export default defineFigmaComparison(figma, stories, {
  story: "Addon",
  args: ({ variant }) => {
    if (variant === "icon") return { children: <Icon.Search size="16" /> };
    if (variant === "text")
      return {
        children: (
          <Typography.Text component="span" size="sm">
            https://
          </Typography.Text>
        ),
      };
    if (variant === "separator")
      return { style: { height: 20 }, children: <Separator.Line orientation="vertical" variant="solid" /> };
    if (variant === "button") return { children: <Button size="xs">Button</Button> };
    return null;
  },
  exclude: ({ variant = "" }) =>
    excluded.has(variant) ? "Needs a component dds-ui does not have yet (hero-block, Decision 9)" : undefined,
});
