import type { ReactNode } from "react";
import type { KeywordsVariantProps } from "@eis/dds-core/recipes";

export type KeywordsRootProps = KeywordsVariantProps & {
  children?: ReactNode;
};
