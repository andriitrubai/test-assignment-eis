import { toContentImage, toContentLink, toContentText } from "@/infra/directus";

import type { DirectusBlockCardsGrid, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

export const toBlockCardsGridData: DirectusBlockMapper<DirectusBlockCardsGrid> = (item, context) => {
  return {
    title: toContentText(item.title),
    items: (item.items ?? []).flatMap((card) =>
      card
        ? [
            {
              title: toContentText(card.title),
              description: toContentText(card.description),
              image: toContentImage(card.image),
              link: toContentLink(card.link, context),
            },
          ]
        : [],
    ),
  };
};
