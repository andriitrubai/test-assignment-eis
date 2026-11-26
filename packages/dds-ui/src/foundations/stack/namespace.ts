import type { StackAlign, StackDirection, StackGap, StackJustify, StackRootProps } from "./stack.types";

export { StackRoot as Stack } from "./stack-root.part";

export declare namespace Stack {
  type Props = StackRootProps;
  type Direction = StackDirection;
  type Gap = StackGap;
  type Align = StackAlign;
  type Justify = StackJustify;
}
