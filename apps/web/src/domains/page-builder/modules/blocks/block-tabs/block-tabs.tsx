import { BlockTabsView } from "./views/block-tabs.view";

import type { BlockTabsData } from "./block-tabs.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockTabs = (data: BlockTabsData & BlockViewProps) => {
  return <BlockTabsView {...data} />;
};
