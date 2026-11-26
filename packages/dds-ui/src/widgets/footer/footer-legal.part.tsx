import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createTextComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { FooterLegalProps } from "./footer.types";

export const FooterLegal = createTextComponent<FooterLegalProps>()({
  Render: (Component, { color = "muted", className, ...props }) => (
    <Typography.Text
      component={Component}
      size="sm"
      color={color}
      className={cx(footer().legal, className)}
      {...props}
    />
  ),
});

FooterLegal.displayName = "Footer.Legal";
