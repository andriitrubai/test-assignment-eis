"use client";

import { Button as AriaButton, composeRenderProps } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { filterButton } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { FilterButtonRootProps } from "./filter-button.types";

export const FilterButtonRoot = createComponent<FilterButtonRootProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { glass, size, isOpen, className, children = "Filter", ...props }) => {
    const styles = filterButton({ glass, size });

    return (
      <Component
        data-open={isOpen || undefined}
        className={composeRenderProps(className, (value) => cx(styles.root, value))}
        {...props}
      >
        <Typography.Text
          component="span"
          size={size === "sm" ? "sm" : "base"}
          weight="bold"
          lineClamp="1"
          className={styles.label}
        >
          {children}
        </Typography.Text>
        <Icon.ChevronDown size="20" className={styles.chevron} />
      </Component>
    );
  },
});

FilterButtonRoot.displayName = "FilterButton";
