import type { TabsListProps, TabsPanelProps, TabsRootProps, TabsTabProps } from "./tabs.types";

export { TabsRoot as Root } from "./tabs-root.part";
export { TabsList as List } from "./tabs-list.part";
export { TabsTab as Tab } from "./tabs-tab.part";
export { TabsPanel as Panel } from "./tabs-panel.part";

export declare namespace Root {
  type Props = TabsRootProps;
}

export declare namespace List {
  type Props = TabsListProps;
}

export declare namespace Tab {
  type Props = TabsTabProps;
}

export declare namespace Panel {
  type Props = TabsPanelProps;
}
