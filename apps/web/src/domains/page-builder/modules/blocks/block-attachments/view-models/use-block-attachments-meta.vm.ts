"use client";

import { useFormatter, useTranslations } from "next-intl";

import type { BlockAttachmentsItemData } from "../block-attachments.schema";

const kilobyte = 1024;
const megabyte = kilobyte * 1024;

export const useBlockAttachmentsMetaViewModel = () => {
  const format = useFormatter();
  const t = useTranslations("pageBuilder.blockAttachments");

  const formatSize = (bytes: number): string => {
    if (bytes < megabyte) {
      return `${Math.max(1, Math.round(bytes / kilobyte))}kb`;
    }

    return `${format.number(bytes / megabyte, { maximumFractionDigits: 1 })}mb`;
  };

  const formatDate = (date: string): string =>
    format.dateTime(new Date(date), {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      timeZone: "Europe/Tallinn",
    });

  const toMeta = (item: BlockAttachmentsItemData): string[] => {
    if (item.type === "link") {
      return item.link?.type === "url" ? [t("externalLink")] : [];
    }

    return [
      item.format,
      item.size === null ? null : formatSize(item.size),
      item.date === null ? null : formatDate(item.date),
    ].filter((value) => value !== null);
  };

  return { toMeta };
};
