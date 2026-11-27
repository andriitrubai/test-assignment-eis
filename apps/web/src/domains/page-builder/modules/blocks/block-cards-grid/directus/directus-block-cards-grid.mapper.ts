import { toContentImage, toContentLink, toContentText } from "@/infra/directus";

import type { DirectusBlockCardsGrid, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

const toCardText = (value: string | null | undefined): string | null => {
  return toContentText(value)?.replaceAll("\u2028", "\n") ?? null;
};

export const toBlockCardsGridData: DirectusBlockMapper<DirectusBlockCardsGrid> = (item, context) => {
  return {
    title: toContentText(item.title),
    items: (item.items ?? []).flatMap((card) =>
      card
        ? [
            {
              title: toCardText(card.title),
              description: toCardText(card.description),
              image: toContentImage(card.image),
              link: toContentLink(card.link, context),
            },
          ]
        : [],
    ),
  };
};
