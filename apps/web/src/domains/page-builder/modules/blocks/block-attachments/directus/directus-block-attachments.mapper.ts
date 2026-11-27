import { isDirectusAssetId, toContentLink, toContentText, toDirectusAssetPath } from "@/infra/directus";

import { toFileFormat } from "./directus-block-attachments-format";

import type { DirectusBlockAttachments, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

type DirectusAttachmentFile = Pick<
  NonNullable<NonNullable<NonNullable<DirectusBlockAttachments["files"]>[number]>["directus_files_id"]>,
  "id" | "title" | "type" | "filesize" | "created_on"
>;

const toFileSize = (value: unknown): number | null => {
  const size = Number(value);

  return value !== null && value !== undefined && Number.isSafeInteger(size) && size >= 0 ? size : null;
};

const toFileDate = (value: unknown): string | null => {
  if (typeof value !== "string") {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

export const toBlockAttachmentsFile = (file: DirectusAttachmentFile | null | undefined, title?: string | null) => {
  const name = toContentText(title) ?? toContentText(file?.title);

  if (!file || name === null || !isDirectusAssetId(file.id)) {
    return null;
  }

  return {
    type: "file" as const,
    name,
    href: toDirectusAssetPath(file.id, { download: true }),
    format: toFileFormat(name, toContentText(file.type)),
    size: toFileSize(file.filesize),
    date: toFileDate(file.created_on),
  };
};

export const toBlockAttachmentsData: DirectusBlockMapper<DirectusBlockAttachments> = (item, context) => {
  return {
    title: toContentText(item.title),
    content: toContentText(item.content),
    items: [
      ...(item.files ?? []).flatMap((junction) => toBlockAttachmentsFile(junction?.directus_files_id) ?? []),
      ...(item.links ?? []).flatMap((junction) => {
        const labeledLink = junction?.labeled_link_id;
        const label = toContentText(labeledLink?.label);

        return labeledLink && label !== null
          ? [{ type: "link" as const, label, link: toContentLink(labeledLink.link, context) }]
          : [];
      }),
    ],
  };
};
