import { BlockTabsView } from "./views/block-tabs.view";

import type { BlockTabsData } from "./block-tabs.schema";

export const BlockTabs = (data: BlockTabsData) => {
  return <BlockTabsView {...data} />;
};
