"use client";

import { Link as AriaLink } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { breadcrumb } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { useBreadcrumbContext } from "./breadcrumb.context";
import { BreadcrumbSeparator } from "./breadcrumb-separator.part";
import type { BreadcrumbItemProps } from "./breadcrumb.types";

export const BreadcrumbItem = createComponent<BreadcrumbItemProps>()({
  element: "li",
  polymorphic: false,
  Render: (Component, { href, isCurrent, className, children, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Breadcrumb.Item");
    const { variant, isLast } = useBreadcrumbContext("Breadcrumb.Item");
    const current = isCurrent ?? isLast;
    const styles = breadcrumb({ variant });
    const text = (
      <Typography.Text component="span" size="sm" lineClamp="1">
        {children}
      </Typography.Text>
    );

    return (
      <Component className={cx(styles.item, className)} {...props}>
        {href === undefined ? (
          <span className={styles.link} aria-current={current ? "page" : undefined}>
            {text}
          </span>
        ) : (
          <AriaLink
            href={href}
            className={styles.link}
            aria-current={current ? "page" : undefined}
            render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
          >
            {text}
          </AriaLink>
        )}
        {!isLast && <BreadcrumbSeparator className={styles.separator} />}
      </Component>
    );
  },
});

BreadcrumbItem.displayName = "Breadcrumb.Item";
