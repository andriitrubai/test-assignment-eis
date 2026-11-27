"use client";

import { useId } from "react";
import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarSubmenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { useNavbarRootContext } from "./navbar-root.context";
import type { NavbarSubmenuItemProps } from "./navbar.types";

export const NavbarSubmenuItem = createComponent<NavbarSubmenuItemProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { description, onPress, className, children, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Navbar.SubmenuItem");
    const root = useNavbarRootContext("Navbar.SubmenuItem", { optional: true });
    const styles = navbarSubmenuItem();
    const descriptionId = useId();
    const hasDescription = description != null;

    return (
      <div className={styles.root}>
        <Component
          onPress={(event) => {
            onPress?.(event);
            root?.setValue("");
          }}
          aria-describedby={hasDescription ? descriptionId : undefined}
          className={composeRenderProps(className, (value) => cx(styles.link, value))}
          render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
          {...props}
        >
          {composeRenderProps(children, (content) => (
            <>
              <Typography.Text component="span" size="base" weight="bold" lineClamp="1" className={styles.label}>
                {content}
              </Typography.Text>
              <span className={styles.icon}>
                <Icon.ArrowRight size="18" />
              </span>
            </>
          ))}
        </Component>
        {hasDescription && (
          <Typography.Text id={descriptionId} size="sm" color="muted" className={styles.description}>
            {description}
          </Typography.Text>
        )}
      </div>
    );
  },
});

NavbarSubmenuItem.displayName = "Navbar.SubmenuItem";
