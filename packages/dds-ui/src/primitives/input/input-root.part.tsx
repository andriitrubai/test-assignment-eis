"use client";

import {
  FieldError as AriaFieldError,
  Group as AriaGroup,
  Input as AriaInput,
  Label as AriaLabel,
  Text as AriaText,
  TextField as AriaTextField,
  composeRenderProps,
} from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { input } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { InputRootProps } from "./input.types";

export const InputRoot = createComponent<InputRootProps>()({
  element: AriaTextField,
  polymorphic: false,
  Render: (
    Component,
    {
      size = "md",
      label,
      optionalLabel,
      description,
      errorMessage,
      placeholder,
      leftAddons,
      rightAddons,
      isSkeleton = false,
      className,
      ...props
    },
  ) => {
    const styles = input({ size, skeleton: isSkeleton });

    return (
      <Component
        aria-busy={isSkeleton || undefined}
        aria-label={isSkeleton && typeof label === "string" ? label : undefined}
        className={composeRenderProps(className, (value) => cx(styles.root, value))}
        {...props}
      >
        {isSkeleton ? (
          <span className={styles.skeletonLabel} aria-hidden="true" />
        ) : (
          label && (
            <AriaLabel className={styles.label}>
              <Typography.Text component="span" size="sm">
                {label}
                {props.isRequired && <span aria-hidden="true"> *</span>}
                {!props.isRequired && optionalLabel && (
                  <>
                    {" "}
                    <Typography.Text component="span" size="sm" italic color="muted">
                      ({optionalLabel})
                    </Typography.Text>
                  </>
                )}
              </Typography.Text>
            </AriaLabel>
          )
        )}
        <AriaGroup className={styles.field}>
          {!isSkeleton && (
            <>
              {leftAddons && <span className={input({ side: "left" }).addons}>{leftAddons}</span>}
              <AriaInput className={styles.control} placeholder={placeholder} />
              {rightAddons && <span className={input({ side: "right" }).addons}>{rightAddons}</span>}
            </>
          )}
        </AriaGroup>
        {!isSkeleton && description && !props.isInvalid && (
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

InputRoot.displayName = "Input.Root";
