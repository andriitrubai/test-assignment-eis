"use client";

import {
  CheckboxGroup as AriaCheckboxGroup,
  FieldError as AriaFieldError,
  Label as AriaLabel,
  Text as AriaText,
  composeRenderProps,
} from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { checkboxGroup } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { CheckboxGroupRootProps } from "./checkbox-group.types";

export const CheckboxGroupRoot = createComponent<CheckboxGroupRootProps>()({
  element: AriaCheckboxGroup,
  polymorphic: false,
  Render: (Component, { label, description, errorMessage, children, className, ...props }) => {
    const styles = checkboxGroup();

    return (
      <Component className={composeRenderProps(className, (value) => cx(styles.root, value))} {...props}>
        {label && (
          <AriaLabel className={styles.label}>
            <Typography.Text component="span" size="sm">
              {label}
            </Typography.Text>
          </AriaLabel>
        )}
        <div className={styles.list}>{children}</div>
        {description && !props.isInvalid && (
          <AriaText slot="description" className={styles.description}>
            <Typography.Text component="span" size="sm" color="muted">
              {description}
            </Typography.Text>
          </AriaText>
        )}
        <AriaFieldError className={styles.error}>
          <span className={styles.errorIcon}>
            <Icon.ErrorFilled size="16" />
          </span>
          <Typography.Text component="span" size="sm">
            {errorMessage}
          </Typography.Text>
        </AriaFieldError>
      </Component>
    );
  },
});

CheckboxGroupRoot.displayName = "CheckboxGroup";
