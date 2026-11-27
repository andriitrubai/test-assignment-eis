"use client";

import { TabPanel, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { tabs } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { TabsPanelProps } from "./tabs.types";

export const TabsPanel = createComponent<TabsPanelProps>()({
  element: TabPanel,
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={composeRenderProps(className, (value) => cx(tabs().panel, value))} {...props} />
  ),
});

TabsPanel.displayName = "Tabs.Panel";
