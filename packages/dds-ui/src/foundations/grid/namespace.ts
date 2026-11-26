import type { GridColumns, GridGap, GridItemProps, GridItemSpan, GridItemStart, GridRootProps } from "./grid.types";

export { GridRoot as Root } from "./grid-root.part";
export { GridItem as Item } from "./grid-item.part";

export declare namespace Root {
  type Props = GridRootProps;
  type Columns = GridColumns;
  type Gap = GridGap;
}

export declare namespace Item {
  type Props = GridItemProps;
  type Span = GridItemSpan;
  type Start = GridItemStart;
}
