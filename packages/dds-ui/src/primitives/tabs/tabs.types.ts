import type { ReactNode } from "react";
import type { TabsVariantProps } from "@eis/dds-core/recipes";

export type TabsRootProps = Record<never, never>;

export type TabsListProps = {
  layout?: TabsVariantProps["layout"];
};

export type TabsTabProps = {
  children?: ReactNode;
};

export type TabsPanelProps = Record<never, never>;
