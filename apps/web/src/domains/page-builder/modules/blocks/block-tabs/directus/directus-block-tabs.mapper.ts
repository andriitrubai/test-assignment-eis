import { toContentImage, toContentLink, toContentText } from "@/infra/directus";

import { toBlockAttachmentsFile } from "../../block-attachments/directus/directus-block-attachments.mapper";

import type {
  DirectusBlockMapper,
  DirectusBlockPageContext,
  DirectusBlockTabs,
} from "../../../../types/directus-page-blocks.types";

type DirectusTabsGroup = NonNullable<NonNullable<DirectusBlockTabs["groups"]>[number]>;

type DirectusTabsItem = NonNullable<NonNullable<NonNullable<DirectusTabsGroup["blocks"]>[number]>["item"]>;

type DirectusTabsLabeledLink =
  | {
      label: string | null;
      link?: Parameters<typeof toContentLink>[0];
    }
  | null
  | undefined;

const toLabeledLink = (labeledLink: DirectusTabsLabeledLink, context: DirectusBlockPageContext) => {
  const label = toContentText(labeledLink?.label);

  return labeledLink && label !== null ? { label, link: toContentLink(labeledLink.link, context) } : null;
};

const toItem = (item: DirectusTabsItem, context: DirectusBlockPageContext) => {
  switch (item.__typename) {
    case "block_tabs_text": {
      const content = toContentText(item.content);

      return content === null ? null : { type: "text" as const, content };
    }
    case "block_tabs_card": {
      if (item.type === "file") {
        const file = toBlockAttachmentsFile(item.file, item.title);

        return file === null ? null : { type: "file" as const, file };
      }

      const url = toContentText(item.url);

      return url === null
        ? null
        : {
            type: "video" as const,
            url,
            title: toContentText(item.title),
            description: toContentText(item.description),
            image: toContentImage(item.cover),
            link: toLabeledLink(item.link, context),
          };
    }
    case "block_tabs_links": {
      const links = (item.links ?? []).flatMap((junction) => toLabeledLink(junction?.labeled_link_id, context) ?? []);

      return links.length === 0 ? null : { type: "links" as const, title: toContentText(item.title), links };
    }
    case "block_tabs_files": {
      const files = (item.files ?? []).flatMap((junction) => toBlockAttachmentsFile(junction?.directus_files_id) ?? []);

      return files.length === 0
        ? null
        : { type: "files" as const, title: toContentText(item.title), content: toContentText(item.content), files };
    }
    default:
      return null;
  }
};

export const toBlockTabsData: DirectusBlockMapper<DirectusBlockTabs> = (item, context) => {
  return {
    title: toContentText(item.title),
    description: null,
    groups: (item.groups ?? []).flatMap((group) =>
      group
        ? [
            {
              id: group.id,
              label: toContentText(group.label),
              items: (group.blocks ?? []).flatMap((junction) =>
                junction?.item ? (toItem(junction.item, context) ?? []) : [],
              ),
            },
          ]
        : [],
    ),
  };
};
