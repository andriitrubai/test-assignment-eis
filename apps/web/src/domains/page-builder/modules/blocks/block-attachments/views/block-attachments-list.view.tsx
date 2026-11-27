"use client";

import type { CSSProperties } from "react";
import { Button } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { useBlockAttachmentsListViewModel } from "../view-models/use-block-attachments-list.vm";
import { useBlockAttachmentsMetaViewModel } from "../view-models/use-block-attachments-meta.vm";

import { BlockAttachmentsCardView } from "./block-attachments-card.view";
import { blockAttachmentsViewStyles as styles } from "./block-attachments.view.styles";

import type { BlockAttachmentsItemData } from "../block-attachments.schema";

type BlockAttachmentsListViewProps = {
  items: BlockAttachmentsItemData[];
};

export const BlockAttachmentsListView = ({ items }: BlockAttachmentsListViewProps) => {
  const t = useTranslations("pageBuilder.blockAttachments");
  const { gridRef, isCollapsible, isHidden, expand } = useBlockAttachmentsListViewModel(items.length);
  const { toMeta } = useBlockAttachmentsMetaViewModel();
  const rows = { "--block-attachments-rows": Math.ceil(items.length / 2) } as CSSProperties;

  return (
    <div className={styles.list}>
      <div ref={gridRef} className={styles.grid} style={rows}>
        {items.map((item, index) => (
          <BlockAttachmentsCardView
            key={`${index}-${item.type === "file" ? item.href : item.label}`}
            item={item}
            meta={toMeta(item)}
            className={isHidden(index) ? styles.collapsed : undefined}
          />
        ))}
      </div>
      {isCollapsible && (
        <Button variant="tertiary" size="md" className={styles.showAll} onPress={expand}>
          {t("showAll", { count: items.length })}
        </Button>
      )}
    </div>
  );
};
