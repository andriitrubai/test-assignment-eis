import { toContentButtons, toContentImage, toContentText } from "@/infra/directus";

import type { DirectusBlockHeroWithNumbers, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

export const toBlockHeroWithNumbersData: DirectusBlockMapper<DirectusBlockHeroWithNumbers> = (item, context) => {
  return {
    breadcrumbs: context.pageTrail.map(({ title, href }) => ({ title, href })),
    title: toContentText(item.title),
    content: toContentText(item.content),
    image: toContentImage(item.image),
    buttons: toContentButtons(item.buttons, context),
    items: (item.items ?? []).flatMap((numberItem) =>
      numberItem
        ? [{ title: toContentText(numberItem.title), description: toContentText(numberItem.description) }]
        : [],
    ),
  };
};
