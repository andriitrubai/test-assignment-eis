import type { ReactNode } from "react";
import type { InputVariantProps } from "@eis/dds-core/recipes";

export type InputRootProps = {
  size?: InputVariantProps["size"];
  label?: ReactNode;
  optionalLabel?: string;
  description?: ReactNode;
  errorMessage?: ReactNode;
  placeholder?: string;
  leftAddons?: ReactNode;
  rightAddons?: ReactNode;
  isSkeleton?: boolean;
};

export type InputAddonProps = {
  children?: ReactNode;
};

export type InputSearchProps = {
  size?: InputVariantProps["size"];
  label?: ReactNode;
  placeholder?: string;
  submitLabel?: string;
  hideSubmit?: boolean;
  submitDisabled?: boolean;
  clearLabel?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
};
