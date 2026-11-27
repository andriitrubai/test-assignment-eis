import { BlockAttachmentsView } from "./views/block-attachments.view";

import type { BlockAttachmentsData } from "./block-attachments.schema";

export const BlockAttachments = (data: BlockAttachmentsData) => {
  return <BlockAttachmentsView {...data} />;
};
