import { createHeadingComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { FooterTitleProps } from "./footer.types";

export const FooterTitle = createHeadingComponent<FooterTitleProps>()({
  element: "h2",
  Render: (Component, { color = "main", ...props }) => (
    <Typography.Heading component={Component} size="sm" color={color} {...props} />
  ),
});

FooterTitle.displayName = "Footer.Title";
