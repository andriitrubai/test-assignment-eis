"use client";

import { composeRenderProps, ListBoxItem as AriaListBoxItem } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarLanguageSelector } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { NavbarLanguageOptionProps } from "./navbar.types";

export const NavbarLanguageOption = createComponent<NavbarLanguageOptionProps>()({
  element: AriaListBoxItem,
  polymorphic: false,
  Render: (Component, { value, className, children, ...props }) => {
    const styles = navbarLanguageSelector();

    return (
      <Component
        id={value}
        textValue={typeof children === "string" ? children : undefined}
        className={composeRenderProps(className, (current) => cx(styles.option, current))}
        {...props}
      >
        {composeRenderProps(children, (content) => (
          <>
            <Typography.Text component="span" size="base" lineClamp="1" className={styles.optionLabel}>
              {content}
            </Typography.Text>
            <span className={styles.optionCheck}>
              <Icon.Check2 size="20" />
            </span>
          </>
        ))}
      </Component>
    );
  },
});

NavbarLanguageOption.displayName = "Navbar.LanguageOption";
