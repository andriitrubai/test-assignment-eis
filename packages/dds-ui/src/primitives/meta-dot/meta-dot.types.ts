import type { ReactNode } from "react";
import type { MetaDotVariant } from "@eis/dds-core/recipes";

export type MetaDotProps = {
  size?: MetaDotVariant["size"];
  items: ReactNode[];
  children?: never;
};
