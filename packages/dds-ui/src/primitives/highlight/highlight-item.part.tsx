import { cx } from "@eis/dds-core/css";
import { highlight } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Separator } from "../separator";
import type { HighlightItemProps } from "./highlight.types";

export const HighlightItem = createComponent<HighlightItemProps>()({
  element: "div",
  Render: (
    Component,
    {
      column = false,
      sideIcon = false,
      showSeparator = true,
      lastItem = false,
      icon,
      heading,
      headingComponent = "h3",
      source,
      children,
      className,
      ...props
    },
  ) => {
    const styles = highlight({ column, sideIcon, lastItem });

    return (
      <Component className={cx(styles.root, className)} {...props}>
        {column ? (
          <span className={styles.separatorStart}>
            <Separator.Line />
          </span>
        ) : (
          showSeparator && <Separator.Line orientation="vertical" />
        )}
        <div className={styles.content}>
          {icon && <span className={styles.icon}>{icon}</span>}
          <div className={styles.body}>
            <div className={styles.text}>
              {heading && (
                <Typography.Heading component={headingComponent} size={sideIcon ? "sm" : "md"}>
                  {heading}
                </Typography.Heading>
              )}
              {children && <Typography.Text size="base">{children}</Typography.Text>}
            </div>
            {source && (
              <Typography.Text size="sm" color="muted" lineClamp="1">
                {source}
              </Typography.Text>
            )}
          </div>
        </div>
        {column && (
          <span className={styles.separatorEnd} data-highlight-end="">
            <Separator.Line />
          </span>
        )}
      </Component>
    );
  },
});

HighlightItem.displayName = "Highlight.Item";
