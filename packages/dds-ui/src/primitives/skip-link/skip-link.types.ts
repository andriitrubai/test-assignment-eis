import type { ReactNode } from "react";
import type { SkipLinkVariantProps } from "@eis/dds-core/recipes";

export type SkipLinkRootProps = SkipLinkVariantProps & {
  href: string;
  children: ReactNode;
};
