import { defineBlock } from "../../../lib/define-block";

import { blockListImageSchema } from "./block-list-image.schema";
import { BlockListImage } from "./block-list-image";

export const blockListImage = defineBlock({
  key: "block-list-image",
  schema: blockListImageSchema,
  View: BlockListImage,
});
