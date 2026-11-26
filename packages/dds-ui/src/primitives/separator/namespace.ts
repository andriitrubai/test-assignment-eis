import type { SeparatorHeadingProps, SeparatorLineProps, SeparatorRootProps } from "./separator.types";

export { SeparatorRoot as Root } from "./separator-root.part";
export { SeparatorHeading as Heading } from "./separator-heading.part";
export { SeparatorLine as Line } from "./separator-line.part";

export declare namespace Root {
  type Props = SeparatorRootProps;
}

export declare namespace Heading {
  type Props = SeparatorHeadingProps;
}

export declare namespace Line {
  type Props = SeparatorLineProps;
}
