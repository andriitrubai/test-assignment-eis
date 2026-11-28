"use client";

import {
  Button as AriaButton,
  ListBox as AriaListBox,
  Popover as AriaPopover,
  Select as AriaSelect,
  SelectValue as AriaSelectValue,
  composeRenderProps,
  type Key,
} from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarLanguageSelector, navbarMenuItem } from "@eis/dds-core/recipes";
import { createComponent, useControllableState } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Button } from "../../primitives";
import type { NavbarLanguageSelectorProps } from "./navbar.types";

export const NavbarLanguageSelector = createComponent<NavbarLanguageSelectorProps>()({
  element: AriaSelect,
  polymorphic: false,
  Render: (
    Component,
    {
      value: valueProp,
      defaultValue = "",
      onValueChange,
      open,
      defaultOpen,
      onOpenChange,
      trigger: triggerType = "menu-item",
      placement,
      popoverPlacement = "bottom start",
      className,
      children,
      ...props
    },
  ) => {
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue,
      onChange: onValueChange,
    });
    const styles = navbarLanguageSelector();
    const trigger = navbarMenuItem({ placement });

    return (
      <Component
        value={value === "" ? null : value}
        onChange={(key: Key | Key[] | null) => setValue(key === null || Array.isArray(key) ? "" : String(key))}
        isOpen={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        className={composeRenderProps(className, (current) => cx(styles.root, current))}
        {...props}
      >
        {triggerType === "button" ? (
          <Button variant="tertiary" iconRight={<Icon.ChevronDown />}>
            <AriaSelectValue>{() => value.toUpperCase()}</AriaSelectValue>
          </Button>
        ) : (
          <AriaButton className={cx(trigger.root, styles.trigger)}>
            <AriaSelectValue className={trigger.label}>
              {() => (
                <Typography.Text component="span" size="sm">
                  {value.toUpperCase()}
                </Typography.Text>
              )}
            </AriaSelectValue>
            <span className={trigger.chevron}>
              <Icon.ChevronDown size="20" />
            </span>
          </AriaButton>
        )}
        <AriaPopover
          placement={popoverPlacement}
          offset={16}
          crossOffset={popoverPlacement === "bottom end" ? 2 : -2}
          className={styles.popover}
        >
          <AriaListBox className={styles.listbox}>{children}</AriaListBox>
        </AriaPopover>
      </Component>
    );
  },
});

NavbarLanguageSelector.displayName = "Navbar.LanguageSelector";
