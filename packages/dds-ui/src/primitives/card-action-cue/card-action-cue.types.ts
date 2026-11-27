import type { ReactNode } from "react";
import type { CardActionCueVariantProps } from "@eis/dds-core/recipes";

export type CardActionCueRootProps = CardActionCueVariantProps & {
  icon?: ReactNode;
  isHovered?: boolean;
};
