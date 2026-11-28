"use client";

import { composeRenderProps, Modal, ModalOverlay } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { modal } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { ModalRootOwnProps } from "./modal.types";

export const ModalRoot = createComponent<ModalRootOwnProps>()({
  element: ModalOverlay,
  polymorphic: false,
  Render: (Component, { children, isDismissable = true, className, ...props }) => {
    const styles = modal();

    return (
      <Component
        isDismissable={isDismissable}
        className={composeRenderProps(className, (value) => cx(styles.overlay, value))}
        {...props}
      >
        <Modal className={styles.modal}>{children}</Modal>
      </Component>
    );
  },
});

ModalRoot.displayName = "Modal.Root";
