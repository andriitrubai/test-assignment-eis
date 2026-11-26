"use client";

import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarMenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import type { NavbarMenuLinkProps } from "./navbar.types";

const sized = (icon: ReactNode, size: Icon.Heart.Props["size"]): ReactNode => {
  if (!isValidElement(icon)) return icon;
  return cloneElement(icon as ReactElement<Pick<Icon.Heart.Props, "size">>, { size });
};

export const NavbarMenuLink = createComponent<NavbarMenuLinkProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { placement, selected = false, icon, external = false, className, children, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Navbar.MenuLink");
    const iconOnly = icon !== undefined && children == null;
    const styles = navbarMenuItem({ placement, iconOnly });

    return (
      <Component
        aria-current={selected ? "page" : undefined}
        className={composeRenderProps(className, (value) => cx(styles.root, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      >
        {composeRenderProps(children, (content) => (
          <>
            {icon !== undefined && <span className={styles.icon}>{sized(icon, iconOnly ? "20" : "18")}</span>}
            {!iconOnly && (
              <Typography.Text component="span" size="sm" className={styles.label}>
                {content}
              </Typography.Text>
            )}
            {external && (
              <span className={styles.icon}>
                <Icon.LinkExternal size="18" />
              </span>
            )}
            <span className={styles.indicator} aria-hidden />
          </>
        ))}
      </Component>
    );
  },
});

NavbarMenuLink.displayName = "Navbar.MenuLink";
