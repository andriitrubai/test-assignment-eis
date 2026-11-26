"use client";

import { Separator as AriaSeparator } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { separator } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { SeparatorLineProps } from "./separator.types";

const lines = {
  horizontal: { x1: "0", y1: "50%", x2: "100%", y2: "50%" },
  vertical: { x1: "50%", y1: "0", x2: "50%", y2: "100%" },
} as const;

export const SeparatorLine = createComponent<SeparatorLineProps>()({
  element: AriaSeparator,
  polymorphic: false,
  Render: (Component, { orientation = "horizontal", variant = "dashed", inline = false, className, ...props }) => {
    const direction = variant === "dot" ? "vertical" : orientation;
    const styles = separator({ orientation: direction, variant, inline });

    return (
      <Component
        elementType="div"
        orientation={direction}
        className={cx(styles.line, className)}
        render={(domProps) => (
          <div {...domProps}>
            {variant === "dot" ? (
              <Icon.Dot size="12" />
            ) : (
              <span className={styles.track}>
                <svg className={styles.stroke} aria-hidden="true" focusable="false">
                  <line {...lines[direction]} />
                </svg>
              </span>
            )}
          </div>
        )}
        {...props}
      />
    );
  },
});

SeparatorLine.displayName = "Separator.Line";
