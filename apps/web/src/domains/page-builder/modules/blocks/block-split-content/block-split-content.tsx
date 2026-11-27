import { BlockSplitContentView } from "./views/block-split-content.view";

import type { BlockSplitContentData } from "./block-split-content.schema";

export const BlockSplitContent = (data: BlockSplitContentData) => {
  return <BlockSplitContentView {...data} />;
};
