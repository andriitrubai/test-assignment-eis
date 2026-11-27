import type { AccordionIconProps, AccordionItemProps, AccordionRootProps } from "./accordion.types";

export { AccordionRoot as Root } from "./accordion-root.part";
export { AccordionItem as Item } from "./accordion-item.part";
export { AccordionIcon as Icon } from "./accordion-icon.part";

export declare namespace Root {
  type Props = AccordionRootProps;
}

export declare namespace Item {
  type Props = AccordionItemProps;
}

export declare namespace Icon {
  type Props = AccordionIconProps;
}
