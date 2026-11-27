"use client";

import { Button as AriaButton, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { button } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { ButtonSpinner } from "./button-spinner.part";
import type { ButtonRootProps } from "./button.types";

const labelSizes = { xs: "sm", sm: "sm", md: "base", lg: "xl" } as const satisfies Record<
  NonNullable<ButtonRootProps["size"]>,
  string
>;

export const ButtonRoot = createComponent<ButtonRootProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { tone, variant, size, iconOnly, iconLeft, iconRight, className, children, ...props }) => {
    const styles = button({ tone, variant, size, iconOnly });
    const scale = typeof size === "string" ? size : "md";
    const leading = iconOnly ? children : iconLeft;

    return (
      <Component className={composeRenderProps(className, (value) => cx(styles.root, value))} {...props}>
        {({ isPending }) => (
          <>
            {isPending ? (
              <ButtonSpinner className={styles.spinner} />
            ) : (
              leading && <span className={styles.icon}>{leading}</span>
            )}
            {!iconOnly && (
              <Typography.Text
                component="span"
                size={labelSizes[scale]}
                weight="bold"
                lineClamp="1"
                className={styles.label}
              >
                {children}
              </Typography.Text>
            )}
            {!iconOnly && iconRight && <span className={styles.icon}>{iconRight}</span>}
          </>
        )}
      </Component>
    );
  },
});

ButtonRoot.displayName = "Button";
