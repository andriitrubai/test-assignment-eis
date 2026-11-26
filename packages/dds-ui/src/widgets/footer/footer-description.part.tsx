import { createTextComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { FooterDescriptionProps } from "./footer.types";

export const FooterDescription = createTextComponent<FooterDescriptionProps>()({
  Render: (Component, { color = "main", ...props }) => (
    <Typography.Text component={Component} size="base" color={color} {...props} />
  ),
});

FooterDescription.displayName = "Footer.Description";
