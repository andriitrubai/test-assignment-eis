import type { ReactNode } from "react";
import type { CardMinimalVariantProps } from "@eis/dds-core/recipes";

export type CardMinimalProps = Pick<CardMinimalVariantProps, "layout"> & {
  headline: ReactNode;
  description?: ReactNode;
  headlineLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  children?: never;
};
