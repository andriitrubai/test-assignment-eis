import { toContentImage, toContentText } from "@/infra/directus";

import type { BlockListImageDirection } from "../block-list-image.schema";
import type { DirectusBlockListImage, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

const toDirection = (value: string | null | undefined): BlockListImageDirection => {
  return value === "rtl" ? "rtl" : "ltr";
};

export const toBlockListImageData: DirectusBlockMapper<DirectusBlockListImage> = (item) => {
  return {
    title: toContentText(item.list_image_title),
    content1: toContentText(item.content_1),
    content2: toContentText(item.content_2),
    direction: toDirection(item.direction),
    image: toContentImage(item.image),
    items: (item.items ?? []).flatMap((listItem) =>
      listItem
        ? [
            {
              title: toContentText(listItem.title),
              description: toContentText(listItem.description),
              icon: toContentText(listItem.icon),
            },
          ]
        : [],
    ),
  };
};
