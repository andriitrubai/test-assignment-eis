import type { PaginationVariantProps } from "@eis/dds-core/recipes";

export type PaginationRootProps = {
  type?: PaginationVariantProps["type"];
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  previousLabel?: string;
  nextLabel?: string;
  getPageLabel?: (page: number) => string;
};

export type PaginationRangeItem = { type: "page"; page: number } | { type: "ellipsis"; key: "start" | "end" };
