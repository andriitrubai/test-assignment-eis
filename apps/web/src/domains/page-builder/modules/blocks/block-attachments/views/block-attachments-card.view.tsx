"use client";

import { Icon } from "@eis/dds-assets";
import { CardFile } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";

import type { BlockAttachmentsItemData } from "../block-attachments.schema";

type BlockAttachmentsCardViewProps = {
  item: BlockAttachmentsItemData;
  meta: string[];
  className?: string;
};

export const BlockAttachmentsCardView = ({ item, meta, className }: BlockAttachmentsCardViewProps) => {
  if (item.type === "file") {
    return <CardFile name={item.name} meta={meta} href={item.href} download className={className} />;
  }

  return (
    <CardFile
      name={item.label}
      meta={meta}
      href={toContentLinkHref(item.link) ?? undefined}
      icon={item.link?.type === "url" ? <Icon.LinkExternal size="20" /> : <Icon.ArrowRight size="20" />}
      className={className}
    />
  );
};
