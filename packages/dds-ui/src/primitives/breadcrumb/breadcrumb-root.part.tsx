"use client";

import { Children, isValidElement, useState } from "react";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { breadcrumb } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Link } from "../link";
import { BreadcrumbContextProvider } from "./breadcrumb.context";
import { BreadcrumbEllipsis } from "./breadcrumb-ellipsis.part";
import type { ReactNode } from "react";
import type { BreadcrumbContextData, BreadcrumbRootProps } from "./breadcrumb.types";

const visibleTail: Record<BreadcrumbContextData["variant"], number> = { default: 3, mobile: 1 };

export const BreadcrumbRoot = createComponent<BreadcrumbRootProps>()({
  element: "nav",
  polymorphic: false,
  Render: (
    Component,
    {
      variant = "default",
      expandLabel,
      backLabel = "Back",
      className,
      children,
      "aria-label": ariaLabel = "Breadcrumb",
      ...props
    },
  ) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const styles = breadcrumb({ variant });
    const crumbs = Children.toArray(children);

    if (variant === "back-only") {
      const parent = crumbs.at(-2);
      const href = isValidElement<{ href?: string }>(parent) ? parent.props.href : undefined;

      return (
        <Component className={cx(styles.root, className)} aria-label={ariaLabel} {...props}>
          {href !== undefined && (
            <Link href={href} size="sm" icon={<Icon.ChevronLeft size="16" />} iconPosition="start">
              {backLabel}
            </Link>
          )}
        </Component>
      );
    }

    const tail = visibleTail[variant];
    const isCollapsed = !isExpanded && crumbs.length > tail + 1;
    const visible: ReactNode[] = isCollapsed
      ? [
          crumbs[0],
          <BreadcrumbEllipsis key="ellipsis" label={expandLabel} onPress={() => setIsExpanded(true)} />,
          ...crumbs.slice(-tail),
        ]
      : crumbs;

    return (
      <Component className={cx(styles.root, className)} aria-label={ariaLabel} {...props}>
        <ol className={styles.list}>
          {visible.map((crumb, index) => (
            <BreadcrumbContextProvider
              key={isValidElement(crumb) && crumb.key !== null ? crumb.key : index}
              value={{ variant, isLast: index === visible.length - 1 }}
            >
              {crumb}
            </BreadcrumbContextProvider>
          ))}
        </ol>
      </Component>
    );
  },
});

BreadcrumbRoot.displayName = "Breadcrumb.Root";
