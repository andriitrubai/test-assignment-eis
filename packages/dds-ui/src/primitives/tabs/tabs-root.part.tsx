"use client";

import { Tabs as AriaTabs, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { tabs } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { TabsRootProps } from "./tabs.types";

export const TabsRoot = createComponent<TabsRootProps>()({
  element: AriaTabs,
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={composeRenderProps(className, (value) => cx(tabs().root, value))} {...props} />
  ),
});

TabsRoot.displayName = "Tabs.Root";
