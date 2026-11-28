"use client";

import { useId } from "react";
import { Dialog } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { modal } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Button } from "../button";
import type { ModalDialogOwnProps } from "./modal.types";

export const ModalDialog = createComponent<ModalDialogOwnProps>()({
  element: Dialog,
  polymorphic: false,
  Render: (Component, { title, titleLevel = "h2", subheading, closeLabel, actions, children, className, ...props }) => {
    const styles = modal();
    const titleId = useId();

    return (
      <Component
        aria-labelledby={titleId}
        className={cx(styles.dialog, typeof className === "string" ? className : undefined)}
        {...props}
      >
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <Typography.Heading id={titleId} component={titleLevel} size="md" color="main">
              {title}
            </Typography.Heading>
            <Button slot="close" variant="tertiary" iconOnly aria-label={closeLabel}>
              <Icon.Cross />
            </Button>
          </div>
          {subheading && (
            <Typography.Text size="sm" color="muted">
              {subheading}
            </Typography.Text>
          )}
        </div>
        {children && <div className={styles.body}>{children}</div>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </Component>
    );
  },
});

ModalDialog.displayName = "Modal.Dialog";
