import { toContentButton, toContentText } from "@/infra/directus";

import type { DirectusBlockContent, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

type DirectusBlockContentItem = NonNullable<NonNullable<DirectusBlockContent["items"]>[number]>;

type DirectusBlockContentSidebarItem = NonNullable<NonNullable<DirectusBlockContent["sidebar_items"]>[number]>;

const toItem = (junction: DirectusBlockContentItem): unknown[] => {
  const { id, item } = junction;

  switch (item?.__typename) {
    case "block_content_item_rich":
      return [{ type: "rich", id, content: toContentText(item.content) }];
    case "block_content_item_rich_collapsible":
      return [{ type: "richCollapsible", id, title: toContentText(item.title), content: toContentText(item.content) }];
    case "block_content_item_alert":
      return [{ type: "alert", id, alertType: toContentText(item.type), content: toContentText(item.content) }];
    default:
      return [];
  }
};

const toSidebarItem = (
  junction: DirectusBlockContentSidebarItem,
  context: Parameters<typeof toContentButton>[1],
): unknown[] => {
  const { id, item } = junction;

  switch (item?.__typename) {
    case "block_content_sidebar_item_kv":
      return [{ type: "keyValue", id, title: toContentText(item.title), value: toContentText(item.value) }];
    case "block_content_sidebar_item_btn":
      return [
        {
          type: "button",
          id,
          button: item.button ? toContentButton(item.button, context) : null,
          description: toContentText(item.description),
        },
      ];
    default:
      return [];
  }
};

export const toBlockContentData: DirectusBlockMapper<DirectusBlockContent> = (item, context) => {
  return {
    title: toContentText(item.title),
    items: (item.items ?? []).flatMap((junction) => (junction ? toItem(junction) : [])),
    sidebarItems: (item.sidebar_items ?? []).flatMap((junction) => (junction ? toSidebarItem(junction, context) : [])),
  };
};
