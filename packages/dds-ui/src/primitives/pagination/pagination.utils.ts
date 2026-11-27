import type { PaginationRangeItem } from "./pagination.types";

const maxSlots = 5;

const pages = (from: number, to: number): PaginationRangeItem[] =>
  Array.from({ length: to - from + 1 }, (_, index) => ({ type: "page", page: from + index }));

export const getPaginationRange = (page: number, totalPages: number): PaginationRangeItem[] => {
  if (totalPages <= maxSlots) return pages(1, totalPages);
  if (page <= 3) return [...pages(1, 3), { type: "ellipsis", key: "end" }, ...pages(totalPages, totalPages)];
  if (page >= totalPages - 2) {
    return [...pages(1, 1), { type: "ellipsis", key: "start" }, ...pages(totalPages - 2, totalPages)];
  }

  return [
    ...pages(1, 1),
    { type: "ellipsis", key: "start" },
    ...pages(page, page),
    { type: "ellipsis", key: "end" },
    ...pages(totalPages, totalPages),
  ];
};
