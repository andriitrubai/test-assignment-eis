import type { TypographyDisplayProps, TypographyHeadingProps, TypographyTextProps } from "./typography.types";

export { TypographyDisplay as Display } from "./typography-display.part";
export { TypographyHeading as Heading } from "./typography-heading.part";
export { TypographyText as Text } from "./typography-text.part";

export declare namespace Display {
  type Props = TypographyDisplayProps;
}

export declare namespace Heading {
  type Props = TypographyHeadingProps;
}

export declare namespace Text {
  type Props = TypographyTextProps;
}
