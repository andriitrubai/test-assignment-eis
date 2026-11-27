import { toContentButtons, toContentText } from "@/infra/directus";

import type { DirectusBlockCta, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

export const toBlockCtaData: DirectusBlockMapper<DirectusBlockCta> = (item, context) => {
  return {
    title: toContentText(item.title),
    content: toContentText(item.content),
    buttons: toContentButtons(item.buttons, context),
  };
};
