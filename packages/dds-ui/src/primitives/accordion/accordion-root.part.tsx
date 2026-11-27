"use client";

import { DisclosureGroup, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { accordion } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { AccordionRootProps } from "./accordion.types";

export const AccordionRoot = createComponent<AccordionRootProps>()({
  element: DisclosureGroup,
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={composeRenderProps(className, (value) => cx(accordion().root, value))} {...props} />
  ),
});

AccordionRoot.displayName = "Accordion.Root";
