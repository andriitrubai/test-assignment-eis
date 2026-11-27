import { defineFigmaComparison } from "@eis/storybook-utils";
import figma from "./item/figma.json";
import { Breadcrumb } from "..";
import * as stories from "../breadcrumb.stories";

export default defineFigmaComparison(figma, stories, {
  story: "Item",
  args: ({ variant }) => {
    if (variant === "ellipsis") return { children: <Breadcrumb.Ellipsis /> };
    return {
      children: (
        <Breadcrumb.Item href="#" isCurrent={variant === "link-current"}>
          Breadcrumb
        </Breadcrumb.Item>
      ),
    };
  },
  interaction: ({ state }) => {
    if (state === "hover") return "hover";
    if (state === "pressed") return "pressed";
    if (state === "focus") return "focus-visible";
    return undefined;
  },
});
