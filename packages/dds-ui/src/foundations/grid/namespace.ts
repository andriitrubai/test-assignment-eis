import type { GridItemProps, GridRootProps } from "./grid.types";

export { GridRoot as Root } from "./grid-root.part";
export { GridItem as Item } from "./grid-item.part";

export declare namespace Root {
  type Props = GridRootProps;
}

export declare namespace Item {
  type Props = GridItemProps;
}
