import { BlockSplitContentView } from "./views/block-split-content.view";

import type { BlockSplitContentData } from "./block-split-content.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockSplitContent = (data: BlockSplitContentData & BlockViewProps) => {
  return <BlockSplitContentView {...data} />;
};
