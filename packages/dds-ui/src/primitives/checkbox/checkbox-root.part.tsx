"use client";

import { useContext } from "react";
import {
  CheckboxButton as AriaCheckboxButton,
  CheckboxField as AriaCheckboxField,
  CheckboxGroupStateContext as AriaCheckboxGroupStateContext,
  FieldError as AriaFieldError,
  Text as AriaText,
  composeRenderProps,
} from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { checkbox } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { CheckboxRootProps } from "./checkbox.types";

export const CheckboxRoot = createComponent<CheckboxRootProps>()({
  element: AriaCheckboxField,
  polymorphic: false,
  Render: (Component, { children, description, errorMessage, className, ...props }) => {
    const groupState = useContext(AriaCheckboxGroupStateContext);
    const labelled = children !== undefined && children !== null;
    const styles = checkbox({ labelled });

    return (
      <Component className={composeRenderProps(className, (value) => cx(styles.root, value))} {...props}>
        <AriaCheckboxButton
          className={styles.control}
          data-checkbox-control=""
          data-group-disabled={groupState?.isDisabled || undefined}
        >
          {({ isSelected, isIndeterminate }) => (
            <>
              <span className={styles.align}>
                <span className={styles.box}>
                  <span className={styles.fill} />
                  {isIndeterminate ? (
                    <Icon.Minus size="14" className={styles.icon} />
                  ) : (
                    isSelected && <Icon.Check2 size="14" className={styles.icon} />
                  )}
                </span>
              </span>
              {labelled && (
                <Typography.Text component="span" size="base" className={styles.content}>
                  {children}
                  {props.isRequired && <span aria-hidden="true"> *</span>}
                </Typography.Text>
              )}
            </>
          )}
        </AriaCheckboxButton>
        {labelled && description && (
          <AriaText slot="description" className={styles.description}>
            <Typography.Text component="span" size="base" color="muted">
              {description}
            </Typography.Text>
          </AriaText>
        )}
        {labelled && (
          <AriaFieldError className={styles.error}>
            <span className={styles.errorIcon}>
              <Icon.ErrorFilled size="16" />
            </span>
            <Typography.Text component="span" size="sm">
              {errorMessage}
            </Typography.Text>
          </AriaFieldError>
        )}
      </Component>
    );
  },
});

CheckboxRoot.displayName = "Checkbox";
