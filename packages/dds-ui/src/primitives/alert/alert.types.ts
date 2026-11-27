import type { ReactNode } from "react";
import type { AlertVariantProps } from "@eis/dds-core/recipes";

export type AlertRootProps = AlertVariantProps & {
  icon?: ReactNode;
};
