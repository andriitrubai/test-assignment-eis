import { toContentText } from "@/infra/directus";

import type { DirectusBlockMapper, DirectusBlockSplitContent } from "../../../../types/directus-page-blocks.types";

export const toBlockSplitContentData: DirectusBlockMapper<DirectusBlockSplitContent> = (item) => {
  return {
    title: toContentText(item.title),
    content: toContentText(item.content),
  };
};
