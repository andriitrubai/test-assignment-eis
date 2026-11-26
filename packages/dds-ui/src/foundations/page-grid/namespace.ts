import type { PageGridItemProps, PageGridItemSpan, PageGridItemStart, PageGridRootProps } from "./page-grid.types";

export { PageGridRoot as Root } from "./page-grid-root.part";
export { PageGridItem as Item } from "./page-grid-item.part";

export declare namespace Root {
  type Props = PageGridRootProps;
}

export declare namespace Item {
  type Props = PageGridItemProps;
  type Span = PageGridItemSpan;
  type Start = PageGridItemStart;
}
