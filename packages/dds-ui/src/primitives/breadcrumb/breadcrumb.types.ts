import type { ReactNode } from "react";
import type { BreadcrumbVariant } from "@eis/dds-core/recipes";

export type BreadcrumbRootProps = BreadcrumbVariant & {
  expandLabel?: string;
  children?: ReactNode;
};

export type BreadcrumbItemProps = {
  href?: string;
  isCurrent?: boolean;
  children?: ReactNode;
};

export type BreadcrumbEllipsisProps = {
  label?: string;
  onPress?: () => void;
  className?: string;
};

export type BreadcrumbContextData = {
  variant: NonNullable<BreadcrumbVariant["variant"]>;
  isLast: boolean;
};
