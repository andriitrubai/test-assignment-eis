"use client";

import { Tabs } from "@eis/dds-ui";

import { blockTabsViewStyles as styles } from "./block-tabs.view.styles";

import type { ReactNode } from "react";

type BlockTabsTabsViewProps = {
  label: string;
  tabs: { id: string; label: string; panel: ReactNode }[];
};

export const BlockTabsTabsView = ({ label, tabs }: BlockTabsTabsViewProps) => (
  <Tabs.Root className={styles.tabs}>
    <Tabs.List aria-label={label} layout={{ base: "scroll", lg: "wrap" }} className={styles.list}>
      {tabs.map((tab) => (
        <Tabs.Tab key={tab.id} id={tab.id}>
          {tab.label}
        </Tabs.Tab>
      ))}
    </Tabs.List>
    {tabs.map((tab) => (
      <Tabs.Panel key={tab.id} id={tab.id} className={styles.panel}>
        {tab.panel}
      </Tabs.Panel>
    ))}
  </Tabs.Root>
);
