import { defineBlock } from "../../../lib/define-block";

import { blockAttachmentsSchema } from "./block-attachments.schema";
import { BlockAttachments } from "./block-attachments";

export const blockAttachments = defineBlock({
  key: "block-attachments",
  schema: blockAttachmentsSchema,
  View: BlockAttachments,
});
