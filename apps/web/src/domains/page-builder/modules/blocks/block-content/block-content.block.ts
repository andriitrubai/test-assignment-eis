import { defineBlock } from "../../../lib/define-block";

import { blockContentSchema } from "./block-content.schema";
import { BlockContent } from "./block-content";

export const blockContent = defineBlock({
  key: "block-content",
  schema: blockContentSchema,
  View: BlockContent,
});
