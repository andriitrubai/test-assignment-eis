import { toContentButtons, toContentImage, toContentText } from "@/infra/directus";

import type { DirectusBlockMapper, DirectusBlockSplitBanner } from "../../../../types/directus-page-blocks.types";

export const toBlockSplitBannerData: DirectusBlockMapper<DirectusBlockSplitBanner> = (item, context) => {
  return {
    direction: item.direction,
    title: toContentText(item.split_banner_title),
    content: toContentText(item.content),
    image: toContentImage(item.image),
    buttons: toContentButtons(item.buttons, context),
  };
};
