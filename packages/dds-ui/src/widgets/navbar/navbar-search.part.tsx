"use client";

import { Input as AriaInput, SearchField as AriaSearchField } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarSearch } from "@eis/dds-core/recipes";
import { createComponent, useControllableState } from "@eis/dds-utils";
import { Button } from "../../primitives";
import type { NavbarSearchProps } from "./navbar.types";

export const NavbarSearch = createComponent<NavbarSearchProps>()({
  element: "form",
  Render: (
    Component,
    {
      value: valueProp,
      defaultValue = "",
      onValueChange,
      onSubmit,
      placeholder,
      name,
      "aria-label": label,
      submitLabel = "Search",
      clearLabel = "Clear search",
      autoFocus,
      className,
      ...props
    },
  ) => {
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue,
      onChange: onValueChange,
    });
    const styles = navbarSearch();

    return (
      <Component
        role="search"
        className={cx(styles.root, className)}
        onSubmit={(event) => {
          if (value.trim() === "") {
            event.preventDefault();
            return;
          }
          if (onSubmit === undefined) return;
          event.preventDefault();
          onSubmit(value);
        }}
        {...props}
      >
        <AriaSearchField
          value={value}
          onChange={setValue}
          aria-label={label}
          name={name}
          autoFocus={autoFocus}
          className={styles.field}
        >
          <span className={styles.group}>
            <span className={styles.icon}>
              <Icon.Search size="22" />
            </span>
            <AriaInput placeholder={placeholder} className={styles.input} />
          </span>
          <Button variant="tertiary" iconOnly aria-label={clearLabel}>
            <Icon.Cross />
          </Button>
        </AriaSearchField>
        <span className={styles.submit}>
          <Button type="submit" variant="secondary" isDisabled={value.trim() === ""}>
            {submitLabel}
          </Button>
        </span>
        <span className={styles.submitIcon}>
          <Button type="submit" variant="primary" iconOnly aria-label={submitLabel} isDisabled={value.trim() === ""}>
            <Icon.Search />
          </Button>
        </span>
      </Component>
    );
  },
});

NavbarSearch.displayName = "Navbar.Search";
