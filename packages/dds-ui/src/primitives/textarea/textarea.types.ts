import type { ReactNode } from "react";

export type TextareaRows = 1 | 2 | 5 | 8;

export type TextareaRootProps = {
  rows?: TextareaRows;
  isResizable?: boolean;
  label?: ReactNode;
  optionalLabel?: string;
  description?: ReactNode;
  errorMessage?: ReactNode;
  placeholder?: string;
  isSkeleton?: boolean;
};
