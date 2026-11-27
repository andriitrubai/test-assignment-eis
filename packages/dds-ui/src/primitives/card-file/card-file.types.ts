import type { ReactNode } from "react";
import type { CardFileVariant } from "@eis/dds-core/recipes";

export type CardFileProps = {
  size?: CardFileVariant["size"];
  name: ReactNode;
  meta?: ReactNode[];
  icon?: ReactNode;
  children?: never;
};
