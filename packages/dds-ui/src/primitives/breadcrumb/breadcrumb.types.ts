import type { ReactNode } from "react";
import type { BreadcrumbVariant } from "@eis/dds-core/recipes";

export type BreadcrumbRootProps = BreadcrumbVariant & {
  expandLabel?: string;
  backLabel?: string;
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
  variant: Exclude<NonNullable<BreadcrumbVariant["variant"]>, "back-only">;
  isLast: boolean;
};
