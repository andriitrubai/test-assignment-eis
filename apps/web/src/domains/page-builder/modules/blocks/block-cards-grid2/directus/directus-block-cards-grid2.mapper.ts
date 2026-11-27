import { toContentLink, toContentText } from "@/infra/directus";

import type { DirectusBlockCardsGrid2, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

const defaultColumnsCount = 3;

export const toBlockCardsGrid2Data: DirectusBlockMapper<DirectusBlockCardsGrid2> = (item, context) => {
  return {
    title: toContentText(item.title),
    content: toContentText(item.content),
    columnsCount: item.columns_count ?? defaultColumnsCount,
    items: (item.items ?? []).flatMap((card) =>
      card
        ? [
            {
              title: toContentText(card.title),
              description: toContentText(card.description),
              link: toContentLink(card.link, context),
            },
          ]
        : [],
    ),
  };
};
