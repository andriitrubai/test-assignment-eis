import { createHeadingComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { SeparatorHeadingProps } from "./separator.types";

export const SeparatorHeading = createHeadingComponent<SeparatorHeadingProps>()({
  element: "h2",
  Render: (Component, { color = "main", ...props }) => (
    <Typography.Heading component={Component} size="sm" color={color} {...props} />
  ),
});

SeparatorHeading.displayName = "Separator.Heading";
