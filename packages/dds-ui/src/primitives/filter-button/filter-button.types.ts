import type { ReactNode } from "react";
import type { ButtonProps } from "react-aria-components";
import type { FilterButtonVariantProps } from "@eis/dds-core/recipes";

export type FilterButtonRootProps = FilterButtonVariantProps &
  Omit<ButtonProps, "children"> & {
    children?: ReactNode;
    isOpen?: boolean;
  };
