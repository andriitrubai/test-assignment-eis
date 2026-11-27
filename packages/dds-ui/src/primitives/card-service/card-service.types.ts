import type { ReactNode } from "react";

export type CardServiceProps = {
  headline: ReactNode;
  headlineLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  description?: ReactNode;
  icon?: ReactNode;
  keywords?: ReactNode;
  meta?: readonly ReactNode[];
  children?: never;
};

export type CardServiceGlowProps = {
  className?: string;
};
