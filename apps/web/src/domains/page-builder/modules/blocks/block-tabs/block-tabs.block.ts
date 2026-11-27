import { defineBlock } from "../../../lib/define-block";

import { blockTabsSchema } from "./block-tabs.schema";
import { BlockTabs } from "./block-tabs";

export const blockTabs = defineBlock({
  key: "block-tabs",
  schema: blockTabsSchema,
  View: BlockTabs,
});
