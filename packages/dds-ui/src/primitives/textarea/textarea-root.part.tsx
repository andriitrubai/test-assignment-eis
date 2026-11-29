"use client";

import {
  FieldError as AriaFieldError,
  Label as AriaLabel,
  Text as AriaText,
  TextArea as AriaTextArea,
  TextField as AriaTextField,
  composeRenderProps,
} from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { textarea } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { TextareaRootProps } from "./textarea.types";

export const TextareaRoot = createComponent<TextareaRootProps>()({
  element: AriaTextField,
  polymorphic: false,
  Render: (
    Component,
    {
      rows = 5,
      isResizable = false,
      label,
      optionalLabel,
      description,
      errorMessage,
      placeholder,
      isSkeleton = false,
      className,
      ...props
    },
  ) => {
    const styles = textarea({ rows: `${rows}`, resizable: isResizable, skeleton: isSkeleton });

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
        {isSkeleton ? (
          <span className={styles.field} aria-hidden="true" />
        ) : (
          <AriaTextArea className={styles.field} rows={rows} placeholder={placeholder} />
        )}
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

TextareaRoot.displayName = "Textarea";
