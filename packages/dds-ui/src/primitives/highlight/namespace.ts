import type { HighlightColumnProps, HighlightItemProps } from "./highlight.types";

export { HighlightColumn as Column } from "./highlight-column.part";
export { HighlightItem as Item } from "./highlight-item.part";

export declare namespace Column {
  type Props = HighlightColumnProps;
}

export declare namespace Item {
  type Props = HighlightItemProps;
}
