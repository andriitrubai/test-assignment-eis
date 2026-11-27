import { toContentButtons, toContentImage, toContentText } from "@/infra/directus";

import type { DirectusBlockHero, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

export const toBlockHeroData: DirectusBlockMapper<DirectusBlockHero> = (item, context) => {
  return {
    supTitle: toContentText(item.sup_title),
    title: toContentText(item.title),
    content: toContentText(item.content),
    image: toContentImage(item.image),
    showSearchBar: item.show_search_bar ?? false,
    buttons: toContentButtons(item.buttons, context),
  };
};
