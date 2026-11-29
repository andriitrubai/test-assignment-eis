import { BlockAttachmentsView } from "./views/block-attachments.view";

import type { BlockAttachmentsData } from "./block-attachments.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockAttachments = (data: BlockAttachmentsData & BlockViewProps) => {
  return <BlockAttachmentsView {...data} />;
};
