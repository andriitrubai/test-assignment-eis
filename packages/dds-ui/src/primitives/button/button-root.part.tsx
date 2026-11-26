"use client";

import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { Button as AriaButton, composeRenderProps } from "react-aria-components";
import type { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { button } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { ButtonSpinner } from "./button-spinner.part";
import type { ButtonRootProps } from "./button.types";

const iconSizes = { xs: "16", sm: "20", md: "20", lg: "24" } as const satisfies Record<
  NonNullable<ButtonRootProps["size"]>,
  string
>;
const labelSizes = { xs: "sm", sm: "sm", md: "base", lg: "xl" } as const satisfies Record<
  NonNullable<ButtonRootProps["size"]>,
  string
>;

const sized = (icon: ReactNode, size: NonNullable<ButtonRootProps["size"]>): ReactNode => {
  if (!isValidElement(icon)) return icon;
  return cloneElement(icon as ReactElement<Pick<Icon.ArrowRight.Props, "size">>, { size: iconSizes[size] });
};

export const ButtonRoot = createComponent<ButtonRootProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { tone, variant, size, iconOnly, iconLeft, iconRight, className, children, ...props }) => {
    const styles = button({ tone, variant, size, iconOnly });
    const scale = typeof size === "string" ? size : "md";
    const leading = sized(iconOnly ? children : iconLeft, scale);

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
            {!iconOnly && iconRight && <span className={styles.icon}>{sized(iconRight, scale)}</span>}
          </>
        )}
      </Component>
    );
  },
});

ButtonRoot.displayName = "Button";
