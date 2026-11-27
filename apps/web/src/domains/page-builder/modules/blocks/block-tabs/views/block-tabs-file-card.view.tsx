"use client";

import { BlockAttachmentsCardView } from "../../block-attachments/views/block-attachments-card.view";
import { useBlockAttachmentsMetaViewModel } from "../../block-attachments/view-models/use-block-attachments-meta.vm";

import type { BlockAttachmentsFileData } from "../../block-attachments/block-attachments.schema";

type BlockTabsFileCardViewProps = {
  file: BlockAttachmentsFileData;
};

export const BlockTabsFileCardView = ({ file }: BlockTabsFileCardViewProps) => {
  const { toMeta } = useBlockAttachmentsMetaViewModel();

  return <BlockAttachmentsCardView item={file} meta={toMeta(file)} />;
};
