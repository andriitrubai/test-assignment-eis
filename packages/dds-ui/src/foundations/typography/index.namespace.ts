import type { TypographyDisplayProps, TypographyHeadingProps, TypographyTextProps } from "./typography.types";

export { TypographyDisplay as Display } from "./typography.display";
export { TypographyHeading as Heading } from "./typography.heading";
export { TypographyText as Text } from "./typography.text";

export namespace Display {
  export type Props = TypographyDisplayProps;
}

export namespace Heading {
  export type Props = TypographyHeadingProps;
}

export namespace Text {
  export type Props = TypographyTextProps;
}
