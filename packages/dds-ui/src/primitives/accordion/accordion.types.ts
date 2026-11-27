import type { ReactNode } from "react";
import type { AccordionVariantProps } from "@eis/dds-core/recipes";

export type AccordionRootProps = Record<never, never>;

export type AccordionItemProps = AccordionVariantProps & {
  heading: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  subtext?: ReactNode;
  lastItem?: boolean;
  children?: ReactNode;
};

export type AccordionIconProps = {
  open?: boolean;
};
