import type { ReactNode } from "react";
import type { CardHorizontalVariantProps } from "@eis/dds-core/recipes";

export type CardHorizontalRootProps = Pick<CardHorizontalVariantProps, "layout"> & {
  headline: ReactNode;
  description?: ReactNode;
  image?: ReactNode;
  headlineLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  children?: never;
};
