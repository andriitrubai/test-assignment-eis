"use client";

import { Button as AriaButton } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { breadcrumb } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useBreadcrumbContext } from "./breadcrumb.context";
import { BreadcrumbSeparator } from "./breadcrumb-separator.part";
import type { BreadcrumbEllipsisProps } from "./breadcrumb.types";

export const BreadcrumbEllipsis = createComponent<BreadcrumbEllipsisProps>()({
  element: "li",
  polymorphic: false,
  Render: (Component, { label = "Show all breadcrumbs", onPress, className, ...props }) => {
    const { variant, isLast } = useBreadcrumbContext("Breadcrumb.Ellipsis");
    const styles = breadcrumb({ variant });

    return (
      <Component className={cx(styles.item, className)} {...props}>
        <AriaButton className={styles.ellipsis} aria-label={label} onPress={onPress}>
          <Icon.DotMenuHorizontal size="16" />
        </AriaButton>
        {!isLast && <BreadcrumbSeparator className={styles.separator} />}
      </Component>
    );
  },
});

BreadcrumbEllipsis.displayName = "Breadcrumb.Ellipsis";
