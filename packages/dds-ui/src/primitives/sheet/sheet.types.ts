import type { ReactNode } from "react";

export type SheetRootOwnProps = {
  title: ReactNode;
  titleLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  closeLabel: string;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
};
