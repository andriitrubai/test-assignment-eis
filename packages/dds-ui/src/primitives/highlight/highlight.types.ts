import type { ReactNode } from "react";

type HighlightItemContentProps = {
  sideIcon?: boolean;
  icon?: ReactNode;
  heading?: ReactNode;
  headingComponent?: "h2" | "h3" | "h4" | "h5" | "h6";
  children?: ReactNode;
  source?: ReactNode;
};

export type HighlightItemProps = HighlightItemContentProps &
  (
    | {
        column?: false;
        showSeparator?: boolean;
        lastItem?: never;
      }
    | {
        column: true;
        lastItem?: boolean;
        showSeparator?: never;
      }
  );

export type HighlightColumnProps = Record<never, never>;
