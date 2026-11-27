"use client";

import { Button, Disclosure, DisclosurePanel, Heading, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { accordion } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Separator } from "../separator";
import { AccordionIcon } from "./accordion-icon.part";
import type { AccordionItemProps } from "./accordion.types";

export const AccordionItem = createComponent<AccordionItemProps>()({
  element: Disclosure,
  polymorphic: false,
  Render: (
    Component,
    { size, mobile, heading, headingLevel = 3, subtext, lastItem = false, children, className, ...props },
  ) => {
    const styles = accordion({ size, mobile });
    const separators = (
      <>
        <Separator.Line variant="dashed" className={styles.dashed} />
        <Separator.Line variant="solid" className={styles.solid} />
      </>
    );

    return (
      <Component
        data-last-item={lastItem || undefined}
        className={composeRenderProps(className, (value) => cx(styles.item, value))}
        {...props}
      >
        {({ isExpanded }) => (
          <>
            <span className={styles.separator} aria-hidden="true">
              {separators}
            </span>
            <Heading level={headingLevel} className={styles.heading}>
              <Button slot="trigger" className={styles.trigger}>
                <span className={styles.iconWrap}>
                  <AccordionIcon open={isExpanded} />
                </span>
                <span className={styles.content}>
                  <span className={styles.title}>{heading}</span>
                  {subtext && <span className={styles.subtext}>{subtext}</span>}
                </span>
              </Button>
            </Heading>
            <DisclosurePanel className={styles.panel}>
              <div className={styles.panelContent}>{children}</div>
            </DisclosurePanel>
            <span className={styles.separatorEnd} aria-hidden="true">
              {separators}
            </span>
          </>
        )}
      </Component>
    );
  },
});

AccordionItem.displayName = "Accordion.Item";
