import { toContentButtons, toContentLink, toContentText } from "@/infra/directus";

import type { DirectusBlockMapper, DirectusBlockTextCards } from "../../../../types/directus-page-blocks.types";

export const toBlockTextCardsData: DirectusBlockMapper<DirectusBlockTextCards> = (item, context) => {
  return {
    title: toContentText(item.text_cards_title),
    content: toContentText(item.content),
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
    buttons: toContentButtons(item.buttons, context),
  };
};
