import { defineBlock } from "../../../lib/define-block";

import { blockSplitContentSchema } from "./block-split-content.schema";
import { BlockSplitContent } from "./block-split-content";

export const blockSplitContent = defineBlock({
  key: "block-split-content",
  schema: blockSplitContentSchema,
  View: BlockSplitContent,
});
