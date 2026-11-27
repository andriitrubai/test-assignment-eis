import type { ReactNode } from "react";

export type EmptyStateRootProps = {
  title: ReactNode;
  titleLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  description?: ReactNode;
  illustration?: ReactNode;
  compact?: boolean;
  children?: never;
};

export type EmptyStateFilesProps = {
  size?: number;
};
