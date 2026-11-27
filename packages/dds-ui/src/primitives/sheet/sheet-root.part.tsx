"use client";

import { useId } from "react";
import { composeRenderProps, Dialog, Modal, ModalOverlay } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { sheet } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Button } from "../button";
import type { SheetRootOwnProps } from "./sheet.types";

export const SheetRoot = createComponent<SheetRootOwnProps>()({
  element: ModalOverlay,
  polymorphic: false,
  Render: (
    Component,
    { title, titleLevel = "h2", closeLabel, actions, footer, children, isDismissable = true, className, ...props },
  ) => {
    const styles = sheet();
    const titleId = useId();

    return (
      <Component
        isDismissable={isDismissable}
        className={composeRenderProps(className, (value) => cx(styles.overlay, value))}
        {...props}
      >
        <Modal className={styles.modal}>
          <Dialog aria-labelledby={titleId} className={styles.dialog}>
            <div className={styles.header}>
              <Typography.Heading id={titleId} component={titleLevel} size="md" color="main">
                {title}
              </Typography.Heading>
              <div className={styles.actions}>
                {actions}
                <Button slot="close" variant="tertiary" size="sm" iconOnly aria-label={closeLabel}>
                  <Icon.Cross />
                </Button>
              </div>
            </div>
            <div className={styles.body}>{children}</div>
            {footer && <div className={styles.footer}>{footer}</div>}
          </Dialog>
        </Modal>
      </Component>
    );
  },
});

SheetRoot.displayName = "Sheet.Root";
