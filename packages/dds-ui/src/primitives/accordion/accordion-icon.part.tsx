import { cx } from "@eis/dds-core/css";
import { accordionIcon } from "@eis/dds-core/recipes";
import { createSVGComponent } from "@eis/dds-utils";
import type { AccordionIconProps } from "./accordion.types";

export const AccordionIcon = createSVGComponent<AccordionIconProps>()({
  element: "svg",
  Render: (Component, { open = false, className, ...props }) => {
    const styles = accordionIcon();

    return (
      <Component
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        data-open={open || undefined}
        className={cx(styles.root, className)}
        {...props}
      >
        <line className={styles.horizontal} x1="4" y1="12" x2="20" y2="12" />
        <line className={styles.vertical} x1="12" y1="4" x2="12" y2="20" />
      </Component>
    );
  },
});

AccordionIcon.displayName = "Accordion.Icon";
