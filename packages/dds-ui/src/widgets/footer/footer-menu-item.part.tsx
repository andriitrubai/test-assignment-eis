"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useDDSUIContext } from "../../providers";
import { Typography } from "../../foundations";
import type { FooterMenuItemProps } from "./footer.types";

export const FooterMenuItem = createComponent<FooterMenuItemProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { external = false, className, children, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Footer.MenuItem");
    const styles = footer();
    const Arrow = external ? Icon.LinkExternal : Icon.ArrowRight;

    return (
      <li>
        <Component
          className={composeRenderProps(className, (value) => cx(styles.menuItem, value))}
          render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
          {...props}
        >
          {composeRenderProps(children, (content) => (
            <>
              <Typography.Text component="span" size="base">
                {content}
              </Typography.Text>
              <span className={styles.menuItemIcon}>
                <Arrow size="18" />
              </span>
            </>
          ))}
        </Component>
      </li>
    );
  },
});

FooterMenuItem.displayName = "Footer.MenuItem";
