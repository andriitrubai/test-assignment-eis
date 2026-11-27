"use client";

import { Tab, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { tabs } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { TabsTabProps } from "./tabs.types";

export const TabsTab = createComponent<TabsTabProps>()({
  element: Tab,
  polymorphic: false,
  Render: (Component, { className, children, ...props }) => {
    const styles = tabs();

    return (
      <Component className={composeRenderProps(className, (value) => cx(styles.tab, value))} {...props}>
        <Typography.Text component="span" size="base" weight="bold" lineClamp="1" className={styles.label}>
          {children}
        </Typography.Text>
      </Component>
    );
  },
});

TabsTab.displayName = "Tabs.Tab";
