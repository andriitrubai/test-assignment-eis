"use client";

import { TabList, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { tabs } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { TabsListProps } from "./tabs.types";

export const TabsList = createComponent<TabsListProps>()({
  element: TabList,
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={composeRenderProps(className, (value) => cx(tabs().list, value))} {...props} />
  ),
});

TabsList.displayName = "Tabs.List";
